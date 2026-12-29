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

userroute.post("/login",async(req,res)=>{
    let result=await users_sch.findOne({email:req.body.email});
    if(result){
        let passmatch=await bcrypt.compare(req.body.password,result.password);
        if(passmatch){
        //  res.send("login success")
        res.send({"msg":"login success",
            "user_det":
             {_id:result._id,
                name:result.name,
                email:result.email,
                role:result.role}})
        }else{
            // res.send("wrong password")
            res.send({"msg":"wrong password"});
        }
    }else{
    // res.send("user not found")
    res.send({"msg":"user not found"})
    }
})
//work => findOne(pass id)
userroute.get("/profile",(req,res)=>{
    res.send("profile route called")
})

userroute.patch("/updateprofile/:id",async(req,res)=>{
    let data=req.body
    if(data.password){
        data.password=await bcrypt.hash(data.password,10);
    }
    let result=await users_sch.findByIdAndUpdate(req.params.id,data,{new:true})
    res.send(result)
})

module.exports=userroute;