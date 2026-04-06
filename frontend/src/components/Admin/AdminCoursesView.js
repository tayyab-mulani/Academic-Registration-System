import React, { useState, useCallback } from "react";
import Navbar from "../Navbar";
import { Link } from "react-router-dom";
import { deleteCourse, getAllCourses, approveCourse } from "../../api";

const AdminCoursesView = () => {
    // Get all courses from the API
    const [courses, setCourses] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [sortBy, setSortBy] = useState("CRN"); // Default sort field
    const [order, setOrder] = useState("asc"); // Default sort order
    const [error, setError] = useState(null);

    const fetchCourses = useCallback(async () => {
        try {
            const response = await getAllCourses(sortBy, order); // Call API with sort params
            if (response.success) {
                setCourses(response.courses);
                setFilteredCourses(response.courses); // Initialize filtered courses
            } else {
                setCourses(response.message || "Failed to fetch courses.");
            }
        } catch (err) {
            setError("An error occurred while fetching courses.");
        }
    }, [sortBy, order]);

    React.useEffect(() => {
        fetchCourses();
    }, [fetchCourses]); // Re-fetch courses when sort options change

    const handleSearch = (e) => {
        const keyword = e.target.value.toLowerCase();
        setSearchKeyword(keyword);

        const filtered = courses.filter(
            (course) =>
                course.courseCode.toLowerCase().includes(keyword) ||
                course.courseName.toLowerCase().includes(keyword) ||
                course.instructor.toLowerCase().includes(keyword) ||
                course.CRN.toString().includes(keyword) ||
                course.year.toString().includes(keyword) ||
                course.semester.toLowerCase().includes(keyword) ||
                course.weekday.toLowerCase().includes(keyword)
        );
        setFilteredCourses(filtered);
    };

    async function handleDeleteCourse(CRN) {
        const confirmed = window.confirm("Are you sure you want to delete this course?");
        if (confirmed) {
            // Make API call to delete the course
            const response = await deleteCourse(CRN);
            console.log(response);
            alert(response.message);
            fetchCourses(); // Reload data
        }
    }

    async function handleApproveCourse(CRN, action) {
        await approveCourse(CRN, action);
        fetchCourses(); // Reload data
    }

    return (
        <>
            <Navbar />
            <div style={{ padding: "20px" }}>
                <h1>Manage Courses</h1>
                <button style={{ marginBottom: "20px", marginRight: "10px", padding: "10px 15px" }}>
                    <Link to="/admin/courses/add">Add new course</Link>
                </button>
                <button style={{ marginBottom: "20px", padding: "10px 15px" }}>
                    <Link to="/admin/courses/batchadd">Import courses from CSV</Link>
                </button>
                {/* Sorting UI */}
                <div>
                    <label htmlFor="sortBy">Sort By: </label>
                    <select
                        id="sortBy"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        style={{ marginRight: "10px", padding: "10px 15px" }}
                    >
                        <option value="CRN">CRN</option>
                        <option value="courseCode">Course Code</option>
                        <option value="courseName">Course Name</option>
                        <option value="semester">Semester</option>
                        <option value="hours">Credits</option>
                        <option value="instructor">Instructor</option>
                    </select>
                    <button onClick={() => setOrder("asc")} style={{ marginRight: "10px", padding: "10px 15px" }}>
                        Asc
                    </button>
                    <button onClick={() => setOrder("desc")} style={{ padding: "10px 15px" }}>
                        Desc
                    </button>
                </div>
                {/* Search UI */}
                <div>
                    <label htmlFor="search">Search Courses: </label>
                    <input
                        style={{ marginBottom: "20px", padding: "10px 15px", width: "300px" }}
                        type="text"
                        id="search"
                        placeholder="Search by Course Code, Name, Instructor, or CRN"
                        value={searchKeyword}
                        onChange={handleSearch}
                    />
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>CRN</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Code</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Semester</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Credits</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Instructor</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Status</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCourses.length > 0 ? (
                            filteredCourses.map((course) => (
                                <tr key={course.id}>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.CRN}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.courseCode}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.courseName}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        {course.year} {course.semester}
                                    </td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.hours}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.instructor}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{course.status}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px", minWidth: "100px" }}>
                                        <button>
                                            <Link to={`/admin/courses/details/${course.CRN}`}> Details</Link>
                                        </button>
                                        <button style={{ marginLeft: "10px" }}>
                                            <Link to={`/admin/courses/edit/${course.CRN}`}> Edit</Link>
                                        </button>
                                        <button
                                            style={{ marginLeft: "10px" }}
                                            onClick={() => handleDeleteCourse(course.CRN)}
                                        >
                                            Delete
                                        </button>
                                        <button
                                            style={{ marginLeft: "10px" }}
                                            onClick={() => handleApproveCourse(course.CRN, "Approved")}
                                        >
                                            Approve
                                        </button>
                                        <button
                                            style={{ marginLeft: "10px" }}
                                            onClick={() => handleApproveCourse(course.CRN, "Denied")}
                                        >
                                            Deny
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
                                    No courses found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
        </>
    );
};

export default AdminCoursesView;
