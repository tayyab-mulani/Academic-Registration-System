import React from 'react';
import './Contact.css';
import Navbar from "../Navbar";

function Contact() {
    return (
        <div className="contact-page">
            <Navbar />
            <div className="contact-container">
                <h2>Contact Us</h2>
                <p>We’d love to hear from you! If you have any questions, suggestions, or concerns, feel free to reach out to us.</p>
                <div className="contact-details">
                    <p><strong>Email:</strong> support@academicregistration.com</p>
                    <p><strong>Phone:</strong> +1 (123) 456-7890</p>
                    <p><strong>Address:</strong> 123 Academic Lane, Education City, EC 56789</p>
                </div>
            </div>
        </div>
    );
}

export default Contact;
