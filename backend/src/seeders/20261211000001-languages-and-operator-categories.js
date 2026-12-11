'use strict';
const { addNewDropdowns } = require('../constants/newDropdowns');

module.exports = {
  up: async (queryInterface) => addNewDropdowns(queryInterface),
  down: async () => {}
};
