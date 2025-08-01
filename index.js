const mongoose = require("mongoose");
const express = require("express")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const Userroot=require("./root/users")
const Categoryroot=require("./root/category")
const Productroot=require("./root/product")

mongoose.connect("mongodb://127.0.0.1:27017/test")
    .then(()=>console.log("Connected to db"))
    .catch((e)=>console.log(e))

const app=express()
app.use(express.json())
app.use("/users",Userroot)
app.use("/category",Categoryroot)
app.use("/product", Productroot)
app.use("/files", express.static(__dirname + "/upload"));

app.listen(3000, ()=>console.log("Server is on 3000 port"))