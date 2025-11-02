// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");

// router.post("/login", authController.login);
// router.post("/register", authController.register);
// router.post("/logout", authController.logout);

// module.exports = router;



const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");

router.post("/", login);

module.exports = router;
