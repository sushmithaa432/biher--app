const Feedback = require("../models/Feedback");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");

// Get feedback for faculty
exports.getFacultyFeedback = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.userId });
    if (!faculty) {
      console.log('❌ Faculty not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Faculty not found" });
    }

    console.log('📝 Fetching feedback for faculty:', faculty.name);

    const feedback = await Feedback.find({ facultyId: faculty._id })
      .populate("studentId", "name rollNo email")
      .sort({ createdAt: -1 });

    console.log(`📝 Found ${feedback.length} feedback entries for ${faculty.name}`);

    // Calculate average ratings
    const avgRating = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(2) : 0;
    const avgTeachingQuality = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.teachingQuality || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgCommunication = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.communicationSkills || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgAvailability = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.availability || 0), 0) / feedback.length).toFixed(2) : 0;
    const avgKnowledge = feedback.length > 0 ? (feedback.reduce((sum, f) => sum + (f.categories?.subjectKnowledge || 0), 0) / feedback.length).toFixed(2) : 0;

    res.json({
      data: feedback,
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
    console.error('❌ Error fetching faculty feedback:', error);
    res.status(500).json({ error: error.message });
  }
};

// Submit feedback
exports.submitFeedback = async (req, res) => {
  try {
    const { facultyId, subject, rating, comments, categories, anonymous, semester } = req.body;
    const student = await Student.findOne({ userId: req.user.userId });

    if (!student) {
      console.log('❌ Student not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Student not found" });
    }

    console.log('📝 Submitting feedback:', {
      studentName: student.name,
      facultyId,
      subject,
      rating,
      anonymous
    });

    // Allow multiple feedback submissions - no duplicate check
    // Students can submit feedback multiple times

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
    await feedback.populate('studentId', 'name rollNo email');

    console.log(`✅ Feedback saved to DB with ID: ${feedback._id}`);

    // Emit real-time feedback update
    const io = req.app.get('io');
    if (io) {
      io.emit('feedbackSubmitted', {
        feedback: feedback,
        facultyId: facultyId,
        studentName: student.name
      });
      console.log(`📡 Socket event 'feedbackSubmitted' emitted for faculty ${facultyId}`);
    } else {
      console.log('⚠️ Socket.IO not available');
    }

    res.status(201).json({ message: "Feedback submitted successfully", data: feedback });
  } catch (error) {
    console.error('❌ Error submitting feedback:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all faculty for feedback
exports.getAllFaculty = async (req, res) => {
  try {
    console.log('📝 Fetching all faculty for feedback list');
    const faculty = await Faculty.find({ isActive: true }).select("name email department designation specialization subjects");
    console.log(`📝 Found ${faculty.length} active faculty members`);
    res.json({ data: faculty });
  } catch (error) {
    console.error('❌ Error fetching faculty list:', error);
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
