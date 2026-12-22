
import express from "express";

import {
    uploadResource,
    getAllResources,
    getResourceById,
    deleteResource,
    updateResource
} from "../controllers/resourceController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Upload Resource - Teacher and Admin only
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    upload.single("file"),
    uploadResource
);

// Get all resources
router.get("/", protect, getAllResources);

// Get resource by ID
router.get("/:id", protect, getResourceById);

// Delete resource
router.delete("/:id", protect, deleteResource);

// Update resource
router.put("/:id", protect, updateResource);

export default router;
