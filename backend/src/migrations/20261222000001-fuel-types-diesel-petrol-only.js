'use strict';

/** Fuel type list: only Diesel and Petrol. Others are made inactive (cranes already saved with them keep their value). */
module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(
      "UPDATE static_dropdowns SET dropdown_type_status = 1, updated_at = NOW() WHERE dropdown_type = 8 AND dropdown_name IN ('Electric','Hybrid','CNG');"
    );
  },
  down: async (queryInterface) => {
    await queryInterface.sequelize.query(
      "UPDATE static_dropdowns SET dropdown_type_status = 0, updated_at = NOW() WHERE dropdown_type = 8 AND dropdown_name IN ('Electric','Hybrid','CNG');"
    );
  }
};
