import { createContext, useContext, useEffect, useState } from "react";
import { request } from "../services/api";
import React from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const getUser = async () => {
        try {
            const data = await request("/auth/me");
            setUser(data.user);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUser();
    }, []);

    const register = async (formData) => {
        const data = await request("/auth/register", {
            method: "POST",
            body: JSON.stringify(formData)
        });
        setUser(data.user);
        return data;
    };

    const login = async (formData) => {
        const data = await request("/auth/login", {
            method: "POST",
            body: JSON.stringify(formData)
        });
        setUser(data.user);
        return data;
    };

    const logout = async () => {
        await request("/auth/logout", { method: "POST" });
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
