import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerPerfil, actualizarPerfil, cambiarPassword } from "../services/api";
import { FaUser, FaPhone, FaImage, FaSave, FaArrowLeft, FaCheck, FaEdit, FaLock, FaKey, FaEnvelope } from "react-icons/fa";
import "./PerfilPage.css";

// Menú de opciones
function PerfilMenu({ onSelect }) {
  return (
    <div className="perfil-menu">
      <h1 className="perfil-title">👤 Perfil</h1>
      <p className="perfil-subtitle">Selecciona una opción</p>
      
      <div className="perfil-opciones">
        <button 
          className="opcion-card"
          onClick={() => onSelect('datos')}
        >
          <FaUser className="opcion-icon" />
          <span className="opcion-title">Datos Personales</span>
          <span className="opcion-desc">Editar nombre, teléfono e imagen</span>
        </button>

        <button 
          className="opcion-card"
          onClick={() => onSelect('password')}
        >
          <FaKey className="opcion-icon" />
          <span className="opcion-title">Cambiar Contraseña</span>
          <span className="opcion-desc">Modificar tu contraseña de acceso</span>
        </button>
      </div>
    </div>
  );
}

// Página: Editar datos personales
function EditarDatos({ onBack }) {
  const [perfil, setPerfil] = useState(null);
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    imagen_perfil: "",
    email: "",
  });
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const fetchPerfil = async () => {
      try {
        const data = await obtenerPerfil();
        if (isMounted) {
          setPerfil(data);
          setFormData({
            nombre: data.nombre || "",
            telefono: data.telefono || "",
            imagen_perfil: data.imagen_perfil || "",
            email: data.email || "",
          });
        }
      } catch (error) {
        console.error("Error al cargar perfil:", error);
      }
    };
    
    fetchPerfil();
    return () => { isMounted = false; };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      await actualizarPerfil(formData);
      setMensaje("✓ Datos actualizados correctamente");
      setTipoMensaje("success");
      setShowPopup(true);
      setEditando(false);
      
      const data = await obtenerPerfil();
      setPerfil(data);
    } catch (error) {
      setMensaje("✗ Error al actualizar datos");
      setTipoMensaje("error");
      setShowPopup(true);
    } finally {
      setCargando(false);
    }
  };

  const handleCancelar = (e) => {
    e.preventDefault();
    if (perfil) {
      setFormData({
        nombre: perfil.nombre || "",
        telefono: perfil.telefono || "",
        imagen_perfil: perfil.imagen_perfil || "",
        email: perfil.email || "",
      });
    }
    setEditando(false);
  };

  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => setShowPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  if (!perfil) {
    return (
      <div className="perfil-form-page">
        <div className="loading">CARGANDO...</div>
      </div>
    );
  }

  return (
    <div className="perfil-form-page">
      <button className="back-btn" onClick={onBack}>
        <FaArrowLeft /> Volver
      </button>
      
      <h1 className="perfil-title">
        <FaEdit /> Datos Personales
      </h1>

      {/* Modo visualización */}
      {!editando && (
        <div className="perfil-card">
          <div className="perfil-info">
            <div className="perfil-field">
              <label className="perfil-label">
                <FaUser className="field-icon" />
                <span>Nombre</span>
              </label>
              <p className="perfil-value">{perfil.nombre || "No configurado"}</p>
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <span className="field-icon">@</span>
                <span>Email</span>
              </label>
              <p className="perfil-value email">{perfil.email}</p>
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <FaPhone className="field-icon" />
                <span>Teléfono</span>
              </label>
              <p className="perfil-value">{perfil.telefono || "No configurado"}</p>
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <FaImage className="field-icon" />
                <span>Imagen de Perfil</span>
              </label>
              <p className="perfil-value url">
                {perfil.imagen_perfil ? (
                  <a href={perfil.imagen_perfil} target="_blank" rel="noopener noreferrer">
                    Ver imagen
                  </a>
                ) : (
                  "No configurado"
                )}
              </p>
            </div>
          </div>

          <button 
            className="perfil-btn edit"
            onClick={() => setEditando(true)}
          >
            <FaEdit /> Editar Datos
          </button>
        </div>
      )}

      {/* Modo edición */}
      {editando && (
        <form onSubmit={handleGuardar} className="perfil-card">
          <div className="perfil-form">
            <div className="perfil-field">
              <label className="perfil-label">
                <FaUser className="field-icon" />
                <span>Nombre</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="perfil-input"
                placeholder="Tu nombre"
              />
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <FaEnvelope className="field-icon" />
                <span>Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="perfil-input"
                placeholder="tu@email.com"
              />
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <FaPhone className="field-icon" />
                <span>Teléfono</span>
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className="perfil-input"
                placeholder="+54 9 11 1234 5678"
              />
            </div>

            <div className="perfil-field">
              <label className="perfil-label">
                <FaImage className="field-icon" />
                <span>Imagen de Perfil (URL)</span>
              </label>
              <input
                type="url"
                name="imagen_perfil"
                value={formData.imagen_perfil}
                onChange={handleChange}
                className="perfil-input"
                placeholder="https://ejemplo.com/imagen.jpg"
              />
            </div>

            <div className="perfil-actions">
              <button 
                type="submit" 
                className="perfil-btn save" 
                disabled={cargando}
              >
                <FaSave /> {cargando ? "Guardando..." : "Guardar"}
              </button>
              <button 
                type="button" 
                className="perfil-btn cancel"
                onClick={handleCancelar}
              >
                Cancelar
              </button>
            </div>
          </div>
        </form>
      )}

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

// Página: Cambiar contraseña
function CambiarPassword({ onBack }) {
  const [passwords, setPasswords] = useState({
    actual: "",
    nueva: "",
    confirmar: ""
  });
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (passwords.nueva !== passwords.confirmar) {
      setMensaje("✗ Las contraseñas no coinciden");
      setTipoMensaje("error");
      setShowPopup(true);
      return;
    }

    if (passwords.nueva.length < 6) {
      setMensaje("✗ La contraseña debe tener al menos 6 caracteres");
      setTipoMensaje("error");
      setShowPopup(true);
      return;
    }

    setCargando(true);

    try {
      await cambiarPassword({
        password_actual: passwords.actual,
        password_nueva: passwords.nueva
      });
      setMensaje("✓ Contraseña actualizada correctamente");
      setTipoMensaje("success");
      setShowPopup(true);
      setPasswords({ actual: "", nueva: "", confirmar: "" });
    } catch (error) {
      const errorMsg = error.response?.data?.message || "✗ Error al cambiar contraseña";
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
    <div className="perfil-form-page">
      <button className="back-btn" onClick={onBack}>
        <FaArrowLeft /> Volver
      </button>
      
      <h1 className="perfil-title">
        <FaLock /> Cambiar Contraseña
      </h1>

      <form onSubmit={handleSubmit} className="perfil-card">
        <div className="perfil-form">
          <div className="perfil-field">
            <label className="perfil-label">
              <FaLock className="field-icon" />
              <span>Contraseña Actual</span>
            </label>
            <input
              type="password"
              name="actual"
              value={passwords.actual}
              onChange={handleChange}
              className="perfil-input"
              placeholder="Ingresa tu contraseña actual"
              required
            />
          </div>

          <div className="perfil-field">
            <label className="perfil-label">
              <FaKey className="field-icon" />
              <span>Nueva Contraseña</span>
            </label>
            <input
              type="password"
              name="nueva"
              value={passwords.nueva}
              onChange={handleChange}
              className="perfil-input"
              placeholder="Mínimo 6 caracteres"
              required
            />
          </div>

          <div className="perfil-field">
            <label className="perfil-label">
              <FaCheck className="field-icon" />
              <span>Confirmar Nueva</span>
            </label>
            <input
              type="password"
              name="confirmar"
              value={passwords.confirmar}
              onChange={handleChange}
              className="perfil-input"
              placeholder="Repite la nueva contraseña"
              required
            />
          </div>

          <div className="perfil-actions">
            <button 
              type="submit" 
              className="perfil-btn save" 
              disabled={cargando}
            >
              <FaSave /> {cargando ? "Cambiando..." : "Cambiar Contraseña"}
            </button>
          </div>
        </div>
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
export default function PerfilPage() {
  const navigate = useNavigate();
  const [opcion, setOpcion] = useState(null);

  if (!opcion) {
    return <PerfilMenu onSelect={setOpcion} />;
  }

  if (opcion === 'datos') {
    return <EditarDatos onBack={() => setOpcion(null)} />;
  }

  if (opcion === 'password') {
    return <CambiarPassword onBack={() => setOpcion(null)} />;
  }

  return null;
}
