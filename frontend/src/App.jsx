import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AgregarPagoPage from "./pages/AddPagoPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ReporteMesPage from "./pages/ReporteMesPage";
import ReporteAnualPage from "./pages/ReporteAnualPage";
import ConfigPage from "./pages/ConfigPage";
import PerfilPage from "./pages/PerfilPage";
import RecuperarPasswordPage from "./pages/RecuperarPasswordPage";
import PrivateLayout from "./layouts/PrivateLayout";

// Función auxiliar para proteger rutas
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // verificamos si hay un JWT
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/recuperar-password" element={<RecuperarPasswordPage />} />

      {/* Grupo de rutas privadas con layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <PrivateLayout />
          </PrivateRoute>
        }
      >
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="reportes" element={<ReporteMesPage />} />
        <Route path="reportes/mensual" element={<ReporteMesPage />} />
        <Route path="reportes/anual" element={<ReporteAnualPage />} />
        <Route path="pagos/agregar" element={<AgregarPagoPage />} />
        <Route path="configuracion" element={<ConfigPage />} />
        <Route path="perfil" element={<PerfilPage />} />
      </Route>

      {/* Redirección por defecto */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
