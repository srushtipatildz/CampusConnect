
import { useEffect, useState } from "react";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import "./Examinations.css";

function Examinations() {
    const [examinations, setExaminations] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch examinations from the backend
    useEffect(() => {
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

        fetchExaminations();
    }, []);

    // Examination types from the backend model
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

            <Sidebar role="Student" />

            <main className="examinations-main">

                <div className="examinations-header">
                    <div>
                        <h1>Examinations</h1>
                        <p>
                            View your examination schedule and important details.
                        </p>
                    </div>
                </div>

                {/* Search and filter section */}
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
                        {examinationTypes.map((type) => (
                            <option key={type} value={type}>
                                {type === "All" ? "All Exam Types" : type}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Loading state */}
                {loading && (
                    <div className="examinations-message">
                        Loading examinations...
                    </div>
                )}

                {/* Error state */}
                {!loading && error && (
                    <div className="examinations-message error-message">
                        {error}
                    </div>
                )}

                {/* Empty state */}
                {!loading && !error && examinations.length === 0 && (
                    <div className="examinations-empty">
                        <h3>No examinations available</h3>
                        <p>
                            Examination schedules will appear here when
                            they are published by your college.
                        </p>
                    </div>
                )}

                {/* No search results */}
                {!loading && !error &&
                    examinations.length > 0 &&
                    filteredExaminations.length === 0 && (
                        <div className="examinations-empty">
                            <h3>No matching examinations found</h3>
                            <p>Try changing your search or filter.</p>
                        </div>
                    )}

                {/* Examination cards */}
                {!loading && !error && (
                    <div className="examinations-grid">

                        {filteredExaminations.map((exam) => (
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
                                        <strong>{formatDate(exam.exam_date)}</strong>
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

                                {exam.document_path && (
                                    <div className="exam-document">
                                        {/^https?:\/\//i.test(exam.document_path) ? (
                                            <a
                                                href={exam.document_path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                View Examination Document
                                            </a>
                                        ) : (
                                            <span>
                                                Document path: {exam.document_path}
                                            </span>
                                        )}
                                    </div>
                                )}

                                <div className="exam-uploader">
                                    Uploaded by:{" "}
                                    {exam.uploaded_by?.name || "College"}
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </main>
        </div>
    );
}

export default Examinations;
