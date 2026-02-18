import React, { useState, useEffect } from "react";
import { obtenerReporteAnual, obtenerAniosConPagos } from "../services/api";
import { FaCalendar, FaUsers, FaMoneyBillWave, FaChevronDown } from "react-icons/fa";
import "./ReporteMes.css";

const MESES = [
  { valor: "01", nombre: "Enero" },
  { valor: "02", nombre: "Febrero" },
  { valor: "03", nombre: "Marzo" },
  { valor: "04", nombre: "Abril" },
  { valor: "05", nombre: "Mayo" },
  { valor: "06", nombre: "Junio" },
  { valor: "07", nombre: "Julio" },
  { valor: "08", nombre: "Agosto" },
  { valor: "09", nombre: "Septiembre" },
  { valor: "10", nombre: "Octubre" },
  { valor: "11", nombre: "Noviembre" },
  { valor: "12", nombre: "Diciembre" },
];

// Generar años: año actual y 2 años anteriores
const GENERAR_ANIOS = () => {
  const anioActual = new Date().getFullYear();
  const anios = [];
  for (let a = anioActual - 2; a <= anioActual; a++) {
    anios.push(a.toString());
  }
  return anios;
};

export default function ReporteAnualPage({ onBack }) {
  const [anio, setAnio] = useState("");
  const [aniosDisponibles, setAniosDisponibles] = useState([]);
  const [reporte, setReporte] = useState(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // Inicializar con año actual
  useEffect(() => {
    const anioActual = new Date().getFullYear();
    setAnio(anioActual.toString());
  }, []);

  // Cargar años disponibles con pagos
  useEffect(() => {
    const cargarAnios = async () => {
      try {
        const anios = await obtenerAniosConPagos();
        setAniosDisponibles(anios);
      } catch (err) {
        console.error("Error al cargar años:", err);
      }
    };
    cargarAnios();
  }, []);

  // Buscar reporte anual
  useEffect(() => {
    if (anio) {
      handleBuscar();
    }
  }, [anio]);

  const handleBuscar = async () => {
    if (!anio || cargando) return;

    setCargando(true);
    try {
      const data = await obtenerReporteAnual(anio);
      setReporte(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Error al obtener el reporte anual");
      setReporte(null);
    } finally {
      setCargando(false);
    }
  };

  const formatearMes = (mesStr) => {
    if (!mesStr) return "";
    const [a, m] = mesStr.split("-");
    const mesObj = MESES.find(x => x.valor === m);
    return mesObj?.nombre || "";
  };

  return (
    <div className="reporte-container">
      <button className="back-btn" onClick={onBack}>
        ← Volver
      </button>

      <h1 className="reporte-title">📊 Reporte Anual</h1>

      {/* Selector de año */}
      <div className="reporte-selector">
        <div className="selector-group">
          <FaCalendar className="selector-icon" />
          <select
            value={anio}
            onChange={(e) => setAnio(e.target.value)}
            className="selector-select"
          >
            <option value="">Año</option>
            {GENERAR_ANIOS().map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <FaChevronDown className="selector-icon-down" />
        </div>
      </div>

      {error && <p className="reporte-error">{error}</p>}

      {cargando && <div className="loading">Cargando...</div>}

      {reporte && !cargando && (
        <div className="reporte-content">
          {/* Header del reporte anual */}
          <div className="reporte-header">
            <h2>Año {reporte.anio}</h2>
            <div className="reporte-stats">
              <div className="stat-badge blue">
                <span className="stat-num">{reporte.personasUnicas}</span>
                <span className="stat-text">Personas</span>
              </div>
              <div className="stat-badge green">
                <span className="stat-num">{reporte.totalPagos}</span>
                <span className="stat-text">Pagos</span>
              </div>
              <div className="stat-badge gold">
                <span className="stat-num">
                  ${reporte.totalRecaudado.toLocaleString()}
                </span>
                <span className="stat-text">Total Recaudado</span>
              </div>
            </div>
          </div>

          {/* Tabla de meses */}
          <div className="reporte-table-container">
            <table className="reporte-table">
              <thead>
                <tr>
                  <th>Mes</th>
                  <th>Pagos</th>
                  <th>Recaudado</th>
                </tr>
              </thead>
              <tbody>
                {reporte.meses.map((mes) => (
                  <tr key={mes.mes}>
                    <td className="nombre-cell">{formatearMes(mes.mes)}</td>
                    <td>{mes.cantidad_pagos}</td>
                    <td className="monto-cell">
                      ${parseFloat(mes.total_recaudado || 0).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {reporte.meses.length === 0 && (
                  <tr>
                    <td colSpan={3} className="no-data">
                      Sin pagos registrados en este año
                    </td>
                  </tr>
                )}
              </tbody>
              {reporte.meses.length > 0 && (
                <tfoot>
                  <tr className="total-row">
                    <td><strong>Total</strong></td>
                    <td><strong>{reporte.totalPagos}</strong></td>
                    <td className="monto-cell">
                      <strong>${reporte.totalRecaudado.toLocaleString()}</strong>
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}

      {!reporte && !error && !cargando && (
        <div className="reporte-empty">
          <p>Selecciona un año para ver el reporte</p>
        </div>
      )}
    </div>
  );
}
