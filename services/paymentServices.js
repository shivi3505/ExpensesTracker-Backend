const { Cashfree, CFEnvironment } = require('cashfree-pg'); 

const cashfree = new Cashfree(CFEnvironment.SANDBOX,process.env.CASHFREE_APP_ID ,process.env.CASHFREE_SECRET);

const createOrder= async(
    orderId,
    orderAmount,
    orderCurrency,
    customerId,
    customerPhone
)=>{
    try{
        const expiryDate= new Date(Date.now()+60*60*1000);
        const formattedDate= expiryDate.toISOString();
        var request = {
    "order_amount":orderAmount,
    "order_currency": orderCurrency,
    "order_id": orderId,
    "customer_details": {
        "customer_id": customerId,
        "customer_phone": customerPhone
    },
    "order_meta": {
        // "return_url": "https://www.cashfree.com/devstudio/preview/pg/web/checkout?order_id={order_id}",
        "return_url":"http://localhost:3000/pay-status/"+orderId,
        "payment_methods": "cc,dc,upi"
    },
    "order_expiry_time":formattedDate
};
const response= await cashfree.PGCreateOrder(request);
return response.data.payment_session_id;

    }catch(err){
console.log("error :",err.message)
    }
}
const paymentStatus= async (orderId)=>{
try{
   const response= await cashfree.PGOrderFetchPayments(orderId);
   let getOrderResponse = response.data;
let orderStatus;

if (getOrderResponse.filter(transaction => transaction.payment_status === "SUCCESS").length > 0) {
    orderStatus = "Success"
} else if (getOrderResponse.filter(transaction => transaction.payment_status === "PENDING").length > 0) {
    orderStatus = "Pending"
} else {
    orderStatus = "Failure"
}
return orderStatus;
}catch(err){
    console.log('error og getPaymentStatus :',err)
}
}
module.exports={
    createOrder,
    paymentStatus
}