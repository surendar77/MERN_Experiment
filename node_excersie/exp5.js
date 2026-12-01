let fs=require("fs/promises")
// let fspro=require('fs/promises');
// console.log("hi")
// fs.readFile("dataop1.txt","utf8",(err,data)=>{
//     console.log(data)
// })
// fspro.readFile("dataop1.txt","utf8")
//     .then((data)=>{console.log(data)})
//     .catch((err)=>{console.log(err)})

async function getdata(){
     console.log("start");
     let data=await fs.readFile("dataop1.txt","utf8");
     console.log(data);
     console.log("end");
}
getdata();
