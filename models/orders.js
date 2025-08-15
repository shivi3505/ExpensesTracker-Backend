// const {Sequelize,DataTypes}= require('sequelize');
// const Expenses= require('../utils/expensesDB');
// const orders= Expenses.define('orders',{
//     orderId:{
//         type:DataTypes.STRING,
//         allowNull:false
//     },
//     paymentSessionId:{
//       type:DataTypes.STRING,
//         allowNull:false
//     },
//     orderAmount:{
//     type:DataTypes.INTEGER,
//         allowNull:false
//      },
//     orderCurrency:{
//       type:DataTypes.STRING,
//         allowNull:false
//       },
//     paymentStatus:{
//       type:DataTypes.STRING,
//         allowNull:false
//        }
// })

// module.exports= orders;

 module.exports = (sequelize, DataTypes) => {
  const Orders= sequelize.define('Orders',{
   orderId:{
        type:DataTypes.STRING,
        allowNull:false
    },
    paymentSessionId:{
      type:DataTypes.STRING,
        allowNull:false
    },
    orderAmount:{
    type:DataTypes.INTEGER,
        allowNull:false
     },
    orderCurrency:{
      type:DataTypes.STRING,
        allowNull:false
      },
    paymentStatus:{
      type:DataTypes.STRING,
        allowNull:false
       }
 },{
    tableName:'orders',
    timestamps:true
 })


  return Orders;
};