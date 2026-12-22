
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import "./Events.css";

const initialForm = {
    event_name: "",
    event_type: "Annual Gathering",
    description: "",
    event_date: "",
    venue: "",
    capacity: "",
    registration_deadline: "",
    registration_link: "",
    target_academic_year: "FY",
    registration_status: "Open"
};

function Events() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [currentRole, setCurrentRole] = useState("");
    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("All");
    const [selectedYear, setSelectedYear] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    // Fetch logged-in user's role and all events
    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError("");

            const [profileResponse, eventResponse] = await Promise.all([
                API.get("/auth/profile"),
                API.get("/events")
            ]);

            const user = profileResponse.data.user || profileResponse.data;

            setCurrentRole(user.role || "");
            setEvents(eventResponse.data.events || []);

        } catch (err) {
            console.error("Error fetching events:", err);

            if (err.response?.status === 401) {
                navigate("/login", { replace: true });
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to load events. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    // Update form values when an input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Convert stored date into a date-input value
    const formatDateInput = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return parsedDate.toISOString().slice(0, 10);
    };

    // Open an empty form for creating an event
    const handleAdd = () => {
        setEditingEvent(null);
        setFormData(initialForm);
        setMessage("");
        setShowForm(true);
    };

    // Open the form with existing event details
    const handleEdit = (event) => {
        setEditingEvent(event);

        setFormData({
            event_name: event.event_name || "",
            event_type: event.event_type || "Annual Gathering",
            description: event.description || "",
            event_date: formatDateInput(event.event_date),
            venue: event.venue || "",
            capacity: event.capacity || "",
            registration_deadline: formatDateInput(event.registration_deadline),
            registration_link: event.registration_link || "",
            target_academic_year: event.target_academic_year || "FY",
            registration_status: event.registration_status || "Open"
        });

        setMessage("");
        setShowForm(true);
    };

    // Create or update an event
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");

            if (editingEvent) {
                await API.put(`/events/${editingEvent._id}`, formData);
                setMessage("Event updated successfully!");
            } else {
                await API.post("/events", formData);
                setMessage("Event added successfully!");
            }

            setShowForm(false);
            setEditingEvent(null);
            setFormData(initialForm);

            await fetchEvents();

        } catch (err) {
            console.error("Error saving event:", err);

            setMessage(
                err.response?.data?.message ||
                "Unable to save event. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete an event
    const handleDelete = async (eventId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        try {
            setMessage("");

            await API.delete(`/events/${eventId}`);

            setMessage("Event deleted successfully!");
            await fetchEvents();

        } catch (err) {
            console.error("Error deleting event:", err);

            setMessage(
                err.response?.data?.message ||
                "Unable to delete event. Please try again."
            );
        }
    };

    // Format dates for display
    const formatDate = (date) => {
        if (!date) return "Not specified";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Invalid date";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    // Check whether registration is still available
    const isRegistrationAvailable = (event) => {
        if (event.registration_status !== "Open") return false;

        if (event.registration_deadline) {
            const deadline = new Date(event.registration_deadline);
            deadline.setHours(23, 59, 59, 999);

            if (new Date() > deadline) return false;
        }

        return Boolean(event.registration_link);
    };

    // Search and filter events
    const eventTypes = [
        "All",
        "Annual Gathering",
        "Fest",
        "Cultural Event",
        "Celebration",
        "Other"
    ];

    const filteredEvents = events.filter((event) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            event.event_name?.toLowerCase().includes(searchText) ||
            event.description?.toLowerCase().includes(searchText) ||
            event.venue?.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "All" ||
            event.event_type === selectedType;

        const matchesYear =
            selectedYear === "All" ||
            event.target_academic_year === selectedYear;

        return matchesSearch && matchesType && matchesYear;
    });

    return (
        <div className="events-layout">
            <Sidebar role={currentRole} />

            <main className="events-main">

                <div className="events-header">
                    <div>
                        <h1>Events</h1>
                        <p>
                            Explore college gatherings, fests and cultural events.
                        </p>
                    </div>

                    {currentRole === "Admin" && (
                        <button
                            type="button"
                            className="add-event-button"
                            onClick={handleAdd}
                        >
                            + Add Event
                        </button>
                    )}
                </div>

                {message && (
                    <div className="events-message">
                        {message}
                    </div>
                )}

                {/* Admin event form */}
                {showForm && currentRole === "Admin" && (
                    <section className="event-form-section">
                        <h2>
                            {editingEvent ? "Edit Event" : "Add New Event"}
                        </h2>

                        <form onSubmit={handleSubmit} className="event-form">

                            <div className="event-form-group">
                                <label>Event Name *</label>
                                <input
                                    type="text"
                                    name="event_name"
                                    value={formData.event_name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Event Type *</label>
                                <select
                                    name="event_type"
                                    value={formData.event_type}
                                    onChange={handleChange}
                                    required
                                >
                                    {eventTypes.slice(1).map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="event-form-group full-width">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Event Date *</label>
                                <input
                                    type="date"
                                    name="event_date"
                                    value={formData.event_date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Venue *</label>
                                <input
                                    type="text"
                                    name="venue"
                                    value={formData.venue}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Capacity *</label>
                                <input
                                    type="text"
                                    name="capacity"
                                    placeholder="Example: 100 or No limit specified"
                                    value={formData.capacity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Target Academic Year *</label>
                                <select
                                    name="target_academic_year"
                                    value={formData.target_academic_year}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="FY">FY MCA</option>
                                    <option value="SY">SY MCA</option>
                                </select>
                            </div>

                            <div className="event-form-group">
                                <label>Registration Deadline</label>
                                <input
                                    type="date"
                                    name="registration_deadline"
                                    value={formData.registration_deadline}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="event-form-group">
                                <label>Registration Status *</label>
                                <select
                                    name="registration_status"
                                    value={formData.registration_status}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Open">Open</option>
                                    <option value="Closed">Closed</option>
                                    <option value="Not Required">Not Required</option>
                                </select>
                            </div>

                            <div className="event-form-group full-width">
                                <label>Registration Link</label>
                                <input
                                    type="url"
                                    name="registration_link"
                                    placeholder="https://example.com"
                                    value={formData.registration_link}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="event-form-actions">
                                <button type="submit" disabled={saving}>
                                    {saving
                                        ? "Saving..."
                                        : editingEvent
                                            ? "Update Event"
                                            : "Save Event"}
                                </button>

                                <button
                                    type="button"
                                    className="cancel-event-button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingEvent(null);
                                        setFormData(initialForm);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    </section>
                )}

                {/* Search and filters */}
                <div className="events-controls">
                    <input
                        type="text"
                        placeholder="Search by event name, venue or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        {eventTypes.map((type) => (
                            <option key={type} value={type}>
                                {type === "All" ? "All Event Types" : type}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                    >
                        <option value="All">All Academic Years</option>
                        <option value="FY">FY MCA</option>
                        <option value="SY">SY MCA</option>
                    </select>
                </div>

                {loading && (
                    <div className="events-status-message">
                        Loading events...
                    </div>
                )}

                {!loading && error && (
                    <div className="events-status-message error-message">
                        {error}
                    </div>
                )}

                {!loading && !error && events.length === 0 && (
                    <div className="events-empty">
                        <h3>No events available</h3>
                        <p>
                            College events will appear here when they are published.
                        </p>
                    </div>
                )}

                {!loading && !error && events.length > 0 &&
                    filteredEvents.length === 0 && (
                        <div className="events-empty">
                            <h3>No matching events found</h3>
                            <p>Try changing your search or filters.</p>
                        </div>
                    )}

                {!loading && !error && (
                    <div className="events-grid">
                        {filteredEvents.map((event) => (
                            <div className="event-card" key={event._id}>

                                <div className="event-card-top">
                                    <span className="event-type">
                                        {event.event_type}
                                    </span>

                                    <span className="event-year">
                                        {event.target_academic_year} MCA
                                    </span>
                                </div>

                                <h3>{event.event_name}</h3>
                                <p className="event-description">
                                    {event.description}
                                </p>

                                <div className="event-details">
                                    <div className="event-detail-row">
                                        <span>Date</span>
                                        <strong>{formatDate(event.event_date)}</strong>
                                    </div>

                                    <div className="event-detail-row">
                                        <span>Venue</span>
                                        <strong>{event.venue}</strong>
                                    </div>

                                    <div className="event-detail-row">
                                        <span>Capacity</span>
                                        <strong>{event.capacity}</strong>
                                    </div>

                                    <div className="event-detail-row">
                                        <span>Registration Deadline</span>
                                        <strong>
                                            {formatDate(event.registration_deadline)}
                                        </strong>
                                    </div>
                                </div>

                                <div className="event-registration">
                                    {event.registration_status === "Not Required" ? (
                                        <span>Registration not required</span>
                                    ) : isRegistrationAvailable(event) ? (
                                        <a
                                            href={event.registration_link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Register Now
                                        </a>
                                    ) : (
                                        <span>Registration closed</span>
                                    )}
                                </div>

                                <div className="event-uploader">
                                    Uploaded by: {event.uploaded_by?.name || "College"}
                                </div>

                                {currentRole === "Admin" && (
                                    <div className="event-admin-actions">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(event)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-event-button"
                                            onClick={() => handleDelete(event._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )}

                            </div>
                        ))}
                    </div>
                )}

            </main>
        </div>
    );
}

export default Events;
