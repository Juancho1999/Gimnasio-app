// src/layouts/PrivateLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"; // tu navbar que ya habías creado

export default function PrivateLayout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet /> {/* Aquí se cargan las páginas hijas */}
      </main>
    </div>
  );
}
