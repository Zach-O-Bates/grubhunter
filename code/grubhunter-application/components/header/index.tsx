"use client";

import AuthElement from "./auth-element";

export default function Header() {
  return (
    <header
      style={{
        padding: "1rem",
        borderBottom: "1px solid #ccc",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>GrubHunter</h2>

      <AuthElement />
    </header>
  );
}