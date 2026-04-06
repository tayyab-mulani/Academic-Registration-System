import React from "react";
import { useNavigate } from "react-router-dom";
import "./FacultyHome.css";
import Navbar from "../Navbar";
import { getFacultyByEmployeeId } from "../../api";

const FacultyHome = () => {
    const navigate = useNavigate();
    const firstName = localStorage.getItem("firstName");
    const employeeId = localStorage.getItem("employeeId"); // Retrieve employeeId from localStorage.
    console.log();

    async function handleEditClick() {
        try {
            const response = await getFacultyByEmployeeId(employeeId);
            if (response && response.faculties) {
                navigate(`/faculty/edit-profile/${employeeId}`, {
                    state: { userData: response.faculties },
                });
            } else {
                alert("No data found for the faculty.");
            }
        } catch (error) {
            console.error("Error fetching faculty data:", error);
            alert("Failed to fetch faculty details.");
        }
    }

    return (
        <>
            <Navbar />
            <div className="faculty-home" style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
                <div style={{ textAlign: "center", marginBottom: "30px" }}>
                    <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
                        Welcome, {firstName}!
                    </h1>
                    <p style={{ fontSize: "1rem", color: "#555" }}>
                        Manage the platform effectively using the tools and features provided below.
                    </p>
                </div>

                <div
                    className="faculty-actions"
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "20px",
                        flexWrap: "wrap",
                    }}
                >
                    <div
                        className="faculty-action-card"
                        onClick={() => navigate("/faculty/mycourses")}
                        style={{
                            padding: "20px",
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            width: "250px",
                            textAlign: "center",
                            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                            backgroundColor: "#f9f9f9",
                            cursor: "pointer",
                            transition: "transform 0.3s, background-color 0.3s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#eaf2f8")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f9f9f9")}
                    >
                        <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "#333" }}>
                            Course Management
                        </h3>
                        <p style={{ fontSize: "1rem", color: "#666" }}>
                            Oversee courses, add new courses, and track enrollment.
                        </p>
                    </div>
                    <div
                        className="faculty-action-card"
                        onClick={handleEditClick}
                        style={{
                            padding: "20px",
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            width: "250px",
                            textAlign: "center",
                            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                            backgroundColor: "#f9f9f9",
                            cursor: "pointer",
                            transition: "transform 0.3s, background-color 0.3s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#eaf2f8")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f9f9f9")}
                    >
                        <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "#333" }}>
                            Update My Profile
                        </h3>
                        <p style={{ fontSize: "1rem", color: "#666" }}>
                            Edit your personal information and preferences.
                        </p>
                    </div>
                    <div
        className="faculty-action-card"
        onClick={() => navigate("/faculty/changepassword")}
        style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "250px",
            textAlign: "center",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            backgroundColor: "#f9f9f9",
            cursor: "pointer",
            transition: "transform 0.3s, background-color 0.3s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#eaf2f8")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f9f9f9")}
    >
        <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "#333" }}>
            Change Password
        </h3>
        <p style={{ fontSize: "1rem", color: "#666" }}>
            Set a new password for your account.
        </p>
    </div>
                </div>
            </div>
        </>
    );
};

export default FacultyHome;
