// In This File We Define route For Course Module
import { CreateCourse, getAllCourse,getSingleCourse,UpdateCourse,DeleteCourse,EnrollStudent } from "../Controllers/courseController.js";
import express from "express";
import { protect } from "../Middleware/middleware.js";
const CourseRouter=express.Router();
CourseRouter.post("/create",protect, CreateCourse);
CourseRouter.get("/get",getAllCourse);
CourseRouter.get("/get/:id",getSingleCourse);
CourseRouter.put("/update/:id",protect, UpdateCourse);
CourseRouter.delete("/delete/:id", protect, DeleteCourse);
CourseRouter.post("/enroll/:id",protect,EnrollStudent);
export default CourseRouter;