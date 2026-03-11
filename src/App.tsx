import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthenticationStatus } from "@nhost/react";
import LoginPage from "./LoginPage";
import Dashboard from "./Dashboard";

export default function App() {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();

  // while nhost checks auth status, show loading
  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <Routes>
      {/* If logged in → go dashboard, else → login */}
      <Route
        path="/"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
        }
      />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />
        }
      />
    </Routes>
  );
}
