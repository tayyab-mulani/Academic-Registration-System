import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { updateFacultyByEmployeeId } from "../../api";

const EditFacultyProfile = () => {
    const navigate = useNavigate();
    const { state } = useLocation();

    // Format date for inputs
    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toISOString().split("T")[0]; // Converts to YYYY-MM-DD
    };

    // Initialize faculty data
    const initialFaculty = {
        ...state.userData,
        hireDate: formatDate(state.userData.hireDate),
    };

    const [faculty, setFaculty] = useState(initialFaculty);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFaculty({ ...faculty, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateFacultyByEmployeeId(faculty);
            alert("Profile updated successfully!");
            navigate("/faculty"); // Redirect back to faculty home
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update profile.");
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                <h2>Edit Profile</h2>
                <button
                    style={{
                        backgroundColor: "#007BFF",
                        color: "#fff",
                        padding: "10px 15px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                    }}
                    onClick={() => navigate("/faculty")}
                >
                    Back
                </button>
            </div>
            <form
                onSubmit={handleSubmit}
                style={{
                    display: "grid",
                    gap: "20px",
                    maxWidth: "500px",
                    margin: "0 auto",
                    backgroundColor: "#f9f9f9",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                }}
            >
                <div>
                    <label>First Name:</label>
                    <input
                        type="text"
                        name="firstName"
                        value={faculty.firstName}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label>Last Name:</label>
                    <input
                        type="text"
                        name="lastName"
                        value={faculty.lastName}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={faculty.email}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label>Department:</label>
                    <input
                        type="text"
                        name="department"
                        value={faculty.department}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        name="title"
                        value={faculty.title}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div>
                    <label>Hire Date:</label>
                    <input
                        type="date"
                        name="hireDate"
                        value={faculty.hireDate}
                        onChange={handleInputChange}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "4px",
                            border: "1px solid #ccc",
                        }}
                    />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <button
                        type="submit"
                        style={{
                            backgroundColor: "#28a745",
                            color: "#fff",
                            padding: "10px 20px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            flex: 1,
                            marginRight: "10px",
                        }}
                    >
                        Update
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate("/faculty")}
                        style={{
                            backgroundColor: "#dc3545",
                            color: "#fff",
                            padding: "10px 20px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            flex: 1,
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditFacultyProfile;
