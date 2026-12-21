// ACTIVITY ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet

import express from "express";

import {
    createActivity,
    getAllActivities,
    updateActivity,
    deleteActivity
} from "../controllers/activityController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Activity
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createActivity
);

// Get All Activities
router.get("/", protect, getAllActivities);

// Update Activity
router.put("/:id", protect, updateActivity);

// Delete Activity
router.delete("/:id", protect, deleteActivity);

export default router;
