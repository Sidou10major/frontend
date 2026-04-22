import React from "react";

export default function MetricCard({ label, value, accent = "green" }) {
  return (
    <div className="metric-card">
      <div className={`metric-badge metric-badge--${accent}`}>{label}</div>
      <div className="metric-value">{value}</div>
    </div>
  );
}
