/*modified 30/12/26*/
import { useEffect, useState } from "react";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import "./Examinations.css";

// Initial examination form values
const initialForm = {
    exam_name: "",
    exam_type: "Assessment 1",
    course: "MCA",
    mca_year: "FY MCA",
    academic_year: "",
    semester: "1",
    subject: "",
    exam_date: "",
    start_time: "",
    end_time: "",
    document_path: ""
};

function Examinations() {

    const [examinations, setExaminations] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("All");

    // Logged-in user details
    const [user, setUser] = useState(null);

    const role = user?.role || "";

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    // Check logged-in user
    useEffect(() => {

        const fetchUser = async () => {
            try {
                const response = await API.get("/auth/profile");

                setUser(response.data.user);

            } catch (err) {
                console.error("Unable to fetch user:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch user profile."
                );
            }
        };

        fetchUser();

    }, []);

    // Check whether user can add examinations
    const canManage = role === "Teacher" || role === "Admin";

    // Check whether user can edit or delete a particular examination
    const canManageExam = (exam) => {

        // Admin can manage all examinations
        if (role === "Admin") {
            return true;
        }

        // Faculty can manage only their own examinations
        if (role === "Teacher") {
            const uploaderId =
                typeof exam.uploaded_by === "object"
                    ? exam.uploaded_by?._id
                    : exam.uploaded_by;

            return String(uploaderId) === String(user?._id);
        }

        // Students cannot manage examinations
        return false;
    };

    // Fetch examinations
    const fetchExaminations = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await API.get("/examinations");

            setExaminations(response.data.examinations || []);

        } catch (err) {
            console.error("Error fetching examinations:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load examinations. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExaminations();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Open add examination form
    const handleAdd = () => {

        setEditingId(null);
        setFormData(initialForm);
        setMessage("");
        setError("");
        setShowForm(true);
    };

    // Open edit examination form
    const handleEdit = (exam) => {

        if (!canManageExam(exam)) {
            setError("You can only edit your own examinations.");
            return;
        }

        setEditingId(exam._id);

        setFormData({
            exam_name: exam.exam_name,
            exam_type: exam.exam_type,
            course: exam.course,
            mca_year: exam.mca_year,
            academic_year: exam.academic_year,
            semester: String(exam.semester),
            subject: exam.subject,
            exam_date: exam.exam_date
                ? new Date(exam.exam_date).toISOString().slice(0, 10)
                : "",
            start_time: exam.start_time,
            end_time: exam.end_time,
            document_path: exam.document_path || ""
        });

        setMessage("");
        setError("");
        setShowForm(true);
    };

    // Submit examination form
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const payload = {
                ...formData,
                semester: Number(formData.semester)
            };

            if (editingId) {

                await API.put(`/examinations/${editingId}`, payload);

                setMessage("Examination updated successfully!");

            } else {

                await API.post("/examinations", payload);

                setMessage("Examination added successfully!");
            }

            setShowForm(false);
            setEditingId(null);
            setFormData(initialForm);

            await fetchExaminations();

        } catch (err) {
            console.error("Error saving examination:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save examination."
            );

        } finally {
            setSaving(false);
        }
    };

    // Delete examination
    const handleDelete = async (exam) => {

        if (!canManageExam(exam)) {
            setError("You can only delete your own examinations.");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this examination?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setMessage("");

            await API.delete(`/examinations/${exam._id}`);

            setMessage("Examination deleted successfully!");

            await fetchExaminations();

        } catch (err) {
            console.error("Error deleting examination:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete examination."
            );
        }
    };

    // Close form
    const handleCancel = () => {

        setShowForm(false);
        setEditingId(null);
        setFormData(initialForm);
        setError("");
    };

    // Examination types
    const examinationTypes = [
        "All",
        "Assessment 1",
        "Assessment 2",
        "Assessment 3",
        "End Sem Practical"
    ];

    // Search and filter examinations
    const filteredExaminations = examinations.filter((exam) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            exam.exam_name?.toLowerCase().includes(searchText) ||
            exam.subject?.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "All" ||
            exam.exam_type === selectedType;

        return matchesSearch && matchesType;
    });

    // Format examination date
    const formatDate = (date) => {

        if (!date) return "Date not available";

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

    return (

        <div className="examinations-layout">

            <Sidebar />

            <main className="examinations-main">

                {/* Header */}
                <div className="examinations-header">

                    <div>
                        <h1>Examinations</h1>

                        <p>
                            View your examination schedule and important details.
                        </p>

                        {/* Logged-in user details */}
                        {user && (
                            <div className="logged-in-user">
                                Logged in as: <strong>{user.name}</strong>
                                {" "}({user.role})
                            </div>
                        )}
                    </div>

                    {/* Add button for Faculty and Admin */}
                    {canManage && (
                        <button
                            className="exam-add-btn"
                            onClick={handleAdd}
                        >
                            + Add Examination
                        </button>
                    )}

                </div>

                {/* Success Message */}
                {message && (
                    <div className="exam-success-message">
                        {message}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="examinations-message error-message">
                        {error}
                    </div>
                )}

                {/* Add/Edit Examination Form */}
                {showForm && canManage && (

                    <div className="exam-form-container">

                        <div className="exam-form-header">

                            <h2>
                                {editingId
                                    ? "Edit Examination"
                                    : "Add New Examination"}
                            </h2>

                            <button
                                type="button"
                                className="exam-close-btn"
                                onClick={handleCancel}
                            >
                                ×
                            </button>

                        </div>

                        <form
                            className="exam-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="exam-form-grid">

                                <div className="exam-form-group">
                                    <label>Examination Name</label>

                                    <input
                                        name="exam_name"
                                        value={formData.exam_name}
                                        onChange={handleChange}
                                        placeholder="Enter examination name"
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>Examination Type</label>

                                    <select
                                        name="exam_type"
                                        value={formData.exam_type}
                                        onChange={handleChange}
                                        required
                                    >
                                        {examinationTypes
                                            .filter(type => type !== "All")
                                            .map(type => (
                                                <option key={type} value={type}>
                                                    {type}
                                                </option>
                                            ))}
                                    </select>
                                </div>

                                <div className="exam-form-group">
                                    <label>Course</label>

                                    <input
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>MCA Year</label>

                                    <select
                                        name="mca_year"
                                        value={formData.mca_year}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="FY MCA">FY MCA</option>
                                        <option value="SY MCA">SY MCA</option>
                                    </select>
                                </div>

                                <div className="exam-form-group">
                                    <label>Academic Year</label>

                                    <input
                                        name="academic_year"
                                        value={formData.academic_year}
                                        onChange={handleChange}
                                        placeholder="2026-27"
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>Semester</label>

                                    <select
                                        name="semester"
                                        value={formData.semester}
                                        onChange={handleChange}
                                        required
                                    >
                                        {[1, 2, 3, 4].map(number => (
                                            <option key={number} value={number}>
                                                Semester {number}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="exam-form-group">
                                    <label>Subject</label>

                                    <input
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Enter subject"
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>Examination Date</label>

                                    <input
                                        type="date"
                                        name="exam_date"
                                        value={formData.exam_date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>Start Time</label>

                                    <input
                                        type="time"
                                        name="start_time"
                                        value={formData.start_time}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="exam-form-group">
                                    <label>End Time</label>

                                    <input
                                        type="time"
                                        name="end_time"
                                        value={formData.end_time}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="exam-form-group exam-full-width">
                                    <label>
                                        Examination Document URL (Optional)
                                    </label>

                                    <input
                                        type="url"
                                        name="document_path"
                                        value={formData.document_path}
                                        onChange={handleChange}
                                        placeholder="https://example.com/exam.pdf"
                                    />
                                </div>

                            </div>

                            <div className="exam-form-actions">

                                <button
                                    type="button"
                                    className="exam-cancel-btn"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="exam-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Examination"
                                            : "Add Examination"}
                                </button>

                            </div>

                        </form>

                    </div>
                )}

                {/* Search and Filter */}
                <div className="examinations-controls">

                    <input
                        type="text"
                        placeholder="Search by exam name or subject..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        {examinationTypes.map(type => (
                            <option key={type} value={type}>
                                {type === "All" ? "All Exam Types" : type}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="examinations-message">
                        Loading examinations...
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && examinations.length === 0 && (
                    <div className="examinations-empty">

                        <h3>No examinations available</h3>

                        <p>
                            Examination schedules will appear here when
                            they are published by your college.
                        </p>

                    </div>
                )}

                {/* No Search Results */}
                {!loading && !error &&
                    examinations.length > 0 &&
                    filteredExaminations.length === 0 && (

                        <div className="examinations-empty">

                            <h3>No matching examinations found</h3>

                            <p>
                                Try changing your search or filter.
                            </p>

                        </div>
                    )}

                {/* Examination Cards */}
                {!loading && !error && (

                    <div className="examinations-grid">

                        {filteredExaminations.map(exam => (

                            <div
                                className="examination-card"
                                key={exam._id}
                            >

                                <div className="exam-card-top">

                                    <span className="exam-type">
                                        {exam.exam_type}
                                    </span>

                                    <span className="exam-semester">
                                        Semester {exam.semester}
                                    </span>

                                </div>

                                <h3>{exam.exam_name}</h3>

                                <p className="exam-subject">
                                    {exam.subject}
                                </p>

                                <div className="exam-details">

                                    <div className="exam-detail-row">
                                        <span>Course</span>
                                        <strong>{exam.course}</strong>
                                    </div>

                                    <div className="exam-detail-row">
                                        <span>MCA Year</span>
                                        <strong>{exam.mca_year}</strong>
                                    </div>

                                    <div className="exam-detail-row">
                                        <span>Academic Year</span>
                                        <strong>{exam.academic_year}</strong>
                                    </div>

                                    <div className="exam-detail-row">
                                        <span>Date</span>
                                        <strong>
                                            {formatDate(exam.exam_date)}
                                        </strong>
                                    </div>

                                    <div className="exam-detail-row">
                                        <span>Start Time</span>
                                        <strong>{exam.start_time}</strong>
                                    </div>

                                    <div className="exam-detail-row">
                                        <span>End Time</span>
                                        <strong>{exam.end_time}</strong>
                                    </div>

                                </div>

                                {/* Examination Document */}
                                {exam.document_path && (

                                    <div className="exam-document">

                                        <a
                                            href={exam.document_path}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View Examination Document
                                        </a>

                                    </div>
                                )}

                                {/* Uploaded By */}
                                <div className="exam-uploader">
                                    Uploaded by:{" "}
                                    {exam.uploaded_by?.name || "College"}
                                </div>

                                {/* Edit and Delete Buttons */}
                                {canManageExam(exam) && (

                                    <div className="exam-card-actions">

                                        <button
                                            className="exam-edit-btn"
                                            onClick={() => handleEdit(exam)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="exam-delete-btn"
                                            onClick={() => handleDelete(exam)}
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

export default Examinations;
