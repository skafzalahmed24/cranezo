const { craneChangeService } = require('../services/craneChange.service');
const { ServiceError } = require('../services/crane.service');
const { isSuper } = require('../middlewares/adminAccess.middleware');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const run = async (res, message, work, status = 200) => {
  try {
    return successResponse(res, message, await work(), status);
  } catch (error) {
    return errorResponse(res, error.message, null, error instanceof ServiceError ? error.statusCode : 500);
  }
};

// only the super admin may delete a crane or move it to another owner
const superOnly = (req, res) => {
  if (isSuper(req.admin)) return true;
  errorResponse(res, 'Only the Super Admin can review these requests.', null, 403);
  return false;
};

module.exports = {
  findNewOwner: (req, res) => run(res, 'Owner found.', () => craneChangeService.findNewOwner(req.user.id, (req.body || {}).mobile_number)),
  create: (req, res) => run(res, 'Request sent.', () => craneChangeService.create(req.user.id, req.body || {}), 201),
  listMine: (req, res) => run(res, 'Requests retrieved.', () => craneChangeService.listMine(req.user.id, (req.body || {}).crane_id)),
  adminList: (req, res) => superOnly(req, res) && run(res, 'Requests retrieved.', () => craneChangeService.adminList(req.body || {})),
  review: (req, res) => superOnly(req, res) && run(res, 'Request reviewed.', () => craneChangeService.review(req.admin.id, req.body || {}))
};
