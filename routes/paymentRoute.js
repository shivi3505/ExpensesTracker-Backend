const express= require('express');
const authorization= require('../middleware/auth')
const route= express.Router();
const paymentController = require('../controllers/paymentController');

route.post('/pay', authorization.authenticate,paymentController.processPayment);
route.get('/pay-status/:orderId',authorization.authenticate, paymentController.getPaymentStatus);
module.exports= route;