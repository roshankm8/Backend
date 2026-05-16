console.log("Roshan learns Backend");
require("dotenv").config();

const express = require("express");
const app = express();


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get('/X',(req,res)=>{
    res.send("Roshan is learning backend");
})

app.get('/login',(req,res)=>{
res.send('<h1>Please Login to access the page</h1>')
})

app.get('/chai',(req,res)=>{
    res.send('<h2>Chai aur Backend</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});
 