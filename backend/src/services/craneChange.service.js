const { Op } = require('sequelize');
const { sequelize, Crane, User, Booking, CraneChangeRequest, StaticDropdown } = require('../models');
const { BUSY_STATUSES } = require('../constants/booking');
const { ServiceError } = require('./crane.service');

const OWNER_ROLE_ID = 1;
const TYPES = { delete: 'Delete crane', transfer: 'Change owner', other: 'Other' };
const STATUS_LABELS = { 0: 'Waiting for review', 1: 'Approved', 2: 'Rejected' };
const REVIEW_TIME = '3 to 4 working days';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const person = (u) => (u ? {
  id: u.id, member_id: u.memberId, full_name: u.fullName, company_name: u.companyName, mobile_number: u.mobileNumber, city: u.city
} : null);
const personAttrs = ['id', 'memberId', 'fullName', 'companyName', 'mobileNumber', 'city'];

const include = [
  // withDeleted is not needed here: an include is never filtered, so an approved deletion still shows its crane
  {
    model: Crane, as: 'crane', attributes: ['id', 'craneCode', 'registrationNumber', 'modelName'],
    include: [
      { model: StaticDropdown, as: 'craneTypeInfo', attributes: ['dropdownName'] },
      { model: StaticDropdown, as: 'capacityInfo', attributes: ['dropdownName'] }
    ]
  },
  { model: User, as: 'owner', attributes: personAttrs },
  { model: User, as: 'newOwner', attributes: personAttrs }
];

const format = (r) => ({
  id: r.id,
  type: r.type,
  type_label: TYPES[r.type] || r.type,
  status: r.status,
  status_label: STATUS_LABELS[r.status],
  message: r.message,
  admin_note: r.adminNote,
  crane: r.crane ? {
    id: r.crane.id,
    crane_code: r.crane.craneCode,
    registration_number: r.crane.registrationNumber,
    name: [r.crane.capacityInfo?.dropdownName, r.crane.craneTypeInfo?.dropdownName].filter(Boolean).join(' ') || r.crane.craneCode
  } : null,
  owner: person(r.owner),
  new_owner: person(r.newOwner),
  created_at: r.createdAt,
  reviewed_at: r.reviewedAt
});

/** Jobs that are not finished yet: the crane cannot be deleted or moved while one exists */
const openJobs = (craneId, transaction) => Booking.count({ where: { craneId, status: { [Op.in]: BUSY_STATUSES } }, transaction });

class CraneChangeService {
  /** "Change owner": the owner types the new owner's mobile number and sees who it is */
  async findNewOwner(ownerId, mobile) {
    const number = String(mobile || '').replace(/\D/g, '').slice(-10);
    if (number.length !== 10) throw new ServiceError('Enter the 10 digit mobile number of the new owner.');
    const found = await User.findOne({
      where: { mobileNumber: number, roleId: OWNER_ROLE_ID, isDeleted: 0, isActive: 0 },
      attributes: personAttrs
    });
    if (!found) throw new ServiceError('No crane owner is registered with this number. Ask them to sign up as an owner first.', 404);
    if (found.id === ownerId) throw new ServiceError('This is your own number.');
    return person(found);
  }

  async create(ownerId, body = {}) {
    const type = String(body.type || '');
    if (!TYPES[type]) throw new ServiceError('type must be delete, transfer or other.');
    const craneId = String(body.crane_id || '');
    const crane = UUID_RE.test(craneId) ? await Crane.findOne({ where: { id: craneId, ownerId }, attributes: ['id'] }) : null;
    if (!crane) throw new ServiceError('Crane not found.', 404);
    if (await CraneChangeRequest.count({ where: { craneId, status: 0 } })) {
      throw new ServiceError('A request for this crane is already waiting for review.', 409);
    }
    const message = String(body.message || '').trim().slice(0, 1000) || null;
    if (type === 'other' && (!message || message.length < 5)) throw new ServiceError('Please describe what you need.');
    const newOwnerId = type === 'transfer' ? (await this.findNewOwner(ownerId, body.new_owner_mobile)).id : null;
    if (type !== 'other' && await openJobs(craneId)) {
      throw new ServiceError('This crane has a job that is not finished yet. Complete or cancel it first.', 409);
    }

    const made = await CraneChangeRequest.create({ craneId, ownerId, type, newOwnerId, message });
    return {
      ...format(await CraneChangeRequest.findByPk(made.id, { include })),
      popup_message: `Your request has been sent. Our team will review it in ${REVIEW_TIME}.`
    };
  }

