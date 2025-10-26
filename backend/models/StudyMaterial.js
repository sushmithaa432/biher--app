const mongoose = require("mongoose");

const studyMaterialSchema = new mongoose.Schema(
  {
    facultyId: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
    subject: { type: String, required: true },
    folder: { type: String, default: "General" },
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String, enum: ["Notes", "Books", "Videos", "Practice", "Solutions", "Other"], default: "Other" },
    link: { type: String }, // External link (YouTube, Drive, etc.)
    fileName: { type: String },
    fileUrl: { type: String }, // Uploaded file URL
    fileSize: { type: Number }, // File size in bytes
    fileMimeType: { type: String },
    semester: { type: Number },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudyMaterial", studyMaterialSchema);
