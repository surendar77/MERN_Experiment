let fs=require('fs')
let readStream=fs.createReadStream("data1.txt");
let writeStream=fs.createWriteStream("output1.txt");
readStream.pipe(writeStream)
writeStream.on("finish",()=>{
    console.log("file copied success");
})
//console.log("file copied success");