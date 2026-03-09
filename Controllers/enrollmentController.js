import Course from "../Model/Course.js";
import Enrollment from "../Model/Enrollment.js";
import User from "../Model/User.js";

// Get All Enrolled Students
export const getEnrollStudent = async (req, res) => {
    try {
        const courseId = req.params.id;

        // Find all enrollment documents for this course
        const enrollments = await Enrollment.find({ course: courseId }).populate("student", "name email role");
        if (!enrollments || enrollments.length === 0) {
            return res.status(404).json({ message: "No Student Is Enrolled In This Course" });
        }
        // Extract valid student details
        const students = enrollments.map(e => e.student).filter(s => s !== null);
        res.status(200).json({message: "All Enrolled Students Retrieved Successfully",
        students
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Enroll a Student
export const EnrollStudent = async (req, res) => {
    try {
        const user = req.user; 
        const courseId = req.params.id;
        if (user.role !== "Student") {
            return res.status(403).json({ message: "Only Students Can Enroll In A Course!" });
        }
        const course = await Course.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course Not Found!" });
        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({ student: user._id, course: courseId });
        if (existingEnrollment) return res.status(400).json({ message: "You are already enrolled!" });
        // Add student to Course.students array
        course.students.push(user._id);
        course.enrolledStudent = course.students.length;
        await course.save();
        // Create Enrollment document
        await Enrollment.create({
            student: user._id,
            course: course._id,
            progress: 0,
            completed: false
        });
        res.status(200).json({ message: "Student Enrolled Successfully" });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
// Unenroll a Student
export const UnEnroll = async (req, res) => {
    try {
        const { courseId, userId } = req.params;
        // Remove from Course.students array
        const course = await Course.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course Not Found!" });
        course.students = course.students.filter(id => id.toString() !== userId);
        course.enrolledStudent = course.students.length;
        await course.save();
        // Remove Enrollment document
        const enrollment = await Enrollment.findOneAndDelete({ course: courseId, student: userId });
        if (!enrollment) {
            return res.status(404).json({ message: "Student was not enrolled in this course" });
        }
        res.status(200).json({ message: `Student ${userId} has been successfully unenrolled from course ${courseId}` });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// Check Enrollment Status 
export const EnrollmentStatus=async(req,res)=>{
    try {
        const {courseId,userId}=req.params;
        const enrollment=await Enrollment.findOne({course:courseId, student:userId});
          if(!enrollment){
            return res.status(404).json({message:"Student Is Not Enrolled In This Course!"})
          }
          res.status(200).json({
            message:"Student Is Enrolled!!",
            enrollment:{
            student:enrollment.student,
            course:enrollment.course,
            progress:enrollment.progress,
            completed:enrollment.completed,
            enrolledAt:enrollment.createdAt
            }
          });
    } catch (error) {
        return res.status(500).json({message:"Server Error",
            error:error.message
        })
    }
}

// Track The Enrollment Progress
export const EnrollmentProgress=async(req,res)=>{
    try {
        const {courseId,userId}=req.params;
        const {progress}=req.body;
        // Validate Progress
        if(progress<0 || progress>100){
        return res.status(400).json({
            message:"Progress Must Be Between 0 and 100!"
        });
        }
        if (req.user.role !== "Student" && req.user.role !== "admin") {
    return res.status(403).json({
        message: "Only Student or Admin can update progress"
    });
}
        // Find Enrollment 
        const enrollment =await Enrollment.findOne({course:courseId , student:userId});
        if(!enrollment){
            return res.status(404).json({message:"Student are Not Enrolled In This Course!"});
        }
        // Update Progress
        enrollment.progress=progress;
        if(progress==100){
            enrollment.completed=true;   
        }
        await enrollment.save();
        res.status(200).json({message:"Enrollment Progress Updated Successfully!",
            enrollment
        });

    } catch (error) {
        return res.status(500).json({message:"Server Error",
            error:error.message
        });
    }
}