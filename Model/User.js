// In this File We Create the Model For User 
import mongoose from "mongoose";
import bcrypt from "bcrypt";


const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Student", "Instructor", "admin"], default: "Student" },
    bio: { type: String },
    isVerified: { type: Boolean, default: false },
    verifyEmailToken: { type: String, default: null },
    verifyEmailExpire: { type: Date },
    resetPasswordToken: { type: String },
resetPasswordExpire: { type: Date },
}, {
    timestamps: true
});

// Password hashing
UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// Method to compare password during login
UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Create model
const User = mongoose.model("User", UserSchema);
export default User;