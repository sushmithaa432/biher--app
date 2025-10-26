const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    facultyId: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
    subject: { type: String, required: true },
    semester: { type: Number, required: true },
    CLA1: { type: Number, default: 0 }, // Continuous Learning Assessment 1
    CLA2: { type: Number, default: 0 },
    CLA3: { type: Number, default: 0 },
    A1: { type: Number, default: 0 }, // Assignment 1
    A2: { type: Number, default: 0 },
    A3: { type: Number, default: 0 },
    Internal: { type: Number, default: 0 }, // Internal Assessment
    Semester: { type: Number, default: 0 }, // Mid Semester
    Final: { type: Number, default: 0 }, // Final Exam
    InternalManual: { type: Number }, // Manual override for internal
    FinalManual: { type: Number }, // Manual override for final
    credits: { type: Number, default: 4 },
    grade: { type: String, enum: ["O", "A+", "A", "B+", "B", "C+", "C", "D+", "D", "F"], },
    passStatus: { type: String, enum: ["Pass", "Fail"], },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Marks", marksSchema);
