const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    facultyId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    department: { type: String, required: true },
    designation: { type: String }, // e.g., "Associate Professor", "Assistant Professor"
    specialization: { type: String },
    qualifications: [{ type: String }],
    profilePicture: { type: String }, // URL to profile image
    rating: { type: Number, default: 0, min: 0, max: 5 },
    subjects: [{ type: String }], // List of subjects taught
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faculty", facultySchema);
