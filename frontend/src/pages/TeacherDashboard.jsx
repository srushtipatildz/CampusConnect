
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function TeacherDashboard({
    user,
    resources,
    announcements,
    examinations,
    events
}) {

    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Filter upcoming examinations
    const upcomingExaminations = examinations
        .filter(item => new Date(item.exam_date) >= today)
        .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date));

    // Filter upcoming events
    const upcomingEvents = events
        .filter(item => new Date(item.event_date) >= today)
        .sort((a, b) => new Date(a.event_date) - new Date(b.event_date));

    return (
        <div className="dashboard">

            <Sidebar role="Teacher" />

            <main className="dashboard-content">

                <header className="dashboard-header">
                    <h1>Teacher Dashboard</h1>
                    <p>Welcome back, {user.name}!</p>
                </header>

                {/* Dashboard Statistics */}
                <section className="stats">

                    <div className="stat-card">
                        <h3>Available Resources</h3>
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

                    <div className="stat-card">
                        <h3>Upcoming Events</h3>
                        <h1>{upcomingEvents.length}</h1>
                    </div>

                </section>

                {/* Quick Access */}
                <section className="dashboard-section">
                    <h2>Quick Access</h2>

                    <div className="dashboard-shortcuts">

                        <Link to="/resources" className="shortcut-link">
                            View / Upload Resources
                        </Link>

                        <Link to="/announcements" className="shortcut-link">
                            View Announcements
                        </Link>

                        <Link to="/examinations" className="shortcut-link">
                            View Examinations
                        </Link>

                        <Link to="/events" className="shortcut-link">
                            View College Events
                        </Link>

                    </div>
                </section>

                {/* Latest Announcements */}
                <section className="dashboard-section">
                    <h2>Latest Announcements</h2>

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
                    <h2>Upcoming Examinations</h2>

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
                    <h2>Upcoming College Events</h2>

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

                {/* Recently Available Resources */}
                <section className="dashboard-section">
                    <h2>Recently Available Resources</h2>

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

export default TeacherDashboard;
