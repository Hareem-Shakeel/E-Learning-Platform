// IN This File We Write The Code  For Uploading Video On Cloudinary
// Middleware/videoUpload.js
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

console.log("🎥 Setting up video upload middleware...");

// Log cloudinary config to verify
console.log("☁️ Cloudinary Config Check:");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME);
console.log("API Key exists:", !!(process.env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY));
console.log("API Secret exists:", !!(process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET));

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "elearning_lessons",
    resource_type: "video",
    allowed_formats: ["mp4", "mov", "avi", "mkv", "webm"]
  }
});

const fileFilter = (req, file, cb) => {
  console.log("📁 File filter checking:", file.mimetype);
  console.log("📁 File originalname:", file.originalname);
  console.log("📁 File fieldname:", file.fieldname);
  
  if (file.mimetype.startsWith('video/')) {
    console.log("✅ Video file accepted");
    cb(null, true);
  } else {
    console.log("❌ Rejected - not a video file");
    cb(new Error('Only video files are allowed!'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit
  }
});

// WRAP THE MIDDLEWARE TO CATCH ERRORS
const videoUpload = {
  single: (fieldName) => {
    return (req, res, next) => {
      console.log(`\n========== UPLOAD PROCESS START ==========`);
      console.log(`Field name: ${fieldName}`);
      console.log(`Headers content-type: ${req.headers['content-type']}`);
      
      const uploadMiddleware = upload.single(fieldName);
      
      uploadMiddleware(req, res, function(err) {
        if (err) {
          console.log("\n❌❌❌ UPLOAD ERROR DETECTED ❌❌❌");
          console.log("Error constructor:", err.constructor.name);
          console.log("Error message:", err.message);
          console.log("Error stack:", err.stack);
          
          // Check if error is an object that's being stringified
          if (err.message === '[object Object]' || err.toString() === '[object Object]') {
            console.log("🔥 FOUND THE ISSUE! The error itself is an object:");
            console.log("Full error object:", JSON.stringify(err, null, 2));
          }
          
          // Try to see if there's more info in the error
          if (err.cause) {
            console.log("Error cause:", err.cause);
          }
          
          if (err.code) {
            console.log("Error code:", err.code);
          }
          
          return res.status(400).json({ 
            success: false,
            message: "Upload error", 
            error: err.message || "Unknown upload error"
          });
        }
        
        console.log("\n✅✅✅ UPLOAD SUCCESSFUL ✅✅✅");
        if (req.file) {
          console.log("File details:");
          console.log("  - Fieldname:", req.file.fieldname);
          console.log("  - Original name:", req.file.originalname);
          console.log("  - Filename (Cloudinary public_id):", req.file.filename);
          console.log("  - Path (Cloudinary URL):", req.file.path);
          console.log("  - Size:", req.file.size, "bytes");
          console.log("  - Mimetype:", req.file.mimetype);
        } else {
          console.log("No file in request after upload!");
        }
        
        next();
      });
    };
  }
};

console.log("✅ Video upload middleware ready");
export default videoUpload;