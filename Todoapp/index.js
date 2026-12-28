let express=require('express')
let userroute=require('./routes/users')
let emproute=require("./routes/employee")
let adminroute=require('./routes/admin')
let hrroute=require('./routes/hr')
let app=express()
let mongoose=require('mongoose');


mongoose.connect("mongodb://localhost:27017/todoapp")
           .then(()=>{console.log("Database connected success")})
           .catch((err)=>{console.log(err)})

//used to collect data from UI as json format
app.use(express.json())

app.use("/api/users",userroute)
app.use("/api/employees",emproute)
app.use("/api/hr",hrroute)
app.use("/api/admin",adminroute)



app.listen(3000,()=>{
    console.log("server listening on port 3000")
})

