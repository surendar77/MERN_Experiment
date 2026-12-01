let fs=require("fs");
//sync file read
// console.log("start");
// let data=fs.readFileSync("data.txt","utf8");
// console.log(data);
// console.log("end");
//Async file read
// console.log("start");
// fs.readFile("data.txt","utf8",(err,data)=>{
//   if(err){
//     console.log(err);
//     return
//   }
//   console.log(data)
// })
// console.log("end");

//write the file

// fs.writeFile("dataop.txt","hai",(err)=>{
//   if(err){
//     console.log(err);
//   }
//   console.log("file created and data updated");
// })

// //append data into the existing file
// fs.appendFile("dataop.txt","\ntext2",(err)=>{
//   if(err){
//     console.log(err);
//   }
//   console.log("file created and data updated");
// })

//delete the file

// if(fs.existsSync("data.txt")){
//   fs.unlink("data.txt",()=>{  
//   console.log("file deleted success");
// })
// }else{
//   console.log("file doesn't exist");
// }

// fs.unlink("data.txt",(err)=>{
//   if(err){
//     console.log(err);
//     return
//   }
//   console.log("file deleted success");
// })
//rename the file
// fs.rename("dataop.txt","dataop1.txt",(err)=>{
//   if(err){
//     console.log(err)
//   }
//   console.log("file rename success")
// })

//new directory
// if(fs.existsSync("uploads")){
// console.log("folder already exists")
// }else{
// fs.mkdir("uploads",()=>{
// console.log("folder created success")
//   fs.appendFile("./uploads/data.txt","text1",(err)=>{
//     if(err){
//       console.log(err);
//     }else{
//       console.log("folder and file created success")
//     }
//   })
// });
// }

// if(!fs.existsSync("uploads")){
//   fs.mkdir("uploads",()=>{
//     console.log("folder created success")
//   })
// }
// fs.appendFile("./uploads/data2.txt","hello1",()=>{
//   console.log("data created success")
// })

// let files=fs.readdirSync("./uploads");
// console.log(files);

fs.rmdir("uploads",(err)=>{
  if(err){
    console.log(err);
  }
  console.log("folder deleted success");
})
