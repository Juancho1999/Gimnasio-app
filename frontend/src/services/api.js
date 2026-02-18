const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// 👉 Obtener años con pagos
export async function obtenerAniosConPagos() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/reportes/anios`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener años");
  }

  return res.json();
}

// 👉 Obtener reporte anual
export async function obtenerReporteAnual(anio) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/reportes/anual/${anio}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener reporte anual");
  }

  return res.json();
}

// 👉 Obtener meses disponibles para un año
export async function obtenerMesesPorAnio(anio) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/reportes/meses/${anio}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener meses");
  }

  return res.json();
}
export async function obtenerEstadisticas() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/estadisticas`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener estadísticas");
  }

  return res.json();
}

// 👉 Login
export async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Error en login");
  }

  const data = await res.json();
  return data; // { token, admin: { ... } }
}

// 👉 Obtener perfil del administrador
export async function obtenerPerfil() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/auth/perfil`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener perfil");
  }

  return res.json();
}

// 👉 Actualizar perfil del administrador
export async function actualizarPerfil(datos) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/auth/perfil`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });

  if (!res.ok) {
    throw new Error("Error al actualizar perfil");
  }

  return res.json();
}

// 👉 Registrar pago
export async function agregarPago({ nombre, alias, mes }) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/pagos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ nombre, alias, mes }),
  });

  if (!res.ok) {
    throw new Error("Error al registrar pago");
  }

  return res.json();
}

// 👉 Obtener pagos por mes
export async function obtenerPagosPorMes(mes) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/pagos/${mes}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("Error al obtener pagos");
  }

  return res.json();
}


// 👉 Actualizar configuración
export async function actualizarConfiguracion(monto_cuota) {
  const res = await fetch(`${API_URL}/configuracion`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ monto_cuota }),
  });

  if (!res.ok) {
    throw new Error("Error al actualizar configuración");
  }

  return res.json(); // { message: "Monto actualizado correctamente" }
}


export const obtenerSociosHistoricos = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/pagos/socios`, {
    headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    console.log("Socios históricos obtenidos:", data);
    return data;
  } catch (error) {
    console.error("Error al obtener socios históricos:", error);
    return [];
  }
};


// 👉 Obtener configuración actual (monto de cuota)
export async function obtenerConfiguracion() {
  const res = await fetch(`${API_URL}/configuracion`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  if (!res.ok) {
    throw new Error("Error al obtener configuración");
  }

  return res.json(); // { monto_cuota: 10000 }
}

// ✅ Eliminar un pago por ID
export const deletePago = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/pagos/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Error al eliminar el pago');
    return await response.json();
  } catch (error) {
    console.error('Error en deletePago:', error);
    throw error;
  }
};

// 👉 Cambiar contraseña del administrador
export async function cambiarPassword({ password_actual, password_nueva }) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/auth/cambiar-password`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ password_actual, password_nueva }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al cambiar contraseña");
  }

  return res.json();
}

// 👉 Solicitar recupero de contraseña
export async function solicitarRecupero(email) {
  const res = await fetch(`${API_URL}/auth/solicitar-recupero`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al solicitar recupero");
  }

  return res.json();
}

// 👉 Restablecer contraseña
export async function restablecerPassword(token, email, password_nueva) {
  const res = await fetch(`${API_URL}/auth/restablecer-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, email, password_nueva }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al restablecer contraseña");
  }

  return res.json();
}
