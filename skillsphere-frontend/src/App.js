import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Skills from "./pages/Skills";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";

import Requests from "./components/Requests";
import AcceptedSessions from "./components/AcceptedSessions";
import Review from "./components/Review";

import "./styles.css";

function App() {
  const [userId, setUserId] = useState(null);

  // 🔥 Always get latest userId
  useEffect(() => {
    const id = localStorage.getItem("userId");
    console.log("App userId:", id);
    setUserId(id);
  }, []);

  return (
    <Router>
      <Routes>

        {/* 🔐 Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* 📊 Main App Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/profile" element={<Profile />} />

        {/* 🔥 SkillSphere Core */}
        <Route
          path="/requests"
          element={<Requests userId={userId} />}
        />

        <Route
          path="/sessions"
          element={<AcceptedSessions userId={userId} />}
        />

        {/* ⭐ Review */}
        <Route path="/review/:id" element={<Review />} />

      </Routes>
    </Router>
  );
}

export default App;