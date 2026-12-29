let express=require('express')
let {task_sch}=require('../models/task_collection');
let hrroute=express.Router();

hrroute.get("/viewemployees",(req,res)=>{
    res.send("view employees route called")
})

hrroute.post("/assigntask",async(req,res)=>{
    let data=req.body
    let newtask=task_sch(data)
    let result=await newtask.save();
    res.send(result)
})

hrroute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

module.exports=hrroute;