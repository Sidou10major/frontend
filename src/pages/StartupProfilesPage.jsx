import React, { useState } from "react";
import Panel from "../components/Panel";
import ActionButton from "../components/ActionButton";
import StartupStateForm from "../components/StartupStateForm";
import JsonBox from "../components/JsonBox";
import { apiFetch } from "../services/api";
import { defaultStartupState } from "../constants/startupState";

export default function StartupProfilesPage({ token }) {
  const [form, setForm] = useState({
    name: "My Startup",
    sector: "Tech",
    ...defaultStartupState,
  });

  const [response, setResponse] = useState(null);

  async function createProfile() {
    const data = await apiFetch(
      "/startup-profiles/",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      },
      token
    );

    setResponse(data);
  }

  return (
    <div className="page-stack">
      <Panel title="Startup Profiles">
        <input
          className="field__input"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="field__input mt-12"
          placeholder="Sector"
          value={form.sector}
          onChange={(e) => setForm({ ...form, sector: e.target.value })}
        />

        <StartupStateForm state={form} setState={setForm} />

        <div className="button-row mt-16">
          <ActionButton onClick={createProfile}>
            Create Profile
          </ActionButton>
        </div>
      </Panel>

      <JsonBox title="Response" data={response} />
    </div>
  );
}