// src/components/AttendanceList.jsx
import React from "react";

export default function AttendanceList({ pagos }) {
  if (!pagos || pagos.length === 0) {
    return <p>No hay pagos registrados para este mes.</p>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Listado de Pagos</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Alias</th>
            <th>Mes</th>
          </tr>
        </thead>
        <tbody>
          {pagos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.alias || "—"}</td>
              <td>{p.mes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
