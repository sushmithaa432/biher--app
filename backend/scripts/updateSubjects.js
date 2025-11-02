const mongoose = require("mongoose");
require("dotenv").config();

// Import models
const StudyMaterial = require("../models/StudyMaterial");
const Announcement = require("../models/Announcement");
const Marks = require("../models/Marks");
const Feedback = require("../models/Feedback");
const Faculty = require("../models/Faculty");

const DB_URI = process.env.MONGODB_URI || "mongodb+srv://biherapp_db_user:2026@cluster0.wcboi7v.mongodb.net/biherAppDB";

// Old to new subject mapping
const subjectMapping = {
  "Data Structures": "Digital Image Processing",
  "Database Systems": "Machine Learning",
  "Algorithm Design": "Road Safety",
  "Web Development": "Block Chain Technology",
  "Frontend Development": "Block Chain Technology",
  "UI/UX Design": "Block Chain Technology",
  "Embedded Systems": "Digital Image Processing",
  "Microcontrollers": "Machine Learning",
  "Digital Design": "Road Safety",
  "Mathematics": "Digital Image Processing",
  "Physics": "Machine Learning",
  "Chemistry": "Road Safety",
  "English": "Block Chain Technology",
  "Biology": "Digital Image Processing",
  "Geography": "Machine Learning",
  "Computer Science": "Block Chain Technology",
  "Computer Networks": "Digital Image Processing"
};

async function updateSubjects() {
  try {
    console.log("🔄 Starting subject name updates...\n");

    // Connect to MongoDB
    await mongoose.connect(DB_URI);
    console.log("✅ Connected to MongoDB\n");

    // Update Study Materials
    console.log("📚 Updating study materials...");
    for (const [oldSubject, newSubject] of Object.entries(subjectMapping)) {
      const result = await StudyMaterial.updateMany(
        { subject: oldSubject },
        { $set: { subject: newSubject } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated ${result.modifiedCount} materials: ${oldSubject} → ${newSubject}`);
      }
    }

    // Update Announcements
    console.log("\n📢 Updating announcements...");
    for (const [oldSubject, newSubject] of Object.entries(subjectMapping)) {
      const result = await Announcement.updateMany(
        { subject: oldSubject },
        { $set: { subject: newSubject } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated ${result.modifiedCount} announcements: ${oldSubject} → ${newSubject}`);
      }
    }

    // Update Marks
    console.log("\n📊 Updating marks...");
    for (const [oldSubject, newSubject] of Object.entries(subjectMapping)) {
      const result = await Marks.updateMany(
        { subject: oldSubject },
        { $set: { subject: newSubject } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated ${result.modifiedCount} marks: ${oldSubject} → ${newSubject}`);
      }
    }

    // Update Feedback
    console.log("\n⭐ Updating feedback...");
    for (const [oldSubject, newSubject] of Object.entries(subjectMapping)) {
      const result = await Feedback.updateMany(
        { subject: oldSubject },
        { $set: { subject: newSubject } }
      );
      if (result.modifiedCount > 0) {
        console.log(`  ✅ Updated ${result.modifiedCount} feedback: ${oldSubject} → ${newSubject}`);
      }
    }

    // Update Faculty subjects array
    console.log("\n👨‍🏫 Updating faculty subjects...");
    const newSubjects = ["Digital Image Processing", "Machine Learning", "Road Safety", "Block Chain Technology"];
    const result = await Faculty.updateMany(
      {},
      { $set: { subjects: newSubjects } }
    );
    console.log(`  ✅ Updated ${result.modifiedCount} faculty records with new subjects`);

    console.log("\n✅ Subject update completed successfully!\n");
    console.log("📋 New Subjects:");
    console.log("   - Digital Image Processing");
    console.log("   - Machine Learning");
    console.log("   - Road Safety");
    console.log("   - Block Chain Technology");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error updating subjects:", error);
    process.exit(1);
  }
}

updateSubjects();
