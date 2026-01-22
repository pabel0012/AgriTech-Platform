import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    console.log('🔐 ProtectedRoute Check:');
    console.log('- Token present:', !!token);
    console.log('- User string:', userString);
    console.log('- Parsed user:', user);
    console.log('- Allowed roles:', allowedRoles);
    if (user) console.log('- User role:', user.role);
    if (user && allowedRoles) console.log('- Has permission:', allowedRoles.includes(user.role));

    if (!token || !user) {
        // Not logged in
        console.log('❌ No token or user - redirecting to login');
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Logged in but not authorized for this route
        console.log('❌ User role not allowed - redirecting to home');
        return <Navigate to="/" replace />; // Redirect to home page or a "not authorized" page
    }

    // Logged in and authorized
    console.log('✅ Access granted');
    return <Outlet />;
};

export default ProtectedRoute;
