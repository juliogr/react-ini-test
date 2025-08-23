import React from "react";
import { Link } from "react-router-dom";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: open ? 0 : "-220px",
        width: 220,
        height: "100%",
        background: "#1f2937",
        color: "white",
        padding: 16,
        transition: "left 0.3s ease",
        zIndex: 1000,
      }}
    >
      <button
        onClick={onClose}
        style={{
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: 20,
          marginBottom: 20,
          cursor: "pointer",
        }}
      >
        ✕
      </button>
      <nav style={{ display: "grid", gap: 12 }}>
        <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
          Inicio
        </Link>
        <Link to="/dashboard/page1" style={{ color: "white", textDecoration: "none" }}>
          Página 1
        </Link>
        <Link to="/dashboard/page2" style={{ color: "white", textDecoration: "none" }}>
          Página 2
        </Link>
      </nav>
    </div>
  );
}
