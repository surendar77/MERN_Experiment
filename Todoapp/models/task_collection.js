let mongoose=require('mongoose')
let taskSchema=mongoose.Schema({
    taskname:{
        type:String,
        required:true
    },
    taskdesc:{
        type:String,
        required:true
    },
    taskdate:{
        type:Date,
        required:true
    },
    assignedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    status:{
        type:String,
        enum:["pending","inprogress","completed"],
        default:"pending"
    }
},{
    timestamps:true
});

const task_sch=mongoose.model("tasks",taskSchema);
module.exports={task_sch}

