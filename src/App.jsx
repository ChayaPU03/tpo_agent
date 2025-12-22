import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { SnackbarProvider } from "./providers/SnackbarContext";
import ProtectedRoute from "./utils/ProtectedRoute";
import Dashboard from "./components/dashboard"
import Login from "./components/login";
import AgenticWorkflow from "./components/AgenticWorkFlow";
function App({ name }) {
  return (
    <SnackbarProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login name={name} />} />
          <Route
            path="/dashboard"
            element={
              // <ProtectedRoute>
                <Dashboard name="" />
              // </ProtectedRoute>
            }
          />
          <Route path="/chatbot" element={<AgenticWorkflow/>}/>
          <Route path="*" element={<h1>Not Found</h1>} />
        </Routes>
      </Router>
    </SnackbarProvider>
  );
}

export default App;
