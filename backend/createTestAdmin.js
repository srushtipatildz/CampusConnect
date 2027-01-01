import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const createTestAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        await User.findOneAndUpdate(
            { email: "admin@test.com" },
            {
                name: "Test Admin",
                email: "admin@test.com",
                password: hashedPassword,
                role: "Admin"
            },
            {
                upsert: true,
                new: true,
                runValidators: true
            }
        );

        console.log("Test Admin Created Successfully!");
        console.log("Email: admin@test.com");
        console.log("Password: Admin@123");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createTestAdmin();