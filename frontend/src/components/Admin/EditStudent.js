import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { updateStudentByStudentId } from "../../api"; // Update this with your API function for updating students

const EditStudent = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Initialize student data from state
  const initialStudent = {
    ...state.userData,
  };

  const [student, setStudent] = useState(initialStudent); // Initialize student details
  const [loading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStudentByStudentId(student); // Update this with your API call
      alert("Student details updated successfully!");
      navigate("/admin/users"); // Redirect to user management page
    } catch (error) {
      console.error("Error updating student data:", error);
      alert("Failed to update student details.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Back Button */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Edit Student</h2>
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
            value={student.firstName}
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
            value={student.lastName}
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
            value={student.email}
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
            value={student.department}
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
          <label style={{ display: "block", marginBottom: "5px" }}>Degree:</label>
          <input
            type="text"
            name="degree"
            value={student.degree}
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
          <label style={{ display: "block", marginBottom: "5px" }}>Major:</label>
          <input
            type="text"
            name="major"
            value={student.major}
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
          <label style={{ display: "block", marginBottom: "5px" }}>Minor:</label>
          <input
            type="text"
            name="minor"
            value={student.minor}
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
          <label style={{ display: "block", marginBottom: "5px" }}>Enrolled Year:</label>
          <input
            type="number"
            name="enrolledYear"
            value={student.enrolledYear}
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
          <label style={{ display: "block", marginBottom: "5px" }}>Enrolled Semester:</label>
          <input
            type="text"
            name="enrolledSemester"
            value={student.enrolledSemester}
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

export default EditStudent;
