let express=require('express');
const { users_sch } = require('../models/users_collection');
const {task_sch}=require("../models/task_collection")
let adminroute=express.Router();

//work find(condi)
adminroute.get("/viewemployees",async(req,res)=>{
   try{
       let result=await users_sch.find({role:"EMP"}).select("-password")
       res.status(300).json(result);
   }catch(err){
       res.status(500).json({"msg":"failed to fetch","error":err.message})
   }

})

//work activeemps inactiveemps pendingtasks inprogress completedtasks
adminroute.get("/dashboard",async(req,res)=>{
    try{
        const [totalEmployees,totalTasks,totalHR]=
        await Promise.all([
            users_sch.countDocuments({role:"EMP"}),
            task_sch.countDocuments(),
           users_sch.countDocuments({role:"HR"}) 
        ])
        res.status(200).json({
            userCounts:{employees:totalEmployees,Hr:totalHR},
            taskcount:{totaltasks:totalTasks}
        })
    }catch(err){
               res.status(500).json({"msg":"failed to fetch","error":err.message})

    }

})

adminroute.get("/viewusers",async(req,res)=>{
    let filter={}
    if(req.query.role){
        filter.role=req.query.role
    }
    if(req.query.status){
        filter.status=req.query.status
    }
    //filter={role:EMP}
    let result=await users_sch.find(filter)
    res.send(result)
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
adminroute.put("/freezeuser/:id",async (req,res)=>{
    let result=await users_sch.findByIdAndUpdate(req.params.id,{status:"inactive"},{new:true}).select("-password")
    res.send(result)
})

//work 
adminroute.put("/unfreezeuser/:id",async (req,res)=>{

});


adminroute.delete("/deleteuser/:id",async(req,res)=>{
    let result=await users_sch.findByIdAndDelete(req.params.id)
    if(result){
        res.send("user deleted success")
    }else{
        res.send("something went wrong")
    }
    
})


module.exports=adminroute;