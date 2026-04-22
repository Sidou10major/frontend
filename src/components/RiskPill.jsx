import React from "react";

export default function RiskPill({ value }) {
  const normalized = String(value || "LOW").toUpperCase();
  let className = "risk-pill risk-pill--low";

  if (normalized.includes("HIGH") || normalized.includes("AT RISK") || normalized.includes("FAILURE")) {
    className = "risk-pill risk-pill--high";
  } else if (normalized.includes("MEDIUM") || normalized.includes("MODERATE")) {
    className = "risk-pill risk-pill--medium";
  }

  return <span className={className}>{value}</span>;
}
