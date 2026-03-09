// In this file We Define the Path for Our Code
import express from "express";
import { RegisterUser,LoginUser,ResetPassword,ForgetPassword,verifyEmail } from "../Controllers/authController.js";

const Authrouter=express.Router();
Authrouter.post("/create",RegisterUser);
Authrouter.post("/login",LoginUser);
Authrouter.post("/reset",ResetPassword);
Authrouter.post("/forget", ForgetPassword);
Authrouter.get("/verify/:token",verifyEmail);
export default Authrouter;