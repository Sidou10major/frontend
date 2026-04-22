import React from "react";
import { startupFields } from "../constants/startupState";

export default function StartupStateForm({ state, setState }) {
  return (
    <div className="startup-grid">
      {startupFields.map(([key, label]) => (
        <div key={key} className="field">
          <span className="field__label">{label}</span>
          <input
            className="field__input"
            type="number"
            step="0.01"
            value={state[key]}
            onChange={(e) =>
              setState((prev) => ({
                ...prev,
                [key]: Number(e.target.value),
              }))
            }
          />
        </div>
      ))}
    </div>
  );
}