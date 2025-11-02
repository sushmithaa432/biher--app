const Announcement = require("../models/Announcement");
const Faculty = require("../models/Faculty");
const Student = require("../models/Student");

// Get announcements for student
exports.getStudentAnnouncements = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.userId });
    if (!student) {
      console.log('❌ Student not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Student not found" });
    }

    console.log('📢 Fetching announcements for student:', student.name, 'Semester:', student.semester, 'Dept:', student.department);

    // Fetch all announcements - simplified query
    // Get announcements where:
    // 1. Student is in recipients array, OR
    // 2. Recipients is empty AND (semester matches OR department matches OR both match)
    const announcements = await Announcement.find({
      $or: [
        { recipients: student._id }, // Specifically targeted to this student
        { 
          $and: [
            { $or: [{ recipients: { $exists: false } }, { recipients: { $size: 0 } }] }, // No specific recipients
            { 
              $or: [
                { semester: student.semester }, // Semester match
                { department: student.department }, // Department match
                { semester: student.semester, department: student.department } // Both match
              ]
            }
          ]
        }
      ],
    })
      .populate("facultyId", "name email designation")
      .sort({ createdAt: -1 });

    console.log(`📢 Found ${announcements.length} announcements for student ${student.name}`);
    res.json({ data: announcements });
  } catch (error) {
    console.error('❌ Error fetching student announcements:', error);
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

    res.json({ data: announcements });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create announcement
exports.createAnnouncement = async (req, res) => {
  try {
    const { subject, title, message, recipients, semester, department, isUrgent } = req.body;
    const faculty = await Faculty.findOne({ userId: req.user.userId });

    if (!faculty) {
      console.log('❌ Faculty not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Faculty not found" });
    }

    console.log('📢 Creating announcement:', {
      title,
      subject,
      semester,
      department,
      recipientsCount: recipients?.length || 0,
      facultyName: faculty.name
    });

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

    console.log(`✅ Announcement saved to DB with ID: ${announcement._id}`);

    // Emit real-time announcement
    const io = req.app.get('io');
    if (io) {
      io.emit('announcementCreated', {
        announcement: announcement,
        facultyName: faculty.name
      });
      console.log(`📡 Socket event 'announcementCreated' emitted`);
    } else {
      console.log('⚠️ Socket.IO not available');
    }

    res.status(201).json({ message: "Announcement created successfully", data: announcement });
  } catch (error) {
    console.error('❌ Error creating announcement:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update announcement
exports.updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const announcement = await Announcement.findByIdAndUpdate(id, req.body, { new: true });

    if (!announcement) return res.status(404).json({ error: "Announcement not found" });

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('announcementUpdated', {
      announcement: announcement
    });

    console.log(`📢 Announcement updated: ${announcement.title}`);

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

    // Emit real-time delete
    const io = req.app.get('io');
    io.emit('announcementDeleted', {
      announcementId: id
    });

    console.log(`📢 Announcement deleted: ${announcement.title}`);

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
