// In This File We Define All the Functionalities Of Lesson Controller
// import Course from "../Model/Course.js";
// import Lesson from "../Model/Lesson.js";
// import cloudinary from "../config/cloudinary.js";

// Create Lesson
// export const CreateLesson = async (req, res) => {
//   try {
//     console.log("REQ.BODY:", req.body);
//     console.log("REQ.FILE:", req.file);

//     const { title, duration, course, order } = req.body;
//     if (!req.file) {
//       return res.status(400).json({ message: "Video file is required" });
//     }
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       resource_type: "video",
//       folder: "lessons",
//     });
//     const lesson = new Lesson({
//       title,
//       videoUrl: result.secure_url,
//       duration,
//       course,
//       order,
//     });
//     await lesson.save();
//     res.status(200).json({
//       message: "Lesson Created Successfully!",
//       lesson,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       message: "Server Error",
//       error: error.message,
//     });
//   }
// };

import Lesson from "../Model/Lesson.js";
import cloudinary from "../config/cloudinary.js";
import Course from "../Model/Course.js";
// ==================== CREATE LESSON ====================
export const CreateLesson = async (req, res) => {
  try {
    console.log("\n CREATE LESSON REQUEST RECEIVED");
    console.log("Body:", req.body);
    console.log("File:", req.file ? "File received" : " No file");

    const { title, duration, course, order } = req.body;

    // VALIDATION
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file is required"
      });
    }

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    if (!course) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required"
      });
    }

    console.log("Video uploaded to Cloudinary");
    console.log("Video URL:", req.file.path);

    // Create new lesson
    const lessonData = {
      title: title,
      videoUrl: req.file.path, // This is the Cloudinary URL
      duration: duration ? parseInt(duration) : 0,
      course: course,
      order: order ? parseInt(order) : 0
    };

    console.log("Creating lesson with data:", lessonData);

    const lesson = new Lesson(lessonData);
    await lesson.save();

    console.log("Lesson saved to database with ID:", lesson._id);

    // Send response
    return res.status(201).json({
      success: true,
      message: "Lesson created successfully",
      lesson: {
        id: lesson._id,
        title: lesson.title,
        videoUrl: lesson.videoUrl,
        duration: lesson.duration,
        course: lesson.course,
        order: lesson.order,
        createdAt: lesson.createdAt
      }
    });

  } catch (error) {
    console.error(" Error creating lesson:", error);

    // Handle duplicate key error (same order in same course)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A lesson with this order number already exists in this course"
      });
    }

    // Handle validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: errors
      });
    }

    // Handle other errors
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};


// Get All The Lesson
export const getAllLesson=async(req,res)=>{
    try {
        const {courseId}=req.params;
        // Find Lesson
        const lesson=await Lesson.find({course:courseId}).sort({order:1});
        res.status(200).json({
            message:"Lesson Fetched Successfully!",
            lesson
        });
    } catch (error) {
        return res.status(500).json({
            message:"Server Error", 
            error:error.message
        });
    }
}

// Get Single Lesson
export const getsingleLesson=async(req,res)=>{
    try {
        const {id}=req.params;
        const lesson=await Lesson.findById(id);
        if(!lesson){
            return res.status(400).json({
                message:"Lesson Not Found"});
        }
        res.status(200).json({
            message:"Lesson Fetched Successfully!",
            lesson
        })

    } catch (error) {
        return res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Update Lesson 
export const UpdateLesson=async(req,res)=>{
    try {
        const {id}=req.params;
        const lesson=await Lesson.findByIdAndUpdate(id, req.body,{new:true});
        if(!lesson){
            return res.status(404).json({
                message:"Lesson Not Found!Please Create A Lesson"});
        }
        res.status(200).json({
            message:"Lesson Updated SuccessFully!", 
            lesson});
    } catch (error) {
        return res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Delete Lesson 
export const DeleteLesson = async (req,res)=>{
    try {

        const {id} = req.params;

        const lesson = await Lesson.findByIdAndDelete(id);

        if(!lesson){
            return res.status(404).json({
                message:"Lesson Not Found"
            })
        }

        res.status(200).json({
            message:"Lesson Deleted Successfully!",
            lesson
        });

    } catch (error) {

        return res.status(500).json({
            message:"Server Error",
            error:error.message
        });

    }
}

// Record Lesson
export const RecordLesson=async(req,res)=>{
    try {
        const {lesson}=req.body;
        for(let i=0; i<lesson.length; i++){
await Lesson.findByIdAndUpdate(lesson[i].id,{
order:lesson[i].order
});
 }
   res.status(200).json({
            message:"Lesson Recorded Successfully!",
            lesson})

    } catch (error) {
        return res.status(500).json({
            message: "Server Error", 
            error:error.message});
    }
}
