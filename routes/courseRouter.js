const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// CREATE course
router.post("/", async (req, res) => {
    try {
        const course = new Course(req.body);
        await course.save();
        res.status(201).json(course);
    } catch (err) {
        console.error("Error creating course:", err);
        res.status(400).json({ error: err.message });
    }
});

// GET all courses
router.get("/", async (req, res) => {
    const courses = await Course.find();
    res.json(courses);
});

// GET course by id
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        res.json(course);
    } catch (error) {
        res.status(400).json({ error: "Invalid course ID" });
    }
});

// UPDATE course
router.put("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        res.json(course);
    } catch (error) {
        res.status(400).json({ error: "Invalid course ID" });
    }
});


// DELETE course
router.delete("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({ error: "Course not found" });
        }

        res.json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: "Invalid course ID" });
    }
});

module.exports = router;
