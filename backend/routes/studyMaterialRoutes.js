const express = require("express");
const router = express.Router();
const studyMaterialController = require("../controllers/studyMaterialController");
const { studentAuth, facultyAuth } = require("../middleware/auth");

// Student Routes
router.get("/subjects", studentAuth, studyMaterialController.getAllSubjects);
router.get("/student", studentAuth, studyMaterialController.getStudentMaterials);
router.get("/subject/:subject", studentAuth, studyMaterialController.getMaterialsBySubject);
router.put("/:id/view", studentAuth, studyMaterialController.incrementViews);
router.put("/:id/download", studentAuth, studyMaterialController.incrementDownloads);

// Faculty Routes
router.post("/upload", facultyAuth, studyMaterialController.uploadMaterial);
router.put("/:id", facultyAuth, studyMaterialController.updateMaterial);
router.delete("/:id", facultyAuth, studyMaterialController.deleteMaterial);

module.exports = router;
