let express=require('express')

let emproute=express.Router();

emproute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

emproute.put("/updatetask",(req,res)=>{
    res.send("update task route called")
})

module.exports=emproute;