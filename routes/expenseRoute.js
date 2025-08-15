const express= require('express');
const route= express.Router();
const expensesController= require('../controllers/expenseTrackerController')
const authMiddleware= require('../middleware/auth')
route.post('/expenses',authMiddleware.authenticate, expensesController.addExpenses);
route.get('/expenses',authMiddleware.authenticate,expensesController.getExpensesList);
route.delete('/expenses/:id',authMiddleware.authenticate, expensesController.deleteExpense);
route.get('/download',authMiddleware.authenticate,expensesController.downloadExpenses)
// route.put('/expenses/:id',expensesController.updatedExpenses);

module.exports= route;