const {Category,categoryValidator}=require("../model/category")
const express=require("express")
const api=express.Router()
const auth=require("../auth")


api.get('/',async (req,res)=>{
    let {take=10,page=1}=req.query
    let skip=(page-1)*take
    try{
        const data = await Category.find().skip(skip).limit(take)
        res.json(data)
    }catch(e){
        res.send({message:e.message})
    }
})
api.post("/",auth, async (req,res)=>{
    let {value,error}=categoryValidator.validate(req.body)
    if (error) {
        return res.status(400).send({message:error?.details[0]?.message})
    }
    try{
        let nline=new Category(value)
    await nline.save()
    res.send(nline)
    }
    catch(e){
        res.send({message:e.message})
    }
})

api.patch("/:id",auth, async (req,res)=>{
    let {value,error}=categoryValidator.validate(req.body)
    if (error) {
        return res.status(400).send({message:error?.details[0]?.message})
    }
    try{
        let {id}=req.params
    let categ=await Category.findOne({_id:id})
    if (!categ) {
        return res.status(400).send({message:"Id hato"})
    }
    
    let nline=await Category.findByIdAndUpdate(id,value,{new:true})
    res.send(nline)
    }
    catch(e){
        res.send({message:e.message})
    }
})
api.delete("/:id",auth, async (req,res)=>{
    let {id}=req.params    
    try{
        let nline=await Category.findByIdAndDelete(id)
    res.send(nline)
    }catch(e){
        res.send({message:e.message})
    }
})


module.exports=api