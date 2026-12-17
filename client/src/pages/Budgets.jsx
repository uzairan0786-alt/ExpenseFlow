import { useEffect, useState } from "react";
import { request } from "../services/api";
import React from 'react'

const Budgets = () => {
    const now = new Date();
    const [budgets, setBudgets] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [formData, setFormData] = useState({
        category: "Food",
        limit: "",
        month: now.getMonth() + 1,
        year: now.getFullYear()
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const getData = async () => {
        try {
            const [budgetData, transactionData] = await Promise.all([
                request("/budgets"),
                request("/transactions")
            ]);
            setBudgets(budgetData);
            setTransactions(transactionData);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            await request("/budgets", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    limit: Number(formData.limit),
                    month: Number(formData.month),
                    year: Number(formData.year)
                })
            });
            setSuccess("Budget created successfully!");
            setFormData({ ...formData, limit: "" });
            await getData();
        } catch (error) {
            setError(error.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await request(`/budgets/${id}`, { method: "DELETE" });
            setBudgets(prev => prev.filter(item => item._id !== id));
        } catch (error) {
            setError(error.message);
        }
    };

    const getSpent = (budget) => transactions
        .filter(item =>
            item.type === "expense" &&
            item.category === budget.category &&
            new Date(item.date).getMonth() + 1 === budget.month &&
            new Date(item.date).getFullYear() === budget.year
        )
        .reduce((total, item) => total + item.amount, 0);

    return (
        <div className="container-fluid px-md-4 py-4">
            <h2 className="fw-bold">Budget Management</h2>
            <p className="text-muted">Plan your monthly spending.</p>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                    <h5 className="fw-bold mb-3">Create New Budget</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-3">
                                <label className="form-label">Category</label>
                                <select className="form-select" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    {["Food", "Travel", "Shopping", "Education", "Entertainment", "Bills", "Health", "Other"].map(item => <option key={item}>{item}</option>)}
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Budget Limit (₹)</label>
                                <input type="number" min="0.01" step="0.01" className="form-control" value={formData.limit} onChange={e => setFormData({ ...formData, limit: e.target.value })} required />
                            </div>
                            <div className="col-md-2">
                                <label className="form-label">Month</label>
                                <select className="form-select" value={formData.month} onChange={e => setFormData({ ...formData, month: Number(e.target.value) })}>
                                    {Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{new Date(2000, i).toLocaleString("en", { month: "long" })}</option>)}
                                </select>
                            </div>
                            <div className="col-md-2">
                                <label className="form-label">Year</label>
                                <input type="number" min="2000" max="2100" className="form-control" value={formData.year} onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} required />
                            </div>
                            <div className="col-md-2 d-flex align-items-end">
                                <button className="btn btn-primary w-100">Add Budget</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <div className="row g-3">
                {budgets.map(budget => {
                    const spent = getSpent(budget);
                    const percentage = (spent / budget.limit) * 100;
                    const progress = Math.min(percentage, 100);

                    return (
                        <div className="col-12 col-md-6 col-xl-4" key={budget._id}>
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between">
                                        <h5 className="fw-bold">{budget.category}</h5>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(budget._id)}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </div>
                                    <p className="text-muted">
                                        {new Date(budget.year, budget.month - 1).toLocaleString("en", { month: "long", year: "numeric" })}
                                    </p>
                                    <h4 className="fw-bold">₹{spent.toLocaleString("en-IN")}</h4>
                                    <p className="text-muted">of ₹{budget.limit.toLocaleString("en-IN")}</p>
                                    <div className="progress mb-2" style={{ height: "9px" }}>
                                        <div className={`progress-bar ${percentage >= 100 ? "bg-danger" : percentage >= 80 ? "bg-warning" : "bg-success"}`} style={{ width: `${progress}%` }}></div>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <small className={percentage >= 100 ? "text-danger" : "text-muted"}>{percentage.toFixed(1)}% used</small>
                                        <small className="text-muted">₹{Math.max(0, budget.limit - spent).toLocaleString("en-IN")} left</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {budgets.length === 0 && <div className="col-12 text-center text-muted py-5">No budgets created yet.</div>}
            </div>
        </div>
    );
};

export default Budgets;
