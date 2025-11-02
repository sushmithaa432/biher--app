const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");

const generateToken = (userId, userType) => {
  return jwt.sign({ userId, userType }, process.env.JWT_SECRET || "biherApp2026@SecureKey", { expiresIn: "7d" });
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      console.log("User not found:", username);
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      console.log("Invalid password for user:", username);
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = generateToken(user._id, user.userType);
    user.lastLogin = new Date();
    await user.save();

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, email, password, userType, rollNo, facultyId, name, department } = req.body;

    if (!username || !email || !password || !userType) {
      return res.status(400).json({ error: "All fields required" });
    }

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const newUser = new User({ username, email, password, userType, rollNo, facultyId });
    await newUser.save();

    // Create student or faculty profile
    if (userType === "student") {
      const student = new Student({
        userId: newUser._id,
        rollNo,
        name,
        email,
        department,
        semester: 1,
      });
      await student.save();
    } else if (userType === "faculty") {
      const faculty = new Faculty({
        userId: newUser._id,
        facultyId,
        name,
        email,
        department,
      });
      await faculty.save();
    }

    const token = generateToken(newUser._id, userType);
    res.status(201).json({
      message: "Registration successful",
      token,
      user: { id: newUser._id, username, email, userType },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.logout = (req, res) => {
  res.json({ message: "Logout successful" });
};
