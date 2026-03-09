// In this file We define the Route for the Enrollment

import express from "express";
import { getEnrollStudent,EnrollStudent,UnEnroll,EnrollmentProgress,EnrollmentStatus } from "../Controllers/enrollmentController.js";
import {protect} from "../Middleware/middleware.js";

const Enrollrouter=express.Router();
Enrollrouter.post("/enroll/:id",protect, EnrollStudent);
Enrollrouter.get("/get/:id",protect,getEnrollStudent);
Enrollrouter.delete("/delete/:courseId/:userId",protect,UnEnroll);
Enrollrouter.get("/status/:courseId/:userId",protect,EnrollmentStatus);
Enrollrouter.put("/progress/:courseId/:userId",protect,EnrollmentProgress);
export default Enrollrouter;