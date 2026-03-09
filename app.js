// This is the main File where We Connect All The Files
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Authrouter from "./Routes/authRoute.js";
import Userrouter from "./Routes/userRoute.js";
import { protect } from "./Middleware/middleware.js";
import CourseRouter from "./Routes/CourseRoute.js";
import Enrollrouter from "./Routes/EnrollmentRoute.js";
import LessonRouter from "./Routes/LessonRoute.js";

dotenv.config();
const app = express();


app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

//  Serve static files (optional)
app.use("/public", express.static("public"));

// MongoDB Connection
mongoose.connect(process.env.Mongo_Url, {

})
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log("MongoDB Connection Error:", err));

// 🔹 Auth routes
app.use("/User", Authrouter);
app.use("/User",Userrouter);
app.use("/Course",CourseRouter);
app.use("/Enrollment", Enrollrouter);
app.use("/Lesson",LessonRouter);
//  Basic route to test server
app.get("/", (req, res) => {
    res.send("Server is Running ");
});

//  Creating Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is Running on Port ${PORT} `));