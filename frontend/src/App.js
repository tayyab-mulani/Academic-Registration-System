import './App.css';
import React from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";

import Home from "./components/Home";
import Contact from "./components/Contact";
import About from "./components/About";
import NotFoundPage from "./components/404Page";

import ProtectedRoute from "./components/ProtectedRoute";

import StudentHome from "./components/Student/StudentHome";
import StudentCoursesView from "./components/Student/StudentCoursesView";
import StudentMyCoursesView from "./components/Student/StudentMyCoursesView";
import StudentCourseDetails from "./components/Student/StudentCourseDetails";
import PasswordReset from "./components/Profile/PasswordReset";

import FacultyHome from "./components/Faculty/FacultyHome";
import FacultyCoursesView from "./components/Faculty/FacultyCoursesView";
import FacultyAddCourse from "./components/Faculty/FacultyAddCourse";
import FacultyEditCourse from "./components/Faculty/FacultyEditCourse";
import FacultyCourseDetails from "./components/Faculty/FacultyCourseDetails";
import EditFaculty from './components/Admin/EditFaculty';
import EditStudent from './components/Admin/EditStudent';
import FacultyProfileView from './components/Faculty/FacultyProfileView';





import AdminHome from "./components/Admin/AdminHome";
import AdminUsersView from "./components/Admin/AdminUsersView";
import AdminCoursesView from "./components/Admin/AdminCoursesView";
import AddCourse from "./components/Admin/AddCourse";
import AddCourseBatch from "./components/Admin/AddCourseBatch";
import EditCourse from "./components/Admin/EditCourse";
import CourseDetails from "./components/Admin/CourseDetails";
import AddStudent from "./components/Admin/AddStudent";
import AddStudentBatch from "./components/Admin/AddStudentBatch";
import AddFaculty from "./components/Admin/AddFaculty";
import AddFacultyBatch from "./components/Admin/AddFacultyBatch";





function App() {

    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />}/>
                <Route path="/register" element={<Register />} />

                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />

                {/* Private Routes */}
                <Route path="/student" element={<Navigate to="/student/dashboard" replace={true} />} />
                <Route path="/student/dashboard" element={<ProtectedRoute allowedTypes={["student"]}><StudentHome /></ProtectedRoute>} />
                <Route path="/student/courses" element={<ProtectedRoute allowedTypes={["student"]}><StudentCoursesView /></ProtectedRoute>} />
                <Route path="/student/mycourses" element={<ProtectedRoute allowedTypes={["student"]}><StudentMyCoursesView /></ProtectedRoute>} />
                <Route path="/student/courses/details/:courseCRN" element={<ProtectedRoute allowedTypes={["student"]}><StudentCourseDetails /></ProtectedRoute>} />
                <Route path="/student/changepassword" element={<ProtectedRoute allowedTypes={["student"]}><PasswordReset/></ProtectedRoute>} />

                <Route path="/faculty" element={<Navigate to="/faculty/dashboard" replace={true} />} />
                <Route path="/faculty/dashboard" element={<ProtectedRoute allowedTypes={["faculty"]}><FacultyHome /></ProtectedRoute>} />
                <Route path="/faculty/mycourses" element={<ProtectedRoute allowedTypes={["faculty"]}><FacultyCoursesView /></ProtectedRoute>} />
                <Route path="/faculty/addcourse" element={<ProtectedRoute allowedTypes={["faculty"]}><FacultyAddCourse /></ProtectedRoute>} />
                <Route path="/faculty/courses/edit/:courseCRN" element={<ProtectedRoute allowedTypes={["faculty"]}><FacultyEditCourse /></ProtectedRoute>} />
                <Route path="/faculty/courses/details/:courseCRN" element={<ProtectedRoute allowedTypes={["faculty"]}><FacultyCourseDetails /></ProtectedRoute>} />
                <Route path="/faculty/edit-profile/:employeeId" element={<FacultyProfileView />} />
                <Route path="/faculty/changepassword" element={<ProtectedRoute allowedTypes={["faculty"]}><PasswordReset/></ProtectedRoute>} />





                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace={true} />} />
                <Route path="/admin/dashboard" element={<ProtectedRoute allowedTypes={["admin"]}><AdminHome /></ProtectedRoute>}/>
                <Route path="/admin/users" element={<ProtectedRoute allowedTypes={["admin"]}><AdminUsersView /></ProtectedRoute>}/>
                <Route path="/admin/courses" element={<ProtectedRoute allowedTypes={["admin"]}><AdminCoursesView /></ProtectedRoute>}/>
                <Route path="/admin/courses/add" element={<ProtectedRoute allowedTypes={["admin"]}><AddCourse /></ProtectedRoute>}/>
                <Route path="/admin/courses/batchadd" element={<ProtectedRoute allowedTypes={["admin"]}><AddCourseBatch /></ProtectedRoute>}/>
                <Route path="/admin/courses/edit/:courseCRN" element={<ProtectedRoute allowedTypes={["admin"]}><EditCourse /></ProtectedRoute>}/>
                <Route path="/admin/courses/details/:courseCRN" element={<ProtectedRoute allowedTypes={["admin"]}><CourseDetails /></ProtectedRoute>}/>
                <Route path="/admin/users/addstudent" element={<ProtectedRoute allowedTypes={["admin"]}><AddStudent /></ProtectedRoute>}/>
                <Route path="/admin/users/addstudentbatch" element={<ProtectedRoute allowedTypes={["admin"]}><AddStudentBatch /></ProtectedRoute>}/>
                <Route path="/admin/users/addfaculty" element={<ProtectedRoute allowedTypes={["admin"]}><AddFaculty /></ProtectedRoute>}/>
                <Route path="/admin/users/addfacultybatch" element={<ProtectedRoute allowedTypes={["admin"]}><AddFacultyBatch /></ProtectedRoute>}/>
                <Route path="/admin/users/edit/faculty/:employeeId" element={<EditFaculty />} />
                <Route path="/admin/users/edit/student/:employeeId" element={<EditStudent />} />






                <Route path="*" element={<NotFoundPage />} />

            </Routes>
        </Router>
    );
}

export default App;
