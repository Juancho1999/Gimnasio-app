import React from "react";
import { Link } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import "./LoginPage.css";

const LoginPage = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <img src="/logo-vikingo.png" alt="Logo gimnasio" className="login-logo" />
        <LoginForm />
        <div className="login-footer-links">
          <Link to="/recuperar-password" className="forgot-password-link">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
