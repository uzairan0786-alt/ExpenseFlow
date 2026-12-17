import { useEffect, useState } from "react";
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from "recharts";
import { Link } from "react-router-dom";
import { request } from "../services/api";
import React from 'react'

const money = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
}).format(amount || 0);

const Dashboard = () => {
    const [data, setData] = useState({
        income: 0,
        expense: 0,
        balance: 0,
        categories: [],
        recentTransactions: []
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const colors = ["#6366f1", "#06b6d4", "#f59e0b", "#ec4899", "#10b981", "#8b5cf6"];

    useEffect(() => {
        const getDashboard = async () => {
            try {
                const result = await request("/dashboard");
                setData(result);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        getDashboard();
    }, []);

    if (loading) return <div className="text-center mt-5">Loading dashboard...</div>;
    if (error) return <div className="alert alert-danger m-4">{error}</div>;

    const chartData = [
        { name: "Income", amount: data.income },
        { name: "Expenses", amount: data.expense }
    ];

    return (
        <div className="container-fluid py-4 px-md-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h2 className="fw-bold mb-1">Dashboard</h2>
                    <p className="text-muted mb-0">Here's your financial overview for this month.</p>
                </div>
                <Link to="/add-transaction" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>Add Transaction
                </Link>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-12 col-sm-6 col-xl-4">
                    <div className="card summary-card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted">Total Income</p>
                            <h3 className="text-success fw-bold">{money(data.income)}</h3>
                            <i className="bi bi-arrow-down-circle text-success fs-3"></i>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-sm-6 col-xl-4">
                    <div className="card summary-card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted">Total Expenses</p>
                            <h3 className="text-danger fw-bold">{money(data.expense)}</h3>
                            <i className="bi bi-arrow-up-circle text-danger fs-3"></i>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-sm-6 col-xl-4">
                    <div className="card summary-card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted">Current Balance</p>
                            <h3 className="text-primary fw-bold">{money(data.balance)}</h3>
                            <i className="bi bi-wallet2 text-primary fs-3"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-12 col-lg-7">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="fw-bold mb-4">Income vs Expenses</h5>
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={chartData}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => money(value)} />
                                    <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="#c7d2fe" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="fw-bold mb-4">Expense Categories</h5>
                            {data.categories.length > 0 ? (
                                <>
                                    <ResponsiveContainer width="100%" height={220}>
                                        <PieChart>
                                            <Pie data={data.categories} dataKey="amount" nameKey="category" innerRadius={55} outerRadius={85} paddingAngle={4}>
                                                {data.categories.map((item, index) => (
                                                    <Cell key={item.category} fill={colors[index % colors.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip formatter={(value) => money(value)} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    {data.categories.map((item, index) => (
                                        <div key={item.category} className="d-flex justify-content-between mb-2">
                                            <span><span className="legend-dot" style={{ backgroundColor: colors[index % colors.length] }}></span>{item.category}</span>
                                            <strong>{money(item.amount)}</strong>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <p className="text-muted text-center py-5">No expense data available.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="fw-bold mb-0">Recent Transactions</h5>
                        <Link to="/transactions" className="text-decoration-none">View All</Link>
                    </div>
                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead>
                                <tr><th>Title</th><th>Category</th><th>Date</th><th>Type</th><th>Amount</th></tr>
                            </thead>
                            <tbody>
                                {data.recentTransactions.map(item => (
                                    <tr key={item._id}>
                                        <td className="fw-semibold">{item.title}</td>
                                        <td>{item.category}</td>
                                        <td>{new Date(item.date).toLocaleDateString("en-IN")}</td>
                                        <td>
                                            <span className={`badge ${item.type === "income" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                                                {item.type}
                                            </span>
                                        </td>
                                        <td className={item.type === "income" ? "text-success fw-bold" : "text-danger fw-bold"}>
                                            {item.type === "income" ? "+" : "-"}{money(item.amount)}
                                        </td>
                                    </tr>
                                ))}
                                {data.recentTransactions.length === 0 && (
                                    <tr><td colSpan="5" className="text-center text-muted">No transactions yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
