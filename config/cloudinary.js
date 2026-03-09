// This Is the Cloudinary File
// import {v2 as cloudinary} from "cloudinary";

// import dotenv from "dotenv";
// dotenv.config();
// cloudinary.config({
//     cloud_name:process.env.CLOUD_NAME,
//     api_key:process.env.CLOUDINARY_API_KEY,
//     api_secret:process.env.CLOUDINARY_API_SECRET
// })

// export default cloudinary;

import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

console.log("\n========== CLOUDINARY CONFIG ==========");
console.log("CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME ? `"${process.env.CLOUDINARY_CLOUD_NAME}"` : "❌ MISSING");
console.log("CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY ? `"${process.env.CLOUDINARY_API_KEY.substring(0, 5)}..."` : "❌ MISSING");
console.log("CLOUDINARY_API_SECRET:", process.env.CLOUDINARY_API_SECRET ? "✅ Present (hidden)" : "❌ MISSING");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log("\n📋 Cloudinary config set with:");
console.log("cloud_name:", cloudinary.config().cloud_name);
console.log("api_key:", cloudinary.config().api_key ? "✅ Set" : "❌ Not set");
console.log("api_secret:", cloudinary.config().api_secret ? "✅ Set" : "❌ Not set");

// Test the connection with more detailed error handling
console.log("\n🔄 Testing Cloudinary connection...");

// Method 1: Using ping
cloudinary.api.ping()
  .then(result => {
    console.log("✅ Cloudinary connection successful!");
    console.log("Response:", result);
  })
  .catch(err => {
    console.log("\n❌❌❌ CLOUDINARY CONNECTION FAILED ❌❌❌");
    console.log("Error name:", err.name);
    console.log("Error message:", err.message);
    console.log("Error code:", err.code);
    console.log("HTTP code:", err.http_code);
    console.log("Full error object:", JSON.stringify(err, null, 2));
    
    // Try alternative method to get more info
    console.log("\n🔄 Trying alternative connection test...");
    cloudinary.api.resources({ max_results: 1 })
      .then(result => {
        console.log("✅ Alternative test successful!");
      })
      .catch(altErr => {
        console.log("❌ Alternative test failed:", altErr.message);
      });
  });

export default cloudinary;