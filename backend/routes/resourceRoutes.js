import express from "express";
import { uploadResource } from "../controllers/resourceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    uploadResource
);

export default router;