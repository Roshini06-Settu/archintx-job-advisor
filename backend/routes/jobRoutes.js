
const express = require("express");
const router = express.Router();

const Job = require("../models/Job");
const authMiddleware = require("../middleware/authMiddleware");

// Get all open jobs (Public)
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find({ isOpen: true });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get all jobs including closed jobs (Staff only)
router.get("/all", authMiddleware, async (req, res) => {
    try {
        const jobs = await Job.find();
        res.json(jobs);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Create a new job (Staff only)
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, track, requiredSkills } = req.body;

        if (
            !title ||
            !track ||
            !Array.isArray(requiredSkills) ||
            requiredSkills.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide title, track and required skills"
            });
        }

        const job = await Job.create({
            title,
            track,
            requiredSkills
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Edit an existing job (Staff only)
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { title, track, requiredSkills, isOpen } = req.body;

        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { title, track, requiredSkills, isOpen },
            { new: true, runValidators: true }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json({
            message: "Job updated successfully",
            job
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Close a job (Staff only)
router.patch("/:id/close", authMiddleware, async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { isOpen: false },
            { new: true }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json({
            message: "Job closed successfully",
            job
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;

