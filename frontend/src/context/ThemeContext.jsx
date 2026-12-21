
import { createContext, useContext, useEffect, useState } from "react";

// Create theme context
const ThemeContext = createContext();

// Read previously saved theme
function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem("campusconnect-theme");

        return savedTheme === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

// Theme provider
export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(getSavedTheme);

    // Apply and save selected theme
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);

        try {
            localStorage.setItem("campusconnect-theme", theme);
        } catch (error) {
            console.log("Theme storage error:", error);
        }
    }, [theme]);

    // Switch between Light and Dark
    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook
export function useTheme() {
    return useContext(ThemeContext);
}
