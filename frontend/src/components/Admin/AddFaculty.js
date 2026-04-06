import React, { useState } from "react";
import Navbar from "../Navbar";
import { addFaculty } from "../../api"; // Mock API functions for backend interaction
import "./AddFaculty.css";

const AddFaculty = () => {
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");// Available courses fetched from backend
    const [faculty, setFaculty] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        employeeId: "",
        title: "",
        department: "",
        office: "",
        hireDate: "01-01-2024" ,
        assignedCourses: [], // Stores selected course IDs
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFaculty((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await addFaculty(faculty); // Mock API to add faculty
        if (response.success) {
            setError("");
            setSuccess("Faculty added successfully!");
        } else {
            setError(response.message || "Error occurred while adding faculty.");
            setSuccess("");
        }
    };

    return (
        <>
            <Navbar />
            <div className="add-faculty-container">
                <h1>Add Faculty</h1>
                <form onSubmit={handleSubmit} className="add-faculty-form">
                    <div className="form-group-row">
                        <div className="form-group">
                            <label htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={faculty.firstName}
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
                                value={faculty.lastName}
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
                                value={faculty.email}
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
                                value={faculty.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="employeeId">Employee ID</label>
                        <input
                            type="text"
                            id="employeeId"
                            name="employeeId"
                            value={faculty.employeeId}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={faculty.title}
                            onChange={handleChange}
                            placeholder="e.g., Professor, Lecturer"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="department">Department</label>
                        <input
                            type="text"
                            id="department"
                            name="department"
                            value={faculty.department}
                            onChange={handleChange}
                            placeholder="e.g., Computer Science"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="office">Office</label>
                        <input
                            type="text"
                            id="office"
                            name="office"
                            value={faculty.office}
                            onChange={handleChange}
                            placeholder="e.g., Room 305"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="hireDate">Hire Date</label>
                        <input
                            type="date"
                            id="hireDate"
                            name="hireDate"
                            value={faculty.hireDate}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {/*<div className="form-group">*/}
                    {/*    <label htmlFor="assignedCourses">Assign Courses</label>*/}
                    {/*    <div className="courses-list">*/}
                    {/*        {faculty.assignedCourses?.length > 0 ? (*/}
                    {/*            faculty.assignedCourses.map((course) => (*/}
                    {/*                <div key={course.id} className="course-item">*/}
                    {/*                    <input*/}
                    {/*                        type="checkbox"*/}
                    {/*                        id={`course-${course.id}`}*/}
                    {/*                        checked={faculty.assignedCourses.includes(course.id)}*/}
                    {/*                        onChange={() => handleCourseSelection(course.id)}*/}
                    {/*                    />*/}
                    {/*                    <label htmlFor={`course-${course.id}`}>*/}
                    {/*                        {course.courseCode} - {course.courseName}*/}
                    {/*                    </label>*/}
                    {/*                </div>*/}
                    {/*            ))*/}
                    {/*        ) : (*/}
                    {/*            <p>No courses assigned</p>*/}
                    {/*        )}*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                    {error && <p className="error-message">{error}</p>}
                    {success && <p className="success-message">{success}</p>}
                    <button type="submit" className="submit-button">
                        Add Faculty
                    </button>
                </form>
            </div>
        </>
    );
};

export default AddFaculty;
