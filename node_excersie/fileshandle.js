let fs=require("fs");
//sync file read
// console.log("start");
// let data=fs.readFileSync("data.txt","utf8");
// console.log(data);
// console.log("end");
//Async file read
console.log("start");
fs.readFile("data.txt","utf8",(err,data)=>{
  if(err){
    console.log(err);
    return
  }
  console.log(data)
})
console.log("end");