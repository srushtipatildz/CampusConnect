
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "./Register.css";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            setMessage(response.data.message || "Registration successful!");

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            console.log("Registration Error:", error);

            setMessage(
                error.response?.data?.message || "Registration failed!"
            );
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                <div className="brand">
                    <div className="brand-icon">CC</div>
                    <h1>Campus Connect</h1>
                    <p>Your campus. Your community. One platform.</p>
                </div>

                <div className="register-heading">
                    <h2>Create Account</h2>
                    <p>Join your campus community today.</p>
                </div>

                <form onSubmit={handleRegister}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="register-btn">
                        Create Account
                    </button>

                </form>

                {message && (
                    <p className="register-message">{message}</p>
                )}

                <div className="login-link">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </div>

                <div className="register-footer">
                    © 2026 Campus Connect
                </div>

            </div>

        </div>
    );
}

export default Register;
