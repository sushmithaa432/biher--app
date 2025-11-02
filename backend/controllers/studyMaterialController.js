const StudyMaterial = require("../models/StudyMaterial");
const Faculty = require("../models/Faculty");
const Student = require("../models/Student");

// Get study materials for student
exports.getStudentMaterials = async (req, res) => {
  try {
    const { subject, folder } = req.query;
    const query = {};

    if (subject) query.subject = subject;
    if (folder && folder !== "All") query.folder = folder;

    console.log('📚 Fetching study materials with query:', query);

    const materials = await StudyMaterial.find(query)
      .populate("facultyId", "name email")
      .sort({ createdAt: -1 });

    console.log(`📚 Found ${materials.length} study materials`);
    res.json({ data: materials });
  } catch (error) {
    console.error('❌ Error fetching study materials:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get study materials by subject
exports.getMaterialsBySubject = async (req, res) => {
  try {
    const { subject } = req.params;
    const materials = await StudyMaterial.find({ subject })
      .populate("facultyId", "name email")
      .sort({ folder: 1, createdAt: -1 });

    // Group by folder
    const groupedByFolder = {};
    materials.forEach((material) => {
      if (!groupedByFolder[material.folder]) {
        groupedByFolder[material.folder] = [];
      }
      groupedByFolder[material.folder].push(material);
    });

    res.json({ data: groupedByFolder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Upload study material (Faculty)
exports.uploadMaterial = async (req, res) => {
  try {
    const { subject, folder, title, description, category, link, fileUrl, fileName } = req.body;
    const faculty = await Faculty.findOne({ userId: req.user.userId });

    if (!faculty) {
      console.log('❌ Faculty not found for userId:', req.user.userId);
      return res.status(404).json({ error: "Faculty not found" });
    }

    console.log('📚 Uploading study material:', {
      title,
      subject,
      folder: folder || "General",
      category,
      facultyName: faculty.name
    });

    const material = new StudyMaterial({
      facultyId: faculty._id,
      subject,
      folder: folder || "General",
      title,
      description,
      category,
      link,
      fileUrl,
      fileName,
    });

    await material.save();
    await material.populate("facultyId", "name email");

    console.log(`✅ Study material saved to DB with ID: ${material._id}`);

    // Emit real-time study material upload
    const io = req.app.get('io');
    if (io) {
      io.emit('studyMaterialUploaded', {
        material: material,
        facultyName: faculty.name,
        subject: subject
      });
      console.log(`📡 Socket event 'studyMaterialUploaded' emitted`);
    } else {
      console.log('⚠️ Socket.IO not available');
    }

    res.status(201).json({ message: "Material uploaded successfully", data: material });
  } catch (error) {
    console.error('❌ Error uploading study material:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update study material
exports.updateMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await StudyMaterial.findByIdAndUpdate(id, req.body, { new: true });

    if (!material) return res.status(404).json({ error: "Material not found" });

    res.json({ message: "Material updated successfully", material });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete study material
exports.deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await StudyMaterial.findByIdAndDelete(id);

    if (!material) return res.status(404).json({ error: "Material not found" });

    res.json({ message: "Material deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Increment views
exports.incrementViews = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await StudyMaterial.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });

    if (!material) return res.status(404).json({ error: "Material not found" });

    res.json(material);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Increment downloads
exports.incrementDownloads = async (req, res) => {
  try {
    const { id } = req.params;
    const material = await StudyMaterial.findByIdAndUpdate(id, { $inc: { downloads: 1 } }, { new: true });

    if (!material) return res.status(404).json({ error: "Material not found" });

    res.json(material);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all subjects with materials
exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await StudyMaterial.distinct("subject");
    res.json({ data: subjects.sort() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
