
const express = require("express");
const router = express.Router();

const Job = require("../models/Job");
const Application = require("../models/Application");
const matchSkills = require("../utils/matchSkills");
const authMiddleware = require("../middleware/authMiddleware");

// Submit application (Public)
router.post("/", async (req, res) => {
    try {
        const { name, email, resumeText, jobId } = req.body;

        if (!name || !email || !resumeText || !jobId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const job = await Job.findById(jobId);

        if (!job || !job.isOpen) {
            return res.status(404).json({
                message: "Job not found or closed"
            });
        }

        const result = matchSkills(
            resumeText,
            job.requiredSkills
        );

        const application = await Application.create({
            name,
            email,
            resumeText,
            jobId,
            matchedSkills: result.matchedSkills,
            missingSkills: result.missingSkills,
            matchScore: result.score
        });

        res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// View applications (Staff only)
router.get("/", authMiddleware, async (req, res) => {
    try {
        const filter = {};

        if (req.query.job_id) {
            filter.jobId = req.query.job_id;
        }

        const applications = await Application.find(filter)
            .populate("jobId", "title track")
            .select("-resumeText");

        res.json(applications);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
