const express = require('express');
const router = express.Router();
const cookieParser = require('cookie-parser');
const { verifyUser } = require('../utilities');

router.use(cookieParser());

const authenticaticateJWT = async (req,res,next)=>{
     await new Promise((resolve,reject)=>setTimeout(resolve,2000));
    const token = req.cookies.jwt;
    if(!token){
        return res.status(401).json({message: "Request Header Doesn't have Cookie"});
    }
    const decode = verifyUser(token);
    if(!decode){
        return res.status(401).json({message:"Cookie Exist but unable to Find the UserId in that Cookie"});
    }
    req.uid = decode.uid;
    next();
}

module.exports = { authenticaticateJWT };