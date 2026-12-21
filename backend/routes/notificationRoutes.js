// NOTIFICATION ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet


import express from "express";

import {
    createNotification,
    getMyNotifications,
    getAllNotifications,
    updateNotificationStatus,
    deleteNotification
} from "../controllers/notificationController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Notification
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createNotification
);

// Get My Notifications
router.get(
    "/my",
    protect,
    getMyNotifications
);

// Get All Notifications (Admin Only)
router.get(
    "/all",
    protect,
    authorizeRoles("Admin"),
    getAllNotifications
);

// Update Notification Status (Admin Only)
router.put(
    "/:id/status",
    protect,
    authorizeRoles("Admin"),
    updateNotificationStatus
);

// Delete Notification (Admin Only)
router.delete(
    "/:id",
    protect,
    authorizeRoles("Admin"),
    deleteNotification
);

export default router;
