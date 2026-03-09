// // In this File We Write the Code for Multer
// import path from "path";
// import multer from "multer";

// const avatarStorage=multer.diskStorage({
//     destination:(req,file,cb)=>{
//     cb(null,"public/uploads/avatar");
//     },
//     filename:(req,file,cb)=>{
//         const ext=path.extname(file.originalname);
//         cb(null,`${Date.now()}_${Math.random()} ${ext}`);

//     }
// });
// const avatarFileFilter=(req,file,cb)=>{
//     if(file.mimetype.startsWith("image/") ||
// file.mimetype.startsWith("video/")){
//         cb(null,true);
//     }else{
//         cb(new Error("Only Images and Video Files are Allowed:"),false);

//     }
// };
// const avatarUpload=multer({
//     storage:avatarStorage,
//     fileFilter:avatarFileFilter,
//      limits:{fileSize:5*1024*1024}
// });
// export default avatarUpload;


// Middleware/multer.js (for avatar uploads - local storage)
import path from "path";
import multer from "multer";
import fs from "fs";

// Ensure directory exists
const avatarDir = "public/uploads/avatar";
if (!fs.existsSync(avatarDir)) {
  fs.mkdirSync(avatarDir, { recursive: true });
}

const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, avatarDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    // Remove space in filename
    cb(null, `${Date.now()}_${Math.random().toString(36).substring(7)}${ext}`);
  }
});

const avatarFileFilter = (req, file, cb) => {
  // For avatar, only allow images
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed for avatar!"), false);
  }
};

const avatarUpload = multer({
  storage: avatarStorage,
  fileFilter: avatarFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

export default avatarUpload;