const express= require('express');
const route=express.Router();
const resetLinkmailController = require('../controllers/resetLinkmailController');

route.post('/forgotpassword',resetLinkmailController.sendResetlinkMail);

module.exports= route;