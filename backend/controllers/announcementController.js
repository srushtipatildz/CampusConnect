import Announcement from "../models/Announcement.js";

// Create Announcement
export const createAnnouncement = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            target_academic_year
        } = req.body;

        if (!title || !description || !category || !target_academic_year) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const announcement = await Announcement.create({
            title,
            description,
            category,
            target_academic_year,
            posted_by: req.user.userId
        });

        console.log("✅ Announcement Created:", title);

        return res.status(201).json({
            message: "Announcement created successfully",
            announcement
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get All Announcements
export const getAllAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find()
            .populate("posted_by", "name email role")
            .sort({ announcement_date: -1 });

        return res.status(200).json({
            message: "Announcements fetched successfully",
            count: announcements.length,
            announcements
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Get Announcement By ID
export const getAnnouncementById = async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id)
            .populate("posted_by", "name email role");

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        return res.status(200).json({
            message: "Announcement fetched successfully",
            announcement
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// Delete Announcement
export const deleteAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);

        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        if (
            announcement.posted_by.toString() !== req.user.userId &&
            req.user.role !== "Admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this announcement"
            });
        }

        await Announcement.findByIdAndDelete(req.params.id);

        console.log("🗑️ Announcement Deleted:", announcement.title);

        return res.status(200).json({
            message: "Announcement deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};