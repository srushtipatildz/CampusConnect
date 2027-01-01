
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            setMessage(response.data.message || "Login successful!");

            const profileResponse = await API.get("/auth/profile");

            console.log("Logged-in User:", profileResponse.data);
            navigate("/dashboard");

        } catch (error) {
            console.log("Login Error:", error);

            setMessage(
                error.response?.data?.message || "Login failed!"
            );
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="brand">
                    <div className="brand-icon">CC</div>
                    <h1>Campus Connect</h1>
                    <p>Your campus. Your community. One platform.</p>
                </div>

                <div className="login-heading">
                    <h2>Welcome Back!</h2>
                    <p>Login to access your campus dashboard.</p>
                </div>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="login-btn">
                        Login to Campus Connect
                    </button>

                </form>

                {message && (
                    <p className="login-message">{message}</p>
                )}

                <div className="register-link">
                    Don't have an account?
                    <Link to="/register"> Create Account</Link>
                </div>

                <div className="login-footer">
                    © 2026 Campus Connect
                </div>

            </div>

        </div>
    );
}

export default Login;