  async listMine(ownerId, craneId = null) {
    const where = { ownerId };
    if (craneId && UUID_RE.test(craneId)) where.craneId = craneId;
    const rows = await CraneChangeRequest.findAll({ where, include, order: [['createdAt', 'DESC']], limit: 50 });
    return rows.map(format);
  }

  async adminList(body = {}) {
    const where = {};
    if (body.status !== undefined && body.status !== '' && body.status !== null) where.status = Number(body.status);
    const rows = await CraneChangeRequest.findAll({ where, include, order: [['status', 'ASC'], ['createdAt', 'ASC']], limit: 200 });
    return { items: rows.map(format), waiting: await CraneChangeRequest.count({ where: { status: 0 } }) };
  }

  async review(adminId, body = {}) {
    const action = String(body.action || '');
    if (!['approve', 'reject'].includes(action)) throw new ServiceError('action must be approve or reject.');
    const note = String(body.note || '').trim().slice(0, 500) || null;
    if (action === 'reject' && !note) throw new ServiceError('Write the reason for rejecting.');
    const id = String(body.id || '');
    if (!UUID_RE.test(id)) throw new ServiceError('Request not found.', 404);

    await sequelize.transaction(async (transaction) => {
      const request = await CraneChangeRequest.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
      if (!request) throw new ServiceError('Request not found.', 404);
      if (request.status !== 0) throw new ServiceError('This request was already reviewed.', 409);

      if (action === 'approve' && request.type !== 'other') {
        const crane = await Crane.findOne({ where: { id: request.craneId, ownerId: request.ownerId }, transaction });
        if (!crane) throw new ServiceError('This crane no longer belongs to the owner who asked.', 409);
        if (await openJobs(crane.id, transaction)) throw new ServiceError('This crane has a job that is not finished yet.', 409);
        if (request.type === 'delete') {
          // approval 3 = deleted: never matched to a customer again
          await crane.update({ deletedAt: new Date(), approvalStatus: 3, availabilityStatus: 1, isActive: 1, operatorId: null }, { transaction });
        } else {
          const next = request.newOwnerId
            ? await User.findOne({ where: { id: request.newOwnerId, roleId: OWNER_ROLE_ID, isDeleted: 0 }, attributes: ['id'], transaction })
            : null;
          if (!next) throw new ServiceError('The new owner account no longer exists.', 409);
          // the operator works for the old owner, so the new owner assigns their own
          await crane.update({ ownerId: next.id, operatorId: null }, { transaction });
        }
      }

      await request.update({ status: action === 'approve' ? 1 : 2, adminNote: note, reviewedBy: adminId, reviewedAt: new Date() }, { transaction });
    });

    const done = format(await CraneChangeRequest.findByPk(id, { include }));
    await this.tell(done, action, note);
    return done;
  }

  /** Notices to the owner(s); a failure here never undoes the admin's decision */
  async tell(request, action, note) {
    try {
      const { notificationService } = require('./notification.service');
      const name = request.crane ? `${request.crane.name} (${request.crane.registration_number})` : 'your crane';
      const data = { crane_id: request.crane?.id };
      await notificationService.notify(request.owner.id, {
        type: 'crane_change_request',
        title: action === 'approve' ? 'Your request was approved' : 'Your request was rejected',
        body: `${request.type_label}: ${name}.${note ? ` ${note}` : ''}`,
        data
      });
      if (action === 'approve' && request.type === 'transfer' && request.new_owner) {
        await notificationService.notify(request.new_owner.id, {
          type: 'crane_change_request', title: 'A crane was added to your account', body: `${name} is now yours. Assign an operator to it.`, data
        });
      }
    } catch (error) {
      console.warn(`[CraneChange] could not notify: ${error.message}`);
    }
  }
}

module.exports = { craneChangeService: new CraneChangeService() };
