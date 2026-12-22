
import "./Sidebar.css";

function Sidebar({ role = "Student" }) {

    // Navigation links currently supported by the dashboard
    const navigationItems = [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Resources", href: "/resources" },
        { label: "Announcements", href: "/announcements" },
        { label: "Examinations", href: "/examinations" }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="sidebar-logo">CC</div>

                <h2>Campus Connect</h2>

                <p>{role} Portal</p>
            </div>

            <nav className="sidebar-nav">

                {navigationItems.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className="sidebar-link"
                    >
                        {item.label}
                    </a>
                ))}

            </nav>

        </aside>
    );
}

export default Sidebar;
