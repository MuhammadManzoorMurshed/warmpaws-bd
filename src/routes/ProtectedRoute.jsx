import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/loading/Loading';

const ProtectedRoute = ({ children }) => {
    const location = useLocation();
    const { user, loading } = useAuth();

    console.log("ProtectedRoute Location:", location);
    console.log("ProtectedRoute User:", user);
    console.log("ProtectedRoute Loading:", loading);

    if(loading) {
        return <Loading />;
    }

    if(!user) {
        return (
            <Navigate
                to={'/authentication/login'}
                state={{ prevPath: location.pathname }}
                replace
            />
        );
    }

    return children;
};

export default ProtectedRoute;