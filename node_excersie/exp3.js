//basic callback function(sync function)
// //first parameter variable second => function(callback)
// function first(name,second){
//       second()
//   console.log("welcome",name);
// }
// function second(){
//     console.log("second function called");
// }
// //function call
// first("surendar",second)


//call back function with parameter

// function add(a,b,display){
//    let c=a+b;
//    display(c)
// }
// function display(op){
//    console.log("result=",op);
// }
// //function call
// add(10,20,display);

//callback using anonymous function
// function multiply(a,b,callback){
//     let op=a*b;
//     callback(op)
// }
// //function call
// multiply(10,20,function(op){
//     console.log("multiply=",op)
// })
// multiply(30,50,function(op){
//     console.log("multiply=",op)
// })
// multiply(5,5,(res)=>{console.log("multiply=",res)})

//Asynchronous callback function
console.log("start");
setTimeout(()=>{console.log("callback executed")},3000);
console.log("end")
