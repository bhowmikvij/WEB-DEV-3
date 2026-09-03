const express = require("express")
const app = express();

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.get('/contact',(req,res)=>{
    res.send("9507124410")
})

app.listen(3000,()=>console.log("server is running to port 3000"))