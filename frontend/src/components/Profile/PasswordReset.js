import React, { useState } from "react";
import "./PasswordReset.css";
import Navbar from "../Navbar";
import { updatePassword } from "../../api";

const PasswordReset = () => {
    const [email, setEmail] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await updatePassword(email, oldPassword, newPassword);
        if (response.success) {
            setSuccess("Password has been updated successfully.");
        } else {
            setSuccess(response.message || "Error updating password.");
        }
    };

    return (
        <>
            <Navbar />
            <div className="reset-password-container">
                <h1>Reset Password</h1>
                <form onSubmit={handleSubmit} className="reset-password-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="oldPassword">Old Password</label>
                        <input
                            type="password"
                            id="oldPassword"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input
                            type="password"
                            id="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                    </div>
                    {success && <p className="success-message">{success}</p>}
                    <button type="submit" className="submit-button">
                        Update Password
                    </button>
                </form>
            </div>
        </>
    );
};

export default PasswordReset;