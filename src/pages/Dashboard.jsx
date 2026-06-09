import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NotePage from './NotePage';

const Dashboard = () => {
    const navigate = useNavigate();
    
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div>
            <h1>Welcome to the Dashboard</h1>
            <NotePage />
        </div>
    );
};

export default Dashboard;