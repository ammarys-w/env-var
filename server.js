const express = require ("express")
const app =express()

// const dotenv =require("dotenv").config()
// dotenv.config()
require("dotenv").config()

app.get ("/", (req,res) => {
    res.send(" the server is running bro")
})

app.listen(3000 , () =>{
    console.log(`the secret is : ${process.env.SECRET_PASSWORD}`)
    console.log("listening on 3000");
    
})