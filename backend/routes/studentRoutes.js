const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const { studentAuth } = require("../middleware/auth");

// Student Dashboard
router.get("/dashboard", studentAuth, studentController.getDashboard);

// Student Profile
router.get("/profile", studentAuth, studentController.getProfile);
router.put("/profile", studentAuth, studentController.updateProfile);

// Student Academic Info
router.get("/backlogs", studentAuth, studentController.getBacklogs);
router.get("/semester/:semester", studentAuth, studentController.getSemesterInfo);

module.exports = router;
