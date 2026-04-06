import React, {useState} from "react";
import Navbar from "../Navbar";
import {Link} from "react-router-dom";
import {getAllCourses, registerCourse} from "../../api";

const StudentCoursesView = () => {

    const email = localStorage.getItem("email");
    // Get all courses from the API
    const [courses, setCourses] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [filteredCourses, setFilteredCourses] = useState([]);

    const [error, setError] = useState(null);

    React.useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await getAllCourses();
            if (response.success) {
                setCourses(response.courses);
                setFilteredCourses(response.courses);
            } else {
                setCourses(response.message || "Failed to fetch courses.");
            }
        } catch (err) {
            setError("An error occurred while fetching courses.");
        }
    };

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


    async function handleRegisterCourse(CRN, email) {
        const response = await registerCourse(CRN,email);
        alert(response.message)
        fetchCourses();
    }



    return (
        <>
            <Navbar />
            <div style={{padding: "20px"}}>
                <h1>Browse Courses</h1>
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
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Instructor</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Enrolled</th>
                        <th style={{border: "1px solid #ccc", padding: "10px"}}>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredCourses?.length > 0 ? (
                        filteredCourses
                            .filter((course) => course.status === "Approved")
                            .map((course) => {
                                // Check if the current user is already enrolled in the course
                                const isRegistered = course.enrolled.some((student) => student.email === email);
                                return (
                                    <tr key={course.id}>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.CRN}</td>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.courseCode}</td>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.courseName}</td>
                                        <td style={{
                                            border: "1px solid #ccc",
                                            padding: "10px"
                                        }}>{course.year} {course.semester}</td>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.hours}</td>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.instructor}</td>
                                        <td style={{border: "1px solid #ccc", padding: "10px"}}>{course.enrolled.length} / {course.seats}</td>

                                        <td style={{border: "1px solid #ccc", padding: "10px", minWidth: "100px"}}>
                                            <button><Link to={`/student/courses/details/${course.CRN}`}> Details</Link></button>

                                            {/* Show "Registered" if already enrolled */}
                                            {isRegistered ? (
                                                <span style={{color: "green", margin: "0px 10px",}}>Registered</span>
                                            ) : (
                                                <button style={{marginLeft: "10px",}}
                                                        onClick={() => handleRegisterCourse(course.CRN, email)}>
                                                    Register
                                                </button>
                                            )}

                                        </td>
                                    </tr>
                                );
                            })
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

export default StudentCoursesView;
