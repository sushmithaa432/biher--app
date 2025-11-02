const express = require("express");
const router = express.Router();
const announcementController = require("../controllers/announcementController");
const { studentAuth, facultyAuth } = require("../middleware/auth");

// Student Routes
router.get("/student", studentAuth, announcementController.getStudentAnnouncements);
router.put("/:id/read", studentAuth, announcementController.markAsRead);

// Faculty Routes
router.get("/faculty", facultyAuth, announcementController.getFacultyAnnouncements);
router.post("/", facultyAuth, announcementController.createAnnouncement);
router.put("/:id", facultyAuth, announcementController.updateAnnouncement);
router.delete("/:id", facultyAuth, announcementController.deleteAnnouncement);

module.exports = router;
