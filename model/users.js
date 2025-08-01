const mongoose = require("mongoose")

const UsersShema= new mongoose.Schema({
    name:String,
    password:String
})

const User=mongoose.model("User",UsersShema)

module.exports=User