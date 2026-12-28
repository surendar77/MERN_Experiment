let express=require('express')

let userroute=express.Router();

userroute.post("/register",(req,res)=>{
    res.send("register route called")
})



module.exports=userroute;