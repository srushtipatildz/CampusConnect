
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    GraduationCap,
    ArrowRight
} from "lucide-react";

import API from "../api/axios";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            const loggedInUser = response.data.user;

            if (!loggedInUser || !loggedInUser.role) {
                throw new Error("User role could not be identified.");
            }

            const profileResponse = await API.get("/auth/profile");
            const user = profileResponse.data.user || profileResponse.data;

            if (user.role !== loggedInUser.role) {
                throw new Error("User authentication could not be verified.");
            }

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

            <div className="login-decoration decoration-one"></div>
            <div className="login-decoration decoration-two"></div>

            <div className="login-card">

                <div className="brand">
                    <div className="brand-icon">
                        <GraduationCap size={29} />
                    </div>

                    <h1>CampusConnect</h1>
                    <p>Your campus. Your community. One platform.</p>
                </div>

                <div className="login-heading">
                    <span className="login-eyebrow">YOUR CAMPUS SPACE</span>
                    <h2>Welcome Back!</h2>
                    <p>Sign in to continue your campus journey.</p>
                </div>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="login-email">Email Address</label>

                        <div className="input-wrapper">
                            <Mail size={19} className="input-icon" />

                            <input
                                id="login-email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>

                        <div className="input-wrapper">
                            <Lock size={19} className="input-icon" />

                            <input
                                id="login-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={loading}
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                disabled={loading}
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        <span>
                            {loading ? "Logging in..." : "Login to CampusConnect"}
                        </span>

                        {!loading && <ArrowRight size={19} />}
                    </button>

                </form>

                {message && (
                    <p className="login-message" role="alert">
                        {message}
                    </p>
                )}

                <div className="register-link">
                    New to CampusConnect?
                    <Link to="/register"> Create Account</Link>
                </div>

                <div className="login-footer">
                    Made for campus life <span>✦</span> © 2026 CampusConnect
                </div>

            </div>
        </div>
    );
}

export default Login;
