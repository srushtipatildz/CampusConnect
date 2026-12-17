// EVENT MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

// Schema for Events Management
const eventSchema = new mongoose.Schema({

    // Name of the event
    event_name: {
        type: String,
        required: true
    },

    // Type of event
    event_type: {
        type: String,
        enum: ["Annual Gathering", "Fest", "Cultural Event", "Celebration", "Other"],
        required: true
    },

    // Description of the event
    description: {
        type: String,
        required: true
    },

    // Date of the event
    event_date: {
        type: Date,
        required: true
    },

    // Location where the event will take place
    venue: {
        type: String,
        required: true
    },

    // Participant capacity or "No Limit Specified"
    capacity: {
        type: String,
        required: true
    },

    // Last date for event registration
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

    // Faculty/Admin who uploaded the event
    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

// Create Event model
const Event = mongoose.model("Event", eventSchema);

export default Event;
