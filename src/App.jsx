import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./components/pages/Login";
import DashboardLayout from "./components/layouts.jsx/DashboardLayout";
import Dashboard from "./components/pages/Dashboard";
import TeamDashboard from "./components/pages/TeamDashboard";
import UserManagement from "./components/pages/UserManagement";
import ContactManagement from "./components/pages/ContactManagement";
import TeamPerformance from "./components/pages/TeamPerformance";
import TeamManagement from "./components/pages/TeamManagement";
import QueueManagement from "./components/pages/QueueManagement";
import CallManagement from "./components/pages/CallManagement";
import ManageTeam from "./components/pages/ManageTeam";
import LicenceManagement from "./components/pages/LicenceManagement";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = window.document.documentElement;
    const storedTheme = localStorage.getItem("theme") || "light";
    if (storedTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    setTheme(storedTheme);
  }, []);

  // Update theme when state changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-[#111124] transition-colors duration-300">
        <Routes>
          {/* Public Route */}
          <Route
            path="/login"
            element={<Login toggleTheme={handleToggleTheme} theme={theme} />}
          />

          {/* Protected Dashboard Layout (Nested Routes) */}
          <Route
            path="/dashboard"
            element={<DashboardLayout toggleTheme={handleToggleTheme} />}
          >
            <Route index element={<Dashboard />} />
            <Route path="team-dashboard" element={<TeamDashboard />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="contact-management" element={<ContactManagement />} />
            <Route path="manage-teams" element={<ManageTeam />} />
            <Route path="team-performance" element={<TeamPerformance />} />
            <Route path="queue-management" element={<QueueManagement />} />
            <Route path="call-management" element={<CallManagement />} />
            <Route path="licence-management" element={<LicenceManagement />} />
          </Route>

          {/* Redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
