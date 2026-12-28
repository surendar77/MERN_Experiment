let express=require('express')

let adminroute=express.Router();

adminroute.get("/viewemployees",(req,res)=>{
    res.send("view employees route called")
})

adminroute.get("/viewhr",(req,res)=>{
    res.send("view hr route called")
})

adminroute.get("/viewtasks",(req,res)=>{
    res.send("view tasks route called")
})

adminroute.put("/freezeuser",(req,res)=>{
    res.send("freeze user route called")
})

adminroute.put("/deleteuser",(req,res)=>{
    res.send("delete user route called")
})


module.exports=adminroute;