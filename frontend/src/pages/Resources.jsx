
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

    const [userRole, setUserRole] = useState("Student");

    // Upload form states
    const [showUploadForm, setShowUploadForm] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadMessage, setUploadMessage] = useState("");
    const [uploadError, setUploadError] = useState("");
    const [fileInputKey, setFileInputKey] = useState(0);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        subject: "",
        category: "Notes",
        file: null
    });

    // Fetch logged-in user and resources
    const fetchResources = async () => {

        try {

            const response = await API.get("/resources");

            setResources(response.data.resources || []);

        } catch (error) {

            console.log("Resources Error:", error);

            if (error.response?.status === 401) {
                navigate("/login");
            } else {
                setError("Unable to load resources. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        const fetchUser = async () => {

            try {

                const response = await API.get("/auth/profile");

                const user = response.data.user || response.data;

                setUserRole(user.role);

            } catch (error) {

                console.log("Profile Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login");
                }

            }

        };

        fetchUser();
        fetchResources();

    }, [navigate]);

    // Handle form input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

    };

    // Handle PDF selection
    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        if (selectedFile.type !== "application/pdf") {
            setUploadError("Only PDF files are allowed.");
            e.target.value = "";
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setUploadError("PDF file must be smaller than 5 MB.");
            e.target.value = "";
            return;
        }

        setUploadError("");

        setFormData((previous) => ({
            ...previous,
            file: selectedFile
        }));

    };

    // Submit resource to backend
    const handleUpload = async (e) => {

        e.preventDefault();

        setUploadMessage("");
        setUploadError("");

        if (!formData.title || !formData.category || !formData.file) {
            setUploadError("Please fill all required fields and select a PDF.");
            return;
        }

        try {

            setUploading(true);

            const data = new FormData();

            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("subject", formData.subject);
            data.append("category", formData.category);
            data.append("file", formData.file);

            const response = await API.post("/resources", data);

            setUploadMessage(
                response.data.message || "Resource uploaded successfully!"
            );

            setFormData({
                title: "",
                description: "",
                subject: "",
                category: "Notes",
                file: null
            });

            setFileInputKey((previous) => previous + 1);

            await fetchResources();

        } catch (error) {

            console.log("Upload Error:", error);

            setUploadError(
                error.response?.data?.message ||
                "Unable to upload resource. Please try again."
            );

        } finally {

            setUploading(false);

        }

    };

    // Search and category filtering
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

    // Convert stored file path into complete URL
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
                            className="upload-resource-btn"
                            onClick={() => {
                                setShowUploadForm(!showUploadForm);
                                setUploadMessage("");
                                setUploadError("");
                            }}
                        >
                            {showUploadForm ? "Close Form" : "+ Upload Resource"}
                        </button>

                    )}

                </header>

                {/* UPLOAD FORM */}
                {showUploadForm && (
                    <section className="upload-resource-section">

                        <h2>Upload Academic Resource</h2>

                        <form onSubmit={handleUpload}>

                            <label>Resource Title *</label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Enter resource title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            <label>Description</label>

                            <textarea
                                name="description"
                                placeholder="Enter resource description"
                                value={formData.description}
                                onChange={handleChange}
                            />

                            <label>Subject</label>

                            <input
                                type="text"
                                name="subject"
                                placeholder="Enter subject name"
                                value={formData.subject}
                                onChange={handleChange}
                            />

                            <label>Category *</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="Notes">Notes</option>
                                <option value="PDF">PDF</option>
                                <option value="Syllabus">Syllabus</option>
                                <option value="Other">Other</option>
                            </select>

                            <label>Select PDF File * (Maximum 5 MB)</label>

                            <input
                                key={fileInputKey}
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={handleFileChange}
                                required
                            />

                            {uploadError && (
                                <p className="upload-error">{uploadError}</p>
                            )}

                            {uploadMessage && (
                                <p className="upload-success">{uploadMessage}</p>
                            )}

                            <button
                                type="submit"
                                className="submit-resource-btn"
                                disabled={uploading}
                            >
                                {uploading ? "Uploading..." : "Submit Resource"}
                            </button>

                        </form>

                    </section>
                )}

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

                            </article>

                        ))}

                    </section>

                )}

            </main>

        </div>
    );
}

export default Resources;
