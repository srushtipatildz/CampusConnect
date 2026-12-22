// EVENT ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet


// EVENT ROUTES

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

// Create Event - Admin Only
router.post(
    "/",
    protect,
    authorizeRoles("Admin"),
    createEvent
);

// Get All Events - All Logged-in Users
router.get(
    "/",
    protect,
    getAllEvents
);

// Update Event - Admin Only
router.put(
    "/:id",
    protect,
    authorizeRoles("Admin"),
    updateEvent
);

// Delete Event - Admin Only
router.delete(
    "/:id",
    protect,
    authorizeRoles("Admin"),
    deleteEvent
);

export default router;
