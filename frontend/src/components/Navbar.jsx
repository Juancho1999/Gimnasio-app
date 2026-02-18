import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaSignOutAlt, FaTimes, FaCheck, FaBars, FaHome, FaFileAlt, FaMoneyBillAlt, FaCog, FaUser } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => navigate("/dashboard")}>
          <img src="/logo-vikingo.png" alt="Vikings Gym" className="navbar-logo" />
          <span className="navbar-title">Viggo</span>
        </div>

        {/* Botón hamburguesa para móviles */}
        <button 
          className="navbar-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Menú normal para desktop/tablet */}
        <div className={`navbar-menu ${menuOpen ? "open" : ""}`}>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            onClick={closeMenu}
          >
            <FaHome className="navbar-icon" /> Inicio
          </NavLink>

          <NavLink
            to="/reportes/mensual"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            onClick={closeMenu}
          >
            <FaFileAlt className="navbar-icon" /> Reportes
          </NavLink>

          <NavLink
            to="/pagos/agregar"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            onClick={closeMenu}
          >
            <FaMoneyBillAlt className="navbar-icon" /> Pagos
          </NavLink>

          <NavLink
            to="/configuracion"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            onClick={closeMenu}
          >
            <FaCog className="navbar-icon" /> Monto Actual
          </NavLink>

          <NavLink
            to="/perfil"
            className={({ isActive }) =>
              isActive ? "navbar-link active" : "navbar-link"
            }
            onClick={closeMenu}
          >
            <FaUser className="navbar-icon" /> Perfil
          </NavLink>
        </div>

        <button 
          className="navbar-logout desktop-only" 
          onClick={() => setShowLogoutModal(true)}
        >
          <FaSignOutAlt /> Salir
        </button>
      </nav>

      {/* Menú móvil desplegable */}
      <div className={`navbar-mobile-overlay ${menuOpen ? "open" : ""}`} onClick={closeMenu} />
      <div className={`navbar-mobile-menu ${menuOpen ? "open" : ""}`}>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          onClick={closeMenu}
        >
          <FaHome /> Inicio
        </NavLink>
        <NavLink
          to="/reportes/mensual"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          onClick={closeMenu}
        >
          <FaFileAlt /> Reportes
        </NavLink>
        <NavLink
          to="/pagos/agregar"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          onClick={closeMenu}
        >
          <FaMoneyBillAlt /> Pagos
        </NavLink>
        <NavLink
          to="/configuracion"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          onClick={closeMenu}
        >
          <FaCog /> Monto Actual
        </NavLink>
        <NavLink
          to="/perfil"
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          onClick={closeMenu}
        >
          <FaUser /> Perfil
        </NavLink>
        <button 
          className="navbar-logout mobile-logout" 
          onClick={() => {
            closeMenu();
            setShowLogoutModal(true);
          }}
        >
          <FaSignOutAlt /> Salir
        </button>
      </div>

      {/* Modal de confirmación */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Cerrar Sesión</h3>
            <p className="modal-message">¿Estás seguro que deseas salir?</p>
            <div className="modal-buttons">
              <button 
                className="modal-btn cancel"
                onClick={() => setShowLogoutModal(false)}
              >
                <FaTimes /> Cancelar
              </button>
              <button 
                className="modal-btn confirm"
                onClick={handleLogout}
              >
                <FaCheck /> Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
