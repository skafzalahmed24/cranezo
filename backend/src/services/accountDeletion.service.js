const fs = require('fs');
const path = require('path');
const { Op } = require('sequelize');
const {
  sequelize, User, Crane, CranePhoto, CraneDocument, Booking, Notification, OwnerStaff, SupportTicket, SupportMessage
} = require('../models');
const { BUSY_STATUSES } = require('../constants/booking');

/**
 * Account deletion (Google Play "account deletion" rule, DPDP Act right to erasure).
 *
 * One account = one phone number in one role. Deleting it:
 *   - wipes the personal details, ID numbers, uploaded documents and photos, device ids and push token;
 *   - frees the phone number, so the same person can register again later as a brand new user;
 *   - signs the user out everywhere (the row is marked deleted, so every token is refused);
 *   - keeps bookings, payments and settlements, which the law makes us keep for tax and accounting.
 *     They point at an anonymous "Deleted user" record, no longer at a person.
 */
class DeletionError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

const UPLOADS_DIR = path.join(__dirname, '..', 'public', 'uploads');

// a stored file path looks like /public/uploads/<name>; anything else (an https link, empty) is not ours to delete
const removeFile = (url) => {
  try {
    const m = /^\/public\/uploads\/([^/\\]+)$/.exec(String(url || ''));
    if (m) fs.unlinkSync(path.join(UPLOADS_DIR, m[1]));
  } catch (error) {
    // a file that is already gone is fine
  }
};

const USER_FILE_FIELDS = [
  'profileImage', 'operatorLicenseFront', 'operatorLicenseBack', 'voterIdFile', 'aadharCardFile', 'panCardFile', 'otherDocumentFile'
];

class AccountDeletionService {
  /** Jobs that must finish or be cancelled before this account can go */
  async openBookings(user) {
    const col = { 1: 'ownerId', 2: 'operatorId', 3: 'customerId' }[user.roleId];
    if (!col) return 0;
    return Booking.count({ where: { [col]: user.id, status: { [Op.in]: BUSY_STATUSES } } });
  }

  async deleteAccount(userId, { confirm } = {}) {
    if (confirm !== true) throw new DeletionError('Send confirm: true to delete this account. This cannot be undone.');
    const user = await User.findOne({ where: { id: userId, isDeleted: 0 } });
    if (!user) throw new DeletionError('Account not found.', 404);
    if ([1, 2, 3].indexOf(user.roleId) === -1) throw new DeletionError('Only owner, operator and customer accounts can be deleted here.', 403);

    const open = await this.openBookings(user);
    if (open > 0) throw new DeletionError(`You have ${open} booking${open === 1 ? '' : 's'} in progress. Finish or cancel ${open === 1 ? 'it' : 'them'}, then delete your account.`, 409);

    const files = USER_FILE_FIELDS.map((f) => user[f]);
    const cranes = user.roleId === 1 ? await Crane.findAll({ where: { ownerId: user.id }, attributes: ['id'], raw: true }) : [];
    const craneIds = cranes.map((c) => c.id);
    let craneFiles = [];

    await sequelize.transaction(async (t) => {
      if (craneIds.length) {
        const photos = await CranePhoto.findAll({ where: { craneId: craneIds }, transaction: t });
        const docs = await CraneDocument.findAll({ where: { craneId: craneIds }, transaction: t });
        craneFiles = [...photos.map((p) => p.photoUrl), ...docs.map((d) => d.fileUrl)];
        await CranePhoto.destroy({ where: { craneId: craneIds }, transaction: t });
        await CraneDocument.destroy({ where: { craneId: craneIds }, transaction: t });
        // cranes stay on file (past bookings use them) but are closed, off the map and detached from any operator
        await Crane.update({
          isActive: 1, operatorId: null, description: null, latitude: null, longitude: null, currentLatitude: null, currentLongitude: null, location: 'Removed'
        }, { where: { id: craneIds }, transaction: t });
        await OwnerStaff.destroy({ where: { ownerId: user.id }, transaction: t });
        // operators this owner added lose the link; their own accounts stay
        await User.update({ ownerId: null }, { where: { ownerId: user.id }, transaction: t });
      }
      if (user.roleId === 2) await Crane.update({ operatorId: null }, { where: { operatorId: user.id }, transaction: t });

      await Notification.destroy({ where: { userId: user.id }, transaction: t });
      const tickets = await SupportTicket.findAll({ where: { userId: user.id }, attributes: ['id'], raw: true, transaction: t });
      if (tickets.length) {
        await SupportMessage.update(
          { body: '[Deleted by the user]', attachments: null },
          { where: { ticketId: tickets.map((x) => x.id), senderType: 'user' }, transaction: t }
        );
      }

      await user.update({
        fullName: 'Deleted user',
        companyName: null,
        userEmail: null,
        mobileNumber: null,
        mobileOtp: null,
        profileImage: null,
        businessAddress: null,
        city: null,
        state: null,
        pincode: null,
        gstNumber: null,
        aadharNumber: null,
        panNumber: null,
        directorsDetails: null,
        financeHeadDetails: null,
        branchOfficesDetails: null,
        operatorLicenseNumber: null,
        operatorLicenseFront: null,
        operatorLicenseBack: null,
        voterIdFile: null,
        aadharCardFile: null,
        panCardFile: null,
        otherDocumentFile: null,
        pushToken: null,
        pushPlatform: null,
        deviceId: null,
        deviceUniqueId: null,
        deviceDetails: null,
        sessionId: null,
        notificationPreferences: null,
        isOnline: false,
        isActive: 1,
        isDeleted: 1,
        appRemovedAt: new Date()
      }, { transaction: t });
    });

    // files go only after the database change is safely saved
    [...files, ...craneFiles].forEach(removeFile);
    console.warn(`[ACCOUNT] Deleted account ${user.id} (role ${user.roleId})`);
    return { deleted: true };
  }
}

module.exports = { accountDeletionService: new AccountDeletionService(), DeletionError };
