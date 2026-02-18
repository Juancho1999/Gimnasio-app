import React, { useState } from "react";
import { FaChartBar, FaCalendarAlt } from "react-icons/fa";
import ReporteAnualPage from "./ReporteAnualPage";
import "./ReporteMes.css";

// Menú de reportes
function ReportesMenu({ onSelect }) {
  const anioActual = new Date().getFullYear();

  return (
    <div className="reporte-menu">
      <h1 className="reporte-title">📊 Reportes</h1>
      <p className="reporte-subtitle">Selecciona una opción</p>

      <div className="reporte-opciones">
        <button
          className="opcion-card"
          onClick={() => onSelect("mensual")}
        >
          <FaCalendarAlt className="opcion-icon" />
          <span className="opcion-title">Reporte Mensual</span>
          <span className="opcion-desc">
            Ver pagos por mes ({anioActual})
          </span>
        </button>

        <button
          className="opcion-card"
          onClick={() => onSelect("anual")}
        >
          <FaChartBar className="opcion-icon" />
          <span className="opcion-title">Reporte Anual</span>
          <span className="opcion-desc">
            Resumen por año (actual y hasta 2 años atrás)
          </span>
        </button>
      </div>
    </div>
  );
}

// Componente principal
export default function ReporteMesPage() {
  const [opcion, setOpcion] = useState(null);

  if (!opcion) {
    return <ReportesMenu onSelect={setOpcion} />;
  }

  if (opcion === "mensual") {
    return <ReporteMensual onBack={() => setOpcion(null)} />;
  }

  if (opcion === "anual") {
    return <ReporteAnualPage onBack={() => setOpcion(null)} />;
  }

  return null;
}

// Componente para reporte mensual (lo que era antes ReporteMesPage)
function ReporteMensual({ onBack }) {
  const [anio, setAnio] = useState("");
  const [mes, setMes] = useState("");
  const [reporte, setReporte] = useState(null);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [eliminandoId, setEliminandoId] = useState(null);
  const [cargando, setCargando] = useState(false);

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

  // Inicializar con año actual y mes actual
  React.useEffect(() => {
    const anioActual = new Date().getFullYear();
    const mesActual = String(new Date().getMonth() + 1).padStart(2, "0");
    setAnio(anioActual.toString());
    setMes(mesActual);
  }, []);

  const formatearMes = (valor) => {
    if (!valor) return "";
    const [a, m] = valor.split("-");
    const mesObj = MESES.find((x) => x.valor === m);
    return `${mesObj?.nombre || ""} ${a}`;
  };

  const obtenerPagosPorMes = async (mesCompleto) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:4000/api/pagos/${mesCompleto}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Error al obtener los pagos");
    return res.json();
  };

  const deletePago = async (id) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:4000/api/pagos/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Error al eliminar el pago");
    return res.json();
  };

  // Buscar reporte
  const handleBuscar = async () => {
    if (!anio || !mes || cargando) return;

    const mesCompleto = `${anio}-${mes}`;
    setCargando(true);
    try {
      const data = await obtenerPagosPorMes(mesCompleto);
      setReporte(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Error al obtener los pagos");
      setReporte(null);
    } finally {
      setCargando(false);
    }
  };

  // Buscar automáticamente al seleccionar mes
  const handleMesChange = (e) => {
    setMes(e.target.value);
  };

  React.useEffect(() => {
    if (anio && mes && !cargando) {
      handleBuscar();
    }
  }, [anio, mes]);

  // Eliminar pago
  const handleEliminarPago = async (id) => {
    if (!window.confirm("¿Eliminar este pago?")) return;

    setEliminandoId(id);
    try {
      await deletePago(id);
      setReporte((prev) => ({
        ...prev,
        pagos: prev.pagos.filter((p) => p.id !== id),
        cantidad: prev.cantidad - 1,
        totalRecaudado:
          prev.totalRecaudado -
          prev.pagos.find((p) => p.id === id).monto,
      }));
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("Error al eliminar el pago");
    } finally {
      setEliminandoId(null);
    }
  };

  // Filtrar pagos por búsqueda
  const pagosFiltrados = React.useMemo(() => {
    if (!reporte?.pagos) return [];
    if (!busqueda) return reporte.pagos;

    const termino = busqueda.toLowerCase();
    return reporte.pagos.filter(
      (pago) =>
        pago.nombre.toLowerCase().includes(termino) ||
        (pago.alias && pago.alias.toLowerCase().includes(termino))
    );
  }, [reporte, busqueda]);

  return (
    <div className="reporte-container">
      <button className="back-btn" onClick={onBack}>
        ← Volver
      </button>

      <h1 className="reporte-title">📊 Reporte Mensual</h1>

      {/* Selector de año y mes */}
      <div className="reporte-selector">
        <div className="selector-group">
          <select
            value={anio}
            onChange={(e) => {
              setAnio(e.target.value);
              setMes("");
            }}
            className="selector-select"
          >
            <option value="">Año</option>
            {GENERAR_ANIOS().map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="selector-group">
          <select
            value={mes}
            onChange={handleMesChange}
            className="selector-select"
            disabled={!anio}
          >
            <option value="">Mes</option>
            {MESES.map((m) => (
              <option key={m.valor} value={m.valor}>
                {m.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="reporte-error">{error}</p>}

      {reporte && (
        <div className="reporte-content">
          {/* Header del reporte */}
          <div className="reporte-header">
            <h2>{formatearMes(reporte.mes)}</h2>
            <div className="reporte-stats">
              <div className="stat-badge gold">
                <span className="stat-num">{reporte.cantidad}</span>
                <span className="stat-text">Pagos</span>
              </div>
              <div className="stat-badge green">
                <span className="stat-num">
                  ${reporte.totalRecaudado.toLocaleString()}
                </span>
                <span className="stat-text">Total</span>
              </div>
            </div>
          </div>

          {/* Buscador */}
          <div className="reporte-search">
            <input
              type="text"
              placeholder="Buscar guerrero..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="search-input"
            />
            {busqueda && (
              <span className="search-count">
                {pagosFiltrados.length} de {reporte.cantidad}
              </span>
            )}
          </div>

          {/* Tabla de pagos */}
          <div className="reporte-table-container">
            <table className="reporte-table">
              <thead>
                <tr>
                  <th>Guerrero</th>
                  <th>Alias</th>
                  <th>Fecha</th>
                  <th>Monto</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {pagosFiltrados.map((pago) => (
                  <tr key={pago.id}>
                    <td className="nombre-cell">{pago.nombre}</td>
                    <td>{pago.alias || "-"}</td>
                    <td className="fecha-cell">
                      {new Date(pago.fecha_pago).toLocaleDateString()}
                    </td>
                    <td className="monto-cell">
                      ${pago.monto.toLocaleString()}
                    </td>
                    <td className="acciones-cell">
                      <button
                        onClick={() => handleEliminarPago(pago.id)}
                        className="btn-delete"
                        disabled={eliminandoId === pago.id}
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
                {pagosFiltrados.length === 0 && (
                  <tr>
                    <td colSpan={5} className="no-data">
                      {busqueda
                        ? "No se encontraron guerreros"
                        : "Sin pagos registrados"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!reporte && !error && (
        <div className="reporte-empty">
          <p>Selecciona un año y mes para ver el reporte</p>
        </div>
      )}
    </div>
  );
}
