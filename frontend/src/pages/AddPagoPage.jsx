import React, { useState, useEffect, useMemo } from "react";
import { agregarPago, obtenerSociosHistoricos } from "../services/api";
import { FaUserPlus, FaCoins, FaArrowLeft, FaCheck } from "react-icons/fa";
import "./AddPago.css";

// Page 1: Menú de opciones
function MenuOpciones({ onSelect }) {
  return (
    <div className="pagos-menu">
      <h1 className="pagos-title">💰 Pagos</h1>
      <p className="pagos-subtitle">Selecciona el tipo de pago</p>
      
      <div className="pagos-opciones">
        <button 
          className="opcion-card"
          onClick={() => onSelect('nuevo')}
        >
          <FaUserPlus className="opcion-icon" />
          <span className="opcion-title">Nuevo Alumno</span>
          <span className="opcion-desc">Registrar un nuevo guerrero y su pago</span>
        </button>

        <button 
          className="opcion-card"
          onClick={() => onSelect('cuota')}
        >
          <FaCoins className="opcion-icon" />
          <span className="opcion-title">Pago Cuota</span>
          <span className="opcion-desc">Registrar pago de socio existente</span>
        </button>
      </div>
    </div>
  );
}

// Page 2: Formulario nuevo alumno
function FormularioNuevo({ onBack }) {
  const [nombre, setNombre] = useState("");
  const [alias, setAlias] = useState("");
  const [mes, setMes] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const fecha = new Date();
    setMes(`${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !mes) {
      setMensaje("Completá todos los campos");
      setTipoMensaje("error");
      setShowPopup(true);
      return;
    }

    setCargando(true);
    try {
      await agregarPago({ nombre, alias, mes });
      setMensaje("✓ Alumno registrado con éxito");
      setTipoMensaje("success");
      setShowPopup(true);
      setNombre("");
      setAlias("");
    } catch (err) {
      const errorMsg = err.response?.data?.duplicate 
        ? `⚠️ ${err.response.data.message}`
        : "✗ Error al registrar";
      setMensaje(errorMsg);
      setTipoMensaje("error");
      setShowPopup(true);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => setShowPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  return (
    <div className="pagos-form-page">
      <button className="back-btn" onClick={onBack}>
        <FaArrowLeft /> Volver
      </button>
      
      <h1 className="pagos-title">
        <FaUserPlus /> Nuevo Alumno
      </h1>

      <form onSubmit={handleSubmit} className="addpago-form">
        <div className="form-group">
          <label className="form-label">Nombre del guerrero</label>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Alias (opcional)</label>
          <input
            type="text"
            placeholder="Apodo"
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Mes</label>
          <input
            type="month"
            value={mes}
            onChange={(e) => setMes(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <button type="submit" className="form-btn" disabled={cargando}>
          {cargando ? "Guardando..." : "Registrar"}
        </button>
      </form>

      {showPopup && (
        <div className="popup-overlay">
          <div className={`popup-message ${tipoMensaje}`}>
            <FaCheck className="popup-icon" />
            <p>{mensaje}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Page 3: Formulario pago cuota
function FormularioCuota({ onBack }) {
  const [socios, setSocios] = useState([]);
  const [socioSeleccionado, setSocioSeleccionado] = useState(null);
  const [mes, setMes] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const fetchSocios = async () => {
      const data = await obtenerSociosHistoricos();
      setSocios(data);
    };
    fetchSocios();

    const fecha = new Date();
    setMes(`${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}`);
  }, []);

  const handleSelect = (e) => {
    const socio = socios.find(s => s.nombre === e.target.value);
    setSocioSeleccionado(socio || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!socioSeleccionado || !mes) {
      setMensaje("Selecciona un socio y mes");
      setTipoMensaje("error");
      setShowPopup(true);
      return;
    }

    setCargando(true);
    try {
      await agregarPago({
        nombre: socioSeleccionado.nombre,
        alias: socioSeleccionado.alias || "",
        mes
      });
      setMensaje("✓ Pago registrado");
      setTipoMensaje("success");
      setShowPopup(true);
      setSocioSeleccionado(null);
    } catch (err) {
      const errorMsg = err.response?.data?.duplicate 
        ? `⚠️ ${err.response.data.message}`
        : "✗ Error al registrar pago";
      setMensaje(errorMsg);
      setTipoMensaje("error");
      setShowPopup(true);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => setShowPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  return (
    <div className="pagos-form-page">
      <button className="back-btn" onClick={onBack}>
        <FaArrowLeft /> Volver
      </button>
      
      <h1 className="pagos-title">
        <FaCoins /> Pago Cuota Mensual
      </h1>

      <form onSubmit={handleSubmit} className="addpago-form">
        <div className="form-group">
          <label className="form-label">Seleccionar Guerrero</label>
          <select 
            value={socioSeleccionado?.nombre || ""} 
            onChange={handleSelect}
            className="form-input"
            required
          >
            <option value="">-- Seleccionar --</option>
            {socios.map((s, i) => (
              <option key={i} value={s.nombre}>
                {s.nombre} {s.alias ? `(${s.alias})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Mes</label>
          <input
            type="month"
            value={mes}
            onChange={(e) => setMes(e.target.value)}
            className="form-input"
            required
          />
        </div>

        {socioSeleccionado && (
          <div className="socio-info">
            <span className="info-label">Alias:</span>
            <span className="info-value">{socioSeleccionado.alias || "Sin alias"}</span>
          </div>
        )}

        <button type="submit" className="form-btn" disabled={cargando || !socioSeleccionado}>
          {cargando ? "Procesando..." : "Pagar Cuota"}
        </button>
      </form>

      {showPopup && (
        <div className="popup-overlay">
          <div className={`popup-message ${tipoMensaje}`}>
            <FaCheck className="popup-icon" />
            <p>{mensaje}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Componente principal
export default function AddPagoPage() {
  const [opcion, setOpcion] = useState(null);

  if (!opcion) {
    return <MenuOpciones onSelect={setOpcion} />;
  }

  if (opcion === 'nuevo') {
    return <FormularioNuevo onBack={() => setOpcion(null)} />;
  }

  if (opcion === 'cuota') {
    return <FormularioCuota onBack={() => setOpcion(null)} />;
  }

  return null;
}
