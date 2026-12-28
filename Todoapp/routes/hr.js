let express=require('express')

let hrroute=express.Router();

hrroute.get("/viewemployees",(req,res)=>{
    res.send("view employees route called")
})

hrroute.post("/assigntask",(req,res)=>{
    res.send("assign task route called")
})

hrroute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

module.exports=hrroute;