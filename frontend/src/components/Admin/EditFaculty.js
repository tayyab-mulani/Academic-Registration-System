import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { updateFacultyByEmployeeId } from "../../api";

const EditFaculty = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  console.log(state);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0]; // Converts to YYYY-MM-DD
  };

  // Format hireDate before initializing faculty state
  const initialFaculty = {
    ...state.userData,
    hireDate: formatDate(state.userData.hireDate),
  };
  const [faculty, setFaculty] = useState(initialFaculty); // Initialize faculty details
  const [loading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFaculty({ ...faculty, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateFacultyByEmployeeId(faculty);
      alert("Faculty details updated successfully!");
      navigate("/admin/users"); // Redirect to user management page
    } catch (error) {
      console.error("Error updating faculty data:", error);
      alert("Failed to update faculty details.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Back Button */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Edit Faculty</h2>
        <button
          style={{
            backgroundColor: "#007BFF",
            color: "#fff",
            padding: "10px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/admin/users")}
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
          <label style={{ display: "block", marginBottom: "5px" }}>First Name:</label>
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
          <label style={{ display: "block", marginBottom: "5px" }}>Last Name:</label>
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
          <label style={{ display: "block", marginBottom: "5px" }}>Email:</label>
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
          <label style={{ display: "block", marginBottom: "5px" }}>Department:</label>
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
          <label style={{ display: "block", marginBottom: "5px" }}>Title:</label>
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
          <label style={{ display: "block", marginBottom: "5px" }}>Hire Date:</label>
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
            onClick={() => navigate("/admin/users")}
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

export default EditFaculty;
