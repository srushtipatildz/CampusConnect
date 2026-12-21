// NOTIFICATION CONTROLLER
// CODE BY : ShwetaChavan
// no db connectivity yet

import Notification from "../models/Notification.js";
import User from "../models/User.js";
import Announcement from "../models/Announcement.js";

// Create Notification
export const createNotification = async (req, res) => {
    try {
        const {
            user_id,
            announcement_id,
            title,
            description,
            channel
        } = req.body;

        // Check required fields
        if (
            !user_id ||
            !announcement_id ||
            !title ||
            !description ||
            !channel
        ) {
            return res.status(400).json({
                message: "Please provide all required notification details"
            });
        }

        // Validate notification channel
        if (!["WhatsApp", "In-App"].includes(channel)) {
            return res.status(400).json({
                message: "Invalid notification channel"
            });
        }

        // Check whether student exists
        const student = await User.findById(user_id);

        if (!student || student.role !== "Student") {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Check whether announcement exists
        const announcement = await Announcement.findById(announcement_id);

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        const notification = await Notification.create({
            user_id,
            announcement_id,
            title,
            description,
            channel
        });

        // Display student name and role
        await notification.populate("user_id", "name role");

        return res.status(201).json({
            message: "Notification created successfully",
            notification
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get My Notifications
export const getMyNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            user_id: req.user.userId
        })
            .populate("user_id", "name role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Notifications fetched successfully",
            count: notifications.length,
            notifications
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get All Notifications (Admin Only)
export const getAllNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find()
            .populate("user_id", "name role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "All notifications fetched successfully",
            count: notifications.length,
            notifications
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Update Notification Delivery Status
export const updateNotificationStatus = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id);

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        const { status } = req.body;

        // Check whether status is provided
        if (!status) {
            return res.status(400).json({
                message: "Please provide notification status"
            });
        }

        // Validate notification status
        if (!["Pending", "Sent", "Failed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid notification status"
            });
        }

        notification.status = status;

        await notification.save();

        return res.status(200).json({
            message: "Notification status updated successfully",
            notification
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Delete Notification (Admin Only)
export const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id);

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        await Notification.findByIdAndDelete(req.params.id);

        console.log("Notification Deleted:", notification.title);

        return res.status(200).json({
            message: "Notification deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
