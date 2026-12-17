import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from 'react'

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await register(formData);
            navigate("/dashboard");
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="auth-page">
            <div className="card auth-card shadow border-0">
                <div className="card-body p-4 p-md-5">
                    <h2 className="fw-bold text-center">Create Account</h2>
                    <p className="text-muted text-center">Start managing your money with ExpenseFlow</p>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input type="text" name="name" className="form-control" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="email" name="email" className="form-control" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="mb-4">
                            <label className="form-label">Password</label>
                            <input type="password" name="password" className="form-control" placeholder="Minimum 6 characters" value={formData.password} onChange={handleChange} minLength="6" required />
                        </div>
                        <button className="btn btn-primary w-100 py-2">Create Account</button>
                    </form>
                    <p className="text-center mt-4 mb-0">Already registered? <Link to="/login">Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
