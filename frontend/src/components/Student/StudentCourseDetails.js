import React, { useEffect, useState } from "react";
import {useParams, useNavigate} from "react-router-dom";
import Navbar from "../Navbar";
import {getCourseByCRN, registerCourse} from "../../api";
import "./StudentCourseDetails.css";

const StudentCourseDetails = () => {
    const email = localStorage.getItem('email')

    const { courseCRN } = useParams(); // Get courseId from URL
    const [course, setCourse] = useState(null);
    const navigate = useNavigate();
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCourseDetails = async () => {
            const response = await getCourseByCRN(courseCRN); // API call to get course details
            if (response.success) {
                setCourse(response.course);
            } else {
                setError("Failed to fetch course details.");
            }
        };

        fetchCourseDetails();
    }, [courseCRN]);

    const handleBack = () => {
        navigate(-1); // Go back to the previous page
    };

    async function handleRegisterCourse(CRN, email) {
        const response = await registerCourse(CRN,email);
        alert(response.message)
    }

    if (error) {
        return (
            <div className="course-details-container">
                <Navbar />
                <div className="error-message">{error}</div>
                <button className="back-button" onClick={handleBack}>
                    Back
                </button>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="course-details-container">
                <Navbar />
                <p>Loading course details...</p>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <div className="course-details-container">
                <h1>Course Details</h1>
                <div className="course-details-card">
                    <div className="course-info">
                        <h2>{course.courseName}</h2>
                        <p><strong>Course Code:</strong> {course.courseCode}</p>
                        <p><strong>CRN:</strong> {course.CRN}</p>
                        <p><strong>Instructor:</strong> {course.instructor}</p>
                        <p><strong>Semester:</strong>{course.year} - {course.semester}</p>
                        <p><strong>Weekday:</strong> {course.weekday}</p>
                        <p>
                            <strong>Time:</strong> {course.timeStart.hour}:{course.timeStart.minute} {course.timeStart.ampm} - {course.timeEnd.hour}:{course.timeEnd.minute} {course.timeEnd.ampm}
                        </p>
                        <p><strong>Classroom:</strong> {course.classroom}</p>

                        <p><strong>Status:</strong> {course.status}</p>
                        <p>
                            <strong>Prerequisites:</strong>{" "}
                            {course.prerequisites?.length > 0
                                ? course.prerequisites.join(", ")
                                : "None"}
                        </p>
                        <p><strong>Description:</strong> {course.description}</p>
                        <p><strong>Enrollments:</strong> {course.enrolled?.length > 0 ? course.enrolled.length : 0} / {course.seats}</p>
                    </div>
                    <div className="course-actions">
                    <button className="back-button" onClick={handleBack}>
                            Back
                        </button>
                        <button className="edit-button" style={{marginLeft: "10px"}} onClick={() => handleRegisterCourse(course.CRN, email)}> Register</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default StudentCourseDetails;
