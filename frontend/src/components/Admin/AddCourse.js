import React, { useState } from "react";
import "./AddCourse.css";
import Navbar from "../Navbar";
import {addCourse} from "../../api";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const years = ["2023", "2024", "2025", "2026"];
const semesters = ["Fall", "Winter", "Spring", "Summer"];
const hours = [...Array(12).keys()].map((h) => (h + 1).toString().padStart(2, "0"));
const minutes = ["00", "10", "20", "30", "40", "50"];
const ampm = ["AM", "PM"];

const AddCourse = () => {
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [course, setCourse] = useState({
        courseCode: "",
        courseName: "",
        CRN: "",
        hours: 4,
        description: "",
        prerequisites: [],
        instructor: "",
        year: years[0],
        semester: semesters[0],
        weekday: weekdays[0],
        timeStart: { hour: "08", minute: "00", ampm: "AM" },
        timeEnd: { hour: "10", minute: "00", ampm: "AM" },
        classroom: "",
        seats: 60,
        status: "Open",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCourse((prev) => ({
            ...prev,
            [name]: name === "prerequisites"
                ? value.split(",").map((prerequisite) => prerequisite.trim()) // Split into an array
                : value,
        }));
    };

    const handleTimeChange = (field, key, value) => {
        setCourse((prev) => ({
            ...prev,
            [field]: {
                ...prev[field],
                [key]: value,
            },
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Save course logic
        const response = await addCourse(course);

        if (response.success) {
            setError("");
            setSuccess("Course added successfully.");
        } else {
            setError(response.message || "Error occurred.");
            setSuccess("");
        }
    };

    return (
        <>
        <Navbar />

        <div className="add-course-container">
            <h1>Add New Course</h1>
            <form onSubmit={handleSubmit} className="add-course-form">
                <div className="form-group-row">
                    <div className="form-group">
                        <label htmlFor="CRN">CRN</label>
                        <input
                            type="text"
                            id="CRN"
                            name="CRN"
                            value={course.CRN}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="courseCode">Course Code</label>
                        <input
                            type="text"
                            id="courseCode"
                            name="courseCode"
                            value={course.courseCode}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="courseHours">Course Hours</label>
                        <input
                            type="number"
                            id="courseHours"
                            name="hours"
                            value={course.hours}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="courseName">Course Name</label>
                    <input
                        type="text"
                        id="courseName"
                        name="courseName"
                        value={course.courseName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={course.description}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="prerequisites">Prerequisites</label>
                    <input
                        type="text"
                        id="prerequisites"
                        name="prerequisites"
                        value={course.prerequisites}
                        onChange={handleChange}
                        placeholder={"Enter course codes separated by commas"}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="courseInstructor">Instructor email</label>
                    <input
                        type="text"
                        id="courseInstructor"
                        name="instructor"
                        value={course.instructor}
                        onChange={handleChange}
                        placeholder={"Enter the instructor email"}
                        required
                    />
                </div>
                <div className="form-group-row">
                    <div>
                        <label htmlFor="year">Year</label>
                        <select id="year" name="year" value={course.year} onChange={handleChange}>
                            {years.map((y) => (
                                <option key={y} value={y}>
                                    {y}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="semester">Semester</label>
                        <select id="semester" name="semester" value={course.semester} onChange={handleChange}>
                            {semesters.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="weekday">Weekday</label>
                    <select id="weekday" name="weekday" value={course.weekday} onChange={handleChange}>
                        {weekdays.map((w) => (
                            <option key={w} value={w}>
                                {w}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-group-row">
                    <div>
                        <label>Start Time</label>
                        <div className="time-inputs">
                            <select
                                value={course.timeStart.hour}
                                onChange={(e) => handleTimeChange("timeStart", "hour", e.target.value)}
                            >
                                {hours.map((h) => (
                                    <option key={h} value={h}>
                                        {h}
                                    </option>
                                ))}
                            </select>
                            :
                            <select
                                value={course.timeStart.minute}
                                onChange={(e) => handleTimeChange("timeStart", "minute", e.target.value)}
                            >
                                {minutes.map((m) => (
                                    <option key={m} value={m}>
                                        {m}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={course.timeStart.ampm}
                                onChange={(e) => handleTimeChange("timeStart", "ampm", e.target.value)}
                            >
                                {ampm.map((a) => (
                                    <option key={a} value={a}>
                                        {a}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label>End Time</label>
                        <div className="time-inputs">
                            <select
                                value={course.timeEnd.hour}
                                onChange={(e) => handleTimeChange("timeEnd", "hour", e.target.value)}
                            >
                                {hours.map((h) => (
                                    <option key={h} value={h}>
                                        {h}
                                    </option>
                                ))}
                            </select>
                            :
                            <select
                                value={course.timeEnd.minute}
                                onChange={(e) => handleTimeChange("timeEnd", "minute", e.target.value)}
                            >
                                {minutes.map((m) => (
                                    <option key={m} value={m}>
                                        {m}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={course.timeEnd.ampm}
                                onChange={(e) => handleTimeChange("timeEnd", "ampm", e.target.value)}
                            >
                                {ampm.map((a) => (
                                    <option key={a} value={a}>
                                        {a}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="classroom">Classroom</label>
                    <input
                        type="text"
                        id="classroom"
                        name="classroom"
                        value={course.classroom}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group-row">
                    <div className="form-group">
                        <label htmlFor="seats">Seats</label>
                        <input
                            type="number"
                            id="seats"
                            name="seats"
                            value={course.seats}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select id="status" name="status" value={course.status} onChange={handleChange}>
                            <option value="Open">Open</option>
                            <option value="Closed">Closed</option>
                            <option value="Waitlist">Waitlist</option>
                        </select>
                    </div>
                </div>
                {success && <p className="success-message">{success}</p>}
                {error && <p className="error-message">{error}</p>}
                <button type="submit" className="submit-button">
                    Add Course
                </button>
            </form>
        </div>
        </>
    );
};

export default AddCourse;
