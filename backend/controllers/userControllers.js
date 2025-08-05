import asyncHandler from "../middlewares/asyncHandler.js";
import User from "../models/userModel.js";
import bcrypt from 'bcryptjs'
import generateToken from "../utils/createToken.js";

export const createUser=asyncHandler(async(req,res)=>{
    const {username,email,password}=req.body;

    if(!username||!email||!password){
        return res.status(400).send("please fill all the fields");
    }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  return res.status(400).send("Please enter a valid email address");
}


    const userExist=await User.findOne({email});

    if(userExist){
        res.status(400)
        throw new Error("user already exist in this email");
    }

    const salt=await bcrypt.genSalt(10);
    const hashpassword=await bcrypt.hash(password,salt);


    const newUser=new User({username,email,password:hashpassword});


    try {
        await newUser.save()
        generateToken(res,newUser._id);

        res.status(200).json({id:newUser._id,username:newUser.username,email:newUser.email,isAdmin:newUser.isAdmin})
    } catch (error) {
        res.status(400)
        throw new Error('total error');
    }
})



export const login=asyncHandler(async(req,res)=>{
    const {email,password}=req.body;
    if(!email ||!password ){
        return res.status(400).send("please write all the fields");
    }

    const existingUser=await User.findOne({email});
    if(existingUser){
        const compare=await bcrypt.compare(password,existingUser.password);
        if(compare){
            generateToken(res,existingUser._id)
            return res.status(200).json({username:existingUser.username,email:existingUser.email,isAdmin:existingUser.isAdmin})
        }else{
            res.status(400)
            throw new Error("invalid email and password");
            
        }
    }
})



export const logoutCurrentUser=asyncHandler(async(req,res)=>{
    res.cookie('jwt',"",{
        httpOnly:true,
        expires:new Date(0)
    })


    res.status(200).json({message:'logout successfully'});
})


export const getAllUsers=asyncHandler(async(req,res)=>{
    const users=await User.find({});

    res.status(200).json(users)
})


export const getCurrentUser=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.user._id);


    if(user){
     res.status(200).json({id:user._id,username:user.username,email:user.email,isAdmin:user.isAdmin})
    }else{
        res.status(400);
        throw new Error("user not found");
    }
})


export const updateUser=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.user._id);


    if(user){
        user.username=req.body.username || user.username
        user.email=req.body.email || user.email


        if(req.body.password){
            const salt =await bcrypt.genSalt(10);
            const hashpassword=await bcrypt.hash(req.body.password,salt)
             user.password=hashpassword
        }

        const updateUser=await user.save();


        res.json({id:updateUser._id,username:updateUser.username,email:updateUser.email,isAdmin:updateUser.isAdmin})
    }else{
        res.status(400)
        throw new Error("user not fount")
    }
})


export const deleteUser=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.params.id)


    if(user){
        if(user.isAdmin){
            res.status(400)
            throw new Error('cant delete admin');
        }
        await User.deleteOne({_id:user._id})
        res.json({message:"user successfully deleted"})
    }else{
        res.status(400)
        throw new Error("user not found");
        
    }
})


export const getUserById=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.params.id).select('-password')

    if(user){
        res.json(user)
    }else{
        res.status(400);
        throw new Error("user not found");
    }
})




export const updateUserById=asyncHandler(async(req,res)=>{
    const user=await User.findById(req.params.id);


    if(user){
  user.username=req.body.username || user.username
  user.eamil=req.body.email || user.email
  user.isAdmin=Boolean(req.body.isAdmin)


  const updatedUser=await user.save();
   res.json({id:updateUser._id,username:updateUser.username,email:updateUser.email,isAdmin:updateUser.isAdmin})
    }
   else{
        res.status(400)
        throw new Error('user not found');
   }


    
})