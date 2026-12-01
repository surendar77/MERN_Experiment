// //promise concepts
// let mypromise=new Promise((resolve,reject)=>{
//     let success=false;
//     if(success){
//         resolve("task completed success");
//     }else{
//         reject("task failed");
//     }
// });
// mypromise.then((res)=>{console.log(res)})
//          .catch((err)=>console.log(err));
//food order related
// const orderFood=new Promise((resolve,reject)=>{
//     console.log("order placed");
//     setTimeout(()=>{resolve("food ordered success")},3000);
// });
// orderFood.then((res)=>{console.log(res)});
// console.log("waiting for food...");


//promise channing
//multiple then

// const mypro=new Promise((resolve,reject)=>{
//     resolve(10)
// });
// mypro.then((res)=>{console.log(res); return res*2})
//      .then((res)=>{console.log(res); return res*3})
//      .then((res)=>{console.log(res)})

// //promise.all()
// const p1=Promise.resolve("first promise");
// const p2=Promise.resolve("second promise");
// const p3=Promise.resolve("third promise");
// Promise.all([p1,p2,p3]).then((res)=>{console.log(res)})


//promise with file handling
let fspro=require('fs/promises');
fspro.readFile("dataop1.txt","utf8",(err,data)=>{
    if(err){
        console.log(err);
    }
    console.log(data)
})

