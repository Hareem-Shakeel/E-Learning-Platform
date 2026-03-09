// In This File We define all the authentication of the User
import bcrypt from "bcrypt";
import User from "../Model/User.js";
import {sendMail} from "../mailsent.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
// Register User Here
export const RegisterUser=async(req,res)=>{
try {
   const {name,email,password,role}=req.body ;
//    Check All the Field Exist
if(!name || !email || !password){
    return res.status(400).json({
        message:"Please Provide All The Fields"
    });
}
// Check Email IS Aleady Exist or not 
 const  ExistingUser=await User.findOne({email});
if(ExistingUser){
 return   res.status(400).json({
        message:"This Email Is Already Exsit"
    })
}
// Create User 
   console.log({name,email,password,role});
   const newUser=await User.create({name,email,password,role});
   console.log("User Created Successfully:",newUser);
//    Sending Email
   await sendMail(
    newUser.email,
        "Account Created Successfully 🎉",
            `<h3>Hello ${newUser.name},</h3>
            <p>Your student account has been successfully created!</p>
            <p>Student ID: <strong>${newUser._id}</strong></p>
            <br><p>Thank you!</p>`
   );
   res.status(201).json(
    {
        success:true,
        message:"User Created Successfully",
      user:{
    id: newUser._id,
    name: newUser.name,
    role: newUser.role
} 
    });

} catch (error) {
   return res.status(500).json({
    message:"Server Error",
    error:error.message
   })

}
}
// User Login
export const LoginUser=async(req,res)=>{
try {
    const {email,password}=req.body;
    const    newUser=await User.findOne({email});
if(!newUser){
    return res.status(400).json({
        message:"User Not Found"
    });
}
    const isMatch=await bcrypt.compare(password,newUser.password)
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid Credentials"
        })
    }
    // Generate JWT Token
    const token=jwt.sign({id:newUser._id}, 
    process.env.JWT_SECRET,
    {expiresIn:"2h"});  
// Return Token 
res.status(200).json({
    message:"Login Successfully",
    token,
    id:newUser._id,
    name:newUser.name,
    email:newUser.email,
    role:newUser.role
})
} catch (error) {    
    return res.status(500).json({
        message:"Server Error ",
        error:error.message
    })
}
}

// Forget Passsword
export const ForgetPassword=async(req,res)=>{
try {
    const {email}=req.body;
    const newUser=await User.findOne({email} );
    if(!newUser){
        return res.status(400).json({
            message:"User Not Found"
        })
    }
    // Generate crypto Token 
    const resetToken=crypto.randomBytes(20).toString("hex");
    newUser.resetPasswordToken=resetToken;
    newUser.resetPasswordExpire=Date.now()+3600000;
    await newUser.save();

    // Send Email For Link
    const reset_Url = `http://localhost:3000/User/reset/${resetToken}`;
await sendMail(
  newUser.email,
  "Password Reset Request",
  `<p>Click the link below to reset your password:
   <a href="${reset_Url}">${reset_Url}</a></p>
   <br><p>Thank You</p>`
);
    res.status(200).json({
        message:"Link Send Successfully"
    });
} catch (error) {
    return res.status(500).json({
        message:"Server Error ",
        error:error.message
    })
}
}

// Reset Passowrd
export const ResetPassword=async(req,res)=>{
try {
    const {token,newPassword}=req.body;
    const user=await User.findOne({
        resetPasswordToken:token,
        resetPasswordExpire:{$gt:Date.now()}
    });
    if(!user){
        return res.status(400).json({
            message:"Token is Invalid or Expired"
        })
    }
    // new Password 
    user.password=await bcrypt.hash(newPassword,10);
    user.resetPasswordToken=undefined;
    user.resetPasswordExpire=undefined;
    await user.save();
    res.status(200).json({
        message:"Password Reset Successfully"
    })
} catch (error) {
    return res.status(500).json({
        message:"Server Error",
        error:error.message
    })
}
}
// Verify Email
export const verifyEmail=async(req,res)=>{
try {
  
const {token}=req.params;
const newUser=await User.findOne({
verifyEmailToken:token,
verifyEmailExpire:{$gt:Date.now()}
})
if(!newUser){
    return res.status(400).json({
        message:"User Not Found"
    })
}
   
    newUser.isVerified=true;
    newUser.verifyEmailToken=undefined;
    newUser.verifyEmailExpire=undefined;
  await  newUser.save();
  res.status(200).json({
    message:"Email Verified Successfully"
  })
} catch (error) {
    return res.status(500).json({
        message:"Server Error",
        error:error.message
    })
}
}