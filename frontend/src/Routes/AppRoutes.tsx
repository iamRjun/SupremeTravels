// src/routes/AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* We'll add more routes later */}
      <Route path="/login" element={<div>Login Page - Coming Soon</div>} />
      <Route
        path="/register"
        element={<div>Register Page - Coming Soon</div>}
      />
    </Routes>
  );
};

export default AppRoutes;
