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

    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                // Fetch the currently logged-in user's profile
                const profileResponse = await API.get("/auth/profile");

                const loggedInUser =
                    profileResponse.data.user || profileResponse.data;

                // Check whether the user has a valid role
                const validRoles = ["Student", "Teacher", "Admin"];

                if (!loggedInUser?.role ||
                    !validRoles.includes(loggedInUser.role)) {

                    setErrorMessage("Your account role could not be identified.");
                    return;
                }

                setUser(loggedInUser);

                // Fetch dashboard information
                const [
                    resourceResponse,
                    announcementResponse,
                    examResponse
                ] = await Promise.all([
                    API.get("/resources"),
                    API.get("/announcements"),
                    API.get("/examinations")
                ]);

                setResources(resourceResponse.data.resources || []);
                setAnnouncements(
                    announcementResponse.data.announcements || []
                );
                setExaminations(
                    examResponse.data.examinations || []
                );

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

    // Loading screen
    if (loading) {
        return <h2 className="loading">Loading Dashboard...</h2>;
    }

    // Error screen
    if (errorMessage) {
        return <h2 className="loading">{errorMessage}</h2>;
    }

    // Select dashboard according to the database role
    const dashboardProps = {
        user,
        resources,
        announcements,
        examinations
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