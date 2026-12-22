
import Resource from "../models/Resource.js";

// Upload Resource
export const uploadResource = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            subject
        } = req.body;

        // Check required fields
        if (!title || !category) {
            return res.status(400).json({
                message: "Please provide title and category"
            });
        }

        // Check whether a file was selected
        if (!req.file) {
            return res.status(400).json({
                message: "Please select a PDF file"
            });
        }

        // Get the uploaded file path
        const fileUrl = req.file.path.replace(/\\/g, "/");

        // Save resource details in database
        const resource = await Resource.create({
            title,
            description,
            fileUrl,
            category,
            subject,
            uploadedBy: req.user.userId
        });

        return res.status(201).json({
            message: "Resource uploaded successfully",
            resource
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get All Resources with Filters
export const getAllResources = async (req, res) => {
    try {
        const { category, subject } = req.query;

        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (subject) {
            filter.subject = {
                $regex: subject,
                $options: "i"
            };
        }

        const resources = await Resource.find(filter)
            .populate("uploadedBy", "name email role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Resources fetched successfully",
            count: resources.length,
            resources
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get Resource By ID
export const getResourceById = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id)
            .populate("uploadedBy", "name email role");

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        return res.status(200).json({
            message: "Resource fetched successfully",
            resource
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Delete Resource
export const deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        // Only uploader or Admin can delete
        if (
            resource.uploadedBy.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this resource"
            });
        }

        await Resource.findByIdAndDelete(req.params.id);

        console.log("🗑️ Resource Deleted:", resource.title);

        return res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Update Resource
export const updateResource = async (req, res) => {
    try {
        const { title, description, category, subject } = req.body;

        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        // Only uploader or Admin can update
        if (
            resource.uploadedBy.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this resource"
            });
        }

        resource.title = title || resource.title;
        resource.description = description ?? resource.description;
        resource.category = category || resource.category;
        resource.subject = subject ?? resource.subject;

        await resource.save();

        return res.status(200).json({
            message: "Resource updated successfully",
            resource
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
