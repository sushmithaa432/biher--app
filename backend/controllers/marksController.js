const Marks = require("../models/Marks");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");

// Calculate grade based on final marks
const calculateGrade = (finalMarks) => {
  if (finalMarks >= 96) return "O";
  if (finalMarks >= 91) return "A+";
  if (finalMarks >= 86) return "A";
  if (finalMarks >= 81) return "B+";
  if (finalMarks >= 76) return "B";
  if (finalMarks >= 71) return "C+";
  if (finalMarks >= 61) return "C";
  if (finalMarks >= 51) return "D+";
  if (finalMarks >= 41) return "D";
  return "F";
};

// Get marks for a subject (Faculty)
exports.getMarksForSubject = async (req, res) => {
  try {
    const { subject, semester } = req.query;
    const faculty = await Faculty.findOne({ userId: req.user.userId });

    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

    const query = { facultyId: faculty._id };
    if (subject) query.subject = subject;
    if (semester) query.semester = semester;

    const marks = await Marks.find(query)
      .populate("studentId", "name rollNo email")
      .sort({ "studentId.rollNo": 1 });

    res.json(marks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update marks (Faculty)
exports.updateMarks = async (req, res) => {
  try {
    const { markId } = req.params;
    const updateData = req.body;

    const mark = await Marks.findByIdAndUpdate(markId, updateData, { new: true });
    if (!mark) return res.status(404).json({ error: "Mark record not found" });

    // Recalculate grade and final
    const internalMarks = mark.InternalManual || (mark.CLA1 + mark.CLA2 + mark.CLA3);
    const finalMarks = mark.FinalManual || (internalMarks + mark.Semester + mark.CLA1 + mark.CLA2 + mark.CLA3 + mark.A1 + mark.A2 + mark.A3);
    mark.grade = calculateGrade(finalMarks);
    mark.passStatus = finalMarks >= 40 ? "Pass" : "Fail";
    await mark.save();

    res.json({ message: "Marks updated successfully", mark });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student marks (Student)
exports.getStudentMarks = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const marks = await Marks.find({ studentId: student._id })
      .populate("facultyId", "name email subject")
      .sort({ semester: 1, subject: 1 });

    res.json(marks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student semester marks
exports.getStudentSemesterMarks = async (req, res) => {
  try {
    const { semester } = req.params;
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const marks = await Marks.find({ studentId: student._id, semester: parseInt(semester) })
      .populate("facultyId", "name email");

    res.json(marks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student statistics
exports.getStudentStats = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const marks = await Marks.find({ studentId: student._id });

    // Calculate CGPA
    const totalMarks = marks.reduce((sum, m) => sum + (m.FinalManual || m.Final || 0), 0);
    const cgpa = marks.length > 0 ? (totalMarks / marks.length) / 10 : 0;

    // Calculate pass percentage
    const passedSubjects = marks.filter((m) => (m.FinalManual || m.Final || 0) >= 40).length;
    const passPercentage = marks.length > 0 ? (passedSubjects / marks.length) * 100 : 0;

    res.json({
      cgpa: cgpa.toFixed(2),
      totalSubjects: marks.length,
      passedSubjects,
      failedSubjects: marks.length - passedSubjects,
      passPercentage: Math.round(passPercentage),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Bulk upload marks (Faculty)
exports.bulkUploadMarks = async (req, res) => {
  try {
    const { subject, semester, marksData } = req.body; // marksData: Array of { rollNo, CLA1, CLA2, etc. }

    for (const data of marksData) {
      const student = await Student.findOne({ rollNo: data.rollNo });
      if (!student) continue;

      const faculty = await Faculty.findOne({ userId: req.user.userId });
      if (!faculty) return res.status(404).json({ error: "Faculty not found" });

      const existingMark = await Marks.findOne({ studentId: student._id, subject, semester });

      if (existingMark) {
        Object.assign(existingMark, data);
        await existingMark.save();
      } else {
        const newMark = new Marks({
          studentId: student._id,
          facultyId: faculty._id,
          subject,
          semester,
          ...data,
        });
        await newMark.save();
      }
    }

    res.json({ message: "Marks uploaded successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
