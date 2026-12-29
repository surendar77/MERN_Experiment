let express=require('express')
let {task_sch}=require('../models/task_collection');
let {users_sch}=require('../models/users_collection')
let hrroute=express.Router();

hrroute.get("/viewemployees",async(req,res)=>{
    let result=await users_sch.find({role:"EMP"},{name:1,email:1})
    res.send(result)
})

hrroute.post("/assigntask",async(req,res)=>{
    let data=req.body
    let newtask=task_sch(data)
    let result=await newtask.save();
    res.send(result)
})

hrroute.get("/viewtasks/:id",async(req,res)=>{
    let result=await task_sch.find({assignedBy:req.params.id})
    res.send(result)
})

module.exports=hrroute;