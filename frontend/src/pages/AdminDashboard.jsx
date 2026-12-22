
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function AdminDashboard({
    user,
    resources,
    announcements,
    examinations,
    events
}) {

    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Filter and sort upcoming examinations
    const upcomingExaminations = examinations
        .filter(item => new Date(item.exam_date) >= today)
        .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date));

    // Filter and sort upcoming events
    const upcomingEvents = events
        .filter(item => new Date(item.event_date) >= today)
        .sort((a, b) => new Date(a.event_date) - new Date(b.event_date));

    return (
        <div className="dashboard">

            <Sidebar role="Admin" />

            <main className="dashboard-content">

                <header className="dashboard-header">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome back, {user.name}!</p>
                </header>

                {/* Overall Statistics */}
                <section className="stats">

                    <div className="stat-card">
                        <h3>Total Resources</h3>
                        <h1>{resources.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Total Announcements</h3>
                        <h1>{announcements.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Total Examinations</h3>
                        <h1>{examinations.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Total Events</h3>
                        <h1>{events.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Upcoming Events</h3>
                        <h1>{upcomingEvents.length}</h1>
                    </div>

                </section>

                {/* Administrative Quick Access */}
                <section className="dashboard-section">
                    <h2>Manage Campus Activities</h2>

                    <div className="dashboard-shortcuts">

                        <Link to="/resources" className="shortcut-link">
                            Manage Resources
                        </Link>

                        <Link to="/announcements" className="shortcut-link">
                            View Announcements
                        </Link>

                        <Link to="/examinations" className="shortcut-link">
                            Manage Examinations
                        </Link>

                        <Link to="/events" className="shortcut-link">
                            Manage Events
                        </Link>

                        <Link to="/scholarships" className="shortcut-link">
                            Manage Scholarships
                        </Link>

                    </div>
                </section>

                {/* Recent Announcements */}
                <section className="dashboard-section">
                    <h2>Recent Announcements</h2>

                    {announcements.length === 0 ? (
                        <p>No announcements available.</p>
                    ) : (
                        announcements.slice(0, 5).map(item => (
                            <div className="content-card" key={item._id}>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <small>{item.category}</small>
                            </div>
                        ))
                    )}
                </section>

                {/* Upcoming Examinations */}
                <section className="dashboard-section">
                    <h2>Examination Overview</h2>

                    {upcomingExaminations.length === 0 ? (
                        <p>No upcoming examinations.</p>
                    ) : (
                        upcomingExaminations.slice(0, 5).map(item => (
                            <div className="content-card" key={item._id}>
                                <h3>{item.exam_name}</h3>
                                <p>{item.subject}</p>
                                <small>
                                    {new Date(item.exam_date)
                                        .toLocaleDateString("en-IN")}
                                </small>
                            </div>
                        ))
                    )}
                </section>

                {/* Upcoming Events */}
                <section className="dashboard-section">
                    <h2>Upcoming Events</h2>

                    {upcomingEvents.length === 0 ? (
                        <p>No upcoming events.</p>
                    ) : (
                        upcomingEvents.slice(0, 5).map(item => (
                            <div className="content-card" key={item._id}>
                                <h3>{item.event_name}</h3>
                                <p>{item.description}</p>
                                <small>
                                    {new Date(item.event_date)
                                        .toLocaleDateString("en-IN")}
                                </small>
                            </div>
                        ))
                    )}
                </section>

                {/* Resource Overview */}
                <section className="dashboard-section">
                    <h2>Latest Resources</h2>

                    {resources.length === 0 ? (
                        <p>No resources available.</p>
                    ) : (
                        resources.slice(0, 5).map(item => (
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

export default AdminDashboard;
