
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    name: String,
    email: String,
    resumeText: String,
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
    },
    matchedSkills: [String],
    missingSkills: [String],
    matchScore: Number
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);
