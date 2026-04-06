import React, { useState, useEffect } from "react";
import Navbar from "../Navbar";
import { Link, useNavigate } from "react-router-dom";
import { getAllStudents, getAllFaculties, deleteFaculty, deleteStudent, getFacultyByEmployeeId , getStudentByStudentId } from "../../api";

const AdminUsersView = () => {
    const [students, setStudents] = useState([]);
    const [faculties, setFaculties] = useState([]);
    const [searchStudentKeyword, setSearchStudentKeyword] = useState("");
    const [searchFacultyKeyword, setSearchFacultyKeyword] = useState("");
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [filteredFaculties, setFilteredFaculties] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchStudents();
        fetchFaculties();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await getAllStudents();
            if (response.success) {
                setStudents(response.students);
                setFilteredStudents(response.students);
            }
        } catch (err) {
            console.error("An error occurred while fetching students.");
        }
    };

    const fetchFaculties = async () => {
        try {
            const response = await getAllFaculties();
            if (response.success) {
                setFaculties(response.faculties);
                setFilteredFaculties(response.faculties);
            }
        } catch (err) {
            console.error("An error occurred while fetching faculties.");
        }
    };

    const handleSearchStudent = (e) => {
        const keyword = e.target.value.toLowerCase();
        setSearchStudentKeyword(keyword);

        const filtered = students.filter(
            (student) =>
                student.firstName.toLowerCase().includes(keyword) ||
                student.lastName.toLowerCase().includes(keyword) ||
                student.email.toLowerCase().includes(keyword) ||
                student.enrolledYear.toString().includes(keyword) ||
                student.enrolledSemester.toLowerCase().includes(keyword)
        );
        setFilteredStudents(filtered);
    };

    const handleSearchFaculty = (e) => {
        const keyword = e.target.value.toLowerCase();
        setSearchFacultyKeyword(keyword);

        const filtered = faculties.filter((faculty) =>
            (faculty.firstName || "").toLowerCase().includes(keyword) ||
            (faculty.lastName || "").toLowerCase().includes(keyword) ||
            (faculty.email || "").toLowerCase().includes(keyword) ||
            (faculty.title || "").toString().toLowerCase().includes(keyword) ||
            (faculty.department || "").toString().toLowerCase().includes(keyword) ||
            (faculty.hiredDate || "").toString().toLowerCase().includes(keyword)
        );

        setFilteredFaculties(filtered);
    };

    async function handleDeleteFaculty(employeeId) {
        const confirmed = window.confirm("Are you sure you want to delete this faculty?");
        if (confirmed) {
            try {
                const response = await deleteFaculty(employeeId);
                alert(response.message);
                setFilteredFaculties(faculties.filter((faculty) => faculty.employeeId !== employeeId));
            } catch (error) {
                alert("Failed to delete faculty.");
                console.error(error);
            }
        }
    }

    async function handleDeleteStudent(studentId) {
        const confirmed = window.confirm("Are you sure you want to delete this student?");
        if (confirmed) {
            try {
                const response = await deleteStudent(studentId);
                alert(response.message);
                setFilteredStudents(students.filter((student) => student.studentId !== studentId));
            } catch (error) {
                alert("Failed to delete student.");
                console.error(error);
            }
        }
    }

//    async function handleEditClick(employeeId, userType){
//        if (userType === "faculty") {
//        const response = await getFacultyByEmployeeId(employeeId);
//        console.log(response.faculties);
//        navigate(`/admin/users/edit/faculty/${employeeId}`, { state: { userData: response.faculties } });
//        } else if (userType === "student") {
//            navigate(`/admin/users/edit/student/${employeeId}`);
//        }
//    };

async function handleEditClick(userId, userType) {
    if (userType === "faculty") {
        try {
            const response = await getFacultyByEmployeeId(userId); // Fetch faculty by employeeId
            console.log(response.faculties);
            navigate(`/admin/users/edit/faculty/${userId}`, { state: { userData: response.faculties } });
        } catch (error) {
            console.error("Error fetching faculty data:", error);
            alert("Failed to fetch faculty details.");
        }
    } else if (userType === "student") {
        try {
            const response = await getStudentByStudentId(userId); // Fetch student by studentId
            console.log(response.faculties);
            navigate(`/admin/users/edit/student/${userId}`, { state: { userData: response.faculties } });
        } catch (error) {
            console.error("Error fetching student data:", error);
            alert("Failed to fetch student details.");
        }
    }
}




    return (
        <>
            <Navbar />
            <div style={{ padding: "20px" }}>
                <h1>Manage Users</h1>
                <h2>Students</h2>
                <button style={{ marginBottom: "20px", marginRight: "10px", padding: "10px 15px" }}>
                    <Link to="/admin/users/addstudent">Add new students</Link>
                </button>
                <button style={{ marginBottom: "20px", padding: "10px 15px" }}>
                    <Link to="/admin/users/addstudentbatch">Import students from CSV</Link>
                </button>
                <div>
                    <label htmlFor="search">Search students: </label>
                    <input
                        style={{ marginBottom: "20px", padding: "10px 15px", width: "300px" }}
                        type="text"
                        id="search"
                        placeholder="Search by Name, Email, Role, Status"
                        value={searchStudentKeyword}
                        onChange={handleSearchStudent}
                    />
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Department</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Enrolled semester</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Status</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.studentId}>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{student.studentId}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        {student.firstName} {student.lastName}
                                    </td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{student.email}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{student.department}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        {student.enrolledYear} - {student.enrolledSemester}
                                    </td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{student.status}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        <button
                                            onClick={() => handleEditClick(student.studentId, "student")}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            style={{ marginLeft: "10px" }}
                                            onClick={() => handleDeleteStudent(student.studentId)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="6"
                                    style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}
                                >
                                    No students found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <br />
                <br />
                <hr />

                <h2>Faculty</h2>
                <button style={{ marginBottom: "20px", marginRight: "10px", padding: "10px 15px" }}>
                    <Link to="/admin/users/addfaculty">Add new faculty staff</Link>
                </button>
                <button style={{ marginBottom: "20px", padding: "10px 15px" }}>
                    <Link to="/admin/users/addfacultybatch">Import faculty staff from CSV</Link>
                </button>
                <div>
                    <label htmlFor="search">Search faculty: </label>
                    <input
                        style={{ marginBottom: "20px", padding: "10px 15px", width: "300px" }}
                        type="text"
                        id="search"
                        placeholder="Search by Name, Email, Role, Status"
                        value={searchFacultyKeyword}
                        onChange={handleSearchFaculty}
                    />
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>ID</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Department</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Title</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Hired date</th>
                            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredFaculties.length > 0 ? (
                            filteredFaculties.map((faculty) => (
                                <tr key={faculty.employeeId}>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                       {faculty.employeeId} {faculty.ID}
                                    </td>

                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        {faculty.firstName} {faculty.lastName}
                                    </td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{faculty.email}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{faculty.department}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{faculty.title}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>{faculty.hireDate}</td>
                                    <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                                        <button
                                            onClick={() => handleEditClick(faculty.employeeId, "faculty")}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            style={{ marginLeft: "10px" }}
                                            onClick={() => handleDeleteFaculty(faculty.employeeId)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="6"
                                    style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}
                                >
                                    No faculties found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default AdminUsersView;

