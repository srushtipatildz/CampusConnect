
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            // Step 1: Verify email and password
            const response = await API.post("/auth/login", {
                email,
                password
            });

            // Step 2: Get the authenticated user's role
            const loggedInUser = response.data.user;

            if (!loggedInUser || !loggedInUser.role) {
                throw new Error("User role could not be identified.");
            }

            // Step 3: Fetch complete user profile
            const profileResponse = await API.get("/auth/profile");

            const user = profileResponse.data.user || profileResponse.data;

            // Step 4: Verify profile and login response
            if (user.role !== loggedInUser.role) {
                throw new Error("User authentication could not be verified.");
            }

            // Step 5: Save user details for dashboard navigation
            navigate("/dashboard", {
                replace: true,
                state: { user }
            });

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                error.message ||
                "Login failed!"
            );

        } finally {
            setLoading(false);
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
                            disabled={loading}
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
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login to Campus Connect"}
                    </button>

                </form>

                {message && (
                    <p className="login-message" role="alert">
                        {message}
                    </p>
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
