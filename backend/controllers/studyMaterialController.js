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

    const materials = await StudyMaterial.find(query)
      .populate("facultyId", "name email")
      .sort({ createdAt: -1 });

    res.json(materials);
  } catch (error) {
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

    res.json(groupedByFolder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Upload study material (Faculty)
exports.uploadMaterial = async (req, res) => {
  try {
    const { subject, folder, title, description, category, link, fileUrl, fileName } = req.body;
    const faculty = await Faculty.findOne({ userId: req.user.userId });

    if (!faculty) return res.status(404).json({ error: "Faculty not found" });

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
    res.status(201).json({ message: "Material uploaded successfully", material });
  } catch (error) {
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
    res.json(subjects.sort());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
