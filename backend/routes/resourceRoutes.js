import express from "express";
import { uploadResource,getAllResources,getResourceById,deleteResource,updateResource} from "../controllers/resourceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.post(
    "/",
    protect,
    authorizeRoles("Teacher", "Admin"),
    uploadResource
);
router.get("/", protect, getAllResources);
router.get("/:id", protect, getResourceById);
router.delete("/:id", protect, deleteResource);
router.put("/:id", protect, updateResource);
export default router;