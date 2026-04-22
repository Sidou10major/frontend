import React, { useState } from "react";
import Panel from "../components/Panel";
import ActionButton from "../components/ActionButton";
import JsonBox from "../components/JsonBox";
import { apiFetch } from "../services/api";

export default function HistoryDashboardPage({ token }) {
  const [runs, setRuns] = useState(null);

  async function loadRuns() {
    const data = await apiFetch("/history/runs", {}, token);
    setRuns(data);
  }

  return (
    <div className="page-stack">
      <Panel title="History">
        <ActionButton onClick={loadRuns}>
          Load Runs
        </ActionButton>
      </Panel>

      <JsonBox title="Runs" data={runs} />
    </div>
  );
}