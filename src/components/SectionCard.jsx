import React from "react";
import { styles } from "../styles/ui";

export default function SectionCard({ title, subtitle, children }) {
  return (
    <section style={styles.card}>
      <h2 style={styles.cardTitle}>{title}</h2>
      {subtitle ? <p style={styles.cardText}>{subtitle}</p> : null}
      {children}
    </section>
  );
}