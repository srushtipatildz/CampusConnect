// SCHOLARSHIP ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet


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

// Teacher and Admin can create scholarships
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createScholarship
);

// All authenticated users can view scholarships
router.get("/", protect, getAllScholarships);

// Uploader or Admin can update scholarships
router.put("/:id", protect, updateScholarship);

// Uploader or Admin can delete scholarships
router.delete("/:id", protect, deleteScholarship);

export default router;
