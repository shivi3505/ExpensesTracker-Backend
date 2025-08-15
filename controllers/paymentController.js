const {createOrder,paymentStatus}= require('../services/paymentServices');
// const Order= require('../models/orders');
const { DATE } = require('sequelize');
const { Users,Orders } = require('../models');
// const User= require('../models/users')
const processPayment= async (req,res)=>{
    const userId= req.user.id;
    const orderId= 'order_'+Date.now();
    const orderAmount= 2000;
    const orderCurrency= 'INR';
    const customerId=userId.toString();
    console.log(customerId);
    const customerPhone= '1234567890';
    try{
        const paymentSessionId= await createOrder(
            orderId,
            orderAmount,
            orderCurrency,
            customerId,
            customerPhone
        );
        console.log(paymentSessionId);
        await Orders.create(
            {
                orderId,
                paymentSessionId,
                orderAmount,
                orderCurrency,
                paymentStatus:'pending'
            }
            
        );
        res.status(201).json({orderId,paymentSessionId})

    }catch(err){
      console.log(err);
      res.status(500).json({message:'payment processing error'})
    }
}
const getPaymentStatus= async (req,res)=>{
    try{
 const {orderId}= req.params;
 let orderStatus= await paymentStatus(orderId);
const order= await Orders.findOne({
    where:{
        orderId:orderId
    }
});
if (!order) return res.status(404).json({ message: 'Order not found' });
order.paymentStatus= (orderStatus==="Success")?"Success":"Failed";
await order.save();
if(orderStatus==="Success"){
 const user= await  Users.findByPk(req.user.id);
 user.isPremium= 'yes';
 user.save();

}

console.log(req.user);

 res.status(200).json({paymentStatus:order.paymentStatus});
}catch(err){
    console.log("Error from getPaymentStatus",err.message);
    res.status(500).json({message:err.message})
}
}

module.exports={
    processPayment,
    getPaymentStatus
}