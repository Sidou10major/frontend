import React from "react";
import { styles } from "../styles/ui";

export default function JsonViewer({ title, data }) {
  if (!data) return null;

  return (
    <div style={styles.resultCard}>
      <h4 style={{ marginTop: 0, marginBottom: 10 }}>{title}</h4>
      <pre style={styles.pre}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}