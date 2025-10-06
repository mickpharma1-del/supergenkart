import React from "react";

// ❌ Missing logo.tsx hataya gaya
// import Logo from "../icons/logo";

function Logo() {
  return <span style={{ fontWeight: "bold" }}>SuperGenKart</span>;
}

export default function Header() {
  return (
    <header
      style={{
        background: "#0070f3",
        color: "#fff",
        padding: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Logo />
      <nav>
        <a href="/" style={{ color: "#fff", marginRight: "1rem" }}>
          Home
        </a>
        <a href="/register" style={{ color: "#fff" }}>
          Register
        </a>
      </nav>
    </header>
  );
}
