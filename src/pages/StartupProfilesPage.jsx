import React, { useState } from "react";
import SectionCard from "../components/SectionCard";
import JsonViewer from "../components/JsonViewer";
import TextInput from "../components/TextInput";
import NumberInput from "../components/NumberInput";
import { apiFetch } from "../services/api";
import { initialStartup } from "../data/initialStartup";
import { styles } from "../styles/ui";

export default function StartupProfilesPage({ token, setFeedback }) {
  const [form, setForm] = useState({ name: "HealthAI", sector: "HealthTech", ...initialStartup });
  const [result, setResult] = useState(null);
  const [profiles, setProfiles] = useState([]);

  const numericFields = Object.keys(initialStartup);

  async function createProfile() {
    try {
      const data = await apiFetch("/startup-profiles/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      setResult(data);
      setFeedback("Startup profile created.");
    } catch (err) {
      setFeedback(err.message);
    }
  }

  async function loadProfiles() {
    try {
      const data = await apiFetch("/startup-profiles/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfiles(data);
      setResult(data);
      setFeedback("Startup profiles loaded.");
    } catch (err) {
      setFeedback(err.message);
    }
  }

  return (
    <SectionCard title="Startup Profiles" subtitle="The startup initial state is created only from the form filled by the user.">
      <div style={styles.grid2}>
        <TextInput label="Startup name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextInput label="Sector" value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} />
      </div>

      <div style={{ ...styles.grid3, marginTop: 16 }}>
        {numericFields.map((field) => (
          <NumberInput key={field} label={field} value={form[field]} onChange={(e) => setForm({ ...form, [field]: Number(e.target.value) })} />
        ))}
      </div>

      <div style={styles.buttonRow}>
        <button style={{ ...styles.primaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={createProfile}>Create Profile</button>
        <button style={{ ...styles.secondaryButton, ...(!token ? styles.disabledButton : {}) }} disabled={!token} onClick={loadProfiles}>List My Profiles</button>
      </div>

      {profiles.length > 0 ? (
        <div style={{ ...styles.grid3, marginTop: 16 }}>
          {profiles.map((profile) => (
            <div key={profile.id} style={styles.resultCard}>
              <div style={{ fontWeight: 700 }}>{profile.name}</div>
              <div style={{ color: "#6b7a93", marginTop: 4 }}>{profile.sector || "No sector"}</div>
              <div style={{ marginTop: 8, fontSize: 13 }}>ID: {profile.id}</div>
            </div>
          ))}
        </div>
      ) : null}

      <div style={{ marginTop: 16 }}>
        <JsonViewer title="Profiles Response" data={result} />
      </div>
    </SectionCard>
  );
}