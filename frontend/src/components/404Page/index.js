import React from "react";
import { useNavigate } from "react-router-dom";
import "./404Page.css";
import Navbar from "../Navbar";

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Navbar />
            <div className="not-found-container">

                <h1 className="error-code">404</h1>
                <h2 className="error-message">Page Not Found</h2>
                <p className="error-description">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <button className="home-button" onClick={() => navigate("/")}>
                    Go to Home
                </button>
            </div>
        </>
    );
};

export default NotFoundPage;
