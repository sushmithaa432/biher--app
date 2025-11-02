const express = require("express");
const router = express.Router();
const feedbackController = require("../controllers/feedbackController");
const { studentAuth, facultyAuth } = require("../middleware/auth");

// Student Routes
router.get("/faculty-list", studentAuth, feedbackController.getAllFaculty);
router.post("/submit", studentAuth, feedbackController.submitFeedback);
router.delete("/:id", studentAuth, feedbackController.deleteFeedback);

// Faculty Routes
router.get("/faculty", facultyAuth, feedbackController.getFacultyFeedback);

module.exports = router;
