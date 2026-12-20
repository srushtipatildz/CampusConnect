import express from "express";

import {
    createAnnouncement,
    getAllAnnouncements,
    getAnnouncementById,
    deleteAnnouncement
} from "../controllers/announcementController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Announcement
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createAnnouncement
);

// Get All Announcements
router.get("/", protect, getAllAnnouncements);

// Get Announcement By ID
router.get("/:id", protect, getAnnouncementById);

// Delete Announcement
router.delete("/:id", protect, deleteAnnouncement);

export default router;