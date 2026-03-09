// In This File We Create Controller for User 

import User from "../Model/User.js";
import {protect} from "../Middleware/middleware.js";
import bcrypt from "bcrypt";
// User Getting Into The profile
export const getmyprofile=async(req,res)=>{
    try {
        const user=req.user;
        if(!user){
            return res.status(400).json({
                message:"User Not Found"
            });
        }
          res.json({
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                createdAt:user.createdAt
            });
    } catch (error) {
        return res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Update profile 
export const updateprofile=async(req,res)=>{
    try {
       const  user=req.user;
       if(!user){
        return res.status(400).json({
            message:"User not Found"
        });

       }
if(req.body.name){
    user.name=req.body.name;
}
if(req.body.email){
    user.email=req.body.email;
}

 // Update password if provided
    if (req.body.password) {
      user.password = req.body.password; // hashed automatically by pre-save hook
    }
// Store The Updated Values Here
const updatedUser=await user.save();
res.status(200).json({
    id:updatedUser._id,
    name:updatedUser.name,
    email:updatedUser.email,
    role:updatedUser.role,
    updatedAt:updatedUser.updatedAt
})

    } catch (error) {
        return res.status(500).json({
            message:"Server Errror",
            error:error.message
        });
    }
}
// Delete All User
export const deleteUser=async(req,res)=>{
try {
    const user=req.user;
    if(!req.user.isadmin){
return res.status(404).json({
    message:"Access Denied! Only Admin Can Delete the User!"
});

    }
    const userId=req.params.id;
    const deleteUser=await User.findByIdAndDelete(userId);
    if(!deleteUser){
        return res.status(404).json(
            {
                message:"User Not Found !"
            }
        );

    }
    res.status(200).json({
        message:`User ${deleteUser} Deleted Successfully!`
    });

} catch (error) {
    return res.status(500).json({
        message:"Server Error",
        error:error.message
    })
}
}