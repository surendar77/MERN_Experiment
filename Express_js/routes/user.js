let express=require('express')
let userRoute=express.Router();
//parameter example
// userRoute.get("/profile/:id/:name",(req,res)=>{
//     let userid=req.params.id;
//     let name=req.params.name;
//     let resop=userid+" "+name
//     res.send(resop)
// });

//query example
userRoute.get("/profile",(req,res)=>{
    let userid=req.query.id;
    let name=req.query.name;
    let data={"userid":userid,"name":name}
    res.json(data)
})


userRoute.post("/register",(req,res)=>{

//   let user={
//     "rollno":101,
//     "name":"surendar",
//     "age":38
//   }
  let user=req.body;
  console.log(user.name)
  res.json(user);
      //res.send("user register page called")
});
module.exports=userRoute;
