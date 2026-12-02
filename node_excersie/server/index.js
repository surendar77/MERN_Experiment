let http=require('http');
let server=http.createServer((req,res)=>{
   console.log(req.url);
   if(req.url=="/" || req.url=="/home"){
     res.writeHead(200,{"Content-Type":"text/plain"});
     res.end("home page called");
   }else if(req.url=="/about" && req.method=="GET"){
    res.writeHead(300,{"Content-Type":"text/plain"});
    res.end("about page called")
   }else if(req.url=="/login" && req.method=="POST"){
    res.writeHead(200,{"Content-Type":"text/plain"});
    res.end("login page called")
   }else{
    res.writeHead(404,{"Content-Type":"text/plain"});
    res.end("404 not found")
   } 
})
//localhost:3000/
server.listen(3000,()=>{
    console.log("server listening on port 3000")
})

