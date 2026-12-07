let express=require('express')
let userRoute=express.Router();
userRoute.get("/profile",(req,res)=>{
    res.send("user profile page called")
});
userRoute.post("/register",(req,res)=>{
    res.send("user register page called")
});
module.exports=userRoute;
