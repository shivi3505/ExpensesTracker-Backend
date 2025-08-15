const { Users,Expenses } = require('../models');
// const Expenses= require('../models/expenses')
const jwt= require('jsonwebtoken');
const sequelize = require('../utils/expensesDB');
// const transaction= sequelize.transaction();
const fs = require('fs');
const path = require('path');
// const { v4: uuidv4 } = require('uuid');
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
    console.log("limit",limit);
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
const expense=await Expenses.destroy({
  where:{
    id: id,
    userId: userId
  },
  transaction: transaction
});
console.log("line 87",expense);
const totalExpenses= Number(req.user.totalExpenses)||0 -expense.expenseAmount;
console.log("line 89",totalExpenses)
 await Users.update({
  
    totalExpenses: totalExpenses
  },
  {
where:{
  id: userId
},
transaction: transaction
});
// user.totalExpenses-= expense.expenseAmount;
//  await Users.save();
// await expense.destroy();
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

    const expenses = await req.user.getExpensesList();
    const data = JSON.stringify(expenses, null, 2); 

    const filename = `expenses_${crypto.randomUUID()}.txt`;
    const filepath = path.join(__dirname, '../downloads', filename);

    fs.writeFileSync(filepath, data); 

    res.download(filepath, filename, (err) => {
      if (err) {
        console.error('Download error:', err);
        res.status(500).json({ success: false, message: 'File download failed' });
      } else {
        
        fs.unlinkSync(filepath);
      }
    });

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