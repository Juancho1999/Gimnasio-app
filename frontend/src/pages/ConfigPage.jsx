import React, { useEffect, useState } from "react";
import { obtenerConfiguracion, actualizarConfiguracion } from "../services/api";
import { FaCoins, FaSave, FaCheck, FaTimes } from "react-icons/fa";
import "./ConfigPage.css";

export default function ConfigPage() {
  const [monto, setMonto] = useState("");
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [guardando, setGuardando] = useState(false);

  // Cargar configuración inicial
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const data = await obtenerConfiguracion();
        if (data?.monto_cuota != null) {
          setMonto(data.monto_cuota.toString());
        }
      } catch (err) {
        console.error("Error cargando configuración:", err);
        setMensaje("Error al cargar la configuración.");
        setTipoMensaje("error");
        setShowPopup(true);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  // Ocultar popup automáticamente
  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => setShowPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  // Guardar nuevo monto
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevoMonto = parseFloat(monto);

    if (isNaN(nuevoMonto) || nuevoMonto <= 0) {
      setMensaje("Ingrese un monto válido mayor a 0.");
      setTipoMensaje("error");
      setShowPopup(true);
      return;
    }

    setGuardando(true);
    try {
      await actualizarConfiguracion(nuevoMonto);
      setMensaje("✓ Monto actualizado correctamente");
      setTipoMensaje("success");
      setShowPopup(true);
    } catch (err) {
      console.error("Error actualizando:", err);
      setMensaje("✗ Error al actualizar el monto");
      setTipoMensaje("error");
      setShowPopup(true);
    } finally {
      setGuardando(false);
    }
  };

  if (loading) {
    return (
      <div className="config-container">
        <div className="config-card">
          <p className="config-loading">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="config-container">
      <div className="config-card">
        <h1 className="config-title">
          <FaCoins className="config-icon" />
          Configuración
        </h1>

        <form onSubmit={handleSubmit} className="config-form">
          <div className="form-group">
            <label className="form-label">
              <FaCoins className="label-icon" />
              Monto de la cuota mensual
            </label>
            <div className="input-group">
              <span className="input-prefix">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                className="form-input"
                disabled={guardando}
                placeholder="0.00"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="config-btn"
            disabled={guardando}
          >
            {guardando ? (
              "Guardando..."
            ) : (
              <>
                <FaSave /> Guardar cambios
              </>
            )}
          </button>
        </form>

        {/* Popup */}
        {showPopup && (
          <div className="popup-overlay">
            <div className={`popup-message ${tipoMensaje}`}>
              {tipoMensaje === "success" ? (
                <FaCheck className="popup-icon" />
              ) : (
                <FaTimes className="popup-icon" />
              )}
              <p>{mensaje}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
