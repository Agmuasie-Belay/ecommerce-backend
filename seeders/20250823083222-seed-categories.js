'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const rows = [
      { name: 'Electronics', createdAt: now, updatedAt: now },
      { name: 'Clothing',  createdAt: now, updatedAt: now },
      { name: 'Home & Kitchen',  createdAt: now, updatedAt: now },
    ];
    await queryInterface.bulkInsert('Categories', rows, {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Categories', {
      name: ['Electronics', 'Clothing', 'Home & Kitchen']
    }, {});
  },
};
