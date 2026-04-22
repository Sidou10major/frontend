import React from "react";
import {
  Brain,
  History,
  Lock,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const items = [
  { key: "auth", label: "Authentication", icon: Lock },
  { key: "profiles", label: "Startup Profiles", icon: ShieldCheck },
  { key: "predict", label: "Predictions", icon: Brain },
  { key: "simulate", label: "Simulation", icon: PlayCircle },
  { key: "history", label: "History & Dashboard", icon: History },
];

export default function Sidebar({ active, setActive, user }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand__icon">
          <Sparkles size={18} />
        </div>
        <div>
          <div className="sidebar-brand__title">Algeria Venture Inspired</div>
          <div className="sidebar-brand__subtitle">Bold, vivid, startup-focused</div>
        </div>
      </div>

      <div className="sidebar-section-title">Navigation</div>

      <div className="sidebar-nav">
        {items.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className={`sidebar-link ${active === key ? "sidebar-link--active" : ""}`}
            onClick={() => setActive(key)}
          >
            <span className="sidebar-link__left">
              <Icon size={16} />
              {label}
            </span>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>

      <div className="sidebar-session">
        <div className="sidebar-section-title">Session</div>
        <div className="sidebar-session__name">{user ? user.full_name : "Guest mode"}</div>
        <div className="sidebar-session__email">
          {user ? user.email : "Login to save runs and use protected endpoints."}
        </div>
      </div>
    </aside>
  );
}
