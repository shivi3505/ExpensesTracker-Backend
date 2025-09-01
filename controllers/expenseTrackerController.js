const { Users,Expenses, DownloadedFile} = require('../models');
// const Expenses= require('../models/expenses')
const jwt= require('jsonwebtoken');
// const sequelize = require('../utils/expensesDB');
const awsS3Service= require('../services/uploadFilesToS3')
// const transaction= sequelize.transaction();
const fs = require('fs');
const path = require('path');
// const { v4: uuidv4 } = require('uuid');
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const addExpenses= async (req,res)=>{
    try{
      const transaction= await sequelize.transaction();
        const {expenseAmount,expenseType,description,note}= req.body;
        if(!expenseAmount||!expenseType||!description||!note){
          return res.status(400).json({message:'all fields are required'});
        }
      
     let totalExpenses= req.user.totalExpenses||0;
      totalExpenses+=parseInt(expenseAmount);
      
    const userId = req.user.id; 
    
      
        const expenses= await Expenses.create({expenseAmount,expenseType,description,note,userId},{transaction:transaction});
         await Users.update({
          totalExpenses: totalExpenses
         },
        {
          where:{
            id: userId
          },
          transaction:transaction
        });
      //  user.totalExpenses= totalExpenses;
      // await  user.save();
      await transaction.commit();
        res.status(201).json({id:expenses.id,expenseAmount,expenseType,description});

    }catch(err){
     await transaction.rollback();
      res.status(500).json({message:err.message});
    }

}
const getExpensesList= async (req,res)=>{
  try{
      let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit);
    let offset = (page - 1) * limit;
    
    const { count, rows } = await Expenses.findAndCountAll({
    
        limit: limit,
        offset: offset
    });
   console.log(rows);
    const lastPage = Math.ceil(count / limit);

    res.json({
      expenses: rows,
        currentPage: page,
        totalItems: count,
        lastPage: lastPage,
        hasNextPage: page < lastPage,
        nextPage: page < lastPage ? page + 1 : null,
        hasPreviousPage: page > 1,
        previousPage: page > 1 ? page - 1 : null
       
    });
  }catch(err){
    res.status(500).json({message:err.message});
  }
}
const deleteExpense= async(req,res)=>{
  const transaction= await sequelize.transaction();
  try{

const {id}= req.params;
const userId=req.user.id;
console.log("id",id);
const expense = await Expenses.findOne({
  where: {
    id: id,
    userId: userId
  },
  transaction: transaction
});

if (!expense) {
  res.status(404).json({message:'Expense not found'});
}

const totalExpenses = (Number(req.user.totalExpenses) || 0) - expense.expenseAmount;

await Expenses.destroy({
  where: {
    id: id,
    userId: userId
  },
  transaction: transaction
});

await Users.update(
  { totalExpenses: totalExpenses },
  {
    where: { id: userId },
    transaction: transaction
  }
);
await transaction.commit();
res.status(200).json({message:'expensedata has been deleted'})
  }catch(err){
    await transaction.rollback();
    console.log(err);
    res.status(500).json({message:err.message})
  }

}


const downloadExpenses = async (req, res) => {
  try {
    if (!req.user. isPremium) {
      return res.status(401).json({ success: false, message: 'User is not premium' });
    }

    const expenses = await Expenses.findAll({
      where:{
        userId: req.user.id
      }
    });
    if (!expenses.length) return res.status(404).json({ message: "No expenses found" });

    const data = JSON.stringify(expenses, null, 2); 

    const fileName = `expenses_${req.user.id}/expenses_${Date.now()}.txt`;
  const fileUrl= await awsS3Service.uploadFileToS3(data,fileName) ;
  await DownloadedFile.create({
      userId:req.user.id,
      fileName,
      fileUrl ,
    });
  res.status(200).json({fileUrl,success:true})

  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
};


module.exports={
    addExpenses,
    getExpensesList,
    deleteExpense,
    downloadExpenses
}