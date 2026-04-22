import React, { useEffect, useState } from "react";
import Panel from "../components/Panel";
import ActionButton from "../components/ActionButton";
import JsonBox from "../components/JsonBox";
import StartupStateForm from "../components/StartupStateForm";
import { defaultStartupState } from "../constants/startupState";
import { apiFetch } from "../services/api";

export default function SimulationPage({ token, setMessage, setMessageType }) {
  const [state, setState] = useState(defaultStartupState);
  const [decision, setDecision] = useState("");
  const [decisions, setDecisions] = useState([]);

  const [result, setResult] = useState(null);

  useEffect(() => {
    loadDecisions();
  }, []);

  async function loadDecisions() {
    const data = await apiFetch("/simulate/decisions");
    setDecisions(data.decisions || []);
    if (data.decisions.length) setDecision(data.decisions[0].key);
  }

  async function runStep() {
    const data = await apiFetch("/simulate/step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state, decision }),
    });
    setResult(data);
  }

  return (
    <div className="page-stack">
      <Panel title="Simulation">
        <StartupStateForm state={state} setState={setState} />

        <select
          className="select-input mt-16"
          value={decision}
          onChange={(e) => setDecision(e.target.value)}
        >
          {decisions.map((d) => (
            <option key={d.key} value={d.key}>
              {d.label}
            </option>
          ))}
        </select>

        <div className="button-row mt-16">
          <ActionButton onClick={runStep}>Run Step</ActionButton>
        </div>
      </Panel>

      <JsonBox title="Simulation Result" data={result} />
    </div>
  );
}