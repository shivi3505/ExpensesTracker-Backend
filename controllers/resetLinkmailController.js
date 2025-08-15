const nodemailer= require('nodemailer');
const User= require('../models/users');
const ForgetPassword = require('../models/forgetPassword')
const sendResetlinkMail = async (req,res)=>{
    try{
         const {email}=req.body;

const result=await User.findOne({where:{email:email}});
console.log("Result of user",result);
if (!result){

res.status(404).json({message:'user not found'})

}

const id=crypto.randomUUID();

await ForgetPassword.create({id,isactive:true,userId:result.id});

const transporter = nodemailer.createTransport({

host: 'smtp-relay.brevo.com',

port: 587,

auth: {

user: '93ef02003@smtp-brevo.com',

pass: process.env.SENDINBLUE_API_KEY

}

});

const info= await transporter.sendMail({
    from: 'ExpenseTracker<jaiswalshivani432@gmail.com>',

    to: email,

    subject: 'Password Reset E-mail',
    html: `
   <p>You're receiving this e-mail because you or someone else has requested a password reset for your user account at .

Click the link below to reset your password:</p>
   <a href="http://127.0.0.1:5500/resetPassword/resetPassword.html?id=${id}">Reset password</a>

   `
});

console.log('Email sent: ', info.response);

res.status(200).json({ message: 'Reset password link sent to your email'});

}catch(err){
    console.log(err);
    res.status(500).json({message:err.message})
}
   
}

module.exports={
   sendResetlinkMail
}