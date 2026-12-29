let express=require('express')

let emproute=express.Router();


//work => ref hr viewtasks route
emproute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

//work => ref users updateprofile 
emproute.put("/updatetask",(req,res)=>{
    res.send("update task route called")
})

module.exports=emproute;