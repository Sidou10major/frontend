import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import MetricCard from "./components/MetricCard";

import AuthPage from "./pages/AuthPage";
import StartupProfilesPage from "./pages/StartupProfilesPage";
import PredictionsPage from "./pages/PredictionsPage";
import SimulationPage from "./pages/SimulationPage";
import HistoryDashboardPage from "./pages/HistoryDashboardPage";

import { API_BASE } from "./services/api";

export default function App() {
  const [active, setActive] = useState("auth");
  const [token, setToken] = useState(() => localStorage.getItem("startup_token") || "");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("startup_user") || "null");
    } catch {
      return null;
    }
  });

  const [message, setMessage] = useState("Ready to start 🚀");
  const [messageType, setMessageType] = useState("info");

  useEffect(() => {
    localStorage.setItem("startup_token", token || "");
  }, [token]);

  useEffect(() => {
    localStorage.setItem("startup_user", JSON.stringify(user || null));
  }, [user]);

  const messageClass = useMemo(() => {
    if (messageType === "error") return "status-banner status-banner--error";
    if (messageType === "success") return "status-banner status-banner--success";
    return "status-banner status-banner--info";
  }, [messageType]);

  return (
    <div className="app-shell">
      <div className="app-container">

        {/* HEADER */}
        <div className="hero">
          <div>
            <div className="hero__badge">Algeria Venture UI</div>
            <h1 className="hero__title">Startup Simulation Platform</h1>
            <p className="hero__text">
              Predict startup failure, simulate decisions, and analyze outcomes.
            </p>

            <div className="hero__meta">
              <div className="hero__meta-pill">API: {API_BASE}</div>
              <div className="hero__meta-pill">
                {user ? user.full_name : "Guest"}
              </div>
            </div>
          </div>

          <div className="hero__metrics">
            <MetricCard label="Pages" value="5" />
            <MetricCard label="Mode" value={user ? "Auth" : "Guest"} />
            <MetricCard label="Stack" value="React" />
            <MetricCard label="Backend" value="FastAPI" />
          </div>
        </div>

        <div className="app-layout">
          <Sidebar active={active} setActive={setActive} user={user} />

          <main className="main-area">
            <div className={messageClass}>{message}</div>

            {active === "auth" && (
              <AuthPage {...{ token, setToken, user, setUser, setMessage, setMessageType }} />
            )}

            {active === "profiles" && (
              <StartupProfilesPage {...{ token, setMessage, setMessageType }} />
            )}

            {active === "predict" && (
              <PredictionsPage {...{ setMessage, setMessageType }} />
            )}

            {active === "simulate" && (
              <SimulationPage {...{ token, setMessage, setMessageType }} />
            )}

            {active === "history" && (
              <HistoryDashboardPage {...{ token, setMessage, setMessageType }} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}