import React from 'react';
import './Home.css';
import Navbar from "../Navbar";

function Home() {
    return (
        <div className="home-container">
            <Navbar />
            <header className="main-banner">
                <h2>Welcome to the Academic Registration System</h2>
                <p>
                    Simplify your course registration process and manage your academic progress with ease.
                </p>
                <a href="/login">
                    <button className="cta-button">Login</button>
                </a>
                <a href="/register">
                    <button className="cta2-button">SignUp</button>
                </a>
            </header>
        </div>

    );
}

export default Home;
