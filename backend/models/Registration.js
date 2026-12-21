// REGISTRATION MODULE
// CODE BY : ShwetaChavan
// no db connectivity yet

// import mongoose from "mongoose";

// // Schema for Registration Management
// const registrationSchema = new mongoose.Schema({

//     // Student who registers for an event or activity
//     student_id: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true
//     },

//     // Reference to Event
//     event_id: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Event"
//     },

//     // Reference to Activity
//     activity_id: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Activity"
//     },

//     // Date when the student registers
//     registration_date: {
//         type: Date,
//         default: Date.now
//     },

//     // Registration status
//     registration_status: {
//         type: String,
//         enum: ["Registered", "Cancelled"],
//         default: "Registered"
//     },

//     // Attendance status
//     attendance_status: {
//         type: String,
//         enum: ["Pending", "Present", "Absent"],
//         default: "Pending"
//     }

// }, { timestamps: true });

// // Ensure exactly one event or activity is selected
// registrationSchema.pre("validate", function () {
//     if (
//         (this.event_id && this.activity_id) ||
//         (!this.event_id && !this.activity_id)
//     ) {
//         this.invalidate(
//             "event_id",
//             "A registration must belong to either an event or an activity, not both."
//         );
//     }
// });

// // Create Registration model
// const Registration = mongoose.model("Registration", registrationSchema);

// export default Registration;
