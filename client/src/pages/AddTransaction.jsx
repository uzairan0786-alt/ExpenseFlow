import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { request } from "../services/api";
import React from "react";
const AddTransaction = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        type: "expense",
        category: "Food",
        date: new Date().toISOString().slice(0, 10),
        description: ""
    });
    const [error, setError] = useState("");

    const categories = [
        "Food", "Travel", "Shopping", "Education", "Salary",
        "Entertainment", "Bills", "Health", "Other"
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await request("/transactions", {
                method: "POST",
                body: JSON.stringify({ ...formData, amount: Number(formData.amount) })
            });
            navigate("/transactions");
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="container py-4">
            <div className="card border-0 shadow-sm mx-auto transaction-form">
                <div className="card-body p-4">
                    <h3 className="fw-bold mb-2">Add Transaction</h3>
                    <p className="text-muted">Record your income or expenses.</p>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Transaction Title</label>
                            <input className="form-control" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Monthly salary" required />
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Amount (₹)</label>
                                <input className="form-control" type="number" name="amount" min="0.01" step="0.01" value={formData.amount} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Transaction Type</label>
                                <select className="form-select" name="type" value={formData.type} onChange={handleChange}>
                                    <option value="income">Income</option>
                                    <option value="expense">Expense</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select className="form-select" name="category" value={formData.category} onChange={handleChange}>
                                {categories.map(category => <option key={category} value={category}>{category}</option>)}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Date</label>
                            <input type="date" className="form-control" name="date" value={formData.date} onChange={handleChange} required />
                        </div>
                        <div className="mb-4">
                            <label className="form-label">Description</label>
                            <textarea className="form-control" rows="3" name="description" value={formData.description} onChange={handleChange} placeholder="Optional description"></textarea>
                        </div>
                        <button className="btn btn-primary w-100">Save Transaction</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddTransaction;
