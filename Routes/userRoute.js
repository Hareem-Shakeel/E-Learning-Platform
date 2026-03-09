// In This File We Create A Route for User 
import express from "express";
import { getmyprofile, updateprofile ,deleteUser} from "../Controllers/UserController.js";
import { protect } from "../Middleware/middleware.js";

const Userrouter=express.Router();
Userrouter.get("/profile",protect,getmyprofile);
Userrouter.put("/profile",protect,updateprofile);
Userrouter.delete("/profile/:id",protect,deleteUser);
export default Userrouter;