import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
dotenv.config();

const app = express();
//All Import Statements:
import authRoutes from "./routes/authRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import examinationRoutes from "./routes/examinationRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import placementRoutes from "./routes/placementRoutes.js";
import scholarshipRoutes from "./routes/scholarshipRoutes.js";
import userRoutes from "./routes/userRoutes.js";


// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Connect Database
connectDB();

// Test Route
app.get("/", (req, res) => {
    res.send("Campus Connect API is running!");
});

// Routes
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/examinations", examinationRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/placements", placementRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/users", userRoutes);



// Server
const PORT = process.env.PORT || 5000;


app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Backend connected successfully!",
        status: "OK"
    });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});