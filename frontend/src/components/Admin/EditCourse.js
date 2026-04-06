import React, { useState, useEffect, useCallback } from "react";
import { getCourseByCRN, updateCourse } from "../../api"; // Replace with actual API functions
import "./EditCourse.css";
import {useParams} from "react-router-dom";
import Navbar from "../Navbar"; // Add custom styles

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const semesters = ["Fall", "Winter", "Spring", "Summer"];
const hours = [...Array(12).keys()].map((h) => (h + 1).toString().padStart(2, "0"));
const minutes = ["00", "10", "20", "30", "40", "50"];
const ampm = ["AM", "PM"];

const EditCourse = () => {
    const { courseCRN } = useParams(); // Get courseCRN from the URL

    const [course, setCourse] = useState(null); // Stores course details
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchCourseDetails = useCallback(async () => {
        const response = await getCourseByCRN(courseCRN); // API call to get course details
        if (response.success) {
            setCourse(response.course);
            setLoading(false);
        } else {
            setError("Failed to fetch course details.");
            setLoading(false);
        }
    }, [courseCRN]);

    useEffect(() => {
        fetchCourseDetails();
    }, [fetchCourseDetails]);

    const handleChange = (e) => {
        setSuccess("");
        setError("");
        const { name, value } = e.target;
        setCourse((prev) => ({
            ...prev,
            [name]: value,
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

    const handleUpdate = async (e) => {
        e.preventDefault();
        const response = await updateCourse(course);
        if (response.success) {
            setError("");
            setSuccess("Course updated successfully.");
        } else {
            setSuccess("");
            setError(response.message || "Error updating course.");
        }
    };


    return (
        <>
        <Navbar />

        <div className="edit-course-container">
            <h1>Edit Course</h1>
            {loading && <p>Loading course details...</p>}
            {course && (
                <form onSubmit={handleUpdate} className="edit-course-form">
                    <div className="form-group-row">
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
                            <label htmlFor="CRN">CRN (Course Registration Number, Read Only)</label>
                            <input
                                type="text"
                                id="CRN"
                                name="CRN"
                                value={course.CRN}
                                onChange={handleChange}
                                readOnly={true}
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
                            placeholder="Enter course codes separated by commas"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="instructor">Instructor</label>
                        <input
                            type="text"
                            id="instructor"
                            name="instructor"
                            value={course.instructor}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group-row">
                        <div>
                            <label htmlFor="year">Year</label>
                            <input
                                type="number"
                                id="year"
                                name="year"
                                value={course.year}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="semester">Semester</label>
                            <select
                                id="semester"
                                name="semester"
                                value={course.semester}
                                onChange={handleChange}
                            >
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
                        <select
                            id="weekday"
                            name="weekday"
                            value={course.weekday}
                            onChange={handleChange}
                        >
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
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={course.status}
                                onChange={handleChange}
                            >
                                <option value="Waiting Approval">Waiting Approval</option>
                                <option value="Approved">Approved</option>
                                <option value="Denied">Denied</option>
                            </select>
                        </div>
                    </div>
                    {error && <p style={{color: "red", textAlign: "center"}}>{error}</p>}
                    {success && <p style={{color: "green", textAlign: "center"}}>{success}</p>}
                    <button type="submit" className="submit-button">
                        Update Course
                    </button>
                </form>
            )}
        </div>
        </>
    );
};

export default EditCourse;
