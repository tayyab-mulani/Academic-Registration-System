import React, { useState } from "react";
import "./AddCourseBatch.css";
import { batchAddCourses } from "../../api";
import Navbar from "../Navbar"; // Function to handle the API call

const AddCourseBatch = () => {
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile && uploadedFile.type === "text/csv") {
            setFile(uploadedFile);
            setError("");
        } else {
            setError("Please upload a valid CSV file.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please upload a CSV file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        console.log("====uploaded file====");
        console.log(formData);

        try {
            const response = await batchAddCourses(formData); // API call to upload CSV
            if (response.success) {
                setSuccess("Courses added successfully.");
                setError("");
            } else {
                setError(response.message || "Error occurred while uploading courses.");
                setSuccess("");
            }
        } catch (err) {
            setError("An error occurred while processing the file.");
            setSuccess("");
        }
    };

    return (
        <>
            <Navbar />
        <div className="batch-upload-container">
            <h1>Batch Upload Courses</h1>
            <form onSubmit={handleSubmit} className="batch-upload-form">
                <div className="form-group">
                    <label htmlFor="csvFile">Upload CSV File</label>
                    <input
                        type="file"
                        id="csvFile"
                        accept=".csv"
                        onChange={handleFileChange}
                    />
                </div>
                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}
                <button type="submit" className="upload-button">
                    Upload
                </button>
            </form>
        </div>
            </>
    );
};

export default AddCourseBatch;
