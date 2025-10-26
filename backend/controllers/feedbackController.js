const Feedback = require("../models/Feedback");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");

// Get feedback for faculty
exports.getFacultyFeedback = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.userId });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

    const feedback = await Feedback.find({ facultyId: faculty._id })
      .populate("studentId", "name rollNo email")
      .sort({ createdAt: -1 });

    // Calculate average ratings
    const avgRating = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(2) : 0;
    const avgTeachingQuality = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.teachingQuality || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgCommunication = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.communicationSkills || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgAvailability = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.availability || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgKnowledge = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.subjectKnowledge || 0), 0) / feedback.length).toFixed(2) : 0;

    res.json({
      feedback,
      statistics: {
        totalFeedback: feedback.length,
        averageRating: avgRating,
        averageTeachingQuality: avgTeachingQuality,
        averageCommunication: avgCommunication,
        averageAvailability: avgAvailability,
        averageKnowledge: avgKnowledge,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit feedback
exports.submitFeedback = async (req, res) => {
  try {
    const { facultyId, subject, rating, comments, categories, anonymous, semester } = req.body;
    const student = await Student.findOne({ userId: req.user.userId });

    if (!student) return res.status(404).json({ error: "Student not found" });

    // Check if student already submitted feedback for this faculty/subject
    const existingFeedback = await Feedback.findOne({
      studentId: student._id,
      facultyId,
      subject,
    });

    if (existingFeedback) {
      return res.status(400).json({ error: "You have already submitted feedback for this subject" });
    }

    const feedback = new Feedback({
      studentId: student._id,
      facultyId,
      subject,
      rating,
      comments,
      categories,
      anonymous,
      semester,
    });

    await feedback.save();
    res.status(201).json({ message: "Feedback submitted successfully", feedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all faculty for feedback
exports.getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find({ isActive: true }).select("name email department designation specialization subjects");
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete feedback (Student can delete only their own)
exports.deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findOne({ userId: req.user.userId });

    if (!student) return res.status(404).json({ error: "Student not found" });

    const feedback = await Feedback.findOneAndDelete({ _id: id, studentId: student._id });

    if (!feedback) return res.status(404).json({ error: "Feedback not found" });

    res.json({ message: "Feedback deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
