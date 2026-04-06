import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminHome.css";
import Navbar from "../Navbar";

const AdminHome = () => {
    const navigate = useNavigate();

    const firstName = localStorage.getItem("firstName");

    return (
        <>
            <Navbar />
            <div className="admin-home">
                {/* Welcome Banner */}
                <h1 className="admin-welcome">Welcome, {firstName}!</h1>
                <p className="admin-description">
                    Manage the platform effectively using the tools and features provided below.
                </p>

                {/* Action Cards */}
                <div className="admin-actions">
                    <div className="admin-action-card" onClick={() => navigate("/admin/users")}>
                        <i className="fas fa-users"></i>
                        <h3>User Management</h3>
                        <p>Manage students, faculty, and their roles.</p>
                    </div>
                    <div className="admin-action-card" onClick={() => navigate("/admin/courses")}>
                        <i className="fas fa-book"></i>
                        <h3>Course Management</h3>
                        <p>Oversee courses, assign teachers, and track enrollment.</p>
                    </div>
                    <div className="admin-action-card" onClick={() => navigate("/admin/system")}>
                        <i className="fas fa-cogs"></i>
                        <h3>System Setting</h3>
                        <p>Set the open windows and other system settings.</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminHome;

