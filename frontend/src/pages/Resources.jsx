import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";
import Sidebar from "../components/Sidebar";

import "./Resources.css";

function Resources() {
    const navigate = useNavigate();

    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [userRole, setUserRole] = useState("");

    // Upload states
    const [showUploadForm, setShowUploadForm] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState("");

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [subject, setSubject] = useState("");
    const [uploadCategory, setUploadCategory] = useState("Notes");
    const [selectedFile, setSelectedFile] = useState(null);

    // Edit states
    const [showEditForm, setShowEditForm] = useState(false);
    const [editingResourceId, setEditingResourceId] = useState(null);
    const [updating, setUpdating] = useState(false);
    const [editMessage, setEditMessage] = useState("");

    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editSubject, setEditSubject] = useState("");
    const [editCategory, setEditCategory] = useState("Notes");
    const [editSelectedFile, setEditSelectedFile] = useState(null);

    // FETCH USER PROFILE
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await API.get("/auth/profile");
                const user = response.data.user || response.data;

                setUserRole(user.role || "");
            } catch (error) {
                console.log("Profile Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login", { replace: true });
                }
            }
        };

        fetchUserProfile();
    }, [navigate]);

    // FETCH RESOURCES
    const fetchResources = async () => {
        try {
            const response = await API.get("/resources");

            setResources(response.data.resources || []);
            setError("");
        } catch (error) {
            console.log("Resources Error:", error);

            if (error.response?.status === 401) {
                navigate("/login", { replace: true });
            } else {
                setError("Unable to load resources. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, [navigate]);

    // SEARCH AND FILTER
    const filteredResources = useMemo(() => {
        return resources.filter((item) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (item.title || "").toLowerCase().includes(searchText) ||
                (item.subject || "").toLowerCase().includes(searchText);

            const matchesCategory =
                category === "All" || item.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [resources, search, category]);

    // CONVERT FILE PATH INTO URL
    const getFileUrl = (fileUrl) => {
        if (!fileUrl) return "";

        if (
            fileUrl.startsWith("http://") ||
            fileUrl.startsWith("https://")
        ) {
            return fileUrl;
        }

        const serverUrl = API.defaults.baseURL.replace(/\/api\/?$/, "");

        const filePath = fileUrl.startsWith("/")
            ? fileUrl
            : `/${fileUrl}`;

        return `${serverUrl}${filePath}`;
    };

    // VALIDATE PDF
    const validatePDF = (file) => {
        if (
            file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            return "Only PDF files are allowed.";
        }

        if (file.size > 5 * 1024 * 1024) {
            return "File size must not exceed 5 MB.";
        }

        return "";
    };

    // HANDLE UPLOAD FILE SELECTION
    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) {
            setSelectedFile(null);
            return;
        }

        const validationError = validatePDF(file);

        if (validationError) {
            setUploadMessage(validationError);
            setSelectedFile(null);
            e.target.value = "";
            return;
        }

        setUploadMessage("");
        setSelectedFile(file);
    };

    // UPLOAD RESOURCE
    const handleUpload = async (e) => {
        e.preventDefault();

        if (!selectedFile) {
            setUploadMessage("Please select a PDF file.");
            return;
        }

        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("subject", subject);
        formData.append("category", uploadCategory);
        formData.append("file", selectedFile);

        try {
            setUploading(true);
            setUploadMessage("");

            await API.post("/resources", formData);

            setTitle("");
            setDescription("");
            setSubject("");
            setUploadCategory("Notes");
            setSelectedFile(null);

            await fetchResources();

            setShowUploadForm(false);
            window.alert("Resource uploaded successfully!");
        } catch (error) {
            console.log("Upload Error:", error);

            setUploadMessage(
                error.response?.data?.message ||
                "Resource upload failed."
            );
        } finally {
            setUploading(false);
        }
    };

    // CLOSE UPLOAD MODAL
    const closeUploadForm = () => {
        if (uploading) return;

        setShowUploadForm(false);
        setUploadMessage("");
        setTitle("");
        setDescription("");
        setSubject("");
        setUploadCategory("Notes");
        setSelectedFile(null);
    };

    // OPEN EDIT MODAL
    const handleEditClick = (item) => {
        setEditingResourceId(item._id);

        setEditTitle(item.title || "");
        setEditDescription(item.description || "");
        setEditSubject(item.subject || "");
        setEditCategory(item.category || "Notes");

        setEditSelectedFile(null);
        setEditMessage("");
        setShowEditForm(true);
    };

    // HANDLE NEW PDF SELECTION WHILE EDITING
    const handleEditFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) {
            setEditSelectedFile(null);
            return;
        }

        const validationError = validatePDF(file);

        if (validationError) {
            setEditMessage(validationError);
            setEditSelectedFile(null);
            e.target.value = "";
            return;
        }

        setEditMessage("");
        setEditSelectedFile(file);
    };

    // UPDATE RESOURCE DETAILS AND PDF
    const handleUpdateResource = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("title", editTitle);
        formData.append("description", editDescription);
        formData.append("subject", editSubject);
        formData.append("category", editCategory);

        // Add new PDF only if selected
        if (editSelectedFile) {
            formData.append("file", editSelectedFile);
        }

        try {
            setUpdating(true);
            setEditMessage("");

            const response = await API.put(
                `/resources/${editingResourceId}`,
                formData
            );

            await fetchResources();

            setShowEditForm(false);
            setEditSelectedFile(null);

            window.alert(
                response.data.message ||
                "Resource updated successfully!"
            );
        } catch (error) {
            console.log("Update Error:", error);

            setEditMessage(
                error.response?.data?.message ||
                "Resource update failed."
            );
        } finally {
            setUpdating(false);
        }
    };

    // DELETE RESOURCE
    const handleDeleteResource = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (!confirmDelete) return;

        try {
            const response = await API.delete(`/resources/${id}`);

            await fetchResources();

            window.alert(
                response.data.message ||
                "Resource deleted successfully!"
            );
        } catch (error) {
            console.log("Delete Error:", error);

            window.alert(
                error.response?.data?.message ||
                "Resource deletion failed."
            );
        }
    };

    return (
        <div className="resources-page">

            <Sidebar role={userRole} />

            <main className="resources-content">

                {/* PAGE HEADER */}
                <header className="resources-header">
                    <div>
                        <h1>Academic Resources</h1>
                        <p>
                            Find your notes, PDFs, and study materials in one place.
                        </p>
                    </div>

                    {(userRole === "Teacher" || userRole === "Admin") && (
                        <button
                            className="resource-upload-button"
                            onClick={() => {
                                setUploadMessage("");
                                setShowUploadForm(true);
                            }}
                        >
                            + Upload Resource
                        </button>
                    )}
                </header>

                {/* SEARCH AND FILTER */}
                <section className="resource-controls">
                    <input
                        type="text"
                        placeholder="Search by title or subject..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Notes">Notes</option>
                        <option value="PDF">PDF</option>
                        <option value="Syllabus">Syllabus</option>
                        <option value="Other">Other</option>
                    </select>
                </section>

                {/* RESOURCE COUNT */}
                <div className="resource-count">
                    <p>{filteredResources.length} resources found</p>
                </div>

                {/* RESOURCE LIST */}
                {loading ? (
                    <p className="resource-message">
                        Loading resources...
                    </p>
                ) : error ? (
                    <p className="resource-message resource-error">
                        {error}
                    </p>
                ) : filteredResources.length === 0 ? (
                    <div className="resource-empty">
                        <h2>No Resources Found</h2>
                        <p>
                            Try changing your search or category filter.
                        </p>
                    </div>
                ) : (
                    <section className="resource-grid">
                        {filteredResources.map((item) => (
                            <article
                                className="resource-card"
                                key={item._id}
                            >
                                <span className="resource-category">
                                    {item.category}
                                </span>

                                <h2>{item.title}</h2>

                                <p className="resource-subject">
                                    Subject: {item.subject || "Not specified"}
                                </p>

                                <p className="resource-description">
                                    {item.description || "No description available."}
                                </p>

                                <div className="resource-footer">
                                    <small>
                                        Uploaded by: {
                                            item.uploadedBy?.name || "Unknown"
                                        }
                                    </small>

                                    <a
                                        href={getFileUrl(item.fileUrl) || undefined}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`resource-open-button ${
                                            !item.fileUrl ? "disabled" : ""
                                        }`}
                                        onClick={(e) => {
                                            if (!item.fileUrl) {
                                                e.preventDefault();
                                            }
                                        }}
                                        aria-disabled={!item.fileUrl}
                                    >
                                        Open PDF
                                    </a>
                                </div>

                                {/* EDIT AND DELETE BUTTONS */}
                                {(userRole === "Teacher" || userRole === "Admin") && (
                                    <div style={{
                                        display: "flex",
                                        gap: "10px",
                                        marginTop: "12px"
                                    }}>
                                        <button
                                            type="button"
                                            onClick={() => handleEditClick(item)}
                                            style={{
                                                padding: "8px 18px",
                                                background: "#E8DCCB",
                                                color: "#392B26",
                                                border: "none",
                                                borderRadius: "6px",
                                                cursor: "pointer",
                                                fontWeight: "600"
                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteResource(item._id)}
                                            style={{
                                                padding: "8px 18px",
                                                background: "#F5DEDA",
                                                color: "#9B3737",
                                                border: "none",
                                                borderRadius: "6px",
                                                cursor: "pointer",
                                                fontWeight: "600"
                                            }}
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

            {/* UPLOAD RESOURCE MODAL */}
            {showUploadForm && (
                <div className="resource-modal-overlay">
                    <div className="resource-modal">

                        <div className="resource-modal-header">
                            <div>
                                <h2>Upload Resource</h2>
                                <p>Add academic material for students.</p>
                            </div>

                            <button
                                type="button"
                                className="resource-modal-close"
                                onClick={closeUploadForm}
                                disabled={uploading}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleUpload}>
                            <label>Resource Title *</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter resource title"
                                required
                            />

                            <label>Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter a short description"
                                rows="3"
                            />

                            <label>Subject</label>
                            <input
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Enter subject name"
                            />

                            <label>Category *</label>
                            <select
                                value={uploadCategory}
                                onChange={(e) => setUploadCategory(e.target.value)}
                                required
                            >
                                <option value="Notes">Notes</option>
                                <option value="PDF">PDF</option>
                                <option value="Syllabus">Syllabus</option>
                                <option value="Other">Other</option>
                            </select>

                            <label>Select PDF File *</label>
                            <input
                                type="file"
                                accept="application/pdf,.pdf"
                                onChange={handleFileChange}
                                required
                            />

                            <small className="resource-file-note">
                                PDF only. Maximum file size: 5 MB.
                            </small>

                            {uploadMessage && (
                                <p className="resource-upload-message">
                                    {uploadMessage}
                                </p>
                            )}

                            <div className="resource-modal-actions">
                                <button
                                    type="button"
                                    className="resource-cancel-button"
                                    onClick={closeUploadForm}
                                    disabled={uploading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="resource-submit-button"
                                    disabled={uploading}
                                >
                                    {uploading ? "Uploading..." : "Upload Resource"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* EDIT RESOURCE MODAL */}
            {showEditForm && (
                <div className="resource-modal-overlay">
                    <div className="resource-modal">

                        <div className="resource-modal-header">
                            <div>
                                <h2>Edit Resource</h2>
                                <p>Update resource details or replace its PDF.</p>
                            </div>

                            <button
                                type="button"
                                className="resource-modal-close"
                                onClick={() => setShowEditForm(false)}
                                disabled={updating}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleUpdateResource}>
                            <label>Resource Title *</label>
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                placeholder="Enter resource title"
                                required
                            />

                            <label>Description</label>
                            <textarea
                                value={editDescription}
                                onChange={(e) => setEditDescription(e.target.value)}
                                placeholder="Enter description"
                                rows="3"
                            />

                            <label>Subject</label>
                            <input
                                type="text"
                                value={editSubject}
                                onChange={(e) => setEditSubject(e.target.value)}
                                placeholder="Enter subject name"
                            />

                            <label>Category *</label>
                            <select
                                value={editCategory}
                                onChange={(e) => setEditCategory(e.target.value)}
                                required
                            >
                                <option value="Notes">Notes</option>
                                <option value="PDF">PDF</option>
                                <option value="Syllabus">Syllabus</option>
                                <option value="Other">Other</option>
                            </select>

                            {/* REPLACE EXISTING PDF */}
                            <label>Replace PDF (Optional)</label>
                            <input
                                type="file"
                                accept="application/pdf,.pdf"
                                onChange={handleEditFileChange}
                            />

                            <small className="resource-file-note">
                                Select a new PDF to replace the current document.
                                Leave this empty to keep the existing PDF.
                                PDF only. Maximum file size: 5 MB.
                            </small>

                            {editSelectedFile && (
                                <p className="resource-file-note">
                                    New file selected: {editSelectedFile.name}
                                </p>
                            )}

                            {editMessage && (
                                <p className="resource-upload-message">
                                    {editMessage}
                                </p>
                            )}

                            <div className="resource-modal-actions">
                                <button
                                    type="button"
                                    className="resource-cancel-button"
                                    onClick={() => setShowEditForm(false)}
                                    disabled={updating}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="resource-submit-button"
                                    disabled={updating}
                                >
                                    {updating ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Resources;