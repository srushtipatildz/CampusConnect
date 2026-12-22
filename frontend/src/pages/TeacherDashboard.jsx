import Sidebar from "../components/Sidebar";

function TeacherDashboard({
    user,
    resources,
    announcements,
    examinations
}) {

    return (
        <div className="dashboard">

            <Sidebar role="Teacher" />

            <main className="dashboard-content">

                <header className="dashboard-header">
                    <h1>Teacher Dashboard</h1>
                    <p>Welcome back, {user.name}!</p>
                </header>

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

                </section>

                <section className="dashboard-section">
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

                <section className="dashboard-section">
                    <h2>Upcoming Examinations</h2>

                    {examinations.length === 0 ? (
                        <p>No examinations available.</p>
                    ) : (
                        examinations.slice(0, 5).map((item) => (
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

                <section className="dashboard-section">
                    <h2>Recently Available Resources</h2>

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

export default TeacherDashboard;