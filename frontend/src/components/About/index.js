import React from 'react';
import './About.css';
import Navbar from "../Navbar";

function About() {
    return (
        <div className="about-page">
            <Navbar />
            <div className="about-banner">
                <h1>About Us</h1>
                <p>Your gateway to seamless academic management.</p>
            </div>
            <div className="about-content">
                <section>
                    <h2>Our Mission</h2>
                    <p>
                        The Academic Registration System (ARS) is dedicated to simplifying course registration for students, faculty, and administrators.
                        Our mission is to deliver an efficient, user-friendly platform that automates tasks and enhances academic progress tracking.
                    </p>
                </section>
                <section>
                    <h2>Why Choose ARS?</h2>
                    <ul>
                        <li>Streamlined course registration process for students.</li>
                        <li>Effortless class management for faculty members.</li>
                        <li>Powerful tools for administrators to generate comprehensive reports.</li>
                        <li>Secure and scalable architecture designed for modern academic institutions.</li>
                    </ul>
                </section>
                <section>
                    <h2>Our Vision</h2>
                    <p>
                        We aim to revolutionize academic management by offering an all-in-one solution that adapts to the unique needs of educational institutions,
                        ensuring that every user enjoys a seamless experience.
                    </p>
                </section>
            </div>
        </div>
    );
}

export default About;
