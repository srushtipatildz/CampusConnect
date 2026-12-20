import Resource from "../models/Resource.js";

// Upload Resource
export const uploadResource = async (req, res) => {
    try {
        const { title, description, fileUrl, category, subject } = req.body;

        if (!title || !fileUrl || !category) {
            return res.status(400).json({
                message: "Please provide title, fileUrl and category"
            });
        }

        const resource = await Resource.create({
            title,
            description,
            fileUrl,
            category,
            subject,
            uploadedBy: req.user.userId
        });

        console.log("✅ Resource Uploaded:", resource.title);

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