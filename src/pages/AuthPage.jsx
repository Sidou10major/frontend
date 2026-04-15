import React, { useState } from "react";
import SectionCard from "../components/SectionCard";
import JsonViewer from "../components/JsonViewer";
import { apiFetch } from "../services/api";
import { styles } from "../styles/ui";

export default function AuthPage({ token, setToken, user, setUser, setFeedback }) {
  const [registerForm, setRegisterForm] = useState({
    full_name: "Test User",
    email: "user1@example.com",
    password: "123456",
  });
  const [loginForm, setLoginForm] = useState({
    email: "user1@example.com",
    password: "123456",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setLoading(true);
    try {
      const data = await apiFetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });
      setResult(data);
      setFeedback("Account created successfully.");
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    setLoading(true);
    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      setResult(data);
      setToken(data.access_token || "");
      setUser(data.user || null);
      setFeedback("Logged in successfully.");
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleMe() {
    setLoading(true);
    try {
      const data = await apiFetch("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResult(data);
      setUser(data);
      setFeedback("Fetched current user.");
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard title="Authentication" subtitle="Create an account, log in, then reuse the token for protected routes.">
      <div style={styles.grid2}>
        <div style={styles.resultCard}>
          <h3 style={{ marginTop: 0 }}>Register</h3>
          <div style={styles.field}>
            <label style={styles.label}>Full name</label>
            <input style={styles.input} value={registerForm.full_name} onChange={(e) => setRegisterForm({ ...registerForm, full_name: e.target.value })} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input style={styles.input} value={registerForm.email} onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input style={styles.input} type="password" value={registerForm.password} onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} />
          </div>
          <div style={styles.buttonRow}>
            <button style={{ ...styles.primaryButton, ...(loading ? styles.disabledButton : {}) }} onClick={handleRegister} disabled={loading}>Register</button>
          </div>
        </div>

        <div style={styles.resultCard}>
          <h3 style={{ marginTop: 0 }}>Login</h3>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input style={styles.input} value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input style={styles.input} type="password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
          </div>
          <div style={styles.buttonRow}>
            <button style={{ ...styles.primaryButton, ...(loading ? styles.disabledButton : {}) }} onClick={handleLogin} disabled={loading}>Login</button>
            <button style={{ ...styles.secondaryButton, ...(!token ? styles.disabledButton : {}) }} onClick={handleMe} disabled={loading || !token}>Get /auth/me</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <label style={styles.label}>Access token</label>
        <textarea style={styles.textarea} value={token} onChange={(e) => setToken(e.target.value)} />
      </div>

      {user ? <div style={{ ...styles.successBox, marginTop: 14 }}>Logged in as <strong>{user.full_name}</strong> ({user.email})</div> : null}

      <div style={{ marginTop: 16 }}>
        <JsonViewer title="Auth Response" data={result} />
      </div>
    </SectionCard>
  );
}
