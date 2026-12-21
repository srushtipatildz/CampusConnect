
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [resources, setResources] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [examinations, setExaminations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {
                const profileResponse = await API.get("/auth/profile");

                const user = profileResponse.data.user || profileResponse.data;
                setStudent(user);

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
                setAnnouncements(announcementResponse.data.announcements || []);
                setExaminations(examResponse.data.examinations || []);

            } catch (error) {

                console.log("Dashboard Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login");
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

    return (

        <div className="dashboard">

            {/* Reusable Sidebar */}
            <Sidebar role={student?.role || "Student"} />

            <main className="dashboard-content">

                {/* HEADER */}
                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>

                        <p>
                            Welcome back, {student?.name || "Student"}!
                        </p>
                    </div>

                </header>

                {/* STATISTICS */}
                <section className="stats">

                    <div className="stat-card">
                        <h3>Resources</h3>
                        <h1>{resources.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Announcements</h3>
                        <h1>{announcements.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Examinations</h3>
                        <h1>{examinations.length}</h1>
                    </div>

                </section>

                {/* ANNOUNCEMENTS */}
                <section
                    className="dashboard-section"
                    id="announcements"
                >

                    <h2>Latest Announcements</h2>

                    {announcements.length === 0 ? (

                        <p>No announcements available.</p>

                    ) : (

                        announcements.slice(0, 5).map((item) => (

                            <div className="content-card" key={item._id}>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <small>{item.category}</small>

                            </div>

                        ))

                    )}

                </section>

                {/* EXAMINATIONS */}
                <section
                    className="dashboard-section"
                    id="examinations"
                >

                    <h2>Upcoming Examinations</h2>

                    {examinations.length === 0 ? (

                        <p>No examinations available.</p>

                    ) : (

                        examinations.slice(0, 5).map((item) => (

                            <div className="content-card" key={item._id}>

                                <h3>{item.exam_name}</h3>
                                <p>{item.subject}</p>

                                <small>
                                    {new Date(item.exam_date).toLocaleDateString("en-IN")}
                                </small>

                            </div>

                        ))

                    )}

                </section>

                {/* RESOURCES */}
                <section
                    className="dashboard-section"
                    id="resources"
                >

                    <h2>Latest Resources</h2>

                    {resources.length === 0 ? (

                        <p>No resources available.</p>

                    ) : (

                        resources.slice(0, 5).map((item) => (

                            <div className="content-card" key={item._id}>

                                <h3>{item.title}</h3>
                                <p>{item.subject}</p>
                                <small>{item.category}</small>

                            </div>

                        ))

                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
