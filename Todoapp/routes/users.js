let express=require('express')
let {users_sch}=require('../models/users_collection')
let userroute=express.Router();
let bcrypt=require('bcrypt');

userroute.post("/register",async (req,res)=>{
    req.body.password=await bcrypt.hash(req.body.password,10);    
    let newuser=users_sch(req.body);
    let result=await newuser.save();
    res.send(result);  
})

userroute.post("/login",(req,res)=>{
    res.send("login route called")
})

userroute.get("/profile",(req,res)=>{
    res.send("profile route called")
})

userroute.put("/updateprofile",(req,res)=>{
    res.send("profile update route called")
})

module.exports=userroute;