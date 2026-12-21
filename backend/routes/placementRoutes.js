// PLACEMENT ROUTES
// CODE BY : ShwetaChavan
// no db connectivity yet


import express from "express";

import {
    createPlacement,
    getAllPlacements,
    updatePlacement,
    deletePlacement
} from "../controllers/placementController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Teacher and Admin can create placements
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    createPlacement
);

// All authenticated users can view placements
router.get("/", protect, getAllPlacements);

// Uploader or Admin can update
router.put("/:id", protect, updatePlacement);

// Uploader or Admin can delete
router.delete("/:id", protect, deletePlacement);

export default router;
