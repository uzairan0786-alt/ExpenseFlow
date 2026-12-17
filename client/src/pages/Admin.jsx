
import { useEffect, useState } from "react";
import { request } from "../services/api";

function Admin() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {
        try {
            const result = await request("/admin/dashboard");
            setData(result);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    const deleteTransaction = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmDelete) return;

        try {
            await request(`/admin/transactions/${id}`, {
                method: "DELETE"
            });

            loadDashboard();
        } catch (error) {
            alert(error.message);
        }
    };

    if (loading) {
        return <div className="container mt-5">Loading admin dashboard...</div>;
    }

    if (error) {
        return <div className="container mt-5 alert alert-danger">{error}</div>;
    }

    if (!data) return null;

    return (
        <div className="container py-4">
            <h2 className="fw-bold mb-4">Admin Dashboard</h2>

            <div className="row g-3 mb-4">
                <div className="col-md-3">
                    <div className="card shadow-sm p-3">
                        <h6>Total Users</h6>
                        <h3>{data.stats.totalUsers}</h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3">
                        <h6>Total Transactions</h6>
                        <h3>{data.stats.totalTransactions}</h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3">
                        <h6>Total Income</h6>
                        <h3 className="text-success">
                            ₹{data.stats.totalIncome.toLocaleString("en-IN")}
                        </h3>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow-sm p-3">
                        <h6>Total Expenses</h6>
                        <h3 className="text-danger">
                            ₹{data.stats.totalExpense.toLocaleString("en-IN")}
                        </h3>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-white">
                    <h5 className="mb-0">Registered Users</h5>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.users.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className="badge bg-primary">
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="card shadow-sm">
                <div className="card-header bg-white">
                    <h5 className="mb-0">All Transactions</h5>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>User</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.transactions.map((transaction) => (
                                <tr key={transaction._id}>
                                    <td>{transaction.title}</td>
                                    <td>{transaction.user?.email || "Unknown"}</td>
                                    <td>{transaction.type}</td>
                                    <td>₹{transaction.amount}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => deleteTransaction(transaction._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {data.transactions.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center">
                                        No transactions found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Admin;
