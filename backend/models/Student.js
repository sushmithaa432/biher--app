const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rollNo: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    department: { type: String, required: true },
    semester: { type: Number, required: true },
    batch: { type: Number }, // Year of admission
    gpa: { type: Number, default: 0 },
    cgpa: { type: Number, default: 0 },
    totalCredits: { type: Number, default: 0 },
    obtainedCredits: { type: Number, default: 0 },
    profilePicture: { type: String }, // URL to profile image
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
