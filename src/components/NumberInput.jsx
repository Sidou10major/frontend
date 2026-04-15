import React from "react";
import { styles } from "../styles/ui";

export default function NumberInput({ label, value, onChange }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>{label}</label>
      <input style={styles.input} type="number" step="0.01" value={value} onChange={onChange} />
    </div>
  );
}