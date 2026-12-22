const { Op } = require('sequelize');
const {
  sequelize, Crane, CranePhoto, CraneDocument, StaticDropdown, User
} = require('../models');
const { DROPDOWN_TYPES } = require('../constants/dropdownTypes');
const { BOOKING_CONFIG } = require('../constants/booking');
const hourPricing = require('./hourPricing');
const { generateUniqueMemberId } = require('../utils/memberIdGenerator');
const {
  CRANE_APPROVAL_STATUS,
  CRANE_APPROVAL_LABELS,
  CRANE_REVIEW_HOURS_MIN,
  CRANE_REVIEW_HOURS_MAX
} = require('../constants/roles');

const OPERATOR_ROLE_ID = 2;
const { capacityIdForTons, minimumRateFor, byTons } = require('./capacity');
const { cleanCategories, categoryNames, namedCategories } = require('./operatorCategories');
const OPERATOR_ATTRS = ['id', 'memberId', 'fullName', 'mobileNumber', 'countryCode', 'userEmail', 'profileImage', 'ownerId', 'isMobileVerified', 'isOnline', 'monthlySalary', 'salaryType', 'dailyWage', 'batta', 'operatorCategories'];

class ServiceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

const dropdownAttrs = ['id', 'dropdownName'];

const craneIncludes = [
  { model: StaticDropdown, as: 'craneTypeInfo', attributes: dropdownAttrs },
  { model: StaticDropdown, as: 'capacityInfo', attributes: dropdownAttrs },
  { model: StaticDropdown, as: 'fuelTypeInfo', attributes: dropdownAttrs },
  { model: User, as: 'operator', attributes: ['id', 'memberId', 'fullName', 'mobileNumber', 'countryCode', 'profileImage', 'isOnline'] },
  { model: User, as: 'owner', attributes: ['id', 'memberId', 'fullName', 'companyName', 'mobileNumber', 'countryCode'] },
  { model: CranePhoto, as: 'photos', attributes: ['id', 'photoUrl', 'sortOrder'] },
  {
    model: CraneDocument,
    as: 'documents',
    attributes: ['id', 'documentType', 'fileUrl', 'expiryDate'],
    include: [{ model: StaticDropdown, as: 'documentTypeInfo', attributes: dropdownAttrs }]
  }
];

const reviewMessage = (crane) => {
  switch (crane.approvalStatus) {
    case CRANE_APPROVAL_STATUS.VERIFIED:
      return 'Your crane has been verified and is now live for bookings.';
    case CRANE_APPROVAL_STATUS.REJECTED:
      return crane.rejectionReason
        ? `Your crane was rejected: ${crane.rejectionReason}`
        : 'Your crane was rejected. Please update the details and resubmit.';
    default:
      return `Your crane is under review. We have received your crane details and our team is verifying the information. Approval usually takes ${CRANE_REVIEW_HOURS_MIN} to ${CRANE_REVIEW_HOURS_MAX} hours. You will be notified once it is approved.`;
  }
};

const isoDate = (d) => (d ? new Date(d).toISOString() : null);

