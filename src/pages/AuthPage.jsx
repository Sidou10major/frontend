import React, { useState } from "react";
import { LogIn, ShieldCheck, UserPlus } from "lucide-react";
import Panel from "../components/Panel";
import JsonBox from "../components/JsonBox";
import ActionButton from "../components/ActionButton";
import InputField from "../components/fields/InputField";
import TextAreaField from "../components/fields/TextAreaField";
import { apiFetch } from "../services/api";

export default function AuthPage({ token, setToken, user, setUser, setMessage, setMessageType }) {
  const [registerForm, setRegisterForm] = useState({
    full_name: "Test User",
    email: "user1@example.com",
    password: "123456",
  });
  const [loginForm, setLoginForm] = useState({
    email: "user1@example.com",
    password: "123456",
  });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    setLoading(true);
    try {
      const data = await apiFetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });
      setResponse(data);
      setMessage("Account created successfully.");
      setMessageType("success");
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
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
      setResponse(data);
      setToken(data.access_token || "");
      setUser(data.user || null);
      localStorage.setItem("startup_token", data.access_token || "");
      localStorage.setItem("startup_user", JSON.stringify(data.user || null));
      setMessage("Logged in successfully.");
      setMessageType("success");
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleMe() {
    try {
      const data = await apiFetch("/auth/me", {}, token);
      setResponse(data);
      setUser(data);
      localStorage.setItem("startup_user", JSON.stringify(data));
      setMessage("Authenticated session is valid.");
      setMessageType("success");
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
    }
  }

  function handleLogout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("startup_token");
    localStorage.removeItem("startup_user");
    setMessage("Logged out.");
    setMessageType("info");
  }

  return (
    <div className="page-stack">
      <Panel title="Authentication" subtitle="Create an account, log in, and keep your session token stored locally for protected endpoints.">
        <div className="two-column-grid">
          <div className="card-block">
            <div className="card-block__header">
              <div className="icon-box icon-box--green"><UserPlus size={18} /></div>
              <div>
                <div className="card-block__title">Register</div>
                <div className="card-block__subtitle">Create a new user account.</div>
              </div>
            </div>
            <div className="form-stack">
              <InputField label="Full name" value={registerForm.full_name} onChange={(e) => setRegisterForm((p) => ({ ...p, full_name: e.target.value }))} />
              <InputField label="Email" value={registerForm.email} onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))} />
              <InputField label="Password" type="password" value={registerForm.password} onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))} />
              <ActionButton onClick={handleRegister} disabled={loading} icon={UserPlus}>Register</ActionButton>
            </div>
          </div>

          <div className="card-block">
            <div className="card-block__header">
              <div className="icon-box icon-box--red"><LogIn size={18} /></div>
              <div>
                <div className="card-block__title">Login</div>
                <div className="card-block__subtitle">Access your protected workspace.</div>
              </div>
            </div>
            <div className="form-stack">
              <InputField label="Email" value={loginForm.email} onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))} />
              <InputField label="Password" type="password" value={loginForm.password} onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))} />
              <div className="button-row">
                <ActionButton onClick={handleLogin} disabled={loading} icon={LogIn}>Login</ActionButton>
                <ActionButton variant="secondary" onClick={handleMe} disabled={!token} icon={ShieldCheck}>Check Session</ActionButton>
                <ActionButton variant="secondary" onClick={handleLogout}>Logout</ActionButton>
              </div>
            </div>
          </div>
        </div>

        <div className="two-column-grid mt-24">
          <TextAreaField label="Stored token" rows={4} value={token} onChange={(e) => setToken(e.target.value)} />
          <div className="card-block">
            <div className="card-block__title">Session summary</div>
            <div className="session-summary">
              <div><strong>Status:</strong> {user ? "Authenticated" : "Not authenticated"}</div>
              <div><strong>User:</strong> {user ? user.full_name : "-"}</div>
              <div><strong>Email:</strong> {user ? user.email : "-"}</div>
            </div>
          </div>
        </div>
      </Panel>

      <JsonBox title="Auth Response" data={response} />
    </div>
  );
}
