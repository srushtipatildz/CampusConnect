
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import API from "../api/axios";
import "./Sidebar.css";

function Sidebar({ role }) {

    const navigate = useNavigate();
    const [currentRole, setCurrentRole] = useState(role || "");

    // Fetch the role if it is not passed as a prop
    useEffect(() => {

        if (role) {
            setCurrentRole(role);
            return;
        }

        const fetchUserRole = async () => {
            try {
                const response = await API.get("/auth/profile");
                const user = response.data.user || response.data;

                setCurrentRole(user.role || "Unknown");

            } catch (error) {
                console.log("Sidebar Profile Error:", error);

                if (error.response?.status === 401) {
                    navigate("/login", { replace: true });
                } else {
                    setCurrentRole("Unknown");
                }
            }
        };

        fetchUserRole();

    }, [role, navigate]);

    // Common navigation items
    const commonItems = [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Resources", href: "/resources" },
        { label: "Announcements", href: "/announcements" },
        { label: "Examinations", href: "/examinations" },
        { label: "Events", href: "/events" },
        { label: "Notifications", href: "/notifications" }
    ];

    // Role-specific navigation
    let navigationItems = [...commonItems];

    if (currentRole === "Student") {
        navigationItems.splice(5, 0, {
            label: "Scholarships",
            href: "/scholarships"
        });
    }

    if (currentRole === "Teacher") {
        navigationItems.push({
            label: "Upload Resources",
            href: "/upload-resource"
        });
    }

    if (currentRole === "Admin") {
        navigationItems.splice(5, 0, {
            label: "Scholarships",
            href: "/scholarships"
        });

        navigationItems.push(
            {
                label: "Upload Resources",
                href: "/upload-resource"
            },
            {
                label: "Manage Users",
                href: "/manage-users"
            }
        );
    }

    // Logout function
    const handleLogout = async () => {
        try {
            await API.post("/auth/logout");
            navigate("/login", { replace: true });

        } catch (error) {
            console.log("Logout Error:", error);
        }
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">

                <div className="sidebar-logo">CC</div>

                <h2>Campus Connect</h2>

                <p>{currentRole || "Campus"} Portal</p>

            </div>

            <nav className="sidebar-nav">

                {navigationItems.map((item) => (

                    <NavLink
                        key={item.label}
                        to={item.href}
                        end={item.href === "/dashboard"}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        {item.label}
                    </NavLink>

                ))}

                <button
                    type="button"
                    className="sidebar-link logout-link"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </nav>

        </aside>
    );
}

export default Sidebar;
