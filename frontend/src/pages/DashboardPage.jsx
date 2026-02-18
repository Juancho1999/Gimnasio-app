import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { obtenerEstadisticas } from "../services/api";
import "./DashboardPage.css";

// Colores vikingo
const VIKING_COLORS = {
  gold: "#c9a227",
  goldLight: "#e6c65c",
  red: "#cd3700",
  brown: "#6b4423",
  gray: "#404040",
  white: "#e5e5e5",
  dark: "#1a1a1a",
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [estadisticas, setEstadisticas] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchEstadisticas = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }
        
        const res = await fetch("http://localhost:4000/api/estadisticas", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (res.status === 403 || res.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }
        
        const data = await res.json();
        setEstadisticas(data);
      } catch (error) {
        console.error("Error al cargar estadisticas:", error);
        navigate("/login");
      } finally {
        setCargando(false);
      }
    };
    fetchEstadisticas();
  }, [navigate]);

  const formatearMes = (mes) => {
    const [anio, numeroMes] = mes.split("-");
    const meses = [
      "Ene", "Feb", "Mar", "Abr", "May", "Jun",
      "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
    ];
    return `${meses[parseInt(numeroMes, 10) - 1]}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: VIKING_COLORS.dark,
          border: `1px solid ${VIKING_COLORS.gold}`,
          padding: '10px',
          borderRadius: '4px'
        }}>
          <p style={{ color: VIKING_COLORS.gold, marginBottom: '5px' }}>{label}</p>
          <p style={{ color: VIKING_COLORS.white, fontSize: '0.9rem' }}>
            {payload[0].name}: {payload[0].name === 'recaudacion' 
              ? `$${payload[0].value.toLocaleString()}`
              : payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  if (cargando) {
    return (
      <div className="dashboard-container">
        <div className="loading">CARGANDO...</div>
      </div>
    );
  }

  const datosGrafico = estadisticas?.pagosPorMes.map((p) => ({
    nombre: formatearMes(p.mes),
    pagos: p.cantidad,
    recaudacion: p.total,
  })) || [];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Panel Principal</h1>
      <p className="dashboard-subtitle">
        Temporada {estadisticas?.anio} • Gimnasio Viggo
      </p>

      {/* Tarjetas de estadísticas */}
      <div className="stats-cards">
        <div className="stat-card gold">
          <span className="stat-icon">👥</span>
          <div className="stat-info">
            <span className="stat-value">{estadisticas?.totalSociosHistoricos}</span>
            <span className="stat-label">Socios Historicos</span>
          </div>
        </div>

        <div className="stat-card red">
          <span className="stat-icon">💰</span>
          <div className="stat-info">
            <span className="stat-value">
              ${estadisticas?.mesActual.total.toLocaleString()}
            </span>
            <span className="stat-label">Este Mes</span>
          </div>
        </div>

        <div className="stat-card brown">
          <span className="stat-icon">📈</span>
          <div className="stat-info">
            <span className="stat-value">
              ${estadisticas?.totalAnual.toLocaleString()}
            </span>
            <span className="stat-label">Temporada {estadisticas?.anio}</span>
          </div>
        </div>

        <div className="stat-card gray">
          <span className="stat-icon">📅</span>
          <div className="stat-info">
            <span className="stat-value">{estadisticas?.mesActual.cantidad}</span>
            <span className="stat-label">Pagos</span>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="charts-grid">
        <div className="chart-container">
          <h3>Dinero Recaudado</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={datosGrafico}>
              <CartesianGrid strokeDasharray="3 3" stroke={VIKING_COLORS.gray} />
              <XAxis dataKey="nombre" stroke={VIKING_COLORS.white} tick={{ fill: VIKING_COLORS.white }} />
              <YAxis stroke={VIKING_COLORS.white} tick={{ fill: VIKING_COLORS.white }} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="recaudacion" fill={VIKING_COLORS.gold} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Pagos por Mes</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={datosGrafico}>
              <CartesianGrid strokeDasharray="3 3" stroke={VIKING_COLORS.gray} />
              <XAxis dataKey="nombre" stroke={VIKING_COLORS.white} tick={{ fill: VIKING_COLORS.white }} />
              <YAxis stroke={VIKING_COLORS.white} tick={{ fill: VIKING_COLORS.white }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="pagos" fill={VIKING_COLORS.red} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Últimos pagos */}
      <div className="ultimos-pagos">
        <h3>Últimos Asociados</h3>
        {estadisticas?.ultimosPagos.length > 0 ? (
          <table className="ultimos-table">
            <thead>
              <tr>
                <th>Socios</th>
                <th>Alias</th>
                <th>Mes</th>
              </tr>
            </thead>
            <tbody>
              {estadisticas.ultimosPagos.map((pago) => (
                <tr key={pago.id}>
                  <td>{pago.nombre}</td>
                  <td>{pago.alias || "-"}</td>
                  <td>{formatearMes(pago.mes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">Sin botines aún.</p>
        )}
      </div>

      {/* Acciones rápidas */}
      <div className="dashboard-buttons">
        <button
          className="dashboard-btn"
          onClick={() => navigate("/pagos/agregar")}
        >
          ➕ Nuevo Pago
        </button>
        <button
          className="dashboard-btn"
          onClick={() => navigate("/reportes/mensual")}
        >
          📊 Reportes
        </button>
      </div>
    </div>
  );
}
