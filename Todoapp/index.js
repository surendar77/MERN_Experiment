let express=require('express')
let userroute=require('./routes/users')
let app=express()


app.use("/api/users",userroute)



app.listen(3000,()=>{
    console.log("server listening on port 3000")
})