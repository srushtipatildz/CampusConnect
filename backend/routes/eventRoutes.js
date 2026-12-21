// EVENT ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet

import express from "express";

import {
    createEvent,
    getAllEvents,
    updateEvent,
    deleteEvent
} from "../controllers/eventController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Event
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createEvent
);

// Get All Events
router.get("/", protect, getAllEvents);

// Update Event
router.put("/:id", protect, updateEvent);

// Delete Event
router.delete("/:id", protect, deleteEvent);

export default router;
