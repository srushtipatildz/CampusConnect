// modified 30/12/26
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

import "./Announcements.css";

function Announcements() {

    const navigate = useNavigate();

    const [announcements, setAnnouncements] = useState([]);
    const [role, setRole] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Announcement form data
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "General Notice",
        target_academic_year: "Both"
    });

    // Check logged-in user and fetch announcements
    useEffect(() => {

        const fetchData = async () => {

            try {
                const profileResponse = await API.get("/auth/profile");

                setRole(profileResponse.data.user.role);

                const announcementResponse = await API.get("/announcements");

                setAnnouncements(
                    announcementResponse.data.announcements || []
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

        fetchData();

    }, [navigate]);

    // Check whether the user can manage announcements
    const canManage = role === "Teacher" || role === "Admin";

    // Handle form input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Open form for adding an announcement
    const handleAdd = () => {

        setEditingId(null);

        setFormData({
            title: "",
            description: "",
            category: "General Notice",
            target_academic_year: "Both"
        });

        setError("");
        setMessage("");
        setShowForm(true);
    };

    // Open form for editing an announcement
    const handleEdit = (item) => {

        setEditingId(item._id);

        setFormData({
            title: item.title || "",
            description: item.description || "",
            category: item.category || "General Notice",
            target_academic_year: item.target_academic_year || "Both"
        });

        setError("");
        setMessage("");
        setShowForm(true);
    };

    // Create or update announcement
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!canManage) return;

        try {
            setSaving(true);
            setError("");
            setMessage("");

            let response;

            if (editingId) {

                response = await API.put(
                    `/announcements/${editingId}`,
                    formData
                );

                setAnnouncements((previous) =>
                    previous.map((item) =>
                        item._id === editingId
                            ? response.data.announcement
                            : item
                    )
                );

                setMessage("Announcement updated successfully.");

            } else {

                response = await API.post(
                    "/announcements",
                    formData
                );

                setAnnouncements((previous) => [
                    response.data.announcement,
                    ...previous
                ]);

                setMessage("Announcement created successfully.");
            }

            setShowForm(false);
            setEditingId(null);

            setFormData({
                title: "",
                description: "",
                category: "General Notice",
                target_academic_year: "Both"
            });

        } catch (error) {

            console.log("Announcement Save Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to save announcement. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    // Delete announcement
    const handleDelete = async (id) => {

        if (!canManage) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this announcement?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setMessage("");

            await API.delete(`/announcements/${id}`);

            setAnnouncements((previous) =>
                previous.filter((item) => item._id !== id)
            );

            setMessage("Announcement deleted successfully.");

        } catch (error) {

            console.log("Announcement Delete Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to delete announcement."
            );
        }
    };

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

            <Sidebar />

            <main className="announcements-content">

                {/* PAGE HEADER */}
                <header className="announcements-header">

                    <div>
                        <h1>Announcements</h1>

                        <p>
                            Stay updated with the latest college notices and updates.
                        </p>
                    </div>

                    {/* Add button for Teacher and Admin */}
                    {canManage && (
                        <button
                            className="announcement-add-btn"
                            onClick={handleAdd}
                        >
                            + Add Announcement
                        </button>
                    )}

                </header>

                {/* SUCCESS MESSAGE */}
                {message && (
                    <p className="announcement-message">
                        {message}
                    </p>
                )}

                {/* ERROR MESSAGE */}
                {error && (
                    <p className="announcement-message announcement-error">
                        {error}
                    </p>
                )}

                {/* ADD / EDIT FORM */}
                {showForm && canManage && (

                    <section className="announcement-form-section">

                        <h2>
                            {editingId ? "Edit Announcement" : "Add Announcement"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <label>Announcement Title</label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter announcement title"
                                required
                            />

                            <label>Description</label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter announcement details"
                                rows="4"
                                required
                            />

                            <label>Category</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="Activity">Activity</option>
                                <option value="Event">Event</option>
                                <option value="Examination">Examination</option>
                                <option value="Scholarship">Scholarship</option>
                                <option value="Placement">Placement</option>
                                <option value="General Notice">General Notice</option>
                                <option value="Other">Other</option>
                            </select>

                            <label>Target Academic Year</label>

                            <select
                                name="target_academic_year"
                                value={formData.target_academic_year}
                                onChange={handleChange}
                                required
                            >
                                <option value="FY">FY MCA</option>
                                <option value="SY">SY MCA</option>
                                <option value="Both">Both</option>
                            </select>

                            <div className="announcement-form-actions">

                                <button
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Announcement"
                                            : "Publish Announcement"
                                    }
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </section>
                )}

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

                                {/* Edit and Delete buttons for Teacher and Admin */}
                                {canManage && (

                                    <div className="announcement-actions">

                                        <button
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>

                                    </div>

                                )}

                            </article>

                        ))}

                    </section>

                )}

            </main>

        </div>
    );
}

export default Announcements;
