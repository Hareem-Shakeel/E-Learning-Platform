// In This File We write all Functionalities for Courses

import Course from "../Model/Course.js";

// Create A Course Instructor Only
export const CreateCourse=async(req,res)=>{
    try {
      const {title,description,price,thumbnail,category,level,instructor,lesson,enrolledStudent}  =req.body;
// Check The Required Fields
if(!title || !description || !instructor ){
 res.status(400).json({
    message:"Please Fill All The Required Fields"
 });
}
// Course Must Be Created BY Instructor
if(req.user.role !="Instructor"){
    res.status(403).json({
        message:"Only Instructor Can Create Courses! "
    });
}

// NOW Create A Course
const course=await Course.create({
    title,
    description,
    price:price || 0,
    thumbnail,
    category:category ||"General",
    level,
    instructor:req.user.id,

})
res.status(201).json({
    message:"Course Created Successfully"
})
    } catch (error) {
        res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Get All Courses Public
export const getAllCourse=async(req,res)=>{
    try {
  const courses=await Course.find()
  .populate("instructor","name email role")
  .populate("lesson");
  res.status(200).json({
    message:"Courses Reterived Successfully!",
    count:courses.length,
    courses
  })
    } catch (error) {
       res.status(500).json({
        message:"Server Error",
        error:error.message
       }); 
    }
}

// Get Single Course
export const getSingleCourse=async(req,res)=>{
    try {
        const courseId=req.params.id;
        const course=await Course.findById(courseId)
        .populate("instructor","name email role")
        // .populate("lesson");

        if(!course){
            res.status(400).json({
                message:"Course Not Found "
            });
        }
        res.status(200).json({
            message:"Course Reterived Successfully",
            course
        })
    } catch (error) {
        res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Update Course
export const UpdateCourse=async(req,res)=>
{
    try {
        const courseId=req.params.id;
        const user=req.user;
        // Find The Course
        const course=await Course.findById(courseId);
        // Check That Course Is Available Or Not
        if(!course){
            return res.status(400).json({
                message:"Course Is Not Found"
            })
        }
        // User Must BE Admin or Instructor
        if(course.instructor.toString()!== user._id.toString() && user.role!="admin"){
        return res.status(403).json({
            message:"Course Not Found"
        });
        }
        // Fields That Will Allow For Updation
        const {title,description,price,thumbnail,category,level}=req.body;
        if(title){course.title=title;}
        if(description){course.description=description; }
        if(price){course.price=price;}
        if(thumbnail){course.thumbnail=thumbnail;}
        if(category){course.category=category;}
        if(level){course.level=level;}

        const updatedCourse=await course.save()
        res.status(200).json({
            message:"Course Updated Successfully",
            course:updatedCourse
        })
    } catch (error) {
        res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Delete Course 
export const DeleteCourse=async(req,res)=>{
    try {
            const user=req.user;
    if(req.user.role !=="admin"){
return res.status(404).json({
    message:"Access Denied! Only Admin Can Delete the User!"
});
    }
    const courseId=req.params.id;
    const deleteCourse=await Course.findByIdAndDelete(courseId);
    if(!deleteCourse){
        return res.status(404).json({
            message:"Course Not Found"
        });      
    }
    res.status(200).json({
        message:"Course Deleted Successfully"
    })
    } catch (error) {
        res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}

// Enroll  Student
export const EnrollStudent=async(req,res)=>{
    try {
        const user=req.user;
        const courseId=req.params.id;
        // Only Student Can Enroll 
        if(user.role!=="Student"){
            return res.status(403).json({
                message:"Only Student Can Enroll In The Course!"
            })
        }
        // Find Course
        const course=await Course.findById(courseId);
        if(!course){
        return  res.status(403).json({
                message:"Course Not Found!"
            });
        }
        // Check If Already Enrolled
        if(course.students.includes(user._id)){
            return res.status(400).json({
                message:"You are Already Enrolled In This Course!"
            });
        }
        // Add Student

course.students.push(user._id);
course.enrolledStudent = course.students.length;
await course.save();
        res.status(200).json({
            message:"Enrolled Student",
        })

    } catch (error) {
        res.status(500).json({
            message:"Server Error",
            error:error.message
        })
    }
}