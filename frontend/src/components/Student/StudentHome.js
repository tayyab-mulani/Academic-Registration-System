import React from "react";
import "./StudentHome.css";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";


const StudentHome = () => {
    const navigate = useNavigate();
    const firstName = localStorage.getItem("firstName");

    return (
        <>
        <Navbar />
        <div className="student-home">
            {/* Welcome Banner */}
            <h1 className="student-welcome">Welcome, {firstName}!</h1>
            <p className="student-description">Manage the platform effectively using the tools and features provided below.</p>

            {/* Action Cards */}
            <div className="student-actions">
                <div className="student-action-card" onClick={() => navigate("/student/courses")}>
                    <h3>Browse Courses</h3>
                    <p>Oversee courses, Register for courses.</p>
                </div>
                <div className="student-action-card" onClick={() => navigate("/student/mycourses")}>
                    <h3>My Courses</h3>
                    <p>Browse your enrolled courses, Drop course, and track enrollment.</p>
                </div>
                <div className="student-action-card" onClick={() => navigate("/student/myprofile")}>
                    <h3>Update My Profile</h3>
                    <p>Edit your personal information and preferences.</p>
                </div>
                <div className="student-action-card" onClick={() => navigate("/student/changepassword")}>
                    <h3>Change Password</h3>
                    <p>Set a new password for your account.</p>
                </div>
            </div>

        </div>
        </>
    );
};

export default StudentHome;
