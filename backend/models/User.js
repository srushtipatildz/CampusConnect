// USER MODULE
// no db connectivity yet

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["Student", "Teacher", "Admin"],
        required: true
    },

    department: {
        type: String
    },

    batch: {
        type: String
    },

    division: {
        type: String
    }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;