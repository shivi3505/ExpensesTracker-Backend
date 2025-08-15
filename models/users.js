// const {Sequelize,DataTypes}= require('sequelize');
// const Users= require('../utils/expensesDB');
// const users= Users.define('users',{
//     name:{
//         type:DataTypes.STRING,
//         allowNull:false
//     },
//     email:{
//         type:DataTypes.STRING,
//         unique:true,
//         allowNull:false
//     },
//     password:{
//          type:DataTypes.STRING,
//          allowNull:false
//     },
//     isPremium:{
//           type:DataTypes.STRING,
//           allowNull:false
//     },
//     totalExpenses:{
//     type:DataTypes.INTEGER,
//         allowNull:false
//     }
// })
// module.exports= users;
 module.exports = (sequelize, DataTypes) => {
  const Users= sequelize.define('Users',{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false
    },
    password:{
         type:DataTypes.STRING,
         allowNull:false
    },
    isPremium:{
          type:DataTypes.STRING,
          allowNull:false
    },
    totalExpenses:{
    type:DataTypes.INTEGER,
        allowNull:false
    }
},{
    tableName:'users',
    timestamps:true
 })

  return Users;
};