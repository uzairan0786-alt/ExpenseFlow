import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from "react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom px-3 py-3">
            <Link className="navbar-brand fw-bold text-primary fs-4" to={user ? "/dashboard" : "/login"}>
                <i className="bi bi-wallet2 me-2"></i>
                ExpenseFlow
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarMenu"
                aria-controls="navbarMenu"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarMenu">
                <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                    {user ? (
                        <>
                            <Link className="nav-link" to="/dashboard">Dashboard</Link>
                            <Link className="nav-link" to="/transactions">Transactions</Link>
                            <Link className="nav-link" to="/budgets">Budgets</Link>
                            <Link className="nav-link" to="/profile">Profile</Link>
                            <span className="nav-link fw-semibold">{user.name}</span>
                            <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="nav-link" to="/login">Login</Link>
                            <Link className="btn btn-primary btn-sm" to="/register">Get Started</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
