const express=require('express');
const app=express();

//Custom Middleware
function addUserMiddleware(req,res,next){
req.user="Guest"; //adding new property
next(); //move to next handler
}

//route using the middleware
app.get('/welcome',addUserMiddleware,(req,res)=>{
    res.send(`<h1>Welcome, ${req.user}</h1>`);
})

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})
