'use strict';

/**
 * Bookings still running also get the online payment fee added to their bill. The advance already
 * asked stays as it is, so the fee is collected with the final payment. Completed and paid jobs keep their totals.
 */
// awaiting owner, confirmed, en route, in progress, awaiting payment
const OPEN = 'status IN (0, 1, 5, 6, 8) AND completed_at IS NULL AND final_amount IS NULL AND payment_status <> \'paid\'';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`UPDATE bookings SET gateway_fee_on_top = true WHERE ${OPEN};`);
  },
  down: async (queryInterface) => {
    await queryInterface.sequelize.query(`UPDATE bookings SET gateway_fee_on_top = false WHERE ${OPEN};`);
  }
};
