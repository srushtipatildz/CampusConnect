
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";

import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import AdminDashboard from "./AdminDashboard";

import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [resources, setResources] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [examinations, setExaminations] = useState([]);
    const [events, setEvents] = useState([]);
    const [scholarships, setScholarships] = useState([]);

    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                // Get logged-in user's profile
                const profileResponse = await API.get("/auth/profile");

                const loggedInUser =
                    profileResponse.data.user || profileResponse.data;

                const validRoles = ["Student", "Teacher", "Admin"];

                if (!loggedInUser?.role ||
                    !validRoles.includes(loggedInUser.role)) {

                    setErrorMessage("Your account role could not be identified.");
                    return;
                }

                setUser(loggedInUser);

                // Fetch common dashboard information
                const requests = [
                    API.get("/resources"),
                    API.get("/announcements"),
                    API.get("/examinations"),
                    API.get("/events")
                ];

                // Only Students and Admins can access Scholarships
                if (
                    loggedInUser.role === "Student" ||
                    loggedInUser.role === "Admin"
                ) {
                    requests.push(API.get("/scholarships"));
                }

                const responses = await Promise.all(requests);

                setResources(responses[0].data.resources || []);
                setAnnouncements(responses[1].data.announcements || []);
                setExaminations(responses[2].data.examinations || []);
                setEvents(responses[3].data.events || []);

                if (responses[4]) {
                    setScholarships(
                        responses[4].data.scholarships || []
                    );
                }

            } catch (error) {

                console.log("Dashboard Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login", { replace: true });
                } else {
                    setErrorMessage(
                        error.response?.data?.message ||
                        "Unable to load dashboard information."
                    );
                }

            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

    }, [navigate]);

    if (loading) {
        return <h2 className="loading">Loading Dashboard...</h2>;
    }

    if (errorMessage) {
        return <h2 className="loading">{errorMessage}</h2>;
    }

    const dashboardProps = {
        user,
        resources,
        announcements,
        examinations,
        events,
        scholarships
    };

    if (user.role === "Student") {
        return <StudentDashboard {...dashboardProps} />;
    }

    if (user.role === "Teacher") {
        return <TeacherDashboard {...dashboardProps} />;
    }

    if (user.role === "Admin") {
        return <AdminDashboard {...dashboardProps} />;
    }

    return <h2 className="loading">Unauthorized account role.</h2>;
}

export default Dashboard;
