// components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  //const token = localStorage.getItem('token');
  const status = localStorage.getItem("status") === "success";
//  console.log("login page", status, typeof status, !status)

  if (!status) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
