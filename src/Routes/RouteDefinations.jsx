import React from 'react';
import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom';
import LoginForm from '../Components/loginPage';
import SignupForm from '../Components/registraionPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const RouteDefinations = () => {
    const isAuthenticated = () => {
        const token = localStorage.getItem('token');
        return token ? true : false;
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/register"
                    element={isAuthenticated() ? <Navigate to="/" /> : <><ToastContainer /><SignupForm /></>}
                />
                <Route
                    path="/"
                    element={isAuthenticated() ? <Navigate to="/" /> : <><ToastContainer /><LoginForm /></>}
                />
                <Route
                    path="/*"
                    element={<Navigate to="/" />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default RouteDefinations;
