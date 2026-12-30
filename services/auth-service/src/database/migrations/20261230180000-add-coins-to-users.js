export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'coins', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down (queryInterface) {
    await queryInterface.removeColumn('users', 'coins');
  }
};
