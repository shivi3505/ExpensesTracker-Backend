const express= require('express');
const route=express.Router();

const resetPassword= require('../controllers/resetPassword');

route.post('/resetpassword/:id',resetPassword.resetPassword);

module.exports= route;