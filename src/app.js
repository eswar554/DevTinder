const express = require('express');

const app = express();//instance of express

app.use("/test",(req,res) => {
    res.send("Hello World");
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});