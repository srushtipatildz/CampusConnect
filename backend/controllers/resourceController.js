import Resource from "../models/Resource.js";

// UPLOAD RESOURCE
export const uploadResource = async (req, res) => {
    try {
        const { title, description, category, subject } = req.body;

        if (!title || !category) {
            return res.status(400).json({
                message: "Please provide title and category"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a PDF file"
            });
        }

        const fileUrl = req.file.path.replace(/\\/g, "/");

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


// GET ALL RESOURCES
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


// GET RESOURCE BY ID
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


// UPDATE RESOURCE DETAILS AND PDF
export const updateResource = async (req, res) => {
    try {
        const { title, description, category, subject } = req.body;

        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        if (title !== undefined) {
            if (!title.trim()) {
                return res.status(400).json({
                    message: "Resource title cannot be empty"
                });
            }

            resource.title = title;
        }

        if (description !== undefined) {
            resource.description = description;
        }

        if (category !== undefined) {
            resource.category = category;
        }

        if (subject !== undefined) {
            resource.subject = subject;
        }

        // Replace PDF only if a new file is uploaded
        if (req.file) {
            resource.fileUrl = req.file.path.replace(/\\/g, "/");
        }

        await resource.save();

        return res.status(200).json({
            message: req.file
                ? "Resource details and PDF updated successfully"
                : "Resource details updated successfully",
            resource
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// DELETE RESOURCE
export const deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        await Resource.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};