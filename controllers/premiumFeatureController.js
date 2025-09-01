// const Users= require('../models/users');
// const Expenses= require('../models/expenses');
const { Users,Expenses } = require('../models');
// const sequelize = require('../utils/expensesDB');


const getLeaderBoard = async (req,res)=>{

    try{
        const userLeaderBoardDetails= await Users.findAll({
            attributes:['id','name','totalExpenses'],
            order:[['totalExpenses','DESC']]
        });
       
    
        res.status(200).json(userLeaderBoardDetails);
    
    }catch(err){
        console.log(err);
        res.status(500).json({mesaage:err.mesaage})

    }
};

module.exports= {
    getLeaderBoard
}