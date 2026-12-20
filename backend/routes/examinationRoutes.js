
import express from "express";

import {
    createExamination,
    getAllExaminations,
    getExaminationById,
    deleteExamination
} from "../controllers/examinationController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create examination - Teacher/Admin
router.post("/", protect, authorizeRoles("Teacher", "Admin"), createExamination);

// Get all examinations - Logged-in users
router.get("/", protect, getAllExaminations);

// Get examination by ID - Logged-in users
router.get("/:id", protect, getExaminationById);

// Delete examination - Uploader/Admin check happens in controller
router.delete("/:id", protect, deleteExamination);

export default router;
