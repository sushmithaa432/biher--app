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

    if (!faculty) {
      console.log('❌ Faculty not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Faculty not found" });
    }

    console.log('📊 Fetching marks for faculty:', faculty.name, 'Subject:', subject, 'Semester:', semester);

    const query = { facultyId: faculty._id };
    if (subject) query.subject = subject;
    if (semester) query.semester = parseInt(semester);

    const marks = await Marks.find(query)
      .populate("studentId", "name rollNo email")
      .sort({ "studentId.rollNo": 1 });

    console.log(`📊 Found ${marks.length} mark records`);
    res.json({ data: marks });
  } catch (error) {
    console.error('❌ Error fetching marks:', error);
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

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('marksUpdated', {
      studentId: mark.studentId,
      subject: mark.subject,
      updatedMarks: mark
    });

    console.log(`📊 Marks updated for student ${mark.studentId} in ${mark.subject}`);

    res.json({ message: "Marks updated successfully", mark });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get student marks (Student)
exports.getStudentMarks = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) {
      console.log('❌ Student not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Student not found" });
    }

    console.log('📊 Fetching all marks for student:', student.name);

    const marks = await Marks.find({ studentId: student._id })
      .populate("facultyId", "name email")
      .sort({ semester: 1, subject: 1 });

    console.log(`📊 Found ${marks.length} mark records for ${student.name}`);
    res.json({ data: marks });
  } catch (error) {
    console.error('❌ Error fetching student marks:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get student semester marks
exports.getStudentSemesterMarks = async (req, res) => {
  try {
    const { semester } = req.params;
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) {
      console.log('❌ Student not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Student not found" });
    }

    console.log(`📊 Fetching semester ${semester} marks for student:`, student.name);

    const marks = await Marks.find({ studentId: student._id, semester: parseInt(semester) })
      .populate("facultyId", "name email");

    console.log(`📊 Found ${marks.length} subjects in semester ${semester}`);
    res.json({ data: marks });
  } catch (error) {
    console.error('❌ Error fetching semester marks:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get student statistics
exports.getStudentStats = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) {
      console.log('❌ Student not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Student not found" });
    }

    console.log('📊 Calculating statistics for student:', student.name);

    const marks = await Marks.find({ studentId: student._id });

    // Grade points mapping
    const gradePoints = {
      'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6,
      'C+': 5, 'C': 4, 'D+': 3, 'D': 2, 'F': 0
    };

    // Calculate CGPA properly using grade points and credits
    let totalPoints = 0;
    let totalCredits = 0;
    
    marks.forEach(mark => {
      const points = gradePoints[mark.grade] || 0;
      totalPoints += points * (mark.credits || 4);
      totalCredits += (mark.credits || 4);
    });
    
    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;

    // Calculate credits
    const obtainedCredits = marks
      .filter(m => m.passStatus === 'Pass')
      .reduce((sum, m) => sum + (m.credits || 4), 0);

    // Calculate pass percentage
    const passedSubjects = marks.filter((m) => m.passStatus === 'Pass').length;
    const passPercentage = marks.length > 0 ? (passedSubjects / marks.length) * 100 : 0;

    // Semester-wise CGPA
    const semesterStats = {};
    marks.forEach(mark => {
      if (!semesterStats[mark.semester]) {
        semesterStats[mark.semester] = { points: 0, credits: 0, subjects: [] };
      }
      const points = gradePoints[mark.grade] || 0;
      semesterStats[mark.semester].points += points * (mark.credits || 4);
      semesterStats[mark.semester].credits += (mark.credits || 4);
      semesterStats[mark.semester].subjects.push(mark);
    });

    const semesterCGPA = Object.keys(semesterStats).map(sem => ({
      semester: parseInt(sem),
      cgpa: (semesterStats[sem].points / semesterStats[sem].credits).toFixed(2),
      subjects: semesterStats[sem].subjects.length
    })).sort((a, b) => a.semester - b.semester);

    console.log(`📊 Stats calculated - CGPA: ${cgpa}, Credits: ${obtainedCredits}/${totalCredits}`);

    res.json({
      data: {
        cgpa,
        totalSubjects: marks.length,
        passedSubjects,
        failedSubjects: marks.length - passedSubjects,
        passPercentage: Math.round(passPercentage),
        totalCredits,
        obtainedCredits,
        semesterCGPA
      }
    });
  } catch (error) {
    console.error('❌ Error calculating statistics:', error);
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

    // Emit real-time update for bulk upload
    const io = req.app.get('io');
    io.emit('marksBulkUpdated', {
      subject,
      semester,
      facultyId: req.user.userId
    });

    console.log(`📊 Bulk marks uploaded for ${subject} semester ${semester}`);

    res.json({ message: "Marks uploaded successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
