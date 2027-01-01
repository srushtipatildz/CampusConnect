
import express from "express";

import {
    getAllUsers,
    deleteUser
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only Admins can access these routes
const adminOnly = (req, res, next) => {
    if (req.user.role !== "Admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }

    next();
};

// Get all Students and Teachers
router.get("/", protect, adminOnly, getAllUsers);

// Delete a Student or Teacher
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