/** Indian vehicle number such as KA01AB1234 or TS09EA1234 (spaces and dashes allowed); the newer BH series too (22BH1234AA) */
const assertVehicleNumber = (value) => {
  const v = String(value).replace(/[\s-]/g, '');
  if (!/^([A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{1,4}|[0-9]{2}BH[0-9]{4}[A-Z]{1,2})$/.test(v)) {
    throw new ServiceError('Enter a valid vehicle registration number, for example KA01AB1234.');
  }
};

const formatCrane = (crane) => {
  const c = crane.toJSON ? crane.toJSON() : crane;
  const submitted = new Date(c.submittedAt);
  const underReview = c.approvalStatus === CRANE_APPROVAL_STATUS.UNDER_REVIEW;
  const photos = [...(c.photos || [])].sort((a, b) => a.sortOrder - b.sortOrder);

  return {
    id: c.id,
    crane_code: c.craneCode,
    crane_type: c.craneType,
    crane_type_name: c.craneTypeInfo ? c.craneTypeInfo.dropdownName : null,
    capacity: c.capacity,
    capacity_name: c.capacityInfo ? c.capacityInfo.dropdownName : null,
    fuel_type: c.fuelType,
    fuel_type_name: c.fuelTypeInfo ? c.fuelTypeInfo.dropdownName : null,
    model_name: c.modelName,
    registration_number: c.registrationNumber,
    location: c.location,
    description: c.description || null,
    latitude: c.latitude !== null && c.latitude !== undefined ? Number(c.latitude) : null,
    longitude: c.longitude !== null && c.longitude !== undefined ? Number(c.longitude) : null,
    hourly_rate: Number(c.hourlyRate),
    minimum_hours: c.minimumHours,
    hour_discounts: c.hourDiscounts || [],
    hour_prices: hourPricing.priceTable(c.hourlyRate, c.hourDiscounts, c.minimumHours),
    availability_status: c.availabilityStatus,
    availability_label: c.availabilityStatus === 0 ? 'Available' : 'Not Available',
    approval_status: c.approvalStatus,
    approval_label: CRANE_APPROVAL_LABELS[c.approvalStatus],
    rejection_reason: c.rejectionReason || null,
    status_message: reviewMessage(c),
    submitted_at: isoDate(c.submittedAt),
    expected_review_by: underReview
      ? isoDate(new Date(submitted.getTime() + CRANE_REVIEW_HOURS_MAX * 3600 * 1000))
      : null,
    reviewed_at: isoDate(c.reviewedAt),
    primary_photo: photos.length ? photos[0].photoUrl : null,
    photos: photos.map((p) => ({ id: p.id, photo_url: p.photoUrl })),
    documents: (c.documents || []).map((d) => ({
      id: d.id,
      document_type: d.documentType,
      document_type_name: d.documentTypeInfo ? d.documentTypeInfo.dropdownName : null,
      file_url: d.fileUrl,
      expiry_date: d.expiryDate || null
    })),
    operator: c.operator ? {
      id: c.operator.id,
      member_id: c.operator.memberId,
      full_name: c.operator.fullName,
      mobile_number: c.operator.mobileNumber,
      country_code: c.operator.countryCode,
      profile_image: c.operator.profileImage
    } : null,
    owner: c.owner ? {
      id: c.owner.id,
      member_id: c.owner.memberId,
      full_name: c.owner.fullName,
      company_name: c.owner.companyName,
      mobile_number: c.owner.mobileNumber,
      country_code: c.owner.countryCode
    } : null,
    created_at: isoDate(c.createdAt),
    updated_at: isoDate(c.updatedAt)
  };
};

const toInt = (value) => {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
};

async function assertDropdown(id, type, label, { required = true } = {}) {
  if (id === null || id === undefined) {
    if (required) throw new ServiceError(`${label} is required.`);
    return;
  }
  if (Number.isNaN(id)) throw new ServiceError(`${label} must be a valid dropdown id.`);
  const row = await StaticDropdown.findOne({
    where: { id, dropdownType: type, dropdownTypeStatus: 0 },
    attributes: ['id']
  });
  if (!row) throw new ServiceError(`${label} is not a valid option.`);
}

async function assertOperator(operatorId, ownerId) {
  if (!operatorId) return;
  // An owner can assign their own operators or independently registered ones
  const operator = await User.findOne({
    where: {
      id: operatorId,
      roleId: OPERATOR_ROLE_ID,
      isDeleted: 0,
      isActive: 0,
      ownerId: { [Op.or]: [ownerId, null] }
    },
    attributes: ['id', 'isMobileVerified']
  });
  if (!operator) throw new ServiceError('Assigned operator is not a valid operator.');
  // an operator the owner added must first verify the OTP sent to their mobile
  if (operator.isMobileVerified !== 0) throw new ServiceError('This operator has not verified their mobile number yet. Enter the OTP sent to them first.', 409);
}

async function normalizeDocuments(documents) {
  if (!Array.isArray(documents) || documents.length === 0) {
    throw new ServiceError('At least one document is required.');
  }
  const seen = new Set();
  const out = [];
  for (const doc of documents) {
    const documentType = toInt(doc && doc.document_type);
    await assertDropdown(documentType, DROPDOWN_TYPES.CRANE_DOCUMENT_TYPE, 'document_type');
    if (seen.has(documentType)) throw new ServiceError('Each document_type can only be added once.');
    seen.add(documentType);
    if (!doc.file_url || typeof doc.file_url !== 'string') {
      throw new ServiceError('file_url is required for every document.');
    }
    if (doc.expiry_date && Number.isNaN(Date.parse(doc.expiry_date))) {
      throw new ServiceError('expiry_date must be a valid date (YYYY-MM-DD).');
    }
    out.push({ documentType, fileUrl: doc.file_url, expiryDate: doc.expiry_date || null });
  }
  return out;
}

/** latitude / longitude are needed so customers within 20 km can find the crane */
function parseCoordinates(input, required) {
  const hasLat = input.latitude !== undefined && input.latitude !== null && input.latitude !== '';
  const hasLng = input.longitude !== undefined && input.longitude !== null && input.longitude !== '';
  if (!hasLat && !hasLng && !required) return { latitude: null, longitude: null };
  if (!hasLat || !hasLng) throw new ServiceError('latitude and longitude are required so customers near you can find this crane.');
  const latitude = Number(input.latitude);
  const longitude = Number(input.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new ServiceError('latitude or longitude is not valid.');
  }
  return { latitude, longitude };
}

function normalizePhotos(photos) {
  if (!Array.isArray(photos) || photos.length === 0) {
    throw new ServiceError('At least one photo is required.');
  }
  if (photos.some((p) => !p || typeof p !== 'string')) {
    throw new ServiceError('photos must be an array of file urls.');
  }
  return photos;
}

async function nextCraneCode(transaction) {
  const [rows] = await sequelize.query(
    "SELECT COALESCE(MAX(CAST(SUBSTRING(crane_code FROM 4) AS INTEGER)), 0) AS max FROM cranes WHERE crane_code ~ '^CRN[0-9]+$'",
    { transaction }
  );
  return `CRN${String(Number(rows[0].max) + 1).padStart(3, '0')}`;
}

const loadCrane = (id, where = {}) =>
  Crane.findOne({ where: { id, ...where }, include: craneIncludes });

const RESET_TO_REVIEW = () => ({
  approvalStatus: CRANE_APPROVAL_STATUS.UNDER_REVIEW,
  rejectionReason: null,
  submittedAt: new Date(),
  reviewedAt: null,
  reviewedBy: null
});

/** Owners set their own rate, but never below the Cranezo minimum per hour for that crane type + capacity */
async function assertMinimumRate(craneType, capacity, rate) {
  const minimum = await minimumRateFor(craneType, capacity);
  if (minimum && Number(rate) < minimum) {
    throw new ServiceError(`The hourly rate cannot be less than ₹${minimum} (Cranezo minimum for this crane).`);
  }
}

/** The owner's longer-booking discounts, checked against the rate, minimum hours and the Cranezo minimum */
async function checkedDiscounts(input, { craneType, capacity, hourlyRate, minimumHours }) {
  return hourPricing.cleanDiscounts(
    input,
    { hourlyRate, minimumHours, minHourlyRate: await minimumRateFor(craneType, capacity) },
    (message) => new ServiceError(message)
  );
}

/** "50 Ton Mobile Crane" (or the crane code when the details are missing) */
const craneName = (v) => [v.capacity_name, v.crane_type_name].filter(Boolean).join(' ') || v.crane_code || 'Your crane';

/** Optional crane documents (lower case names): the owner may add them, but a crane can be submitted without them */
const OPTIONAL_DOCUMENTS = ['fitness certificate', 'form 38', 'pollution certificate'];

class CraneService {
  /**
   * Dropdowns + operators the Add Crane form needs.
   * Pass `type` (6 crane type, 7 capacity, 8 fuel type, 9 document type) to get one list only.
   */
  async getFormOptions(ownerId, type = null) {
    const types = {
      [DROPDOWN_TYPES.CRANE_TYPE]: 'crane_types',
      [DROPDOWN_TYPES.CRANE_CAPACITY]: 'capacities',
      [DROPDOWN_TYPES.FUEL_TYPE]: 'fuel_types',
      [DROPDOWN_TYPES.CRANE_DOCUMENT_TYPE]: 'document_types',
      [DROPDOWN_TYPES.OPERATOR_CATEGORY]: 'operator_categories'
    };
    const wanted = toInt(type);
    if (wanted !== null && !types[wanted]) {
      throw new ServiceError('type must be one of 6 (crane type), 7 (capacity), 8 (fuel type), 9 (document type), 16 (operator vehicles).');
    }

    const rows = await StaticDropdown.findAll({
      where: {
        dropdownType: { [Op.in]: wanted !== null ? [wanted] : Object.keys(types).map(Number) },
        dropdownTypeStatus: 0
      },
      order: [['id', 'ASC']]
    });
    // crane documents the owner does not have to upload to submit a crane (they can add them any time)
    const pick = (t) => rows
      .filter((r) => r.dropdownType === t)
      .map((r) => ({
        id: r.id,
        name: r.dropdownName,
        description: r.dropdownDescription,
        ...(t === DROPDOWN_TYPES.CRANE_DOCUMENT_TYPE ? { required: !OPTIONAL_DOCUMENTS.includes(String(r.dropdownName).toLowerCase()) } : {})
      }));

    if (wanted !== null) return wanted === DROPDOWN_TYPES.CRANE_CAPACITY ? pick(wanted).sort(byTons('name')) : pick(wanted);

    return {
      crane_types: pick(DROPDOWN_TYPES.CRANE_TYPE),
      capacities: pick(DROPDOWN_TYPES.CRANE_CAPACITY).sort(byTons('name')),
      fuel_types: pick(DROPDOWN_TYPES.FUEL_TYPE),
      document_types: pick(DROPDOWN_TYPES.CRANE_DOCUMENT_TYPE),
      operators: await this.listOperators(ownerId),
      operator_categories: pick(DROPDOWN_TYPES.OPERATOR_CATEGORY),
      availability_options: [
        { id: 0, name: 'Available' },
        { id: 1, name: 'Not Available' }
      ]
    };
  }

  /**
   * The operators in the owner's team (added by the owner, or joined with their operator ID).
   * Admins (ownerId null) see every operator.
   */
  operatorWhere(ownerId, search) {
    const where = { roleId: OPERATOR_ROLE_ID, isDeleted: 0, isActive: 0 };
    // only this owner's own operators; an operator outside the team is added with the operator ID
    if (ownerId) where.ownerId = ownerId;
    if (search && String(search).trim()) {
      const term = `%${String(search).trim()}%`;
      where[Op.and] = [{
        [Op.or]: [
          { fullName: { [Op.iLike]: term } },
          { mobileNumber: { [Op.iLike]: term } },
          { memberId: { [Op.iLike]: term } }
        ]
      }];
    }

    return where;
  }

  formatOperator(o, names = new Map()) {
    return {
      // the vehicles this operator can drive
      categories: namedCategories(o.operatorCategories, names),
      id: o.id,
      member_id: o.memberId,
      full_name: o.fullName,
      mobile_number: o.mobileNumber,
      country_code: o.countryCode,
      user_email: o.userEmail,
      profile_image: o.profileImage,
      owner_id: o.ownerId,
      source: o.ownerId ? 'owner_added' : 'registered',
      is_mobile_verified: o.isMobileVerified === 0,
      // the operator's Online / Offline button; an offline operator cannot be given a job
      is_online: o.isOnline === true,
      // how the owner pays this operator: monthly, daily or per_job (the commission chosen with each job)
      salary_type: o.salaryType || 'monthly',
      // the monthly wage the owner pays this operator (0 = paid per job)
      monthly_salary: Number(o.monthlySalary || 0),
      daily_wage: Number(o.dailyWage || 0),
      // the daily allowance (batta) on top, for site days
      batta: Number(o.batta || 0)
    };
  }

  /** Every operator the owner can use (Add Crane form dropdown, not paginated) */
  async listOperators(ownerId = null, { search } = {}) {
    const operators = await User.findAll({
      where: this.operatorWhere(ownerId, search),
      attributes: OPERATOR_ATTRS,
      order: [['fullName', 'ASC']]
    });
    const names = await categoryNames();
    return operators.map((o) => this.formatOperator(o, names));
  }

  /** Operators list API with min/max range */
  async listOperatorsRange(ownerId, { search, offset = 0, limit = 10 } = {}) {
    const { rows, count } = await User.findAndCountAll({
      where: this.operatorWhere(ownerId, search),
      attributes: OPERATOR_ATTRS,
      limit,
      offset,
      order: [['fullName', 'ASC'], ['id', 'ASC']]
    });
    const names = await categoryNames();
    return { items: rows.map((o) => this.formatOperator(o, names)), total: count };
  }

  /**
   * Owner adds an operator directly (stored in users, role 2, owner_id = owner).
   * The operator can later sign in with the normal OTP flow using this mobile number.
   */
  cleanSalary(value) {
    if (value === undefined || value === null || value === '') return 0;
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 1000000) throw new ServiceError('monthly_salary must be between 0 and 1000000.');
    return Math.round(n * 100) / 100;
  }

  /** The owner sets (or changes) the monthly wage of an operator in their team */
  async setOperatorSalary(ownerId, body = {}) {
    const operator = await User.findOne({ where: { id: String(body.operator_id || ''), roleId: OPERATOR_ROLE_ID, ownerId, isDeleted: 0 }, attributes: OPERATOR_ATTRS });
    if (!operator) throw new ServiceError('This operator is not in your team.', 404);
    // the pay terms: monthly, daily or per job, with an optional daily allowance (batta)
    const terms = require('./operatorTeam.service').cleanTerms(body);
    await operator.update(terms);
    return this.formatOperator(operator, await categoryNames());
  }

  async createOperator(ownerId, body) {
    // An operator who registered on their own is no longer added straight away: the owner sends a request (with the pay terms)
    // and the operator accepts. See operatorTeam.service. The old direct-add code stays below, switched off.
    if (body.operator_id) {
      return require('./operatorTeam.service').operatorTeamService.invite(ownerId, body);
    }
    // eslint-disable-next-line no-constant-condition
    if (false && body.operator_id) {
      const memberId = String(body.operator_id).trim().toUpperCase();
      const found = await User.findOne({ where: { memberId, roleId: OPERATOR_ROLE_ID, isDeleted: 0 }, attributes: [...OPERATOR_ATTRS, 'isActive'] });
      if (!found) throw new ServiceError('No operator found with this operator ID.', 404);
      if (found.isActive !== 0) throw new ServiceError('This operator is blocked.', 409);
      if (found.ownerId && found.ownerId !== ownerId) throw new ServiceError('This operator already works with another owner.', 409);
      if (!found.ownerId) await found.update({ ownerId });
      return this.formatOperator(found);
    }
    const fullName = String(body.full_name || '').trim();
    const mobile = String(body.mobile_number || body.phone_number || '').trim();
    const countryCode = String(body.country_code || '+91').trim();
    if (!fullName) throw new ServiceError('full_name is required.');
    if (!mobile) throw new ServiceError('mobile_number is required.');
    if (!/^\d{6,15}$/.test(mobile)) throw new ServiceError('mobile_number must be 6 to 15 digits.');
    if (body.user_email && !/\S+@\S+\.\S+/.test(body.user_email)) throw new ServiceError('user_email is invalid.');

    // one phone number can be an owner, an operator and a customer: only another operator account blocks it
    const existing = await User.findOne({ where: { mobileNumber: mobile, countryCode, roleId: OPERATOR_ROLE_ID }, attributes: ['id'] });
    if (existing) throw new ServiceError('An operator with this mobile number already exists.', 409);

    const operatorCategories = await cleanCategories(body.operator_categories, (m) => { throw new ServiceError(m); });
    // the pay terms are checked before anything is sent or saved
    const terms = require('./operatorTeam.service').cleanTerms(body);
    // An OTP goes to the operator's mobile first. The operator stays "not verified" (no jobs, no crane) until the
    // code is entered: POST owner/operators/verify-otp. See operatorTeam.service.
    const { otpService } = require('./otp.service');
    await otpService.send(countryCode, mobile);

    const operator = await User.create({
      countryCode,
      mobileNumber: mobile,
      fullName,
      userEmail: body.user_email || null,
      profileImage: body.profile_image || null,
      roleId: OPERATOR_ROLE_ID,
      memberId: await generateUniqueMemberId(OPERATOR_ROLE_ID, User),
      ownerId,
      operatorCategories,
      ...terms,
      isMobileVerified: 1,
      isActive: 0,
      isDeleted: 0
    });

    const made = (await this.listOperators(ownerId, { search: mobile })).find((o) => o.id === operator.id);
    // the code itself is returned only for the fixed test code (never for a real SMS code)
    return { ...made, needs_otp: true, otp: otpService.testCode() || undefined };
  }

  async createCrane(ownerId, body) {
    const craneType = toInt(body.crane_type);
    // either a size from the list (capacity) or a typed number of tons (capacity_tons)
    const capacity = body.capacity_tons
      ? await capacityIdForTons(body.capacity_tons, (m) => { throw new ServiceError(m); })
      : toInt(body.capacity);
    const fuelType = toInt(body.fuel_type);
    await assertDropdown(craneType, DROPDOWN_TYPES.CRANE_TYPE, 'crane_type');
    await assertDropdown(capacity, DROPDOWN_TYPES.CRANE_CAPACITY, 'capacity');
    await assertDropdown(fuelType, DROPDOWN_TYPES.FUEL_TYPE, 'fuel_type', { required: false });
    await assertOperator(body.operator_id, ownerId);

    const registrationNumber = String(body.registration_number || '').trim().toUpperCase();
    if (!registrationNumber) throw new ServiceError('registration_number is required.');
    assertVehicleNumber(registrationNumber);
    if (!body.location || !String(body.location).trim()) throw new ServiceError('location is required.');
    const coords = parseCoordinates(body, true);

    const hourlyRate = Number(body.hourly_rate);
    if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) throw new ServiceError('hourly_rate must be greater than 0.');
    await assertMinimumRate(craneType, capacity, hourlyRate);
    const minimumHours = body.minimum_hours === undefined || body.minimum_hours === '' ? 1 : toInt(body.minimum_hours);
    if (!Number.isInteger(minimumHours) || minimumHours < 1 || minimumHours > BOOKING_CONFIG.MAX_HOURS) {
      throw new ServiceError(`Minimum hours must be between 1 and ${BOOKING_CONFIG.MAX_HOURS}.`);
    }

    const hourDiscounts = await checkedDiscounts(body.hour_discounts, { craneType, capacity, hourlyRate, minimumHours });

    const availability = body.availability_status === undefined ? 0 : toInt(body.availability_status);
    if (![0, 1].includes(availability)) throw new ServiceError('availability_status must be 0 (available) or 1 (not available).');

    const photos = normalizePhotos(body.photos);
    const documents = await normalizeDocuments(body.documents);

    const duplicate = await Crane.findOne({ where: { registrationNumber }, attributes: ['id'] });
    if (duplicate) throw new ServiceError('A crane with this registration number already exists.', 409);

    // Retry if two owners race for the same crane_code
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const craneId = await sequelize.transaction(async (transaction) => {
          const crane = await Crane.create({
            craneCode: await nextCraneCode(transaction),
            ownerId,
            craneType,
            capacity,
            fuelType,
            modelName: body.model_name || null,
            registrationNumber,
            location: String(body.location).trim(),
            latitude: coords.latitude,
            longitude: coords.longitude,
            description: body.description ? String(body.description).trim() : null,
            hourlyRate,
            minimumHours,
            hourDiscounts,
            operatorId: body.operator_id || null,
            availabilityStatus: availability
          }, { transaction });

          await CranePhoto.bulkCreate(
            photos.map((photoUrl, sortOrder) => ({ craneId: crane.id, photoUrl, sortOrder })),
            { transaction }
          );
          await CraneDocument.bulkCreate(
            documents.map((d) => ({ ...d, craneId: crane.id })),
            { transaction }
          );
          return crane.id;
        });
        return formatCrane(await loadCrane(craneId));
      } catch (error) {
        const isCodeClash = error.name === 'SequelizeUniqueConstraintError'
          && error.errors.some((e) => e.path === 'crane_code');
        if (!isCodeClash || attempt === 2) throw error;
      }
    }
  }

  /** Cranes assigned to an operator; pass craneId for one (404 when it is not theirs) */
  async listOperatorCranes(operatorId, craneId = null) {
    const where = { operatorId };
    if (craneId) where.id = craneId;
    const cranes = await Crane.findAll({ where, include: craneIncludes, order: [['createdAt', 'DESC']] });
    if (craneId && !cranes.length) throw new ServiceError('Crane not found.', 404);
    return cranes.map(formatCrane);
  }

  async listOwnerCranes(ownerId = null, { offset = 0, limit = 10 } = {}) {
    const where = {};
    if (ownerId) where.ownerId = ownerId;

    const { rows, count } = await Crane.findAndCountAll({
      where,
      include: craneIncludes,
      distinct: true,
      limit,
      offset,
      order: [['createdAt', 'DESC'], ['id', 'ASC']]
    });
    const items = rows.map(formatCrane);
    // an owner whose subscription expired can still see the cranes, but they are inactive and hidden from customers
    if (ownerId && items.length) {
      const blocked = await require('./subscription.service').subscriptionService.blockedOwnerIds([ownerId]);
      if (blocked.has(ownerId)) {
        items.forEach((c) => {
          c.subscription_inactive = true;
          c.availability_label = 'Inactive - subscription expired';
          c.status_message = 'Renew your subscription to show this crane to customers again.';
        });
      }
    }
    return { items, total: count };
  }

  /** ownerId = null means admin access (any crane) */
  async getCraneById(id, ownerId = null) {
    const crane = await loadCrane(id, ownerId ? { ownerId } : {});
    if (!crane) throw new ServiceError('Crane not found.', 404);
    return formatCrane(crane);
  }

  async updateCrane(ownerId, id, body) {
    const crane = await Crane.findOne({ where: { id, ownerId } });
    if (!crane) throw new ServiceError('Crane not found.', 404);

    const updates = {};
    if (body.crane_type !== undefined) {
      const v = toInt(body.crane_type);
      await assertDropdown(v, DROPDOWN_TYPES.CRANE_TYPE, 'crane_type');
      updates.craneType = v;
    }
    if (body.capacity !== undefined || body.capacity_tons) {
      const v = body.capacity_tons
        ? await capacityIdForTons(body.capacity_tons, (m) => { throw new ServiceError(m); })
        : toInt(body.capacity);
      await assertDropdown(v, DROPDOWN_TYPES.CRANE_CAPACITY, 'capacity');
      updates.capacity = v;
    }
    if (body.fuel_type !== undefined) {
      const v = toInt(body.fuel_type);
      await assertDropdown(v, DROPDOWN_TYPES.FUEL_TYPE, 'fuel_type', { required: false });
      updates.fuelType = v;
    }
    if (body.model_name !== undefined) updates.modelName = body.model_name || null;
    if (body.registration_number !== undefined) {
      const reg = String(body.registration_number).trim().toUpperCase();
      if (!reg) throw new ServiceError('registration_number cannot be empty.');
      assertVehicleNumber(reg);
      const clash = await Crane.findOne({ where: { registrationNumber: reg, id: { [Op.ne]: id } }, attributes: ['id'] });
      if (clash) throw new ServiceError('A crane with this registration number already exists.', 409);
      updates.registrationNumber = reg;
    }
    if (body.location !== undefined) {
      if (!String(body.location).trim()) throw new ServiceError('location cannot be empty.');
      updates.location = String(body.location).trim();
    }
    if (body.latitude !== undefined || body.longitude !== undefined) {
      const coords = parseCoordinates({ latitude: body.latitude ?? crane.latitude, longitude: body.longitude ?? crane.longitude }, true);
      updates.latitude = coords.latitude;
      updates.longitude = coords.longitude;
    }
    if (body.description !== undefined) updates.description = body.description ? String(body.description).trim() : null;
    if (body.hourly_rate !== undefined) {
      const rate = Number(body.hourly_rate);
      if (!Number.isFinite(rate) || rate <= 0) throw new ServiceError('hourly_rate must be greater than 0.');
      updates.hourlyRate = rate;
    }
    // the rate can never be below the Cranezo minimum for this crane type + capacity
    if (body.hourly_rate !== undefined || updates.craneType !== undefined || updates.capacity !== undefined) {
      await assertMinimumRate(
        updates.craneType !== undefined ? updates.craneType : crane.craneType,
        updates.capacity !== undefined ? updates.capacity : crane.capacity,
        updates.hourlyRate !== undefined ? updates.hourlyRate : Number(crane.hourlyRate)
      );
    }
    if (body.minimum_hours !== undefined) {
      const hrs = toInt(body.minimum_hours);
      if (!Number.isInteger(hrs) || hrs < 1 || hrs > BOOKING_CONFIG.MAX_HOURS) {
        throw new ServiceError(`Minimum hours must be between 1 and ${BOOKING_CONFIG.MAX_HOURS}.`);
      }
      updates.minimumHours = hrs;
    }
    // a new rate or minimum can make old discounts invalid, so they are checked again whenever any of these change
    if (body.hour_discounts !== undefined || body.hourly_rate !== undefined || body.minimum_hours !== undefined
      || updates.craneType !== undefined || updates.capacity !== undefined) {
      const pick = (key) => (updates[key] !== undefined ? updates[key] : crane[key]);
      const discounts = await checkedDiscounts(body.hour_discounts !== undefined ? body.hour_discounts : crane.hourDiscounts, {
        craneType: pick('craneType'),
        capacity: pick('capacity'),
        hourlyRate: Number(pick('hourlyRate')),
        minimumHours: pick('minimumHours')
      });
      if (body.hour_discounts !== undefined) updates.hourDiscounts = discounts;
    }
    if (body.operator_id !== undefined) {
      await assertOperator(body.operator_id, ownerId);
      updates.operatorId = body.operator_id || null;
    }
    if (body.availability_status !== undefined) {
      const v = toInt(body.availability_status);
      if (![0, 1].includes(v)) throw new ServiceError('availability_status must be 0 or 1.');
      updates.availabilityStatus = v;
    }

    const photos = body.photos !== undefined ? normalizePhotos(body.photos) : null;
    const documents = body.documents !== undefined ? await normalizeDocuments(body.documents) : null;

    // Fixing a rejected crane, or changing ANYTHING on an approved one (details, rate, photos, documents), goes back to
    // the admin for review. Only the day-to-day switches (availability, assigned operator) do not.
    const operational = ['availabilityStatus', 'operatorId'];
    // lists are compared by content (the database may return their keys in another order)
    const text = (v) => (Array.isArray(v) ? v.map((t) => `${t.hours}:${t.type}:${Number(t.value)}`).join() : String(v));
    const changed = Object.keys(updates).filter((k) => !operational.includes(k) && text(updates[k]) !== text(crane[k]));
    const needsReview = crane.approvalStatus === CRANE_APPROVAL_STATUS.REJECTED
      || changed.length > 0
      || photos !== null
      || documents !== null;
    if (needsReview) Object.assign(updates, RESET_TO_REVIEW());

    await sequelize.transaction(async (transaction) => {
      await crane.update(updates, { transaction });
      if (photos) {
        await CranePhoto.destroy({ where: { craneId: id }, transaction });
        await CranePhoto.bulkCreate(photos.map((photoUrl, sortOrder) => ({ craneId: id, photoUrl, sortOrder })), { transaction });
      }
      if (documents) {
        await CraneDocument.destroy({ where: { craneId: id }, transaction });
        await CraneDocument.bulkCreate(documents.map((d) => ({ ...d, craneId: id })), { transaction });
      }
    });

    return formatCrane(await loadCrane(id));
  }

  /** "Upload Document" screen: add / replace documents without touching the rest */
  async saveDocuments(ownerId, id, documents) {
    const crane = await Crane.findOne({ where: { id, ownerId }, attributes: ['id'] });
    if (!crane) throw new ServiceError('Crane not found.', 404);
    const docs = await normalizeDocuments(documents);

    await sequelize.transaction(async (transaction) => {
      for (const d of docs) {
        const existing = await CraneDocument.findOne({ where: { craneId: id, documentType: d.documentType }, transaction });
        if (existing) await existing.update({ fileUrl: d.fileUrl, expiryDate: d.expiryDate }, { transaction });
        else await CraneDocument.create({ ...d, craneId: id }, { transaction });
      }
      await Crane.update(RESET_TO_REVIEW(), { where: { id }, transaction });
    });

    return formatCrane(await loadCrane(id));
  }

  // ---------------- Admin ----------------

  async listAllCranes(query = {}, { offset = 0, limit = 10 } = {}) {
    const where = {};
    const status = toInt(query.approval_status);
    if (status !== null && !Number.isNaN(status)) where.approvalStatus = status;
    if (query.search) {
      const term = `%${String(query.search).trim()}%`;
      where[Op.or] = [
        { craneCode: { [Op.iLike]: term } },
        { registrationNumber: { [Op.iLike]: term } },
        { location: { [Op.iLike]: term } }
      ];
    }

    const { rows, count } = await Crane.findAndCountAll({
      where,
      include: craneIncludes,
      distinct: true,
      limit,
      offset,
      // pending first, oldest submission first so nothing breaches the review window
      order: [['approvalStatus', 'ASC'], ['submittedAt', 'ASC']]
    });

    const counts = await Crane.findAll({
      attributes: ['approvalStatus', [sequelize.fn('COUNT', sequelize.col('id')), 'total']],
      group: ['approvalStatus'],
      raw: true
    });
    const summary = { total: 0, available: 0, not_available: 0, under_review: 0, verified: 0, rejected: 0 };
    summary.total = await Crane.count();
    summary.available = await Crane.count({ where: { approvalStatus: CRANE_APPROVAL_STATUS.VERIFIED, availabilityStatus: 0 } });
    summary.not_available = await Crane.count({ where: { approvalStatus: CRANE_APPROVAL_STATUS.VERIFIED, availabilityStatus: 1 } });
    counts.forEach((r) => {
      const key = { 0: 'under_review', 1: 'verified', 2: 'rejected' }[r.approvalStatus];
      if (key) summary[key] = Number(r.total);
    });

    return { items: rows.map(formatCrane), total: count, summary };
  }

  async approveCrane(id, adminId) {
    const crane = await Crane.findByPk(id);
    if (!crane) throw new ServiceError('Crane not found.', 404);
    await crane.update({
      approvalStatus: CRANE_APPROVAL_STATUS.VERIFIED,
      rejectionReason: null,
      reviewedAt: new Date(),
      reviewedBy: adminId
    });
    const view = formatCrane(await loadCrane(id));
    await this.tellOwner(crane, view, {
      type: 'crane_approved',
      title: 'Crane Approved',
      body: `${craneName(view)} is verified. Customers can now find and book it.`
    });
    return view;
  }

  /** Push + in-app notice to the crane's owner; a failure here never undoes the admin's decision */
  async tellOwner(crane, view, { type, title, body }) {
    try {
      const { notificationService } = require('./notification.service');
      await notificationService.notify(crane.ownerId, { type, title, body, data: { crane_id: crane.id, crane_code: view.crane_code } });
    } catch (error) {
      console.warn(`[Crane] could not notify the owner: ${error.message}`);
    }
  }

  async rejectCrane(id, adminId, reason) {
    const trimmed = String(reason || '').trim();
    if (!trimmed) throw new ServiceError('A rejection reason is required.');
    const crane = await Crane.findByPk(id);
    if (!crane) throw new ServiceError('Crane not found.', 404);
    await crane.update({
      approvalStatus: CRANE_APPROVAL_STATUS.REJECTED,
      rejectionReason: trimmed,
      reviewedAt: new Date(),
      reviewedBy: adminId
    });
    const view = formatCrane(await loadCrane(id));
    await this.tellOwner(crane, view, {
      type: 'crane_rejected',
      title: 'Crane Not Approved',
      body: `${craneName(view)} was not approved: ${trimmed}. Edit the crane and submit it again.`
    });
    return view;
  }
}

module.exports = { craneService: new CraneService(), ServiceError };
