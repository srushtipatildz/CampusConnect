// SCHOLARSHIP CONTROLLER
// CODE BY : ShwetaChavan
// no db connectivity yet


import Scholarship from "../models/Scholarship.js";

// Helper function to validate external application links
const isValidLink = (link) => {
    try {
        const url = new URL(link);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
};

// 1. Create a new scholarship
export const createScholarship = async (req, res) => {
    try {
        const {
            scholarship_name,
            description,
            eligibility_criteria,
            required_documents,
            application_end_date,
            academic_year,
            status,
            application_link,
            category
        } = req.body;

        // Check required fields
        if (
            !scholarship_name ||
            !description ||
            !eligibility_criteria ||
            !application_end_date ||
            !academic_year ||
            !status ||
            !application_link ||
            !category
        ) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // Validate required documents
        if (
            !Array.isArray(required_documents) ||
            !required_documents.every(doc => typeof doc === "string")
        ) {
            return res.status(400).json({
                message: "Required documents must be an array of strings"
            });
        }

        // Validate application end date
        const endDate = new Date(application_end_date);

        if (isNaN(endDate.getTime())) {
            return res.status(400).json({
                message: "Invalid application end date"
            });
        }

        // Validate application link
        if (!isValidLink(application_link)) {
            return res.status(400).json({
                message: "Please provide a valid application link"
            });
        }

        // Create scholarship
        const scholarship = await Scholarship.create({
            scholarship_name,
            description,
            eligibility_criteria,
            required_documents,
            application_end_date: endDate,
            academic_year,
            status,
            application_link,
            category,
            uploaded_by: req.user.userId
        });

        res.status(201).json({
            message: "Scholarship created successfully",
            scholarship
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating scholarship",
            error: error.message
        });
    }
};


// 2. Get all scholarships with filters
export const getAllScholarships = async (req, res) => {
    try {
        const { category, status, academic_year } = req.query;

        // Build filter object
        const filter = {};

        if (category) filter.category = category;
        if (status) filter.status = status;
        if (academic_year) filter.academic_year = academic_year;

        const scholarships = await Scholarship.find(filter)
            .populate("uploaded_by", "name role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: scholarships.length,
            scholarships
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching scholarships",
            error: error.message
        });
    }
};


// 3. Update scholarship
export const updateScholarship = async (req, res) => {
    try {
        const scholarship = await Scholarship.findById(req.params.id);

        if (!scholarship) {
            return res.status(404).json({
                message: "Scholarship not found"
            });
        }

        // Only uploader or Admin can update
        if (
            scholarship.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this scholarship"
            });
        }

        const allowedFields = [
            "scholarship_name",
            "description",
            "eligibility_criteria",
            "required_documents",
            "application_end_date",
            "academic_year",
            "status",
            "application_link",
            "category"
        ];

        // Update only the fields provided
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                scholarship[field] = req.body[field];
            }
        }

        // Validate required documents
        if (req.body.required_documents !== undefined) {
            if (
                !Array.isArray(req.body.required_documents) ||
                !req.body.required_documents.every(doc => typeof doc === "string")
            ) {
                return res.status(400).json({
                    message: "Required documents must be an array of strings"
                });
            }
        }

        // Validate application end date
        if (req.body.application_end_date !== undefined) {
            const endDate = new Date(req.body.application_end_date);

            if (isNaN(endDate.getTime())) {
                return res.status(400).json({
                    message: "Invalid application end date"
                });
            }

            scholarship.application_end_date = endDate;
        }

        // Validate application link
        if (
            req.body.application_link !== undefined &&
            !isValidLink(req.body.application_link)
        ) {
            return res.status(400).json({
                message: "Please provide a valid application link"
            });
        }

        // Save updated scholarship
        await scholarship.save();

        res.status(200).json({
            message: "Scholarship updated successfully",
            scholarship
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating scholarship",
            error: error.message
        });
    }
};


// 4. Delete scholarship
export const deleteScholarship = async (req, res) => {
    try {
        const scholarship = await Scholarship.findById(req.params.id);

        if (!scholarship) {
            return res.status(404).json({
                message: "Scholarship not found"
            });
        }

        // Only uploader or Admin can delete
        if (
            scholarship.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this scholarship"
            });
        }

        await Scholarship.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Scholarship deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting scholarship",
            error: error.message
        });
    }
};
