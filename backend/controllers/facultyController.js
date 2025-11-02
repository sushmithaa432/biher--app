const Faculty = require("../models/Faculty");
const Marks = require("../models/Marks");
const Student = require("../models/Student");
const Announcement = require("../models/Announcement");
const Feedback = require("../models/Feedback");

// Get Faculty Dashboard
exports.getDashboard = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.userId });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

    const subjects = faculty.subjects || [];
    const totalStudents = await Student.countDocuments({});

    // Calculate pass percentage for each subject
    const subjectStats = await Promise.all(
      subjects.map(async (subject) => {
        const marks = await Marks.find({ facultyId: faculty._id, subject });
        const passed = marks.filter((m) => (m.FinalManual || m.Final) >= 40).length;
        const passPercentage = marks.length > 0 ? (passed / marks.length) * 100 : 0;

        const avgMarks = marks.length > 0 ? marks.reduce((sum, m) => sum + (m.FinalManual || m.Final), 0) / marks.length : 0;

        return { subject, totalStudents: marks.length, passPercentage, averageMarks: Math.round(avgMarks) };
      })
    );

    res.json({
      faculty: { name: faculty.name, email: faculty.email, rating: faculty.rating, department: faculty.department },
      subjects: subjectStats,
      totalStudents,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Faculty Profile
exports.getProfile = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.userId });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Faculty Profile
exports.updateProfile = async (req, res) => {
  try {
    const faculty = await Faculty.findOneAndUpdate({ userId: req.user.userId }, req.body, { new: true });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });
    res.json({ message: "Profile updated successfully", faculty });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
