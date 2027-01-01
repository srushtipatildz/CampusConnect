
import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import API from "../api/axios";

import {
    Users,
    Search,
    Trash2,
    RefreshCw
} from "lucide-react";

import "./ManageUsers.css";

function ManageUsers() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all Students and Teachers
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/users");

            setUsers(response.data.users || []);

        } catch (error) {
            console.log("Fetch Users Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to fetch users. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Delete user
    const handleDelete = async (id, name) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${name}?`
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);
            setError("");
            setSuccess("");

            const response = await API.delete(`/users/${id}`);

            setUsers((previousUsers) =>
                previousUsers.filter((user) => user._id !== id)
            );

            setSuccess(
                response.data.message || "User deleted successfully."
            );

        } catch (error) {
            console.log("Delete User Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to delete user."
            );

        } finally {
            setDeletingId(null);
        }
    };

    // Search and filter users
    const filteredUsers = users.filter((user) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            user.name?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText);

        const matchesRole =
            roleFilter === "All" || user.role === roleFilter;

        return matchesSearch && matchesRole;
    });

    return (
        <div className="manage-users-layout">

            <Sidebar role="Admin" />

            <main className="manage-users-main">

                {/* PAGE HEADER */}
                <div className="manage-users-header">

                    <div>
                        <p className="manage-users-subtitle">
                            ADMINISTRATION
                        </p>

                        <h1>Manage Users</h1>

                        <p className="manage-users-description">
                            View and manage registered students and teachers.
                        </p>
                    </div>

                    <button
                        className="manage-refresh-btn"
                        onClick={fetchUsers}
                        disabled={loading}
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                </div>

                {/* USER COUNT */}
                <div className="manage-users-summary">

                    <div className="manage-summary-icon">
                        <Users size={25} />
                    </div>

                    <div>
                        <h2>{users.length}</h2>
                        <p>Total Registered Users</p>
                    </div>

                </div>

                {/* SEARCH AND FILTER */}
                <div className="manage-users-toolbar">

                    <div className="manage-search-box">
                        <Search size={19} />

                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="manage-role-filter"
                    >
                        <option value="All">All Roles</option>
                        <option value="Student">Students</option>
                        <option value="Teacher">Teachers</option>
                    </select>

                </div>

                {/* MESSAGES */}
                {error && (
                    <div className="manage-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="manage-success">
                        {success}
                    </div>
                )}

                {/* USERS TABLE */}
                <div className="manage-users-table-card">

                    <div className="manage-table-heading">
                        <h2>Registered Users</h2>

                        <span>
                            {filteredUsers.length} users found
                        </span>
                    </div>

                    {loading ? (

                        <div className="manage-empty">
                            Loading users...
                        </div>

                    ) : filteredUsers.length === 0 ? (

                        <div className="manage-empty">
                            No users found.
                        </div>

                    ) : (

                        <div className="manage-table-wrapper">

                            <table className="manage-users-table">

                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Department</th>
                                        <th>Batch</th>
                                        <th>Division</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredUsers.map((user) => (

                                        <tr key={user._id}>

                                            <td className="manage-user-name">
                                                {user.name}
                                            </td>

                                            <td>{user.email}</td>

                                            <td>
                                                <span
                                                    className={`manage-role-badge ${
                                                        user.role === "Teacher"
                                                            ? "teacher-badge"
                                                            : "student-badge"
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>

                                            <td>
                                                {user.department || "-"}
                                            </td>

                                            <td>
                                                {user.batch || "-"}
                                            </td>

                                            <td>
                                                {user.division || "-"}
                                            </td>

                                            <td>
                                                <button
                                                    className="manage-delete-btn"
                                                    onClick={() =>
                                                        handleDelete(
                                                            user._id,
                                                            user.name
                                                        )
                                                    }
                                                    disabled={deletingId === user._id}
                                                    title="Delete User"
                                                >
                                                    <Trash2 size={17} />

                                                    {deletingId === user._id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}

export default ManageUsers;
