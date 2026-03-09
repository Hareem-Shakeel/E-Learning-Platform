// In This File We Define Route for Lesson Controller
import express from 'express';
import { CreateLesson,getAllLesson,getsingleLesson,UpdateLesson,DeleteLesson,RecordLesson } from '../Controllers/lessonController.js';
import { protect } from '../Middleware/middleware.js';
import videoUpload from "../Middleware/videoUpload.js";

const LessonRouter=express.Router();
LessonRouter.post("/create", protect, videoUpload.single("video"), CreateLesson);
LessonRouter.get("/get/:courseId",protect,getAllLesson);
LessonRouter.get("/single/:id",protect,getsingleLesson);
LessonRouter.put("/update/:id",protect,UpdateLesson);
LessonRouter.delete("/delete/:id",protect,DeleteLesson);
LessonRouter.post("/record",protect,RecordLesson);
export default LessonRouter;

// // Routes/LessonRoute.js
// import express from 'express';
// import { 
//   CreateLesson, 
//   getAllLesson, 
//   getsingleLesson, 
//   UpdateLesson, 
//   DeleteLesson, 
//   RecordLesson 
// } from '../Controllers/lessonController.js';
// import { protect } from '../Middleware/middleware.js';
// import videoUpload from "../Middleware/videoUpload.js";

// const LessonRouter = express.Router();

// // Add route-specific logging
// LessonRouter.use((req, res, next) => {
//   console.log(`📚 Lesson Route: ${req.method} ${req.url}`);
//   next();
// });

// // IMPORTANT: The field name must match what you send in Postman
// // If you're using "video" as the field name in Postman, this is correct
// LessonRouter.post("/create", protect, videoUpload.single("video"), CreateLesson);

// // Other routes
// LessonRouter.get("/get/:courseId", protect, getAllLesson);
// LessonRouter.get("/single/:id", protect, getsingleLesson);
// LessonRouter.put("/update/:id", protect, UpdateLesson);
// LessonRouter.delete("/delete/:id", protect, DeleteLesson);
// LessonRouter.post("/record", protect, RecordLesson);

// export default LessonRouter;