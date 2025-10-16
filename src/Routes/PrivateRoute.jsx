import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContex/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { cuser, loading } = use(AuthContext)
    const location = useLocation();
    console.log(location)

    if (loading) {
        return <span className="loading loading-dots loading-xl"></span>
    }

    if (!cuser) {
        return <Navigate state={location?.pathname} to='/login'></Navigate>
    }
    return children;
};

export default PrivateRoute;