
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    UserRound,
    Mail,
    Lock,
    Eye,
    EyeOff,
    GraduationCap,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import API from "../api/axios";
import "./Register.css";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);
        setSuccess(false);

        try {
            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            setMessage(response.data.message || "Registration successful!");
            setSuccess(true);

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            console.log("Registration Error:", error);

            setMessage(
                error.response?.data?.message || "Registration failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-decoration decoration-one"></div>
            <div className="register-decoration decoration-two"></div>

            <div className="register-card">

                <div className="brand">
                    <div className="brand-icon">
                        <GraduationCap size={29} />
                    </div>

                    <h1>CampusConnect</h1>
                    <p>Your campus. Your community. One platform.</p>
                </div>

                <div className="register-heading">
                    <span className="register-eyebrow">
                        BE PART OF SOMETHING
                    </span>

                    <h2>Create Account</h2>
                    <p>Join your campus community today.</p>
                </div>

                <form onSubmit={handleRegister}>

                    <div className="form-group">
                        <label htmlFor="register-name">Full Name</label>

                        <div className="input-wrapper">
                            <UserRound size={19} className="input-icon" />

                            <input
                                id="register-name"
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-email">Email Address</label>

                        <div className="input-wrapper">
                            <Mail size={19} className="input-icon" />

                            <input
                                id="register-email"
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
                        <label htmlFor="register-password">Password</label>

                        <div className="input-wrapper">
                            <Lock size={19} className="input-icon" />

                            <input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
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
                        className="register-btn"
                        disabled={loading}
                    >
                        <span>
                            {loading ? "Creating Account..." : "Create Account"}
                        </span>

                        {!loading && <ArrowRight size={19} />}
                    </button>

                </form>

                {message && (
                    <p
                        className={`register-message ${success ? "success" : "error"}`}
                        role="alert"
                    >
                        {success && <CheckCircle2 size={17} />}
                        {message}
                    </p>
                )}

                <div className="login-link">
                    Already part of CampusConnect?
                    <Link to="/login"> Login</Link>
                </div>

                <div className="register-footer">
                    Made for campus life <span>✦</span> © 2026 CampusConnect
                </div>

            </div>
        </div>
    );
}

export default Register;
