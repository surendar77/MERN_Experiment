let express=require('express')
let adminRoute=express.Router();
adminRoute.post("/login",(req,res)=>{
    res.send("admin login page called")
});
adminRoute.post("/register",(req,res)=>{
    res.send("admin register page called")
});
module.exports=adminRoute;
