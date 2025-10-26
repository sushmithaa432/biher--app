const Announcement = require("../models/Announcement");
const Faculty = require("../models/Faculty");
const Student = require("../models/Student");

// Get announcements for student
exports.getStudentAnnouncements = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const announcements = await Announcement.find({
      $or: [
        { recipients: student._id },
        { semester: student.semester },
        { department: student.department },
      ],
    })
      .populate("facultyId", "name email designation")
      .sort({ createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get announcements for faculty
exports.getFacultyAnnouncements = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.userId });
    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

    const announcements = await Announcement.find({ facultyId: faculty._id })
      .populate("recipients", "name rollNo email")
      .sort({ createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create announcement
exports.createAnnouncement = async (req, res) => {
  try {
    const { subject, title, message, recipients, semester, department, isUrgent } = req.body;
    const faculty = await Faculty.findOne({ userId: req.user.userId });

    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

    const announcement = new Announcement({
      facultyId: faculty._id,
      subject,
      title,
      message,
      recipients: recipients || [],
      semester,
      department,
      isUrgent,
    });

    await announcement.save();
    await announcement.populate("facultyId", "name email");

    res.status(201).json({ message: "Announcement created successfully", announcement });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update announcement
exports.updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const announcement = await Announcement.findByIdAndUpdate(id, req.body, { new: true });

    if (!announcement) return res.status(404).json({ error: "Announcement not found" });

    res.json({ message: "Announcement updated successfully", announcement });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete announcement
exports.deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const announcement = await Announcement.findByIdAndDelete(id);

    if (!announcement) return res.status(404).json({ error: "Announcement not found" });

    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark announcement as read
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findOne({ userId: req.user.userId });

    if (!student) return res.status(404).json({ error: "Student not found" });

    const announcement = await Announcement.findByIdAndUpdate(
      id,
      { $addToSet: { readBy: student._id } },
      { new: true }
    );

    if (!announcement) return res.status(404).json({ error: "Announcement not found" });

    res.json({ message: "Announcement marked as read", announcement });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
