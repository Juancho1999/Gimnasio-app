// src/components/AddAttendanceForm.jsx
import React, { useState } from "react";
import { agregarPago } from "../services/api";

export default function AddAttendanceForm({ onPagoAgregado }) {
  const [nombre, setNombre] = useState("");
  const [alias, setAlias] = useState("");
  const [mes, setMes] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await agregarPago({ nombre, alias, mes });
      alert("Pago registrado con éxito");

      // Limpio el form
      setNombre("");
      setAlias("");
      setMes("");

      // Aviso al padre que agregué uno nuevo
      if (onPagoAgregado) onPagoAgregado();
    } catch (error) {
      alert("Error al registrar el pago");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <h2>Registrar Pago</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Alias"
        value={alias}
        onChange={(e) => setAlias(e.target.value)}
      />
      <input
        type="month"
        value={mes}
        onChange={(e) => setMes(e.target.value)}
        required
      />
      <button type="submit">Agregar Pago</button>
    </form>
  );
}
