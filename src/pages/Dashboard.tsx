import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Routes, Route } from "react-router-dom";

function Page1() {
  return <h2>Página 1</h2>;
}
function Page2() {
  return <h2>Página 2</h2>;
}
function Home() {
  return <h2>Bienvenido al Dashboard</h2>;
}

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Header />

        <div style={{ padding: 16 }}>
          <button
            onClick={() => setMenuOpen(true)}
            style={{
              background: "transparent",
              border: "1px solid #ccc",
              padding: "6px 12px",
              cursor: "pointer",
              marginBottom: 16,
            }}
          >
            ☰ Menú
          </button>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/page1" element={<Page1 />} />
            <Route path="/page2" element={<Page2 />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
