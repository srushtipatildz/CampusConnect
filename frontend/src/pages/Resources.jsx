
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

    // Fetch resources from the backend
    useEffect(() => {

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

        fetchResources();

    }, [navigate]);

    // Search by title or subject and filter by category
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

    // Convert stored file path into a complete URL
    const getFileUrl = (fileUrl) => {

        if (!fileUrl) return "";

        if (fileUrl.startsWith("http://") ||
            fileUrl.startsWith("https://")) {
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

            <Sidebar role="Student" />

            <main className="resources-content">

                <header className="resources-header">
                    <div>
                        <h1>Academic Resources</h1>
                        <p>
                            Find your notes, PDFs, and study materials in one place.
                        </p>
                    </div>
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
                    <p>
                        {filteredResources.length} resources found
                    </p>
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
