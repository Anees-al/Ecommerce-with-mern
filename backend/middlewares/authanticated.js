import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'
import asyncHandler from './asyncHandler.js'


export const authenticate=asyncHandler(async(req,res,next)=>{
    let token;

    token=req.cookies.jwt;

    if(token){
  try {
    const decode=jwt.verify(token,process.env.JWT_SECRET);
    req.user=await User.findById(decode.userId).select("-password")
    next()
  } catch (error) {
    res.status(400)
    throw new Error("not authorized token failed");
    
  }
    }else{
        res.status(400)
        throw new Error('Not authorized token failed')
    }
})



export const authorizeAdmin=(req,res,next)=>{
    if(req.user && req.user.isAdmin){
        next();
    }else{
        res.status(400)
        throw new Error("not authorized as admin");
        
    }
}