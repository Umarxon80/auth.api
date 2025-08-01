const jwt =require("jsonwebtoken")

function auth(req,res,next) {
    let token=req.headers.authorization?.split(" ")[1]
    console.log(token);
    
    if (!token) {
        return res.status(401).json({message:"token doesn't exists, please log in and use tokens"})
    }
    try{
        const data = jwt.varify(token,"key")
        next()
    }
    catch(e){
        res.status(401).json({message:"token is wrong"})
    }
}

module.exports=auth