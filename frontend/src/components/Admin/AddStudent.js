import React, { useState } from "react";
import Navbar from "../Navbar";
import { addStudent } from "../../api"; // API call to add a student
import "./AddStudent.css";

const enrollmentYears = ["2023", "2024", "2025", "2026"];
const enrollmentSemesters = ["Fall", "Winter", "Spring", "Summer"];
const departments = ["Computer Science", "Mathematics", "Physics", "Biology", "Engineering"];
const degrees = ["Bachelor's", "Master's", "PhD"];
const statuses = ["Active", "Inactive", "Graduated", "Transferred"];

const AddStudent = () => {
    const [student, setStudent] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        studentId: "",
        department: departments[0],
        degree: degrees[0],
        major: "",
        minor: "",
        gpa: "",
        enrolledYear: enrollmentYears[0],
        enrolledSemester: enrollmentSemesters[0],
        status: statuses[0],
        graduationDate: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await addStudent(student);
            if (response.success) {
                setSuccess("Student added successfully.");
                setError("");
            } else {
                setError(response.message || "Failed to add student.");
                setSuccess("");
            }
        } catch (err) {
            setError("Error adding student. Please try again.");
            setSuccess("");
        }
    };

    return (
        <>
            <Navbar />
            <div className="add-student-container">
                <h1>Add New Student</h1>
                <form onSubmit={handleSubmit} className="add-student-form">
                    <div className="form-group-row">
                        <div className="form-group">
                            <label htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={student.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={student.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group-row">
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={student.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={student.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group-row">
                        <div className="form-group">
                            <label htmlFor="studentId">Assign a student ID</label>
                            <input
                                type="text"
                                id="studentId"
                                name="studentId"
                                value={student.studentId}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="status">Status</label>
                            <select id="status" name="status" value={student.status} onChange={handleChange}>
                                {statuses.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="department">Department</label>
                        <select
                            id="department"
                            name="department"
                            value={student.department}
                            onChange={handleChange}
                        >
                            {departments.map((d) => (
                                <option key={d} value={d}>
                                {d}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="degree">Degree</label>
                        <select id="degree" name="degree" value={student.degree} onChange={handleChange}>
                            {degrees.map((d) => (
                                <option key={d} value={d}>
                                    {d}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="major">Major</label>
                        <input
                            type="text"
                            id="major"
                            name="major"
                            value={student.major}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="minor">Minor</label>
                        <input
                            type="text"
                            id="minor"
                            name="minor"
                            value={student.minor}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group-row">
                        <div>
                            <label htmlFor="enrolledYear">Enrolled Year</label>
                            <select
                                id="enrolledYear"
                                name="enrolledYear"
                                value={student.enrolledYear}
                                onChange={handleChange}
                            >
                                {enrollmentYears.map((y) => (
                                    <option key={y} value={y}>
                                        {y}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="enrolledSemester">Enrolled Semester</label>
                            <select
                                id="enrolledSemester"
                                name="enrolledSemester"
                                value={student.enrolledSemester}
                                onChange={handleChange}
                            >
                                {enrollmentSemesters.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}
                    <button type="submit" className="submit-button">
                        Add Student
                    </button>
                </form>

            </div>
        </>
    );
};

export default AddStudent;
