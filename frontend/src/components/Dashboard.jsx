import React from "react";

export default function Dashboard({ asistencias }) {
  const totalPersonas = asistencias.length;
  const totalRecaudado = asistencias.reduce(
    (sum, a) => sum + a.monto,
    0
  );

  return (
    <div>
      <h2>Resumen del mes</h2>
      <p>Total personas: {totalPersonas}</p>
      <p>Total recaudado: ${totalRecaudado}</p>
    </div>
  );
}
