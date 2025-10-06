import React from "react";

// ❌ Missing sheet.tsx hataya gaya
// import { Sheet, SheetContent } from "../ui/sheet";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: "200px",
          background: "#f4f4f4",
          padding: "1rem",
          borderRight: "1px solid #ddd",
        }}
      >
        <h2>Admin Menu</h2>
        {/* Sidebar content */}
      </aside>
      <main style={{ flex: 1, padding: "1rem" }}>{children}</main>
    </div>
  );
}
