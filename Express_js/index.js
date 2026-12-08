let express=require('express');
let app=express();
//used to collect json data from UI
app.use(express.json());

let usersRoute=require('./routes/user');
let adminsRoute=require('./routes/admin');

app.use("/user",usersRoute);
app.use("/admin",adminsRoute)

// //basic get method
// app.get("/home",(req,res)=>{
//   console.log("home page called");
//  res.send("home page called")
// });
// //basic post method
// app.post("/login",(req,res)=>{
//     res.send("login page called");
// })



app.listen(5000,()=>{
    console.log("server listening on port 5000")
})
