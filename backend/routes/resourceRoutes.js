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

// UPLOAD RESOURCE - Teacher and Admin
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    upload.single("file"),
    uploadResource
);

// VIEW ALL RESOURCES - All logged-in users
router.get(
    "/",
    protect,
    getAllResources
);

// VIEW SINGLE RESOURCE - All logged-in users
router.get(
    "/:id",
    protect,
    getResourceById
);

// EDIT RESOURCE DETAILS AND PDF - Teacher and Admin
router.put(
    "/:id",
    protect,
    authorizeRoles("Teacher", "Admin"),
    upload.single("file"),
    updateResource
);

// DELETE RESOURCE - Teacher and Admin
router.delete(
    "/:id",
    protect,
    authorizeRoles("Teacher", "Admin"),
    deleteResource
);

export default router;