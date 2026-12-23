
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Staff = require("../models/Staff");

async function createStaff() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "admin@archintx.com";
        const password = "Admin@123";

        const hashedPassword = await bcrypt.hash(password, 10);

        await Staff.findOneAndUpdate(
            { email },
            { email, password: hashedPassword },
            { upsert: true, new: true }
        );

        console.log("Staff account created successfully!");
        console.log("Email:", email);
        console.log("Password:", password);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createStaff();
