import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedTypes }) => {
    const token = localStorage.getItem("token"); // Stored on login
    const userType = localStorage.getItem("userType"); // Stored on login

    if (!token || !allowedTypes.includes(userType)) {
        if(userType === 'admin'){
            return <Navigate to="/admin/dashboard" />;
        }
        if(userType === 'faculty'){
            return <Navigate to="/faculty/dashboard" />;
        }
        if(userType === 'student'){
            return <Navigate to="/student/dashboard" />;
        }

        return <Navigate to="/" />;
    }

    return children;
};

export default ProtectedRoute;
