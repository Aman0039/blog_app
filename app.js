require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json()) // body parser

app.get("/" , (req,res)=>{
    res.json({msg:"This is the Home Route!"})
})

PORT = process.env.PORT || 3000;

app.listen(PORT , ()=>{
    console.log(`server started on ${PORT}`);
})