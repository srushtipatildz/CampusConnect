
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

import "./Announcements.css";

function Announcements() {

    const navigate = useNavigate();

    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // Fetch announcements from the backend
    useEffect(() => {

        const fetchAnnouncements = async () => {

            try {
                const response = await API.get("/announcements");

                setAnnouncements(
                    response.data.announcements || []
                );

            } catch (error) {

                console.log("Announcements Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login");
                } else {
                    setError("Unable to load announcements. Please try again.");
                }

            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncements();

    }, [navigate]);

    // Search by title and filter by category
    const filteredAnnouncements = useMemo(() => {

        return announcements.filter((item) => {

            const matchesSearch = (item.title || "")
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || item.category === category;

            return matchesSearch && matchesCategory;

        });

    }, [announcements, search, category]);

    // Format announcement date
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

        <div className="announcements-page">

            <Sidebar role="Student" />

            <main className="announcements-content">

                {/* PAGE HEADER */}
                <header className="announcements-header">

                    <div>
                        <h1>Announcements</h1>

                        <p>
                            Stay updated with the latest college notices and updates.
                        </p>
                    </div>

                </header>

                {/* SEARCH AND CATEGORY FILTER */}
                <section className="announcement-controls">

                    <input
                        type="text"
                        placeholder="Search announcements by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Activity">Activity</option>
                        <option value="Event">Event</option>
                        <option value="Examination">Examination</option>
                        <option value="Scholarship">Scholarship</option>
                        <option value="Placement">Placement</option>
                        <option value="General Notice">General Notice</option>
                        <option value="Other">Other</option>
                    </select>

                </section>

                {/* ANNOUNCEMENT COUNT */}
                <div className="announcement-count">
                    <p>
                        {filteredAnnouncements.length} announcements found
                    </p>
                </div>

                {/* ANNOUNCEMENT LIST */}
                {loading ? (

                    <p className="announcement-message">
                        Loading announcements...
                    </p>

                ) : error ? (

                    <p className="announcement-message announcement-error">
                        {error}
                    </p>

                ) : filteredAnnouncements.length === 0 ? (

                    <div className="announcement-empty">
                        <h2>No Announcements Found</h2>

                        <p>
                            There are no announcements matching your search.
                        </p>
                    </div>

                ) : (

                    <section className="announcement-list">

                        {filteredAnnouncements.map((item) => (

                            <article
                                className="announcement-card"
                                key={item._id}
                            >

                                <div className="announcement-card-header">

                                    <span className="announcement-category">
                                        {item.category}
                                    </span>

                                    <small className="announcement-date">
                                        {formatDate(item.announcement_date)}
                                    </small>

                                </div>

                                <h2>{item.title}</h2>

                                <p className="announcement-description">
                                    {item.description}
                                </p>

                                <div className="announcement-footer">

                                    <span>
                                        Academic Year: {
                                            item.target_academic_year || "Not specified"
                                        }
                                    </span>

                                    <span>
                                        Posted by: {
                                            item.posted_by?.name || "Unknown"
                                        }
                                    </span>

                                </div>

                            </article>

                        ))}

                    </section>

                )}

            </main>

        </div>
    );
}

export default Announcements;
