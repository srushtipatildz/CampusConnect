// PLACEMENT CONTROLLER
// CODE BY : ShwetaChavan
// no db connectivity yet

import Placement from "../models/Placement.js";

// 1. Create a new placement
export const createPlacement = async (req, res) => {
    try {
        const {
            company_name,
            job_role,
            job_type,
            work_mode,
            stipend,
            salary_package,
            eligibility_criteria,
            required_skills,
            location,
            application_deadline,
            target_academic_year,
            application_link
        } = req.body;

        // Check required fields
        if (
            !company_name ||
            !job_role ||
            !job_type ||
            !work_mode ||
            !eligibility_criteria ||
            !location ||
            !application_deadline ||
            !target_academic_year ||
            !application_link
        ) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // Validate application deadline
        const deadline = new Date(application_deadline);

        if (isNaN(deadline.getTime())) {
            return res.status(400).json({
                message: "Invalid application deadline"
            });
        }

        // Internship must have stipend
        if (job_type === "Internship" && !stipend?.trim()) {
            return res.status(400).json({
                message: "Stipend is required for internships"
            });
        }

        // Full-Time must have salary package
        if (job_type === "Full-Time" && !salary_package?.trim()) {
            return res.status(400).json({
                message: "Salary package is required for full-time jobs"
            });
        }

        // Required skills must be an array of strings
        if (
            required_skills !== undefined &&
            (!Array.isArray(required_skills) ||
                !required_skills.every(skill => typeof skill === "string"))
        ) {
            return res.status(400).json({
                message: "Required skills must be an array of strings"
            });
        }

        // Create placement
        const placement = await Placement.create({
            company_name,
            job_role,
            job_type,
            work_mode,
            stipend: job_type === "Internship" ? stipend : undefined,
            salary_package: job_type === "Full-Time" ? salary_package : undefined,
            eligibility_criteria,
            required_skills,
            location,
            application_deadline: deadline,
            target_academic_year,
            application_link,
            uploaded_by: req.user.userId
        });

        res.status(201).json({
            message: "Placement created successfully",
            placement
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating placement",
            error: error.message
        });
    }
};


// 2. Get all placements with filters
export const getAllPlacements = async (req, res) => {
    try {
        const { job_type, work_mode, target_academic_year } = req.query;

        // Build filter object
        const filter = {};

        if (job_type) filter.job_type = job_type;
        if (work_mode) filter.work_mode = work_mode;
        if (target_academic_year) {
            filter.target_academic_year = target_academic_year;
        }

        const placements = await Placement.find(filter)
            .populate("uploaded_by", "name role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: placements.length,
            placements
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching placements",
            error: error.message
        });
    }
};


// 3. Update placement
export const updatePlacement = async (req, res) => {
    try {
        const placement = await Placement.findById(req.params.id);

        if (!placement) {
            return res.status(404).json({
                message: "Placement not found"
            });
        }

        // Only uploader or Admin can update
        if (
            placement.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this placement"
            });
        }

        const allowedFields = [
            "company_name",
            "job_role",
            "job_type",
            "work_mode",
            "stipend",
            "salary_package",
            "eligibility_criteria",
            "required_skills",
            "location",
            "application_deadline",
            "target_academic_year",
            "application_link"
        ];

        // Update only fields provided in the request
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                placement[field] = req.body[field];
            }
        }

        // Validate deadline if supplied
        if (req.body.application_deadline !== undefined) {
            const deadline = new Date(req.body.application_deadline);

            if (isNaN(deadline.getTime())) {
                return res.status(400).json({
                    message: "Invalid application deadline"
                });
            }

            placement.application_deadline = deadline;
        }

        // Validate required skills
        if (
            req.body.required_skills !== undefined &&
            (!Array.isArray(req.body.required_skills) ||
                !req.body.required_skills.every(skill => typeof skill === "string"))
        ) {
            return res.status(400).json({
                message: "Required skills must be an array of strings"
            });
        }

        // Validate compensation using final job type and values
        if (
            placement.job_type === "Internship" &&
            !placement.stipend?.trim()
        ) {
            return res.status(400).json({
                message: "Stipend is required for internships"
            });
        }

        if (
            placement.job_type === "Full-Time" &&
            !placement.salary_package?.trim()
        ) {
            return res.status(400).json({
                message: "Salary package is required for full-time jobs"
            });
        }

        // Clear the compensation field not applicable to the job type
        if (placement.job_type === "Internship") {
            placement.salary_package = undefined;
        } else if (placement.job_type === "Full-Time") {
            placement.stipend = undefined;
        }

        // Save updated placement
        await placement.save();

        res.status(200).json({
            message: "Placement updated successfully",
            placement
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating placement",
            error: error.message
        });
    }
};


// 4. Delete placement
export const deletePlacement = async (req, res) => {
    try {
        const placement = await Placement.findById(req.params.id);

        if (!placement) {
            return res.status(404).json({
                message: "Placement not found"
            });
        }

        // Only uploader or Admin can delete
        if (
            placement.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this placement"
            });
        }

        await Placement.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Placement deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting placement",
            error: error.message
        });
    }
};
