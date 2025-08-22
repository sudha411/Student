// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ---- Connect to MongoDB ----
mongoose.connect("mongodb+srv://<username>:<password>@cluster0.mongodb.net/studentDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB connection error:", err));

// ---- Student Schema ----
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    email: String
});

const Student = mongoose.model("Student", studentSchema);

// ---- API Routes ----

// Add Student
app.post("/students", async (req, res) => {
    try {
        const { name, age, course, email } = req.body;
        const newStudent = new Student({ name, age, course, email });
        await newStudent.save();
        res.json({ message: "Student added successfully", student: newStudent });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ---- Start Server ----
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
