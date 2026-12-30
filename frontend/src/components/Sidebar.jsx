// modified 30/10/26
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    BookOpen,
    Megaphone,
    ClipboardList,
    CalendarDays,
    Bell,
    Users,
    LogOut,
    GraduationCap,
    Award,
    ChevronRight
} from "lucide-react";

import API from "../api/axios";
import "./Sidebar.css";

function Sidebar({ role }) {

    const navigate = useNavigate();
    const [currentRole, setCurrentRole] = useState(role || "");
    const [loggingOut, setLoggingOut] = useState(false);

    // Fetch role if it is not passed as a prop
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

    // Normalize role to lowercase
    const normalizedRole = String(currentRole).trim().toLowerCase();

    // Display portal name based on logged-in user's role
    const portalTitle =
        normalizedRole === "student"
            ? "Student Portal"
            : normalizedRole === "teacher"
            ? "Teacher Portal"
            : normalizedRole === "admin"
            ? "Admin Portal"
            : "Campus Portal";

    // Common navigation items
    const commonItems = [
        {
            label: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard
        },
        {
            label: "Resources",
            href: "/resources",
            icon: BookOpen
        },
        {
            label: "Announcements",
            href: "/announcements",
            icon: Megaphone
        },
        {
            label: "Examinations",
            href: "/examinations",
            icon: ClipboardList
        },
        {
            label: "Events",
            href: "/events",
            icon: CalendarDays
        },
        {
            label: "Notifications",
            href: "/notifications",
            icon: Bell
        }
    ];

    // Role-specific navigation
    let navigationItems = [...commonItems];

    if (normalizedRole === "student" || normalizedRole === "admin") {
        navigationItems.splice(5, 0, {
            label: "Scholarships",
            href: "/scholarships",
            icon: Award
        });
    }

    if (normalizedRole === "admin") {
        navigationItems.push({
            label: "Manage Users",
            href: "/manage-users",
            icon: Users
        });
    }

    // Logout function
    const handleLogout = async () => {

        if (loggingOut) return;

        setLoggingOut(true);

        try {
            await API.post("/auth/logout");
            navigate("/login", { replace: true });

        } catch (error) {
            console.log("Logout Error:", error);
            setLoggingOut(false);
        }
    };

    return (
        <aside className="sidebar">

            {/* BRAND SECTION */}
            <div className="sidebar-brand">

                <div className="sidebar-logo">
                    <GraduationCap size={27} strokeWidth={1.8} />
                </div>

                <div className="sidebar-brand-text">
                    <h2>CampusConnect</h2>
                    <p>{portalTitle}</p>
                </div>

            </div>

            {/* NAVIGATION */}
            <nav className="sidebar-nav">

                <p className="sidebar-section-title">
                    YOUR WORKSPACE
                </p>

                {navigationItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.label}
                            to={item.href}
                            end={item.href === "/dashboard"}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon
                                className="sidebar-icon"
                                size={19}
                                strokeWidth={1.8}
                            />

                            <span>{item.label}</span>

                            <ChevronRight
                                className="sidebar-arrow"
                                size={15}
                            />

                        </NavLink>
                    );
                })}

            </nav>

            {/* LOGOUT */}
            <div className="sidebar-footer">

                <button
                    type="button"
                    className="sidebar-link logout-link"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    <LogOut
                        className="sidebar-icon"
                        size={19}
                    />

                    <span>
                        {loggingOut ? "Logging out..." : "Logout"}
                    </span>
                </button>

                <p className="sidebar-footer-text">
                    CampusConnect © 2026
                </p>

            </div>

        </aside>
    );
}

export default Sidebar;