
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/jobs", jobRoutes);
app.use("/admin/jobs", jobRoutes);
app.use("/applications", applicationRoutes);
app.use("/admin/applications", applicationRoutes);
app.use("/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("ArchintX Job Advisor API is running!");
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server error:", error.message);
    }
}

startServer();
