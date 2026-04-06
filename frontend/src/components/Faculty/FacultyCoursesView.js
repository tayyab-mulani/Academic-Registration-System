import React, { useState, useCallback } from "react";
import Navbar from "../Navbar";
import {Link} from "react-router-dom";
import {deleteCourse, getFaculty} from "../../api";

const FacultyCoursesView = () => {
    const email = localStorage.getItem("email");

    // Get all courses from the API
    const [courses, setCourses] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [filteredCourses, setFilteredCourses] = useState([]);

    const [error, setError] = useState(null);

    const fetchFaculty = useCallback(async () => {
        try {
            const response = await getFaculty(email);
            if (response.success) {
                const faculty = response.faculty;
                const courses = faculty.assignedCourses;
                setCourses(courses);
                setFilteredCourses(courses);
            } else {
                setCourses(response.message || "Failed to fetch courses.");
            }
        } catch (err) {
            setError("An error occurred while fetching courses.");
        }
    }, [email]);

    React.useEffect(() => {
        fetchFaculty();
    }, [fetchFaculty]);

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
            const respnse = await deleteCourse(CRN);
            console.log(respnse);
            alert(respnse.message);
            // setFilteredCourses(courses.filter(course => course.CRN !== CRN));
            fetchFaculty()
        }
    }

    return (
        <>
            <Navbar />
            <div style={{padding: "20px"}}>
                <h1>Manage Courses</h1>
                <button style={{marginBottom: "20px", marginRight: "10px", padding: "10px 15px"}}><Link to="/faculty/addcourse">Add new course</Link></button>
                {/*<button style={{marginBottom: "20px", padding: "10px 15px"}}><Link to="/admin/courses/batchadd">Import coursea from CSV</Link></button>*/}
                <div>
                    <label htmlFor="search">Search Courses: </label>
                    <input style={ {marginBottom: "20px", padding: "10px 15px", width: "300px"} }
                        type="text"
                        id="search"
                        placeholder="Search by Course Code, Name, Instructor, or CRN"
                        value={searchKeyword}
                        onChange={handleSearch}
                    />
                </div>
                <table style={{width: "100%", borderCollapse: "collapse"}}>
                    <thead>
                    <tr>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>CRN</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Code</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Name</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Semester</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Credits</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Status</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Enrollment</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredCourses?.length > 0 ? (
                        filteredCourses.map((course) => (
                            <tr key={course.id}>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.CRN}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.courseCode}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.courseName}</td>
                                <td style={{
                                    border: "1px solid #ccc",
                                    padding: "10px"
                                }}>{course.year} {course.semester}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.hours}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.status}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.enrolled === null ? 0 : course.enrolled?.length} / {course.seats}</td>
                                <td style={{border: "1px solid #ccc", padding: "10px", minWidth: "100px"}}>
                                    <button><Link to={`/faculty/courses/details/${course.CRN}`}> Details</Link></button>
                                    <button style={{marginLeft: "10px"}}><Link
                                        to={`/faculty/courses/edit/${course.CRN}`}> Edit</Link></button>
                                    <button style={{marginLeft: "10px"}}
                                            onClick={() => handleDeleteCourse(course.CRN)}>Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8" style={{border: "1px solid #ccc", padding: "10px", textAlign: "center"}}>
                                No courses found.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
                {error && <p style={{color: "red"}}>{error}</p>}
            </div>
        </>
    );
};

export default FacultyCoursesView;
