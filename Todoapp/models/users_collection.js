let mongoose=require('mongoose')
let userSchema=mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true
    },
    password:String,
    role:{
        type:String,
        enum:["HR","EMP","Admin"]
    },
    status:{
        type:String,
        enum:["active","inactive"],
        default:"active"
    }
    
})
let users_sch=mongoose.model("users",userSchema);
module.exports={users_sch}