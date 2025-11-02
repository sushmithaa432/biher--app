const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    facultyId: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty", required: true },
    subject: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }], // List of student IDs
    semester: { type: Number },
    department: { type: String },
    attachments: [{ type: String }], // URLs to attached files
    isUrgent: { type: Boolean, default: false },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }], // Students who read it
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", announcementSchema);
