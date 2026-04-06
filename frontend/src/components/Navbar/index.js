import { AppBar, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { Logout } from "../Logout";
import React, { useEffect, useState } from "react";
import './Navbar.css';

function Navbar() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [role, setRole] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsAuthenticated(!!token);

        const userType = localStorage.getItem("userType");
        setRole(userType);
    }, [role]);

    return (
        <AppBar position="static" className="navbar">
            <Toolbar className="navbar">
                <Typography variant="h5" component="div" className="logo">
                    Academic Registration System
                </Typography>

                <div className="nav-links">
                    {isAuthenticated ? (
                        <>
                            {role === 'admin' && (
                                <>
                                    <NavLink
                                        to="/admin/dashboard"
                                        className={({ isActive }) => isActive ? "active-link" : ""}
                                    >
                                        Dashboard
                                    </NavLink>
                                    <NavLink
                                        to="/admin/users"
                                        className={({ isActive }) => isActive ? "active-link" : ""}
                                    >
                                        Users
                                    </NavLink>
                                    <NavLink
                                        to="/admin/courses"
                                        className={({ isActive }) => isActive ? "active-link" : ""}
                                    >
                                        Courses
                                    </NavLink>

                                </>
                            )}
                            <div className="logout-button">
                                <button
                                    onClick={() => {
                                        Logout();
                                        setIsAuthenticated(false);
                                    }}
                                >
                                    LOGOUT
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive ? "active-link" : ""
                                }
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    isActive ? "active-link" : ""
                                }
                            >
                                About
                            </NavLink>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    isActive ? "active-link" : ""
                                }
                            >
                                Contact
                            </NavLink>
                            <div className="login-button">
                                <button>Login</button>
                            </div>
                        </>
                    )}
                </div>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
