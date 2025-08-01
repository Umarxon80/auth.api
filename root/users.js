const User=require("../model/users")
const express=require("express")
const api=express.Router()
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const key ="key"


api.get('/',async (req,res)=>{
    const data = await User.find()
    res.json(data)
})

api.post("/", async (req,res)=>{
    let data=req.body
    let user = await User.findOne({name:data.name})
    if (user) {
        return res.status(404).json({message: "User with this name already exists"})
    }
    console.log(data);
    
    const hash = bcrypt.hashSync(data.password, 10)
    const Nuser=new User({...data,password:hash})   
    await Nuser.save()
    res.send(Nuser)
     
})
api.post("/login", async (req,res)=>{
    let {name,password}=req.body
    const user=await User.findOne({name})
    if (!user) {
        return res.status(404).json({message: "User with this name doesn't exists"})
    }
    const compare=bcrypt.compareSync(password,user.password)
    if (!compare) {
        return res.status(404).json({message: "incorrect password"})
    }
    const token=jwt.sign({id:user._id, name:user.name},key)
    res.json({token})
})



module.exports=api