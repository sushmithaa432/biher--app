const express = require("express");
const router = express.Router();
const facultyController = require("../controllers/facultyController");
const { facultyAuth } = require("../middleware/auth");

// Faculty Dashboard
router.get("/dashboard", facultyAuth, facultyController.getDashboard);

// Faculty Profile
router.get("/profile", facultyAuth, facultyController.getProfile);
router.put("/profile", facultyAuth, facultyController.updateProfile);

module.exports = router;
