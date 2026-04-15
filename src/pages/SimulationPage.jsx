import React, { useEffect, useState } from "react";
import SectionCard from "../components/SectionCard";
import JsonViewer from "../components/JsonViewer";
import TextInput from "../components/TextInput";
import NumberInput from "../components/NumberInput";
import { apiFetch } from "../services/api";
import { initialStartup } from "../data/initialStartup";
import { styles } from "../styles/ui";

export default function SimulationPage({ token, setFeedback }) {
  const [state, setState] = useState(initialStartup);
  const [decision, setDecision] = useState("improve_product");
  const [allowedDecisions, setAllowedDecisions] = useState([]);
  const [singleStepResult, setSingleStepResult] = useState(null);
  const [runResult, setRunResult] = useState(null);
  const [runName, setRunName] = useState("Run 1 - recovery strategy");
  const [decisionsText, setDecisionsText] = useState("improve_product,seek_investment,hire_team");

  async function loadDecisions() {
    try {
      const data = await apiFetch("/simulate/decisions");
      setAllowedDecisions(data.decisions || []);
      if (data.decisions?.length) setDecision(data.decisions[0].key);
      setFeedback("Allowed decisions loaded.");
    } catch (err) {
      setFeedback(err.message);
    }
  }

  async function simulateStep() {
    try {
      const data = await apiFetch("/simulate/step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, decision }),
      });
      setSingleStepResult(data);
      setFeedback("Single-step simulation completed.");
    } catch (err) {
      setFeedback(err.message);
    }
  }

  async function simulateRun() {
    try {
      const decisions = decisionsText.split(",").map((item) => item.trim()).filter(Boolean);
      const data = await apiFetch("/simulate/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          startup_profile_id: null,
          run_name: runName,
          initial_state: state,
          decisions,
        }),
      });
      setRunResult(data);
      setFeedback("Full simulation run saved successfully.");
    } catch (err) {
      setFeedback(err.message);
    }
  }

  useEffect(() => {
    loadDecisions();
  }, []);

  return (
    <SectionCard title="Simulation" subtitle="The user fills the startup state form, then runs one decision or a full sequence.">
      <div style={styles.grid3}>
        {Object.keys(initialStartup).map((field) => (
          <NumberInput key={field} label={field} value={state[field]} onChange={(e) => setState({ ...state, [field]: Number(e.target.value) })} />
        ))}
      </div>

      <div style={{ ...styles.grid2, marginTop: 16 }}>
        <div style={styles.field}>
          <label style={styles.label}>Decision for one-step simulation</label>
          <select style={styles.select} value={decision} onChange={(e) => setDecision(e.target.value)}>
            {allowedDecisions.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
          </select>
        </div>
        <div style={styles.infoBox}>
          {allowedDecisions.find((item) => item.key === decision)?.description || "Select a decision to see its meaning."}
        </div>
      </div>

      <div style={styles.buttonRow}>
        <button style={styles.primaryButton} onClick={simulateStep}>Run Single Step</button>
        <button style={styles.secondaryButton} onClick={loadDecisions}>Refresh Decisions</button>
      </div>

      <div style={{ ...styles.grid2, marginTop: 20 }}>
        <TextInput label="Run name" value={runName} onChange={(e) => setRunName(e.target.value)} />
        <div style={styles.field}>
          <label style={styles.label}>Decisions for full run (comma separated)</label>
          <textarea style={styles.textarea} value={decisionsText} onChange={(e) => setDecisionsText(e.target.value)} />
        </div>
      </div>

      <div style={styles.buttonRow}>
        <button style={{ ...styles.primaryButton, ...(!token ? styles.disabledButton : {}) }} onClick={simulateRun} disabled={!token}>Run Full Simulation</button>
      </div>

      <div style={{ ...styles.resultGrid, marginTop: 16 }}>
        <JsonViewer title="Single Step Result" data={singleStepResult} />
        <JsonViewer title="Run Result" data={runResult} />
      </div>
    </SectionCard>
  );
}
