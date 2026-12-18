// NOTIFICATION MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

// Schema for Notification Management
const notificationSchema = new mongoose.Schema({

    // Student who receives the notification
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Announcement related to the notification
    announcement_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Announcement",
        required: true
    },

    // Notification heading
    title: {
        type: String,
        required: true
    },

    // Notification message
    description: {
        type: String,
        required: true
    },

    // Notification delivery channel
    channel: {
        type: String,
        enum: ["WhatsApp", "In-App"],
        required: true
    },

    // Notification delivery status
    status: {
        type: String,
        enum: ["Pending", "Sent", "Failed"],
        default: "Pending"
    },

    // Date when notification is created
    created_at: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

// Create Notification model
const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
