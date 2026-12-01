const { accountDeletionService, DeletionError } = require('../services/accountDeletion.service');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const fail = (res, error) => {
  if (error instanceof DeletionError) return errorResponse(res, error.message, null, error.statusCode);
  console.error('[ACCOUNT] delete failed:', error);
  return errorResponse(res, 'Could not delete the account. Please try again.', null, 500);
};

module.exports = {
  /** The signed-in user deletes their own account */
  deleteMine: async (req, res) => {
    try {
      // an owner's employee, or the Super Admin's view-only token, must never delete the owner
      if (req.staff || req.viewer) return errorResponse(res, 'Only the account holder can delete this account.', null, 403);
      const data = await accountDeletionService.deleteAccount(req.user.id, { confirm: (req.body || {}).confirm });
      return successResponse(res, 'Your account and personal data have been deleted.', data);
    } catch (error) { return fail(res, error); }
  },

  /** Super Admin: delete an account on the person's written request (email or support) */
  deleteByAdmin: async (req, res) => {
    try {
      const body = req.body || {};
      if (!/^[0-9a-f-]{36}$/i.test(String(body.user_id || ''))) return errorResponse(res, 'user_id is required.', null, 400);
      const data = await accountDeletionService.deleteAccount(body.user_id, { confirm: body.confirm });
      return successResponse(res, 'The account and personal data have been deleted.', data);
    } catch (error) { return fail(res, error); }
  }
};
