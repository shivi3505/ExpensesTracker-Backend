const express= require('express');
const route=express.Router();
const premiumFeatureController= require('../controllers/premiumFeatureController')
route.get('/leaderboard',premiumFeatureController.getLeaderBoard);
module.exports= route;