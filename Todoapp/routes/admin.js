let express=require('express');
const { users_sch } = require('../models/users_collection');

let adminroute=express.Router();

//work find(condi)
adminroute.get("/viewemployees",(req,res)=>{
    res.send("view employees route called")
})
//work find(condi)
adminroute.get("/viewhr",(req,res)=>{
    res.send("view hr route called")
})
//work find() 
adminroute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

//work add new field status in users_collection then update status as inactive
adminroute.put("/freezeuser/:id",(req,res)=>{
    res.send("freeze user route called")
})

adminroute.delete("/deleteuser/:id",async(req,res)=>{
    let result=await users_sch.findByIdAndDelete(req.params.id)
    if(result){
        res.send("user deleted success")
    }else{
        res.send("something went wrong")
    }
    
})


module.exports=adminroute;