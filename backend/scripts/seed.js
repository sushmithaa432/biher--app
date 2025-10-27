const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Import models
const User = require("../models/User");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Announcement = require("../models/Announcement");
const Marks = require("../models/Marks");
const Feedback = require("../models/Feedback");
const StudyMaterial = require("../models/StudyMaterial");

const DB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/biher";

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seeding...\n");

    // Connect to MongoDB
    await mongoose.connect(DB_URI);
    console.log("✅ Connected to MongoDB\n");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await Student.deleteMany({});
    await Faculty.deleteMany({});
    await Announcement.deleteMany({});
    await Marks.deleteMany({});
    await Feedback.deleteMany({});
    await StudyMaterial.deleteMany({});
    console.log("✅ Cleared all collections\n");

    // Create faculty users and records
    console.log("👨‍🏫 Creating faculty users and records...");
    const facultyData = [
      {
        username: "faculty1",
        email: "faculty1@biher.edu",
        password: "password123",
        userType: "faculty",
        facultyId: "FAC001",
        name: "Dr. Ramesh Kumar",
        phone: "9876543210",
        department: "Computer Science",
        designation: "Associate Professor",
        specialization: "Data Structures & Algorithms",
        qualifications: ["B.Tech", "M.Tech", "PhD"],
        subjects: ["Data Structures", "Database Systems", "Algorithm Design"],
        rating: 4.5,
      },
      {
        username: "faculty2",
        email: "faculty2@biher.edu",
        password: "password123",
        userType: "faculty",
        facultyId: "FAC002",
        name: "Prof. Anitha Sharma",
        phone: "9876543211",
        department: "Computer Science",
        designation: "Assistant Professor",
        specialization: "Web Development",
        qualifications: ["B.Tech", "M.Tech"],
        subjects: ["Web Development", "Frontend Development", "UI/UX Design"],
        rating: 4.3,
      },
      {
        username: "faculty3",
        email: "faculty3@biher.edu",
        password: "password123",
        userType: "faculty",
        facultyId: "FAC003",
        name: "Dr. Venkatesh Singh",
        phone: "9876543212",
        department: "Electronics",
        designation: "Professor",
        specialization: "Embedded Systems",
        qualifications: ["B.Tech", "M.Tech", "PhD"],
        subjects: ["Embedded Systems", "Microcontrollers", "Digital Design"],
        rating: 4.7,
      },
    ];

    const createdFaculty = [];
    for (const fac of facultyData) {
      const user = await User.create({
        username: fac.username,
        email: fac.email,
        password: fac.password,
        userType: fac.userType,
        facultyId: fac.facultyId,
      });

      const faculty = await Faculty.create({
        userId: user._id,
        facultyId: fac.facultyId,
        name: fac.name,
        email: fac.email,
        phone: fac.phone,
        department: fac.department,
        designation: fac.designation,
        specialization: fac.specialization,
        qualifications: fac.qualifications,
        subjects: fac.subjects,
        rating: fac.rating,
      });

      createdFaculty.push(faculty);
      console.log(`  ✅ Created faculty: ${fac.name}`);
    }
    console.log();

    // Create student users and records
    console.log("👨‍🎓 Creating student users and records...");
    const studentData = [
      {
        username: "student1",
        email: "student1@biher.edu",
        password: "password123",
        rollNo: "IT21001",
        name: "Arjun Patel",
        phone: "9123456789",
        department: "Computer Science",
        semester: 4,
        batch: 2021,
        cgpa: 8.5,
        totalCredits: 120,
        obtainedCredits: 115,
      },
      {
        username: "student2",
        email: "student2@biher.edu",
        password: "password123",
        rollNo: "IT21002",
        name: "Priya Sharma",
        phone: "9123456790",
        department: "Computer Science",
        semester: 4,
        batch: 2021,
        cgpa: 8.2,
        totalCredits: 120,
        obtainedCredits: 112,
      },
      {
        username: "student3",
        email: "student3@biher.edu",
        password: "password123",
        rollNo: "IT21003",
        name: "Rahul Kumar",
        phone: "9123456791",
        department: "Computer Science",
        semester: 4,
        batch: 2021,
        cgpa: 7.8,
        totalCredits: 120,
        obtainedCredits: 108,
      },
      {
        username: "student4",
        email: "student4@biher.edu",
        password: "password123",
        rollNo: "IT21004",
        name: "Neha Gupta",
        phone: "9123456792",
        department: "Computer Science",
        semester: 4,
        batch: 2021,
        cgpa: 8.9,
        totalCredits: 120,
        obtainedCredits: 118,
      },
      {
        username: "student5",
        email: "student5@biher.edu",
        password: "password123",
        rollNo: "IT21005",
        name: "Vikram Singh",
        phone: "9123456793",
        department: "Computer Science",
        semester: 4,
        batch: 2021,
        cgpa: 7.5,
        totalCredits: 120,
        obtainedCredits: 105,
      },
    ];

    const createdStudents = [];
    for (const std of studentData) {
      const user = await User.create({
        username: std.username,
        email: std.email,
        password: std.password,
        userType: "student",
        rollNo: std.rollNo,
      });

      const student = await Student.create({
        userId: user._id,
        rollNo: std.rollNo,
        name: std.name,
        email: std.email,
        phone: std.phone,
        department: std.department,
        semester: std.semester,
        batch: std.batch,
        cgpa: std.cgpa,
        totalCredits: std.totalCredits,
        obtainedCredits: std.obtainedCredits,
      });

      createdStudents.push(student);
      console.log(`  ✅ Created student: ${std.name} (${std.rollNo})`);
    }
    console.log();

    // Create announcements
    console.log("📢 Creating announcements...");
    const announcements = [
      {
        facultyId: createdFaculty[0]._id,
        subject: "Data Structures",
        title: "Semester Exam Schedule Released",
        message:
          "The exam schedule for the current semester has been released. Please check your emails or the university portal for details.",
        semester: 4,
        isUrgent: true,
        readBy: [createdStudents[0]._id],
      },
      {
        facultyId: createdFaculty[1]._id,
        subject: "Web Development",
        title: "New Course Material Uploaded",
        message:
          "Study materials for 'Web Development' have been uploaded in the Study Materials section. Make sure to download them before the next class.",
        semester: 4,
        isUrgent: false,
        readBy: [],
      },
      {
        facultyId: createdFaculty[2]._id,
        subject: "Embedded Systems",
        title: "Holiday Notification",
        message: "The university will remain closed on 26th January 2025 due to Republic Day holiday.",
        semester: 4,
        isUrgent: true,
        readBy: [createdStudents[0]._id, createdStudents[1]._id],
      },
      {
        facultyId: createdFaculty[0]._id,
        subject: "Data Structures",
        title: "Assignment Submission Deadline Extended",
        message: "The deadline for Data Structures assignment has been extended to 15th November 2025.",
        semester: 4,
        isUrgent: false,
        readBy: [],
      },
      {
        facultyId: createdFaculty[1]._id,
        subject: "Web Development",
        title: "Mid-Term Exam Results Published",
        message: "Mid-term exam results have been published. Please check your portal for details.",
        semester: 4,
        isUrgent: false,
        readBy: [createdStudents[2]._id, createdStudents[3]._id, createdStudents[4]._id],
      },
    ];

    for (const ann of announcements) {
      await Announcement.create(ann);
      console.log(`  ✅ Created announcement: ${ann.title}`);
    }
    console.log();

    // Create marks
    console.log("📊 Creating marks...");
    for (const student of createdStudents) {
      const marks = [
        {
          studentId: student._id,
          facultyId: createdFaculty[0]._id,
          subject: "Data Structures",
          internal: 35,
          semester: 45,
          grade: "B+",
        },
        {
          studentId: student._id,
          facultyId: createdFaculty[1]._id,
          subject: "Web Development",
          internal: 38,
          semester: 42,
          grade: "B+",
        },
        {
          studentId: student._id,
          facultyId: createdFaculty[2]._id,
          subject: "Embedded Systems",
          internal: 32,
          semester: 40,
          grade: "B",
        },
      ];

      for (const mark of marks) {
        await Marks.create(mark);
      }
      console.log(`  ✅ Created marks for: ${student.name}`);
    }
    console.log();

    // Create feedback
    console.log("⭐ Creating feedback...");
    const feedbackData = [
      {
        studentId: createdStudents[0]._id,
        facultyId: createdFaculty[0]._id,
        subject: "Data Structures",
        rating: 5,
        comments: "Excellent teaching methodology and very helpful in understanding the concepts.",
        categories: {
          teachingQuality: 5,
          communicationSkills: 4,
          availability: 5,
          subjectKnowledge: 5,
        },
        anonymous: false,
      },
      {
        studentId: createdStudents[1]._id,
        facultyId: createdFaculty[0]._id,
        subject: "Data Structures",
        rating: 4,
        comments: "Good teaching but could provide more practical examples.",
        categories: {
          teachingQuality: 4,
          communicationSkills: 4,
          availability: 3,
          subjectKnowledge: 5,
        },
        anonymous: false,
      },
      {
        studentId: createdStudents[2]._id,
        facultyId: createdFaculty[1]._id,
        subject: "Web Development",
        rating: 4,
        comments: "Great instructor. Very patient and explains well.",
        categories: {
          teachingQuality: 4,
          communicationSkills: 5,
          availability: 4,
          subjectKnowledge: 4,
        },
        anonymous: true,
      },
      {
        studentId: createdStudents[3]._id,
        facultyId: createdFaculty[2]._id,
        subject: "Embedded Systems",
        rating: 5,
        comments: "One of the best professors. Highly recommend.",
        categories: {
          teachingQuality: 5,
          communicationSkills: 5,
          availability: 5,
          subjectKnowledge: 5,
        },
        anonymous: false,
      },
      {
        studentId: createdStudents[4]._id,
        facultyId: createdFaculty[0]._id,
        subject: "Data Structures",
        rating: 3,
        comments: "Average teaching. Could be more organized.",
        categories: {
          teachingQuality: 3,
          communicationSkills: 3,
          availability: 2,
          subjectKnowledge: 4,
        },
        anonymous: true,
      },
    ];

    for (const fb of feedbackData) {
      await Feedback.create(fb);
      console.log(
        `  ✅ Created feedback from ${fb.anonymous ? "Anonymous" : "Student"} for faculty`
      );
    }
    console.log();

    // Create study materials
    console.log("📚 Creating study materials...");
    const studyMaterials = [
      {
        facultyId: createdFaculty[0]._id,
        title: "Data Structures Fundamentals",
        subject: "Data Structures",
        category: "Notes",
        folder: "CSE",
        fileUrl: "https://example.com/ds-fundamentals.pdf",
        views: 45,
        downloads: 23,
        uploadedBy: createdFaculty[0]._id,
      },
      {
        facultyId: createdFaculty[0]._id,
        title: "Tree and Graph Algorithms",
        subject: "Data Structures",
        category: "Notes",
        folder: "CSE",
        fileUrl: "https://example.com/tree-graphs.pdf",
        views: 38,
        downloads: 18,
        uploadedBy: createdFaculty[0]._id,
      },
      {
        facultyId: createdFaculty[0]._id,
        title: "Sorting Algorithms Explained",
        subject: "Data Structures",
        category: "Videos",
        folder: "CSE",
        fileUrl: "https://example.com/sorting-algo.pptx",
        views: 52,
        downloads: 31,
        uploadedBy: createdFaculty[0]._id,
      },
      {
        facultyId: createdFaculty[1]._id,
        title: "HTML & CSS Basics",
        subject: "Web Development",
        category: "Notes",
        folder: "CSE",
        fileUrl: "https://example.com/html-css.pdf",
        views: 67,
        downloads: 42,
        uploadedBy: createdFaculty[1]._id,
      },
      {
        facultyId: createdFaculty[1]._id,
        title: "JavaScript Advanced Concepts",
        subject: "Web Development",
        category: "Videos",
        folder: "CSE",
        fileUrl: "https://example.com/js-advanced.pptx",
        views: 54,
        downloads: 28,
        uploadedBy: createdFaculty[1]._id,
      },
      {
        facultyId: createdFaculty[1]._id,
        title: "React Tutorial",
        subject: "Web Development",
        category: "Notes",
        folder: "CSE",
        fileUrl: "https://example.com/react-tutorial.pdf",
        views: 73,
        downloads: 51,
        uploadedBy: createdFaculty[1]._id,
      },
      {
        facultyId: createdFaculty[2]._id,
        title: "Microcontroller Programming",
        subject: "Embedded Systems",
        category: "Notes",
        folder: "ECE",
        fileUrl: "https://example.com/micro-prog.pdf",
        views: 41,
        downloads: 19,
        uploadedBy: createdFaculty[2]._id,
      },
      {
        facultyId: createdFaculty[2]._id,
        title: "Digital Design Principles",
        subject: "Embedded Systems",
        category: "Videos",
        folder: "ECE",
        fileUrl: "https://example.com/digital-design.pptx",
        views: 48,
        downloads: 25,
        uploadedBy: createdFaculty[2]._id,
      },
    ];

    for (const material of studyMaterials) {
      await StudyMaterial.create(material);
      console.log(`  ✅ Created material: ${material.title}`);
    }
    console.log();

    console.log("✅ Database seeding completed successfully!\n");
    console.log("📊 Seeding Summary:");
    console.log(`   - Faculty Created: ${createdFaculty.length}`);
    console.log(`   - Students Created: ${createdStudents.length}`);
    console.log(`   - Announcements Created: ${announcements.length}`);
    console.log(`   - Marks Created: ${createdStudents.length * 3}`);
    console.log(`   - Feedback Created: ${feedbackData.length}`);
    console.log(`   - Study Materials Created: ${studyMaterials.length}`);
    console.log("\n🔑 Test Credentials:");
    console.log("   Student: student1 / password123");
    console.log("   Faculty: faculty1 / password123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
