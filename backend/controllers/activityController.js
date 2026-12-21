// ACTIVITY CONTROLLER
// CODE BY : ShwetaChavan
// no db connectivity yet

import Activity from "../models/Activity.js";

// Create Activity
export const createActivity = async (req, res) => {
    try {
        const {
            activity_name,
            activity_category,
            description,
            activity_date,
            venue,
            capacity,
            registration_deadline,
            registration_link,
            target_academic_year,
            registration_status
        } = req.body;

        // Check required fields
        if (
            !activity_name ||
            !activity_category ||
            !description ||
            !activity_date ||
            !venue ||
            !capacity ||
            !target_academic_year ||
            !registration_status
        ) {
            return res.status(400).json({
                message: "Please provide all required activity details"
            });
        }

        // Validate activity date
        const activityDate = new Date(activity_date);

        if (isNaN(activityDate.getTime())) {
            return res.status(400).json({
                message: "Please provide a valid activity date"
            });
        }

        // Validate registration deadline
        if (registration_deadline) {
            const deadline = new Date(registration_deadline);

            if (
                isNaN(deadline.getTime()) ||
                deadline > activityDate
            ) {
                return res.status(400).json({
                    message: "Registration deadline cannot be later than activity date"
                });
            }
        }

        const activity = await Activity.create({
            activity_name,
            activity_category,
            description,
            activity_date: activityDate,
            venue,
            capacity,
            registration_deadline,
            registration_link, // External registration link will be added later
            target_academic_year,
            registration_status,
            uploaded_by: req.user.userId
        });

        return res.status(201).json({
            message: "Activity created successfully",
            activity
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get All Activities with Filters
export const getAllActivities = async (req, res) => {
    try {
        const {
            activity_category,
            target_academic_year,
            registration_status
        } = req.query;

        const filter = {};

        if (activity_category) {
            filter.activity_category = activity_category;
        }

        if (target_academic_year) {
            filter.target_academic_year = target_academic_year;
        }

        if (registration_status) {
            filter.registration_status = registration_status;
        }

        const activities = await Activity.find(filter)
            .populate("uploaded_by", "name role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Activities fetched successfully",
            count: activities.length,
            activities
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Update Activity
export const updateActivity = async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }

        // Only uploader or Admin can update
        if (
            activity.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this activity"
            });
        }

        const {
            activity_name,
            activity_category,
            description,
            activity_date,
            venue,
            capacity,
            registration_deadline,
            registration_link,
            target_academic_year,
            registration_status
        } = req.body;

        // Update only provided fields
        if (activity_name !== undefined) activity.activity_name = activity_name;
        if (activity_category !== undefined) activity.activity_category = activity_category;
        if (description !== undefined) activity.description = description;
        if (venue !== undefined) activity.venue = venue;
        if (capacity !== undefined) activity.capacity = capacity;
        if (registration_link !== undefined) activity.registration_link = registration_link;
        if (target_academic_year !== undefined) activity.target_academic_year = target_academic_year;
        if (registration_status !== undefined) activity.registration_status = registration_status;

        if (activity_date !== undefined) {
            const newActivityDate = new Date(activity_date);

            if (isNaN(newActivityDate.getTime())) {
                return res.status(400).json({
                    message: "Please provide a valid activity date"
                });
            }

            activity.activity_date = newActivityDate;
        }

        if (registration_deadline !== undefined) {
            if (registration_deadline === null || registration_deadline === "") {
                activity.registration_deadline = undefined;
            } else {
                const deadline = new Date(registration_deadline);

                if (isNaN(deadline.getTime())) {
                    return res.status(400).json({
                        message: "Please provide a valid registration deadline"
                    });
                }

                activity.registration_deadline = deadline;
            }
        }

        // Validate deadline against the final activity date
        if (
            activity.registration_deadline &&
            activity.registration_deadline > activity.activity_date
        ) {
            return res.status(400).json({
                message: "Registration deadline cannot be later than activity date"
            });
        }

        await activity.save();

        return res.status(200).json({
            message: "Activity updated successfully",
            activity
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Delete Activity
export const deleteActivity = async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }

        // Only uploader or Admin can delete
        if (
            activity.uploaded_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this activity"
            });
        }

        await Activity.findByIdAndDelete(req.params.id);

        console.log("Activity Deleted:", activity.activity_name);

        return res.status(200).json({
            message: "Activity deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
