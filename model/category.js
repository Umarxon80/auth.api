const mongoose = require("mongoose")
const joi=require("joi")

const CategoryShema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    }
})

const Category=mongoose.model("Category",CategoryShema)

const categoryValidator=joi.object({
    name:joi.string().max(100).min(1).required()
})


module.exports={Category,categoryValidator}