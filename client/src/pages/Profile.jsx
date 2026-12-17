import { useAuth } from "../context/AuthContext";
import React from 'react'

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="container py-5">
            <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: "550px" }}>
                <div className="card-body text-center p-5">
                    <div className="profile-avatar mx-auto mb-3">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <h3 className="fw-bold">{user?.name}</h3>
                    <p className="text-muted">{user?.email}</p>
                    <hr />
                    <div className="text-start">
                        <p><strong>Name:</strong> {user?.name}</p>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Account Role:</strong> {user?.role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
