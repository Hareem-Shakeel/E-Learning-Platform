// In This file WE create A database 

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
try {
   await mongoose.connect(process.env.Mongo_Url);
    //For Debbugging
    mongoose.set("debug",true); 


} catch (error) {
    console.error('Something Went Wrong ${error}');
    process.exit();
}