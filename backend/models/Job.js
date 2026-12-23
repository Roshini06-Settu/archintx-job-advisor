
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    track: {
        type: String,
        required: true
    },
    requiredSkills: {
        type: [String],
        required: true
    },
    isOpen: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("Job", jobSchema);
