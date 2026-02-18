// src/components/PagoSumario.jsx
import React from "react";

export default function PagoSumario({ cantidad, total }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Resumen</h2>
      <p>Cantidad de pagos: {cantidad}</p>
      <p>Total recaudado: ${total}</p>
    </div>
  );
}
