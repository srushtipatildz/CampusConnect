
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function StudentDashboard({
    user,
    resources,
    announcements,
    examinations,
    events,
    scholarships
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

            <Sidebar role="Student" />

            <main className="dashboard-content">

                <header className="dashboard-header">
                    <h1>Student Dashboard</h1>
                    <p>Welcome back, {user.name}!</p>
                </header>

                {/* Dashboard Statistics */}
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

                    <div className="stat-card">
                        <h3>Upcoming Events</h3>
                        <h1>{upcomingEvents.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Scholarships</h3>
                        <h1>{scholarships.length}</h1>
                    </div>

                </section>

                {/* Quick Links */}
                <section className="dashboard-section">
                    <h2>Quick Access</h2>

                    <div className="dashboard-shortcuts">

                        <Link to="/resources" className="shortcut-link">
                            View Resources
                        </Link>

                        <Link to="/examinations" className="shortcut-link">
                            Examinations
                        </Link>

                        <Link to="/events" className="shortcut-link">
                            College Events
                        </Link>

                        <Link to="/scholarships" className="shortcut-link">
                            Scholarships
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

                {/* Latest Resources */}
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

                {/* Available Scholarships */}
                <section className="dashboard-section">
                    <h2>Available Scholarships</h2>

                    {scholarships.length === 0 ? (
                        <p>No scholarships available.</p>
                    ) : (
                        scholarships.slice(0, 5).map(item => (
                            <div className="content-card" key={item._id}>
                                <h3>{item.scholarship_name}</h3>
                                <p>{item.eligibility_criteria}</p>
                                <small>
                                    Application deadline:{" "}
                                    {new Date(item.application_end_date)
                                        .toLocaleDateString("en-IN")}
                                </small>
                            </div>
                        ))
                    )}
                </section>

            </main>
        </div>
    );
}

export default StudentDashboard;
