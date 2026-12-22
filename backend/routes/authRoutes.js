// AUTHENTICATION ROUTES:
import express from "express";

import {
    registerUser,
    loginUser,
    getProfile,
    logoutUser
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

//Get Profile
router.get("/profile", protect, getProfile);

// Logout API
router.post("/logout", logoutUser);

// authorisation: 
router.get("/student-dashboard", protect, authorizeRoles("Student"), (req, res) => {
    console.log("Welcome to student dashboard!")
    res.json({
        message: "Welcome to Student Dashboard"
    });
});

router.get("/admin-dashboard", protect, authorizeRoles("Admin"), (req, res) => {
    res.json({
        message: "Welcome to Admin Dashboard"
    });
});

export default router;