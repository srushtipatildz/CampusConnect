// ACTIVITY MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

// Schema for Activities Management
const activitySchema = new mongoose.Schema({

    // Name of the activity
    activity_name: {
        type: String,
        required: true
    },

    // Category of activity
    activity_category: {
        type: String,
        enum: [
            "Coding Competition",
            "Seminar",
            "Workshop",
            "Hackathon",
            "Technical Competition",
            "Non-Technical Competition",
            "Other"
        ],
        required: true
    },

    // Description of the activity
    description: {
        type: String,
        required: true
    },

    // Date of the activity
    activity_date: {
        type: Date,
        required: true
    },

    // Location of the activity
    venue: {
        type: String,
        required: true
    },

    // Participant capacity or "No Limit Specified"
    capacity: {
        type: String,
        required: true
    },

    // Last date for registration
    registration_deadline: {
        type: Date
    },

    // External registration link
    registration_link: {
        type: String
    },

    // Target academic year
    target_academic_year: {
        type: String,
        enum: ["FY", "SY"],
        required: true
    },

    // Registration status
    registration_status: {
        type: String,
        enum: ["Open", "Closed", "Not Required"],
        required: true
    },

    // Faculty/Admin who uploaded the activity
    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

// Create Activity model
const Activity = mongoose.model("Activity", activitySchema);

export default Activity;
