// ANNOUNCEMENT MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

// Schema for Announcements Management
const announcementSchema = new mongoose.Schema({

    // Title of the announcement
    title: {
        type: String,
        required: true
    },

    // Complete announcement details
    description: {
        type: String,
        required: true
    },

    // Category of announcement
    category: {
        type: String,
        enum: [
            "Activity",
            "Event",
            "Examination",
            "Scholarship",
            "Placement",
            "General Notice",
            "Other"
        ],
        required: true
    },

    // Date when the announcement is created
    announcement_date: {
        type: Date,
        default: Date.now
    },

    // Target academic year
    target_academic_year: {
        type: String,
        enum: ["FY", "SY", "Both"],
        required: true
    },

    // Faculty/Admin who posted the announcement
    posted_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

// Create Announcement model
const Announcement = mongoose.model("Announcement", announcementSchema);

export default Announcement;
