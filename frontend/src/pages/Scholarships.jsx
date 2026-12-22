
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import "./Scholarships.css";

const initialForm = {
    scholarship_name: "",
    description: "",
    eligibility_criteria: "",
    required_documents: "",
    application_end_date: "",
    academic_year: "",
    status: "Open",
    application_link: "",
    category: "Notices"
};

function Scholarships() {
    const navigate = useNavigate();

    const [scholarships, setScholarships] = useState([]);
    const [currentRole, setCurrentRole] = useState("");
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedStatus, setSelectedStatus] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingScholarship, setEditingScholarship] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    // Fetch user role and scholarships
    const fetchScholarships = async () => {
        try {
            setLoading(true);
            setError("");

            const profileResponse = await API.get("/auth/profile");
            const user = profileResponse.data.user || profileResponse.data;

            setCurrentRole(user.role || "");

            // Only Students and Admins can view scholarships
            if (user.role !== "Student" && user.role !== "Admin") {
                setScholarships([]);
                return;
            }

            const response = await API.get("/scholarships");

            setScholarships(response.data.scholarships || []);

        } catch (err) {
            console.error("Error fetching scholarships:", err);

            if (err.response?.status === 401) {
                navigate("/login", { replace: true });
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to load scholarships. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchScholarships();
    }, [navigate]);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // Format date for editing
    const formatDateInput = (date) => {
        if (!date) return "";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return parsedDate.toISOString().slice(0, 10);
    };

    // Open form for adding a scholarship
    const handleAdd = () => {
        setEditingScholarship(null);
        setFormData(initialForm);
        setMessage("");
        setShowForm(true);
    };

    // Open form with existing scholarship details
    const handleEdit = (scholarship) => {
        setEditingScholarship(scholarship);

        setFormData({
            scholarship_name: scholarship.scholarship_name || "",
            description: scholarship.description || "",
            eligibility_criteria: scholarship.eligibility_criteria || "",
            required_documents: Array.isArray(scholarship.required_documents)
                ? scholarship.required_documents.join("\n")
                : "",
            application_end_date: formatDateInput(
                scholarship.application_end_date
            ),
            academic_year: scholarship.academic_year || "",
            status: scholarship.status || "Open",
            application_link: scholarship.application_link || "",
            category: scholarship.category || "Notices"
        });

        setMessage("");
        setShowForm(true);
    };

    // Create or update scholarship
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setMessage("");

            const documentsArray = formData.required_documents
                .split("\n")
                .map((document) => document.trim())
                .filter((document) => document !== "");

            const scholarshipData = {
                ...formData,
                required_documents: documentsArray
            };

            if (editingScholarship) {
                await API.put(
                    `/scholarships/${editingScholarship._id}`,
                    scholarshipData
                );

                setMessage("Scholarship updated successfully!");
            } else {
                await API.post("/scholarships", scholarshipData);

                setMessage("Scholarship added successfully!");
            }

            setShowForm(false);
            setEditingScholarship(null);
            setFormData(initialForm);

            await fetchScholarships();

        } catch (err) {
            console.error("Error saving scholarship:", err);

            setMessage(
                err.response?.data?.message ||
                "Unable to save scholarship. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete scholarship
    const handleDelete = async (scholarshipId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this scholarship?"
        );

        if (!confirmDelete) return;

        try {
            setMessage("");

            await API.delete(`/scholarships/${scholarshipId}`);

            setMessage("Scholarship deleted successfully!");

            await fetchScholarships();

        } catch (err) {
            console.error("Error deleting scholarship:", err);

            setMessage(
                err.response?.data?.message ||
                "Unable to delete scholarship. Please try again."
            );
        }
    };

    // Format date for display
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

    // Check whether the application deadline has passed
    const isDeadlinePassed = (date) => {
        if (!date) return false;

        const deadline = new Date(date);
        deadline.setHours(23, 59, 59, 999);

        return new Date() > deadline;
    };

    // Search and filter options
    const categories = [
        "All",
        "Notices",
        "Application Forms",
        "Schemes"
    ];

    const statuses = ["All", "Open", "Closed", "Updated"];

    const filteredScholarships = scholarships.filter((scholarship) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            scholarship.scholarship_name?.toLowerCase().includes(searchText) ||
            scholarship.description?.toLowerCase().includes(searchText) ||
            scholarship.eligibility_criteria?.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            scholarship.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "All" ||
            scholarship.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    const canViewScholarships =
        currentRole === "Student" || currentRole === "Admin";

    const isAdmin = currentRole === "Admin";

    return (
        <div className="scholarships-layout">

            <Sidebar role={currentRole} />

            <main className="scholarships-main">

                <div className="scholarships-header">
                    <div>
                        <h1>Scholarships</h1>
                        <p>
                            Explore scholarship notices, eligibility,
                            required documents and application details.
                        </p>
                    </div>

                    {isAdmin && (
                        <button
                            type="button"
                            className="add-scholarship-button"
                            onClick={handleAdd}
                        >
                            + Add Scholarship
                        </button>
                    )}
                </div>

                {message && (
                    <div className="scholarships-message">
                        {message}
                    </div>
                )}

                {loading && (
                    <div className="scholarships-status-message">
                        Loading scholarships...
                    </div>
                )}

                {!loading && error && (
                    <div className="scholarships-status-message error-message">
                        {error}
                    </div>
                )}

                {/* Teacher access message */}
                {!loading && !error && !canViewScholarships && (
                    <div className="scholarships-empty">
                        <h3>Access Restricted</h3>
                        <p>
                            Scholarship information is not available
                            for Teacher accounts.
                        </p>
                    </div>
                )}

                {/* Admin scholarship form */}
                {!loading && isAdmin && showForm && (
                    <section className="scholarship-form-section">

                        <h2>
                            {editingScholarship
                                ? "Edit Scholarship"
                                : "Add New Scholarship"}
                        </h2>

                        <form
                            className="scholarship-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="scholarship-form-group">
                                <label>Scholarship Name *</label>
                                <input
                                    type="text"
                                    name="scholarship_name"
                                    value={formData.scholarship_name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group">
                                <label>Category *</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Notices">Notices</option>
                                    <option value="Application Forms">
                                        Application Forms
                                    </option>
                                    <option value="Schemes">Schemes</option>
                                </select>
                            </div>

                            <div className="scholarship-form-group full-width">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group full-width">
                                <label>Eligibility Criteria *</label>
                                <textarea
                                    name="eligibility_criteria"
                                    value={formData.eligibility_criteria}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group full-width">
                                <label>
                                    Required Documents *
                                    (Enter one document per line)
                                </label>
                                <textarea
                                    name="required_documents"
                                    value={formData.required_documents}
                                    onChange={handleChange}
                                    placeholder={"Aadhaar Card\nIncome Certificate\nPrevious Year Marksheet"}
                                    rows="4"
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group">
                                <label>Application End Date *</label>
                                <input
                                    type="date"
                                    name="application_end_date"
                                    value={formData.application_end_date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group">
                                <label>Academic Year *</label>
                                <input
                                    type="text"
                                    name="academic_year"
                                    placeholder="Example: 2026-27"
                                    value={formData.academic_year}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="scholarship-form-group">
                                <label>Status *</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Open">Open</option>
                                    <option value="Closed">Closed</option>
                                    <option value="Updated">Updated</option>
                                </select>
                            </div>

                            <div className="scholarship-form-group full-width">
                                <label>Application Link *</label>
                                <input
                                    type="url"
                                    name="application_link"
                                    placeholder="https://example.com"
                                    value={formData.application_link}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="scholarship-form-actions">
                                <button type="submit" disabled={saving}>
                                    {saving
                                        ? "Saving..."
                                        : editingScholarship
                                            ? "Update Scholarship"
                                            : "Save Scholarship"}
                                </button>

                                <button
                                    type="button"
                                    className="cancel-scholarship-button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingScholarship(null);
                                        setFormData(initialForm);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    </section>
                )}

                {/* Search and filters for Students and Admins */}
                {!loading && !error && canViewScholarships && (
                    <div className="scholarships-controls">

                        <input
                            type="text"
                            placeholder="Search scholarships..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category === "All"
                                        ? "All Categories"
                                        : category}
                                </option>
                            ))}
                        </select>

                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {status === "All" ? "All Statuses" : status}
                                </option>
                            ))}
                        </select>

                    </div>
                )}

                {/* No scholarships available */}
                {!loading && !error &&
                    canViewScholarships &&
                    scholarships.length === 0 && (
                        <div className="scholarships-empty">
                            <h3>No scholarships available</h3>
                            <p>
                                Scholarship notices and application details
                                will appear here when published.
                            </p>
                        </div>
                    )}

                {/* No matching results */}
                {!loading && !error &&
                    canViewScholarships &&
                    scholarships.length > 0 &&
                    filteredScholarships.length === 0 && (
                        <div className="scholarships-empty">
                            <h3>No matching scholarships found</h3>
                            <p>Try changing your search or filters.</p>
                        </div>
                    )}

                {/* Scholarship cards for Students and Admins */}
                {!loading && !error && canViewScholarships && (
                    <div className="scholarships-grid">

                        {filteredScholarships.map((scholarship) => {
                            const deadlinePassed = isDeadlinePassed(
                                scholarship.application_end_date
                            );

                            const applicationAvailable =
                                scholarship.status === "Open" &&
                                !deadlinePassed;

                            return (
                                <div
                                    className="scholarship-card"
                                    key={scholarship._id}
                                >

                                    <div className="scholarship-card-top">
                                        <span className="scholarship-category">
                                            {scholarship.category}
                                        </span>

                                        <span className="scholarship-status">
                                            {deadlinePassed
                                                ? "Deadline Passed"
                                                : scholarship.status}
                                        </span>
                                    </div>

                                    <h3>{scholarship.scholarship_name}</h3>

                                    <p className="scholarship-description">
                                        {scholarship.description}
                                    </p>

                                    <div className="scholarship-details">

                                        <div className="scholarship-detail-row">
                                            <span>Academic Year</span>
                                            <strong>
                                                {scholarship.academic_year}
                                            </strong>
                                        </div>

                                        <div className="scholarship-detail-row">
                                            <span>Application Deadline</span>
                                            <strong>
                                                {formatDate(
                                                    scholarship.application_end_date
                                                )}
                                            </strong>
                                        </div>

                                        <div className="scholarship-detail-row">
                                            <span>Eligibility</span>
                                            <strong>
                                                {scholarship.eligibility_criteria}
                                            </strong>
                                        </div>

                                    </div>

                                    <div className="scholarship-documents">
                                        <h4>Required Documents</h4>

                                        {scholarship.required_documents?.length > 0 ? (
                                            <ul>
                                                {scholarship.required_documents.map(
                                                    (document, index) => (
                                                        <li key={index}>
                                                            {document}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        ) : (
                                            <p>No documents specified.</p>
                                        )}
                                    </div>

                                    <div className="scholarship-application">
                                        {applicationAvailable ? (
                                            <a
                                                href={scholarship.application_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Apply Through External Link
                                            </a>
                                        ) : (
                                            <span>
                                                Applications are not currently open.
                                            </span>
                                        )}
                                    </div>

                                    <div className="scholarship-uploader">
                                        Uploaded by: {scholarship.uploaded_by?.name || "College"}
                                    </div>

                                    {/* Only Admin can edit or delete */}
                                    {isAdmin && (
                                        <div className="scholarship-admin-actions">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(scholarship)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-scholarship-button"
                                                onClick={() => handleDelete(scholarship._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}

                                </div>
                            );
                        })}

                    </div>
                )}

            </main>
        </div>
    );
}

export default Scholarships;
