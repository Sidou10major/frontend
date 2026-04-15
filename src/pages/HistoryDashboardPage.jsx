import React, { useState } from "react";
import SectionCard from "../components/SectionCard";
import JsonViewer from "../components/JsonViewer";
import TextInput from "../components/TextInput";
import { apiFetch } from "../services/api";
import { styles } from "../styles/ui";

export default function HistoryDashboardPage({ token, setFeedback }) {
  const [runs, setRuns] = useState(null);
  const [runId, setRunId] = useState("1");
  const [runDetails, setRunDetails] = useState(null);
  const [overview, setOverview] = useState(null);
  const [recentRuns, setRecentRuns] = useState(null);
  const [mostUsed, setMostUsed] = useState(null);

  async function loadProtected(path, setter, label) {
    try {
      const data = await apiFetch(path, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setter(data);
      setFeedback(label);
    } catch (err) {
      setFeedback(err.message);
    }
  }

  return (
    <SectionCard title="History & Dashboard" subtitle="Review saved runs and fetch dashboard statistics for the authenticated user.">
      <div style={styles.buttonRow}>
        <button style={{ ...styles.primaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={() => loadProtected("/history/runs", setRuns, "Loaded user runs.")}>Load My Runs</button>
        <button style={{ ...styles.secondaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={() => loadProtected("/dashboard/overview", setOverview, "Loaded overview stats.")}>Overview</button>
        <button style={{ ...styles.secondaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={() => loadProtected("/dashboard/recent-runs", setRecentRuns, "Loaded recent runs.")}>Recent Runs</button>
        <button style={{ ...styles.secondaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={() => loadProtected("/dashboard/most-used-decisions", setMostUsed, "Loaded most used decisions.")}>Most Used Decisions</button>
      </div>

      <div style={{ ...styles.grid2, marginTop: 16 }}>
        <TextInput label="Run ID" value={runId} onChange={(e) => setRunId(e.target.value)} />
        <div style={{ display: "flex", alignItems: "end" }}>
          <button style={{ ...styles.primaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={() => loadProtected(`/history/runs/${runId}`, setRunDetails, "Loaded run details.")}>Load Run Details</button>
        </div>
      </div>

      <div style={{ ...styles.resultGrid, marginTop: 16 }}>
        <JsonViewer title="My Runs" data={runs} />
        <JsonViewer title="Run Details" data={runDetails} />
        <JsonViewer title="Dashboard Overview" data={overview} />
        <JsonViewer title="Recent Runs" data={recentRuns} />
        <JsonViewer title="Most Used Decisions" data={mostUsed} />
      </div>
    </SectionCard>
  );
}