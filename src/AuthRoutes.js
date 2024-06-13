import React from 'react';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import UpdateUser from './components/auth/UpdateUser';
import Verify from './components/auth/Verify';
import {Routes, Route } from 'react-router-dom';
import CheckMobile from './components/auth/CheckMobile'
import ChangePassword from './components/auth/ChangePassword';

function AuthRoutes(props) {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/remember-password" element={<CheckMobile />} />
            <Route path="/change-password/:userId" element={<ChangePassword />} />
            <Route path="/update_user/:userId" element={<UpdateUser />} />
            {/* Add any other authentication routes */}
        </Routes>
    );
}

export default AuthRoutes;