import React from "react";
import { styles } from "../styles/ui";

export default function TextInput({ label, value, onChange, type = "text" }) {
  return (
    <div style={styles.field}>
      <label style={styles.label}>{label}</label>
      <input style={styles.input} value={value} type={type} onChange={onChange} />
    </div>
  );
}