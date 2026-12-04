let fs=require('fs');
let readStream=fs.createReadStream("data.txt");
// let writeStream=fs.createWriteStream("output.txt");
readStream.on("data",(chunk)=>{
    console.log("******************received chunk***********************");
    console.log(chunk.toString());
    // writeStream.write("******************received chunk***********************\n");
    // writeStream.write(chunk)
})
readStream.on("end",()=>{
    console.log("File read success")
// })
// writeStream.end();
// writeStream.on("finish",()=>{
//     console.log("data successfully written")
// })