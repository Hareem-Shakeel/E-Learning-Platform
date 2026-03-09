// In this file We Create The Model For Lesson Module 
import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Lesson title is required"],
    trim: true
  },
  videoUrl: {
    type: String,
    required: [true, "Video URL is required"]
  },
  duration: {
    type: Number,
    default: 0,
    min: [0, "Duration cannot be negative"]
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: [true, "Course ID is required"]
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Ensure unique order per course
lessonSchema.index({ course: 1, order: 1 }, { unique: true });

const Lesson = mongoose.model("Lesson", lessonSchema);
export default Lesson;
