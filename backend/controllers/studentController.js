const Student = require("../models/Student");
const Marks = require("../models/Marks");

// Get Student Dashboard
exports.getDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    // Get marks
    const marks = await Marks.find({ studentId: student._id });

    // Calculate statistics
    const totalSubjects = marks.length;
    const passedSubjects = marks.filter((m) => (m.FinalManual || m.Final || 0) >= 40).length;
    const failedSubjects = totalSubjects - passedSubjects;

    // Calculate CGPA
    const totalMarks = marks.reduce((sum, m) => sum + (m.FinalManual || m.Final || 0), 0);
    const cgpa = totalSubjects > 0 ? (totalMarks / totalSubjects / 10).toFixed(2) : "0.00";

    // Calculate total and obtained credits
    const totalCredits = marks.reduce((sum, m) => sum + (m.credits || 0), 0);
    const obtainedCredits = marks.filter((m) => (m.FinalManual || m.Final || 0) >= 40).reduce((sum, m) => sum + (m.credits || 0), 0);

    res.json({
      student: {
        name: student.name,
        rollNo: student.rollNo,
        email: student.email,
        department: student.department,
        semester: student.semester,
      },
      statistics: {
        cgpa,
        totalSubjects,
        passedSubjects,
        failedSubjects,
        totalCredits,
        obtainedCredits,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Student Profile
exports.getProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Student Profile
exports.updateProfile = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate({ userId: req.user.userId }, req.body, { new: true });
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Profile updated successfully", student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Student Backlogs
exports.getBacklogs = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const backlogs = await Marks.find({
      studentId: student._id,
      $expr: { $lt: [{ $cond: [{ $ne: ["$FinalManual", null] }, "$FinalManual", "$Final"] }, 40] },
    })
      .populate("facultyId", "name email")
      .select("subject semester grade");

    res.json({
      totalBacklogs: backlogs.length,
      backlogs,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Student Semester Info
exports.getSemesterInfo = async (req, res) => {
  try {
    const { semester } = req.params;
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const marks = await Marks.find({ studentId: student._id, semester: parseInt(semester) })
      .populate("facultyId", "name email");

    // Calculate semester statistics
    const totalMarks = marks.reduce((sum, m) => sum + (m.FinalManual || m.Final || 0), 0);
    const passedSubjects = marks.filter((m) => (m.FinalManual || m.Final || 0) >= 40).length;
    const totalCredits = marks.reduce((sum, m) => sum + (m.credits || 0), 0);
    const obtainedCredits = marks.filter((m) => (m.FinalManual || m.Final || 0) >= 40).reduce((sum, m) => sum + (m.credits || 0), 0);

    res.json({
      semester,
      subjects: marks,
      statistics: {
        totalSubjects: marks.length,
        passedSubjects,
        failedSubjects: marks.length - passedSubjects,
        totalCredits,
        obtainedCredits,
        averageMarks: marks.length > 0 ? Math.round(totalMarks / marks.length) : 0,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
