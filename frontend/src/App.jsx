
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import Announcements from "./pages/Announcements";
import Examinations from "./pages/Examinations";

import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

function App() {

    return (
        <ThemeProvider>
            <BrowserRouter>

                <ThemeToggle />

                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/announcements" element={<Announcements />} />
                    <Route path="/examinations" element={<Examinations />} />
                </Routes>

            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
