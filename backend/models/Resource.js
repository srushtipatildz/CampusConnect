// RESOURCE MODULE
// no db connectivity yet

import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    fileUrl: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: ["Notes", "PDF", "Syllabus", "Other"],
        required: true
    },

    subject: {
        type: String
    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

const Resource = mongoose.model("Resource", resourceSchema);

export default Resource;