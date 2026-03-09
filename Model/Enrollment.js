// In this Model we Create the Model For Enrollment Module 
import mongoose from 'mongoose';
const EnrollmentSchema=mongoose.Schema({
    student:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    course:{type:mongoose.Schema.Types.ObjectId,ref:"Course",required:true},
    progress:{type:Number,default:0},
    completed:{type:Boolean,default:false}

},
{
    timestamps:true
});
// Create A Model 
const Enrollment=mongoose.model("Enrollment",EnrollmentSchema);
export default Enrollment;
