import React from "react";
import Logo from "../icons/logo";
import Skeleton from "../ui/skeleton";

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
        <a href="/" style={{ color: "#fff", marginRight: "1rem" }}>Home</a>
        <a href="/register" style={{ color: "#fff" }}>Register</a>
      </nav>
      <Skeleton />
    </header>
  );
}
