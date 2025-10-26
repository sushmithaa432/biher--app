const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    facultyId: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
    subject: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comments: { type: String },
    categories: {
      teachingQuality: { type: Number, min: 1, max: 5 },
      communicationSkills: { type: Number, min: 1, max: 5 },
      availability: { type: Number, min: 1, max: 5 },
      subjectKnowledge: { type: Number, min: 1, max: 5 },
    },
    anonymous: { type: Boolean, default: false },
    semester: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
