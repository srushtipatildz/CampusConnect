// SCHOLARSHIP MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema({

    // Name of the scholarship
    scholarship_name: {
        type: String,
        required: true
    },

    // Description of the scholarship
    description: {
        type: String,
        required: true
    },

    // Conditions students must satisfy
    eligibility_criteria: {
        type: String,
        required: true
    },

    // List of documents required for the scholarship
    required_documents: {
        type: [String],
        required: true
    },

    // Scholarship amount (optional)
    // scholarship_amount: {
    //     type: Number
    // },

    // Last date to apply
    application_end_date: {
        type: Date,
        required: true
    },

    // Academic year, for example 2026-27
    academic_year: {
        type: String,
        required: true
    },

    // Current scholarship status
    status: {
        type: String,
        enum: ["Open", "Closed", "Updated"],
        required: true
    },

    // External website link for scholarship application
    application_link: {
        type: String,
        required: true
    },

    // Scholarship category
    category: {
        type: String,
        enum: ["Notices", "Application Forms", "Schemes"],
        required: true
    },

    // Faculty/Admin who uploaded the scholarship
    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Scholarship = mongoose.model("Scholarship", scholarshipSchema);

export default Scholarship;
