const { Users } = require('../models');
const bcrypt= require('bcrypt')
const jwt= require('jsonwebtoken');
const signUp= async (req,res)=>{
    try{
        const {name,email,password}= req.body;
        if(!name||!email||!password){
            return res.status(400).json({message:"all fields are required"})
        }
      bcrypt.hash(password,10, async (err,hash)=>{
        console.log(err);
        const user= await Users.create({name,email,password: hash,isPremium:'no'});
        res.status(201).json(user);

      })
        
    }catch(err){
      res.status(500).json({message:err.message});
    }

}
const login= async (req,res)=>{
    //const errors={};
    try{
    const {email,password} = req.body;
    const user= await Users.findOne({
        where:{
            email:email
        }
    })
    console.log(user);
    
   if(user){
    const isMatch= await bcrypt.compare(password, user.password);
    if(isMatch){
       // errors.password= 'Password is incorrect';
    const token=  generateAccessToken(user.id);
        res.status(200).json({token:token});
      
    }
    else{
        res.status(401).json({message:'User not authorized'});
    }
   // console.log(errors);
    
        //errors.email= 'Email address is incorrect'
       
    }else{
        res.status(404).json({message:'user not found'});
    }
    
    }catch(err){
      console.log(err);
       res.status(500).json({message:err.message});
    }
    //console.log(errors);
}
const checkUserIsPremium= async(req,res)=>{
  try{

res.status(200).json({isPremium:req.user.isPremium,name: req.user.name});
  }catch(err){
   console.log(err.message);
   res.status(500).json({message:err.message});
  }
}

function generateAccessToken(id) {
    return  jwt.sign({userId:id},process.env.SECRET_TOKEN_KEY)
}

.exports={
    signUp,
   module login,
    checkUserIsPremium
}