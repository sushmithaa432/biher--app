const express = require("express");
const router = express.Router();
const marksController = require("../controllers/marksController");
const { facultyAuth, studentAuth } = require("../middleware/auth");

// Faculty Marks Routes
router.get("/subject", facultyAuth, marksController.getMarksForSubject);
router.put("/:markId", facultyAuth, marksController.updateMarks);
router.post("/bulk-upload", facultyAuth, marksController.bulkUploadMarks);

// Student Marks Routes
router.get("/student/all", studentAuth, marksController.getStudentMarks);
router.get("/student/semester/:semester", studentAuth, marksController.getStudentSemesterMarks);
router.get("/student/stats", studentAuth, marksController.getStudentStats);

module.exports = router;
