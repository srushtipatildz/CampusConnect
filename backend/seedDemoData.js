
import dotenv from "dotenv";
import mongoose from "mongoose";

import User from "./models/User.js";
import Scholarship from "./models/Scholarship.js";
import Event from "./models/Event.js";

dotenv.config();

const seedDemoData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Database connected!");

        // FIND TEST ADMIN
        const admin = await User.findOne({
            email: "admin@test.com",
            role: "Admin"
        });

        if (!admin) {
            throw new Error(
                "Test Admin not found. Run createTestAdmin.js first."
            );
        }

        console.log("Test Admin found!");

        // --------------------------------
        // DUMMY SCHOLARSHIP DATA
        // --------------------------------

        const scholarships = [
            {
                scholarship_name: "Maharashtra State Scholarship Notice (Demo)",
                description: "Demo notice for students interested in applying for Maharashtra state scholarship opportunities.",
                eligibility_criteria: "Students enrolled in a recognised college. Final eligibility depends on the official scheme guidelines.",
                required_documents: [
                    "Aadhaar Card",
                    "Income Certificate",
                    "Previous Year Marksheet",
                    "Bonafide Certificate"
                ],
                application_end_date: new Date("2027-02-15"),
                academic_year: "2026-27",
                status: "Open",
                application_link: "https://mahadbt.maharashtra.gov.in/",
                category: "Notices",
                uploaded_by: admin._id
            },

            {
                scholarship_name: "National Scholarship Application (Demo)",
                description: "Demo announcement regarding scholarship applications through the National Scholarship Portal.",
                eligibility_criteria: "Students must satisfy the eligibility conditions of the selected scholarship scheme.",
                required_documents: [
                    "Aadhaar Card",
                    "Bank Passbook",
                    "Income Certificate",
                    "Academic Marksheet"
                ],
                application_end_date: new Date("2027-02-28"),
                academic_year: "2026-27",
                status: "Open",
                application_link: "https://scholarships.gov.in/",
                category: "Application Forms",
                uploaded_by: admin._id
            },

            {
                scholarship_name: "Merit-Based Student Scholarship (Demo)",
                description: "Demo scholarship notice for academically meritorious students.",
                eligibility_criteria: "Students should meet the academic performance and other eligibility requirements announced by the scholarship provider.",
                required_documents: [
                    "Previous Year Marksheet",
                    "College ID Card",
                    "Bonafide Certificate"
                ],
                application_end_date: new Date("2027-03-15"),
                academic_year: "2026-27",
                status: "Open",
                application_link: "https://scholarships.gov.in/",
                category: "Schemes",
                uploaded_by: admin._id
            },

            {
                scholarship_name: "Post Matric Scholarship Notice (Demo)",
                description: "Demo notice for post-matric scholarship opportunities for eligible students.",
                eligibility_criteria: "Applicants must meet the relevant scheme's academic, income and other eligibility requirements.",
                required_documents: [
                    "Caste Certificate, if applicable",
                    "Income Certificate",
                    "Previous Year Marksheet",
                    "Fee Receipt"
                ],
                application_end_date: new Date("2027-01-20"),
                academic_year: "2026-27",
                status: "Updated",
                application_link: "https://mahadbt.maharashtra.gov.in/",
                category: "Notices",
                uploaded_by: admin._id
            },

            {
                scholarship_name: "Previous Academic Year Scholarship Notice (Demo)",
                description: "Demo record showing a scholarship whose application period has ended.",
                eligibility_criteria: "Eligibility was based on the conditions published for the relevant scheme.",
                required_documents: [
                    "Academic Marksheet",
                    "Income Certificate",
                    "Bonafide Certificate"
                ],
                application_end_date: new Date("2026-12-15"),
                academic_year: "2026-27",
                status: "Closed",
                application_link: "https://mahadbt.maharashtra.gov.in/",
                category: "Schemes",
                uploaded_by: admin._id
            }
        ];

        // --------------------------------
        // DUMMY EVENT DATA
        // --------------------------------

        const events = [
            {
                event_name: "Annual College Gathering 2027",
                event_type: "Annual Gathering",
                description: "Join us for the annual college gathering featuring student performances, activities and celebrations.",
                event_date: new Date("2027-02-10"),
                venue: "College Auditorium",
                capacity: "500 Participants",
                registration_deadline: new Date("2027-02-05"),
                registration_link: "https://example.com/campusconnect-demo/gathering",
                target_academic_year: "FY",
                registration_status: "Open",
                uploaded_by: admin._id
            },

            {
                event_name: "TechFest 2027",
                event_type: "Fest",
                description: "A technical festival featuring coding competitions, project presentations, quizzes and technology activities.",
                event_date: new Date("2027-02-20"),
                venue: "Computer Science Department",
                capacity: "200 Participants",
                registration_deadline: new Date("2027-02-15"),
                registration_link: "https://example.com/campusconnect-demo/techfest",
                target_academic_year: "SY",
                registration_status: "Open",
                uploaded_by: admin._id
            },

            {
                event_name: "Cultural Day Celebration",
                event_type: "Cultural Event",
                description: "A celebration of student talent through music, dance, art and cultural performances.",
                event_date: new Date("2027-03-05"),
                venue: "Main College Ground",
                capacity: "300 Participants",
                registration_deadline: new Date("2027-02-28"),
                registration_link: "https://example.com/campusconnect-demo/cultural-day",
                target_academic_year: "FY",
                registration_status: "Open",
                uploaded_by: admin._id
            },

            {
                event_name: "Women's Day Celebration 2027",
                event_type: "Celebration",
                description: "A special college event featuring activities, talks and interactive sessions.",
                event_date: new Date("2027-03-08"),
                venue: "Seminar Hall",
                capacity: "No Limit Specified",
                registration_status: "Not Required",
                uploaded_by: admin._id
            },

            {
                event_name: "Project Exhibition 2027",
                event_type: "Other",
                description: "Students showcase their academic projects, software applications and innovative ideas.",
                event_date: new Date("2027-03-20"),
                venue: "College Conference Hall",
                capacity: "150 Participants",
                registration_deadline: new Date("2027-03-15"),
                registration_link: "https://example.com/campusconnect-demo/project-exhibition",
                target_academic_year: "SY",
                registration_status: "Closed",
                uploaded_by: admin._id
            }
        ];

        // --------------------------------
        // INSERT OR UPDATE SCHOLARSHIPS
        // --------------------------------

        for (const scholarship of scholarships) {
            await Scholarship.findOneAndUpdate(
                {
                    scholarship_name: scholarship.scholarship_name,
                    uploaded_by: admin._id
                },
                { $set: scholarship },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );
        }

        console.log("5 Demo Scholarships Added Successfully!");

        // --------------------------------
        // INSERT OR UPDATE EVENTS
        // --------------------------------

        for (const event of events) {
            await Event.findOneAndUpdate(
                {
                    event_name: event.event_name,
                    uploaded_by: admin._id
                },
                { $set: event },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );
        }

        console.log("5 Demo Events Added Successfully!");

        console.log("--------------------------------");
        console.log("CAMPUSCONNECT DEMO DATA READY!");
        console.log("Test Admin: admin@test.com");
        console.log("Scholarships: 5");
        console.log("Events: 5");
        console.log("--------------------------------");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedDemoData();
