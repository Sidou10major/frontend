import React, { useState } from "react";
import SectionCard from "../components/SectionCard";
import JsonViewer from "../components/JsonViewer";
import NumberInput from "../components/NumberInput";
import { apiFetch } from "../services/api";
import { initialStartup } from "../data/initialStartup";
import { styles } from "../styles/ui";

export default function PredictionsPage({ setFeedback }) {
  const [payload, setPayload] = useState(initialStartup);
  const [ruleResult, setRuleResult] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [hybridResult, setHybridResult] = useState(null);

  async function callPrediction(path, setter, label) {
    try {
      const data = await apiFetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setter(data);
      setFeedback(`${label} completed successfully.`);
    } catch (err) {
      setFeedback(err.message);
    }
  }

  return (
    <SectionCard title="Predictions" subtitle="Test rule-based, AI-based, and hybrid predictions using the form data.">
      <div style={styles.grid3}>
        {Object.keys(initialStartup).map((field) => (
          <NumberInput key={field} label={field} value={payload[field]} onChange={(e) => setPayload({ ...payload, [field]: Number(e.target.value) })} />
        ))}
      </div>

      <div style={styles.buttonRow}>
        <button style={styles.primaryButton} onClick={() => callPrediction("/predict/rule-based", setRuleResult, "Rule-based prediction")}>Rule Based</button>
        <button style={styles.secondaryButton} onClick={() => callPrediction("/predict/ai", setAiResult, "AI prediction")}>AI</button>
        <button style={styles.secondaryButton} onClick={() => callPrediction("/predict/hybrid", setHybridResult, "Hybrid prediction")}>Hybrid</button>
      </div>

      <div style={{ ...styles.resultGrid, marginTop: 16 }}>
        <JsonViewer title="Rule Based Result" data={ruleResult} />
        <JsonViewer title="AI Result" data={aiResult} />
        <JsonViewer title="Hybrid Result" data={hybridResult} />
      </div>
    </SectionCard>
  );
}