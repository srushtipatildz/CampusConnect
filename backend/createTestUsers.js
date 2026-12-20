import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const createTestUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const hashedPassword = await bcrypt.hash("Teacher@123", 10);

        await User.findOneAndUpdate(
            { email: "teacher@test.com" },
            {
                name: "Test Teacher",
                email: "teacher@test.com",
                password: hashedPassword,
                role: "Teacher",
                department: "Computer Science",
                batch: "MCA",
                division: "A"
            },
            { upsert: true, new: true, runValidators: true }
        );

        console.log("✅ Test Teacher Created Successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createTestUsers();