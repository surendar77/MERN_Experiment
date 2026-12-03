let http=require('http');
let fs=require('fs');
let server=http.createServer((req,res)=>{
   console.log(req.url);
   if(req.url=="/" || req.url=="/home"){
     fs.readFile("home.html",(err,data)=>{
          if(err){
            res.writeHead(500);
            res.end("something went wrong")
          }else{
            res.writeHead(200,{"Content-Type":"text/html"});
            res.end(data);
          }
     })
    
    // res.end("home page called");
   }   
   else if(req.url=="/contact" && req.method=="GET"){
    // res.writeHead(300,{"Content-Type":"text/plain"});
    // res.end("contact page called")
     fs.readFile("contact.html",(err,data)=>{
         if(err){ res.end("something went wrong")}
         res.writeHead(200,{"Content-Type":"text/html"});
         res.end(data);
     })
   }
   else if(req.url.startsWith("/register") && req.method=="GET"){
    //localhost:3000/register
      const url=new URL(req.url,"http://localhost:3000");
      let name=url.searchParams.get("name");
      let phno=url.searchParams.get("phno");
      res.writeHead(200,{"Content-Type":"text/html"});
      res.end(`
        <h2>registration success</h2>
         <p>name: ${name} </p>
         <p>phno: ${phno} </p>
        `)
   }   
   else if(req.url=="/login" && req.method=="GET"){
    fs.readFile("login.html",(err,data)=>{
    if(err){ res.end("something went wrong")}
    res.writeHead(200,{"Content-Type":"text/html"});
    res.end(data)
    })
   }else if(req.url=="/logindb" && req.method=="POST"){
      let body="";
    req.on("data",che=>{
      //collecting data as chunk
      body+=che.toString();
      //{name:"surendar" , password:"131231"}
    });
    req.on("end",()=>{
      //after collecting all the datas
      const formData=new URLSearchParams(body);
      const username=formData.get("username");
      const password=formData.get("password")
      console.log(username);
      res.end(username);
    });
     
   }
   
   
   else{
    res.writeHead(404,{"Content-Type":"text/plain"});
    res.end("404 not found")
   } 
})
//localhost:3000/
server.listen(3000,()=>{
    console.log("server listening on port 3000")
})

