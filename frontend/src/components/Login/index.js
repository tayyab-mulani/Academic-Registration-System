import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import {login , getFaculty} from "../../api";
import Navbar from "../Navbar";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const userData = await login(username, password);

            if (userData.success) {
                // Save user data (e.g., token, role) in localStorage
                localStorage.setItem("token", userData.email);
                localStorage.setItem("email", userData.email);
                localStorage.setItem("firstName", userData.firstName);
                localStorage.setItem("userType", userData.type);
                if (userData.type === "faculty") {
                                    try {
                                        // Fetch faculty details using email
                                        const facultyResponse = await getFaculty(userData.email);
                                        if (facultyResponse.success) {
                                            const faculty = facultyResponse.faculty;
                                            localStorage.setItem("employeeId", faculty.employeeId);
                                            console.log("Saved employeeId:", faculty.employeeId);
                                        } else {
                                            console.error("Error fetching faculty data:", facultyResponse.message);
                                        }
                                    } catch (err) {
                                        console.error("Error fetching faculty details:", err);
                                    }
                                }

                // Redirect based on user type
                if (userData.type === "admin") {
                    console.log("Redirecting to Admin Dashboard...");
                    navigate("/admin/dashboard", { replace: true });
                } else if (userData.type === "faculty") {
                    console.log("Faculty Dashboard");
                    navigate("/faculty/dashboard",{ replace: true });
                } else if (userData.type === "student") {
                    console.log("Student Dashboard");
                    navigate("/student/dashboard",{ replace: true });
                } else {
                    navigate("/error",{ replace: true });
                    console.log("Unknown user type");
                    setError(userData.message);
                }
            } else {
                console.log("Login failed");
                setError(userData.message);
                return;
            }
        } catch (err) {
            setError("Login failed. Please check your email and password.");
        }
    };

    return (
        <div className="login-page">
                <Navbar />
            <div className="login-container">
                <div className="login-form">
                    <h2>Login</h2>
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="username">Email</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="login-submit-button">
                            Login
                        </button>

                    </form>
                    {/*<p>*/}
                    {/*    Don't have an account? <a href="/register">Register here</a>*/}
                    {/*</p>*/}
                </div>
            </div>
        </div>
    );
}

export default Login;
