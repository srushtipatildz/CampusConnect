// SCHOLARSHIP ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet



// SCHOLARSHIP ROUTES
// CODE BY : ShwetaChavan

import express from "express";

import {
    createScholarship,
    getAllScholarships,
    updateScholarship,
    deleteScholarship
} from "../controllers/scholarshipController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Only Admin can create scholarships
router.post("/", protect, authorizeRoles("Admin"), createScholarship);

// Only Admin can view scholarships
// Students and Admins can view scholarships
router.get("/", protect, authorizeRoles("Student", "Admin"), getAllScholarships);

// Only Admin can update scholarships
router.put("/:id", protect, authorizeRoles("Admin"), updateScholarship);

// Only Admin can delete scholarships
router.delete("/:id", protect, authorizeRoles("Admin"), deleteScholarship);

export default router;
