
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";
import Budgets from "./pages/Budgets";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

const App = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<><Navbar /><Login /></>} />
                    <Route path="/register" element={<><Navbar /><Register /></>} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/" element={<><Navbar /><Navigate to="/dashboard" replace /></>} />
                        <Route path="/dashboard" element={<><Navbar /><Dashboard /></>} />
                        <Route path="/transactions" element={<><Navbar /><Transactions /></>} />
                        <Route path="/add-transaction" element={<><Navbar /><AddTransaction /></>} />
                        <Route path="/budgets" element={<><Navbar /><Budgets /></>} />
                        <Route path="/profile" element={<><Navbar /><Profile /></>} />

                        <Route element={<AdminRoute />}>
                            <Route path="/admin" element={<><Navbar /><Admin /></>} />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;
