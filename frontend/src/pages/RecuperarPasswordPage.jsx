import React, { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { solicitarRecupero, restablecerPassword } from "../services/api";
import { FaLock, FaEnvelope, FaArrowLeft, FaCheck } from "react-icons/fa";
import "./LoginPage.css";

export default function RecuperarPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const emailParam = searchParams.get("email");

  const [email, setEmail] = useState(emailParam || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [cargando, setCargando] = useState(false);
  // Si hay token en la URL, ir directamente al paso de nueva contraseña
  const [paso, setPaso] = useState(token ? 2 : 1);

  const handleSolicitarRecupero = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje("");

    try {
      const data = await solicitarRecupero(email);
      setMensaje("✓ Enlace de recupero enviado. Revisa tu email.");
      setTipoMensaje("success");
    } catch (error) {
      setMensaje("✗ " + error.message);
      setTipoMensaje("error");
    } finally {
      setCargando(false);
    }
  };

  const handleVerificarToken = async (e) => {
    // Este paso se eliminó - ahora va directo a cambiar contraseña
    // Pero mantenemos la función por compatibilidad con el onclick
    e.preventDefault();
    // Simplemente pasamos al paso de nueva contraseña
    setPaso(2);
  };

  const handleRestablecerPassword = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje("");

    if (password !== confirmPassword) {
      setMensaje("✗ Las contraseñas no coinciden");
      setTipoMensaje("error");
      setCargando(false);
      return;
    }

    if (password.length < 6) {
      setMensaje("✗ La contraseña debe tener al menos 6 caracteres");
      setTipoMensaje("error");
      setCargando(false);
      return;
    }

    try {
      await restablecerPassword(token, emailParam, password);
      setMensaje("✓ Contraseña restablecida correctamente");
      setTipoMensaje("success");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setMensaje("✗ " + error.message);
      setTipoMensaje("error");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <Link to="/login" className="back-link">
          <FaArrowLeft /> Volver al login
        </Link>

        <h1 className="login-title">
          <FaLock /> Recuperar Contraseña
        </h1>

        {paso === 1 && (
          <form onSubmit={handleSolicitarRecupero} className="login-form">
            <p className="login-subtitle">
              Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña.
            </p>

            <div className="form-group">
              <label className="form-label">
                <FaEnvelope /> Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="admin@gym.com"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={cargando}>
              {cargando ? "Enviando..." : "Enviar Enlace"}
            </button>
          </form>
        )}

        {paso === 2 && (
          <form onSubmit={handleRestablecerPassword} className="login-form">
            <p className="login-subtitle">
              Ingresa tu nueva contraseña
            </p>
            <p className="login-info">
              Email: <strong>{emailParam || email}</strong>
            </p>

            <div className="form-group">
              <label className="form-label">
                <FaLock /> Nueva Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Mínimo 6 caracteres"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <FaLock /> Confirmar Contraseña
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="form-input"
                placeholder="Repite tu contraseña"
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={cargando}>
              {cargando ? "Restableciendo..." : "Restablecer Contraseña"}
            </button>
          </form>
        )}

        {mensaje && (
          <div className={`login-message ${tipoMensaje}`}>
            <FaCheck />
            <span>{mensaje}</span>
          </div>
        )}
      </div>
    </div>
  );
}
