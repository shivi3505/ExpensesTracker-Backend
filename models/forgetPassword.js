// const {Sequelize,DataTypes}= require('sequelize');
// const ForgotPassword= require('../utils/expensesDB');
//  const forgotPassword= ForgotPassword.define('forgetpasswords',{
//     id:{
//         type: DataTypes.STRING,
//         primaryKey:true,
//         allowNull:false
//     },
//     isActive:{
//         type: DataTypes.BOOLEAN,
//         allowNull:false
//     }
//  })

//  module.exports= forgotPassword;








 module.exports = (sequelize, DataTypes) => {
  const ForgotPassword= sequelize.define('ForgetPassword',{
    id:{
        type: DataTypes.STRING,
        primaryKey:true,
        allowNull:false
    },
    isActive:{
        type: DataTypes.BOOLEAN,
        allowNull:false
    }
 },{
    tableName:'forgetPasswords',
    timestamps:true
 })

ForgotPassword.associate = (models) => {
    ForgotPassword.belongsTo(models.Users, {
      foreignKey: 'userId', 
      as: 'user'
    });
  };

  return ForgotPassword;
};