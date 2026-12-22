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

// View Resources
router.get("/", protect, getAllResources);

// View Single Resource
router.get("/:id", protect, getResourceById);

// Delete Resource
router.delete("/:id", protect, deleteResource);

// Update Resource
router.put("/:id", protect, updateResource);

export default router;