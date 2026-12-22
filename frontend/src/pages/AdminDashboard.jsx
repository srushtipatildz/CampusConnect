
import { Link } from "react-router-dom";
import {
    BookOpen,
    Megaphone,
    ClipboardList,
    CalendarDays,
    Award,
    GraduationCap,
    ArrowRight,
    Clock,
    FileText,
    Users
} from "lucide-react";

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

    // Filter upcoming examinations
    const upcomingExaminations = examinations
        .filter(item => new Date(item.exam_date) >= today)
        .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date));

    // Filter upcoming events
    const upcomingEvents = events
        .filter(item => new Date(item.event_date) >= today)
        .sort((a, b) => new Date(a.event_date) - new Date(b.event_date));

    // Dashboard statistics
    const statistics = [
        {
            title: "Resources",
            count: resources.length,
            icon: BookOpen,
            color: "resources-stat"
        },
        {
            title: "Announcements",
            count: announcements.length,
            icon: Megaphone,
            color: "announcements-stat"
        },
        {
            title: "Examinations",
            count: examinations.length,
            icon: ClipboardList,
            color: "examinations-stat"
        },
        {
            title: "Total Events",
            count: events.length,
            icon: CalendarDays,
            color: "events-stat"
        },
        {
            title: "Upcoming Events",
            count: upcomingEvents.length,
            icon: Clock,
            color: "events-stat"
        },
        {
            title: "Scholarships",
            count: "View",
            icon: Award,
            color: "scholarships-stat"
        }
    ];

    // Quick access links
    const shortcuts = [
        {
            title: "Manage Resources",
            description: "Manage academic materials",
            link: "/resources",
            icon: BookOpen
        },
        {
            title: "Announcements",
            description: "Manage campus updates",
            link: "/announcements",
            icon: Megaphone
        },
        {
            title: "Examinations",
            description: "Manage exam schedules",
            link: "/examinations",
            icon: ClipboardList
        },
        {
            title: "College Events",
            description: "Manage campus events",
            link: "/events",
            icon: CalendarDays
        },
        {
            title: "Scholarships",
            description: "Manage opportunities",
            link: "/scholarships",
            icon: Award
        },
        {
            title: "Manage Users",
            description: "View user management",
            link: "/manage-users",
            icon: Users
        }
    ];

    // Format dates
    const formatDate = (date) => {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="dashboard">

            <Sidebar role="Admin" />

            <main className="dashboard-content">

                {/* Welcome Banner */}
                <section className="dashboard-welcome">

                    <div className="welcome-text">
                        <span className="welcome-label">
                            ADMINISTRATOR WORKSPACE
                        </span>

                        <h1>
                            Welcome back, {user.name}!
                        </h1>

                        <p>
                            Manage your campus resources, academic activities
                            and important updates from one place.
                        </p>
                    </div>

                    <div className="welcome-icon">
                        <GraduationCap size={76} strokeWidth={1.4} />
                    </div>

                </section>

                {/* Statistics */}
                <section className="dashboard-stats">

                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                className={`dashboard-stat-card ${item.color}`}
                                key={item.title}
                            >
                                <div className="stat-card-icon">
                                    <Icon size={23} />
                                </div>

                                <div>
                                    <p>{item.title}</p>
                                    <h2>{item.count}</h2>
                                </div>
                            </div>
                        );
                    })}

                </section>

                {/* Quick Access */}
                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Quick Access</h2>
                            <p>Manage your college activities efficiently.</p>
                        </div>
                    </div>

                    <div className="dashboard-shortcuts">

                        {shortcuts.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    to={item.link}
                                    className="shortcut-link"
                                    key={item.title}
                                >
                                    <div className="shortcut-icon">
                                        <Icon size={23} />
                                    </div>

                                    <div className="shortcut-text">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>

                                    <ArrowRight
                                        className="shortcut-arrow"
                                        size={18}
                                    />
                                </Link>
                            );
                        })}

                    </div>

                </section>

                {/* Recent Announcements */}
                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Recent Announcements</h2>
                            <p>Latest updates published on CampusConnect.</p>
                        </div>

                        <Link to="/announcements" className="section-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="dashboard-content-grid">

                        {announcements.length === 0 ? (
                            <p className="dashboard-empty">
                                No announcements available.
                            </p>
                        ) : (
                            announcements.slice(0, 5).map(item => (
                                <div className="content-card" key={item._id}>
                                    <div className="content-card-icon">
                                        <Megaphone size={20} />
                                    </div>

                                    <div className="content-card-body">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                        <small>{item.category}</small>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </section>

                {/* Upcoming Examinations */}
                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Upcoming Examinations</h2>
                            <p>Monitor upcoming academic examinations.</p>
                        </div>

                        <Link to="/examinations" className="section-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="dashboard-content-grid">

                        {upcomingExaminations.length === 0 ? (
                            <p className="dashboard-empty">
                                No upcoming examinations.
                            </p>
                        ) : (
                            upcomingExaminations.slice(0, 5).map(item => (
                                <div className="content-card" key={item._id}>
                                    <div className="content-card-icon">
                                        <ClipboardList size={20} />
                                    </div>

                                    <div className="content-card-body">
                                        <h3>{item.exam_name}</h3>
                                        <p>{item.subject}</p>
                                        <small>
                                            <Clock size={13} />
                                            {formatDate(item.exam_date)}
                                        </small>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </section>

                {/* Upcoming Events */}
                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Upcoming College Events</h2>
                            <p>Keep track of campus activities.</p>
                        </div>

                        <Link to="/events" className="section-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="dashboard-content-grid">

                        {upcomingEvents.length === 0 ? (
                            <p className="dashboard-empty">
                                No upcoming events.
                            </p>
                        ) : (
                            upcomingEvents.slice(0, 5).map(item => (
                                <div className="content-card" key={item._id}>
                                    <div className="content-card-icon">
                                        <CalendarDays size={20} />
                                    </div>

                                    <div className="content-card-body">
                                        <h3>{item.event_name}</h3>
                                        <p>{item.description}</p>
                                        <small>
                                            <Clock size={13} />
                                            {formatDate(item.event_date)}
                                        </small>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </section>

                {/* Latest Resources */}
                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Latest Resources</h2>
                            <p>Recently added academic materials.</p>
                        </div>

                        <Link to="/resources" className="section-view-link">
                            View all <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="dashboard-content-grid">

                        {resources.length === 0 ? (
                            <p className="dashboard-empty">
                                No resources available.
                            </p>
                        ) : (
                            resources.slice(0, 5).map(item => (
                                <div className="content-card" key={item._id}>
                                    <div className="content-card-icon">
                                        <FileText size={20} />
                                    </div>

                                    <div className="content-card-body">
                                        <h3>{item.title}</h3>
                                        <p>{item.subject}</p>
                                        <small>{item.category}</small>
                                    </div>
                                </div>
                            ))
                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;
