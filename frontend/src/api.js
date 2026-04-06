import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const login = async (username, password) => {
    try {
        const response = await axios.post(`${API_URL}/users/login`, { "email": username, "password":password });
        const userData = response.data;
        if(userData==="") {
            return {success: false, message:"Invalid email or password."}
        }else {
            return {success: true, message: "Login successful.", ...userData};
        }

    } catch (error) {
        return {success: false, message:"Error in login request."}
    }
};


export const register = async (user) => {
    try {
        const response = await axios.post(`${API_URL}/users/register`, user);
        const userData = response.data;
        if (userData === "") {
            return {success: false, message: "Error in register request."};
        }
        if (userData.email && userData.email.includes("exists")) {
            return {success: false, message: "Email already exists."};
        }
        return {success: true, message: "Registration successful.", ...userData};
    } catch (error) {
        return {success: false, message: "Registration failed. Please try again."};
    }
}

export const logout = () => axios.post(`${API_URL}/users/logout`);

export const addCourse = async (course) => {
    const response = await axios.post(`${API_URL}/courses/add`, {...course});

    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data === "CRN already in use") {
            return {success: false, message:"CRN already in use."}
        }
        return {success: true, message: response.data};
    }else {
        return {success: false, message:"Error in add course request."}
    }
}

export const batchAddCourses = async (formData) => {
    const response = await axios.post(`${API_URL}/courses/batchadd`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const deleteCourse = async (CRN) => {
    const response = await axios.delete(`${API_URL}/courses/delete/${CRN}`);
    console.log(response);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }
    return response.data;
}

export const getAllCourses = async (sortBy = "CRN", order = "asc") => {
    try {
        const response = await axios.get(`${API_URL}/courses`, {
            params: { sortBy, order }, // 将排序字段和顺序作为参数传递
        });
        if (response.status === 200 && response.data.success) {
            return { success: true, courses: response.data.courses };
        } else {
            return { success: false, message: response.data.message || "Error fetching courses" };
        }
    } catch (error) {
        console.error("Error fetching courses:", error);
        return { success: false, message: "Error fetching courses" };
    }
};


export const getCourseByCRN = async (CRN) => {
    try {
        const response = await axios.get(`${API_URL}/courses/get/${CRN}`);
        return { success: true, message: "Success in getting course by CRN.", course:response.data };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const updateCourse = async (course) => {
    const response = await axios.put(`${API_URL}/courses/update`, course);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in getting all courses."};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const approveCourse = async (CRN, action) => {
    const response = await axios.put(`${API_URL}/courses/approve`, {CRN: CRN, action: action});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in getting all courses."};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const registerCourse = async (CRN, email) => {
    const response = await axios.post(`${API_URL}/courses/registercourse`, {CRN: CRN, email: email});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const dropCourse = async (CRN, email) => {
    const response = await axios.post(`${API_URL}/courses/dropcourse`, {CRN: CRN, email: email});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const getAllStudents = async () => {
    const response = await axios.get(`${API_URL}/users/allstudents`);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting all users.", students: response.data};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const getAllFaculties = async () => {
    const response = await axios.get(`${API_URL}/users/allfaculties`);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting all faculties.", faculties: response.data};
    }else {
        return {success: false, message:"Error in getting all faculties request."}
    }
}

export const getFacultyByEmployeeId = async (employeeId) => {
    const response = await axios.get(`${API_URL}/users/getfacultybyemployeeId`, {params: {employeeId: employeeId}});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting all Faculty By Employee ID.", faculties: response.data};
    }else {
        return {success: false, message:"Error in getting all faculties Employee ID request."}
    }
}

export const getStudentByStudentId = async (studentId) => {
    const response = await axios.get(`${API_URL}/users/getstudentbystudentId`, {params: {studentId: studentId}});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting Students By Student ID.", faculties: response.data};
    }else {
        return {success: false, message:"Error in getting Students By Student ID request."}
    }
}


export const getFaculty = async (email) => {
    const response = await axios.get(`${API_URL}/users/getfaculty`, {params: {email: email}});
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting faculty.", faculty: response.data};
    }else {
        return {success: false, message:"Error in in getting faculty."}
    }
}

export const updateFacultyByEmployeeId = async (updatedFaculty) => {
    const response = await axios.put(`${API_URL}/users/updatefacultybyemployeeId`, updatedFaculty);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in updating faculty.", faculty: response.data};
    }else {
        return {success: false, message:"Error in in updating faculty."}
    }
}

export const updateStudentByStudentId = async (updatedStudent) => {
    const response = await axios.put(`${API_URL}/users/updateStudentByStudentId`, updatedStudent);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in updating student.", faculty: response.data};
    }else {
        return {success: false, message:"Error in in updating student."}
    }
}

export const getStudent = async (email) => {
    const response = await axios.get(`${API_URL}/users/getstudent`, {params: {email: email}});
    console.log(response);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        return {success: true, message: "Success in getting student.", student: response.data};
    }else {
        return {success: false, message:"Error in in getting student."}
    }
}

export const addStudent = async (student) => {
    console.log(student);
    const response = await axios.post(`${API_URL}/users/addstudent`, student);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in getting all users."};
    }else {
        return {success: false, message:"Error in getting all users."}
    }
}

export const addStudentBatch = async (formData) => {
    const response = await axios.post(`${API_URL}/users/addstudentbatch`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in adding students."};
    }else {
        return {success: false, message:"Error in batch add student request."}
    }
}


export const addFaculty = async (faculty) => {
    const response = await axios.post(`${API_URL}/users/addfaculty`, faculty);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in getting all users."};
    }else {
        return {success: false, message:"Error in batch add course request."}
    }
}

export const addFacultyBatch = async (formData) => {
    const response = await axios.post(`${API_URL}/users/addfacultybatch`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: "Success in adding faculties."};
    }else {
        return {success: false, message:"Error in batch add faculty request."}
    }
}

export const deleteStudent = async (studentId) => {
    const response = await axios.delete(`${API_URL}/users/deletestudent/${studentId}`);
    console.log(response);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }
    return response.data;
}

export const deleteFaculty = async (employeeId) => {
    const response = await axios.delete(`${API_URL}/users/deletefaculty/${employeeId}`);
    console.log(response);
    if(response.status===200 || response.status===201 || response.status===202 || response.data !== "") {
        if (response.data.includes("Error")) {
            return {success: false, message:response.data}
        }
        return {success: true, message: response.data};
    }
    return response.data;
}

// ADDED CODE HERE
export const updatePassword = async (email, oldPassword, newPassword) => {
    try {
        const response = await axios.post(`${API_URL}/users/update-password`, {
            email,
            oldPassword,
            newPassword
        });
        return { success: true, message: response.data };
    } catch (error) {
        return { success: false, message: error.response.data };
    }

};
