// AUTHENTICATION ROUTES:
import express from "express";

import {
    registerUser,
    loginUser,
    getProfile
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

//Get Profile
router.get("/profile", protect, getProfile);
export default router;