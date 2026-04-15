import React, { useMemo, useState } from "react";
import AuthPage from "./pages/AuthPage";
import StartupProfilesPage from "./pages/StartupProfilesPage";
import PredictionsPage from "./pages/PredictionsPage";
import SimulationPage from "./pages/SimulationPage";
import HistoryDashboardPage from "./pages/HistoryDashboardPage";
import { API_BASE } from "./services/api";
import { styles } from "./styles/ui";

export default function App() {
  const [activePage, setActivePage] = useState("auth");
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [feedback, setFeedback] = useState("Ready. Start with authentication, then move through profiles, predictions, simulation, and dashboard.");

  const pages = [
    { key: "auth", label: "Authentication" },
    { key: "profiles", label: "Startup Profiles" },
    { key: "predict", label: "Predictions" },
    { key: "simulate", label: "Simulation" },
    { key: "history", label: "History & Dashboard" },
  ];

  const statusText = useMemo(() => (user ? `Logged in as ${user.full_name}` : "Not authenticated"), [user]);

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Startup Failure Simulation Platform</h1>
          <p style={styles.subtitle}>
            Vite + React frontend integrated with your FastAPI backend using fetch. The user provides the startup initial state through forms before prediction or simulation.
          </p>
          <div style={styles.topBar}>
            <div style={styles.badge}>API: {API_BASE}</div>
            <div style={styles.badge}>{statusText}</div>
          </div>
        </header>

        <div style={styles.layout}>
          <aside style={styles.sidebar}>
            <div style={styles.sidebarTitle}>Navigation</div>
            {pages.map((page) => (
              <button key={page.key} style={styles.navButton(activePage === page.key)} onClick={() => setActivePage(page.key)}>
                {page.label}
              </button>
            ))}
          </aside>

          <main style={styles.main}>
            <div style={feedback.toLowerCase().includes("error") || feedback.toLowerCase().includes("invalid") ? styles.warningBox : styles.infoBox}>
              {feedback}
            </div>

            {activePage === "auth" && <AuthPage token={token} setToken={setToken} user={user} setUser={setUser} setFeedback={setFeedback} />}
            {activePage === "profiles" && <StartupProfilesPage token={token} setFeedback={setFeedback} />}
            {activePage === "predict" && <PredictionsPage setFeedback={setFeedback} />}
            {activePage === "simulate" && <SimulationPage token={token} setFeedback={setFeedback} />}
            {activePage === "history" && <HistoryDashboardPage token={token} setFeedback={setFeedback} />}
          </main>
        </div>
      </div>
    </div>
  );
}