const express= require('express');
const route= express.Router();
const userController= require('../controllers/userController');
const auth= require('../middleware/auth')
route.post('/signup',userController.signUp);
route.post('/login',userController.login);
route.get('/ispremium',auth.authenticate,userController.checkUserIsPremium);

module.exports= route;