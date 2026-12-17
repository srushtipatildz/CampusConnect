// EXAMINATION MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

import mongoose from "mongoose";

const examinationSchema = new mongoose.Schema({

    // Name of the examination
    exam_name: {
        type: String,
        required: true
    },

    // Type of examination
    exam_type: {
        type: String,
        enum: [
            "Assessment 1",
            "Assessment 2",
            "Assessment 3",
            "End Sem Practical"
        ],
        required: true
    },

    // Course name
    course: {
        type: String,
        required: true
    },

    // MCA year: FY MCA or SY MCA
    mca_year: {
        type: String,
        enum: ["FY MCA", "SY MCA"],
        required: true
    },

    // Academic year, for example 2026-27
    academic_year: {
        type: String,
        required: true
    },

    // Semester number
    semester: {
        type: Number,
        required: true
    },

    // Subject name
    subject: {
        type: String,
        required: true
    },

    // Date of examination
    exam_date: {
        type: Date,
        required: true
    },

    // Examination starting time
    start_time: {
        type: String,
        required: true
    },

    // Examination ending time
    end_time: {
        type: String,
        required: true
    },

    // Path or URL of examination document
    document_path: {
        type: String
    },

    // Faculty/Admin who uploaded the examination
    uploaded_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Examination = mongoose.model("Examination", examinationSchema);

export default Examination;
