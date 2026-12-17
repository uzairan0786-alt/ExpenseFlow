import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../services/api";

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [search, setSearch] = useState("");
    const [type, setType] = useState("all");
    const [error, setError] = useState("");
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        type: "expense",
        category: "",
        date: "",
        description: ""
    });

    const getTransactions = async () => {
        try {
            const data = await request("/transactions");
            setTransactions(data);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        getTransactions();
    }, []);

    const handleEdit = (item) => {
        setEditingTransaction(item);

        setFormData({
            title: item.title || "",
            amount: item.amount ?? "",
            type: item.type || "expense",
            category: item.category || "",
            date: item.date ? new Date(item.date).toISOString().slice(0, 10) : "",
            description: item.description || ""
        });

        setError("");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!formData.title.trim() || Number(formData.amount) <= 0) {
            setError("Please enter a valid title and amount.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await request(`/transactions/${editingTransaction._id}`, {
                method: "PUT",
                body: JSON.stringify({
                    ...formData,
                    title: formData.title.trim(),
                    amount: Number(formData.amount),
                    category: formData.category.trim()
                })
            });

            setEditingTransaction(null);
            await getTransactions();

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this transaction?")) {
            return;
        }

        try {
            await request(`/transactions/${id}`, {
                method: "DELETE"
            });

            setTransactions(prev =>
                prev.filter(item => item._id !== id)
            );

            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    const filteredTransactions = transactions.filter(item => {
        const title = (item.title || "").toLowerCase();
        const category = (item.category || "").toLowerCase();

        const matchesSearch =
            title.includes(search.toLowerCase()) ||
            category.includes(search.toLowerCase());

        const matchesType =
            type === "all" || item.type === type;

        return matchesSearch && matchesType;
    });

    return (
        <div className="container-fluid px-md-4 py-4">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <h2 className="fw-bold">Transactions</h2>
                    <p className="text-muted mb-0">
                        Manage your income and expenses.
                    </p>
                </div>

                <Link to="/add-transaction" className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Transaction
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="card border-0 shadow-sm">
                <div className="card-body">

                    <div className="row g-3 mb-4">

                        <div className="col-md-8">
                            <input
                                className="form-control"
                                placeholder="Search by title or category..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="col-md-4">
                            <select
                                className="form-select"
                                value={type}
                                onChange={e => setType(e.target.value)}
                            >
                                <option value="all">All Transactions</option>
                                <option value="income">Income</option>
                                <option value="expense">Expenses</option>
                            </select>
                        </div>

                    </div>

                    <div className="table-responsive">
                        <table className="table align-middle">

                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Type</th>
                                    <th>Amount</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredTransactions.map(item => (
                                    <tr key={item._id}>

                                        <td className="fw-semibold">
                                            {item.title}
                                        </td>

                                        <td>
                                            {item.category}
                                        </td>

                                        <td>
                                            {new Date(item.date).toLocaleDateString("en-IN")}
                                        </td>

                                        <td>
                                            <span className={`badge ${item.type === "income" ? "bg-success" : "bg-danger"}`}>
                                                {item.type}
                                            </span>
                                        </td>

                                        <td className="fw-bold">
                                            ₹{Number(item.amount).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <div className="d-flex gap-2">

                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit transaction"
                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </button>

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(item._id)}
                                                    title="Delete transaction"
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {filteredTransactions.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-4 text-muted"
                                        >
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>

                </div>
            </div>

            {editingTransaction && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ background: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <form onSubmit={handleUpdate}>

                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Transaction
                                    </h5>

                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setEditingTransaction(null)}
                                        disabled={saving}
                                    />
                                </div>

                                <div className="modal-body">

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Title
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.title}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    title: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Amount
                                        </label>

                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            className="form-control"
                                            value={formData.amount}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    amount: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Type
                                        </label>

                                        <select
                                            className="form-select"
                                            value={formData.type}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    type: e.target.value
                                                })
                                            }
                                        >
                                            <option value="income">
                                                Income
                                            </option>

                                            <option value="expense">
                                                Expense
                                            </option>
                                        </select>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Category
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            value={formData.category}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    category: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Date
                                        </label>

                                        <input
                                            type="date"
                                            className="form-control"
                                            value={formData.date}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    date: e.target.value
                                                })
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Description
                                        </label>

                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            value={formData.description}
                                            onChange={e =>
                                                setFormData({
                                                    ...formData,
                                                    description: e.target.value
                                                })
                                            }
                                        />
                                    </div>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setEditingTransaction(null)}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={saving}
                                    >
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Transactions;
