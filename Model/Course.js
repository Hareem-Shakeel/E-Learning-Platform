// In This File We Create Modle For Course Module 
import mongoose from 'mongoose';

const CourseSchema = mongoose.Schema({
title:{type:String,required:true},
description:{type:String,required:true},
price:{type:Number,default:0},
thumbnail:{type:String},
category:{type:String},
level:{type:String,enum:["beginner","intermediate","advanced"]},
instructor:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
lesson:[{type:mongoose.Schema.Types.ObjectId,ref:"Lesson"}],
students:[{type:mongoose.Schema.Types.ObjectId,ref:"User"}],

enrolledStudent:{type:Number,default:0}
},{
timestamps:true
});
// Create A Model

const Course=mongoose.model("Course",CourseSchema);
export default Course;