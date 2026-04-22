import React, { useState } from "react";
import Panel from "../components/Panel";
import ActionButton from "../components/ActionButton";
import JsonBox from "../components/JsonBox";
import StartupStateForm from "../components/StartupStateForm";
import { defaultStartupState } from "../constants/startupState";
import { apiFetch } from "../services/api";

export default function PredictionsPage({ setMessage, setMessageType }) {
  const [state, setState] = useState(defaultStartupState);

  const [rule, setRule] = useState(null);
  const [ai, setAI] = useState(null);
  const [hybrid, setHybrid] = useState(null);

  async function run(path, setter) {
    try {
      const data = await apiFetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });

      setter(data);
      setMessage("Prediction successful");
      setMessageType("success");
    } catch (e) {
      setMessage(e.message);
      setMessageType("error");
    }
  }

  return (
    <div className="page-stack">
      <Panel title="Predictions">
        <StartupStateForm state={state} setState={setState} />

        <div className="button-row mt-24">
          <ActionButton onClick={() => run("/predict/rule-based", setRule)}>
            Rule Based
          </ActionButton>
          <ActionButton variant="secondary" onClick={() => run("/predict/ai", setAI)}>
            AI
          </ActionButton>
          <ActionButton variant="secondary" onClick={() => run("/predict/hybrid", setHybrid)}>
            Hybrid
          </ActionButton>
        </div>
      </Panel>

      <div className="response-grid-3">
        <JsonBox title="Rule" data={rule} />
        <JsonBox title="AI" data={ai} />
        <JsonBox title="Hybrid" data={hybrid} />
      </div>
    </div>
  );
}