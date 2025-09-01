const express= require('express');
const app = express();
const cors= require('cors');
const userRoute= require('./routes/userRoute');
const resetLinkmailRoute= require('./routes/resetLinkmailRoute')
const expenseRoute= require('./routes/expenseRoute');
const paymentRoute= require('./routes/paymentRoute');
const premiumFeatureRoute= require('./routes/premiumFeatureRoute');
const resertPasswordRoute= require('./routes/resetPasswordRoute');
//const expenseDB= require('./utils/expensesDB');
const dotenv= require('dotenv');
dotenv.config();
//  const Users= require('./models/users');
//  const Expenses= require('./models/expenses');
//  const ForgotPassword= require('./models/forgetPassword');
// const expenses = require('./models/expenses');
require('./models');
// Users.hasMany(Expenses);
// expenses.belongsTo(Users);

// Users.hasMany(ForgotPassword);
// ForgotPassword.belongsTo(Users);

app.use(express.json());
app.use(cors());

app.use('/user',userRoute);
app.use('/',expenseRoute);
app.use('/',paymentRoute);
app.use('/premiumfeature',premiumFeatureRoute);
app.use('/password',resetLinkmailRoute);
app.use('/password',resertPasswordRoute);


// expenseDB.sync({})
// .then(()=>{
    app.listen(process.env.PORT,()=>{
          console.log('server is running')   });
// })
// .catch((err)=>{
//     console.log(err.message);
// })