
const jwt = require("jsonwebtoken");
const MY_SECRET_TOKEN = process.env.JWT_SECRET
const User = require('../models/user')

const authMiddleware = async(req,res,next)=>{
    try{

         const token = req.cookies.token;


    if(!token){
        return res.status(401).send({
            status:'error',
            message:'Unauthorized'
        })
    }

    const isValidToken =  jwt.verify(token, MY_SECRET_TOKEN);
    const userId = isValidToken._id;
    const findUser = await User.findById(userId);
    if(!findUser){
        return res.status(401).send({
            status:'error',
            message:'Unauthorized'
        })
    }
    req.user = findUser; // Attach the user object to the request for use in subsequent handlers
    next()

    }catch(err){

        res.status(401).send({
            status:'error',
            message:err.message
        })
    }


}

module.exports ={
    authMiddleware
}