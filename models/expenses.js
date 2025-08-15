module.exports = (sequelize, DataTypes) => {
  const Expenses = sequelize.define('Expenses', {
    expenseAmount: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    expenseType: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true
    },
    note: {
      type: DataTypes.STRING,
      allowNull: true
    },
    userId: { 
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'expenses',
    timestamps: true
  });

  // Association
  Expenses.associate = (models) => {
    Expenses.belongsTo(models.Users, {
      foreignKey: 'userId', 
      as: 'user'
    });
  };

  return Expenses;
};