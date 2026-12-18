// PLACEMENT MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

// Schema for Placement Management
const placementSchema = new mongoose.Schema({

    // Name of the recruiting company
    company_name: {
        type: String,
        required: true
    },

    // Job position offered
    job_role: {
        type: String,
        required: true
    },

    // Type of opportunity
    job_type: {
        type: String,
        enum: ["Internship", "Full-Time"],
        required: true
    },

    // Work arrangement
    work_mode: {
        type: String,
        enum: ["Work From Home", "Work From Office", "Hybrid"],
        required: true
    },

    // Stipend for internship opportunities
    stipend: {
        type: String
    },

    // Salary package for full-time opportunities
    salary_package: {
        type: String
    },

    // Eligibility requirements
    eligibility_criteria: {
        type: String,
        required: true
    },

    // Skills required for the position
    required_skills: {
        type: [String],
        default: []
    },

    // Job or internship location
    location: {
        type: String,
        required: true
    },

    // Last date to apply
    application_deadline: {
        type: Date,
        required: true
    },

    // Target academic year
    target_academic_year: {
        type: String,
        enum: ["FY", "SY", "Both"],
        required: true
    },

    // External company application link
    application_link: {
        type: String,
        required: true
    },

    // Faculty/Admin who uploaded the opportunity
    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

// Create Placement model
const Placement = mongoose.model("Placement", placementSchema);

export default Placement;
