import React, { useState } from "react";
import "./AddFacultyBatch.css";
import Navbar from "../Navbar";
import { addFacultyBatch } from "../../api";

const AddFacultyBatch = () => {
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setError("Please select a file to upload.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await addFacultyBatch(formData);
            if (response.success) {
                setError("");
                setSuccess("Faculties imported successfully.");
            } else {
                setError(response.message || "An error occurred.");
                setSuccess("");
            }
        } catch (err) {
            setError("Failed to upload file.");
            setSuccess("");
        }
    };

    return (
        <>
            <Navbar />
            <div className="import-faculty-container">
                <h1>Import Faculties</h1>
                <form onSubmit={handleSubmit} className="import-faculty-form">
                    <div className="form-group">
                        <label htmlFor="file">Upload CSV File</label>
                        <input
                            type="file"
                            id="file"
                            accept=".csv"
                            onChange={handleFileChange}
                        />
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    {success && <p className="success-message">{success}</p>}
                    <button type="submit" className="submit-button">
                        Import Faculties
                    </button>
                </form>
            </div>
        </>
    );
};

export default AddFacultyBatch;
