import React, { useState } from "react";
import Login from "./components/Login";
import Landing from "./components/Landing";
import DashboardAdmin from "./components/DashboardAdmin";
import PanelEmpleado from "./components/PanelEmpleado";
import "./App.css";

function App() {
  const [autenticado, setAutenticado] = useState(
    !!localStorage.getItem("token")
  );

  const [mostrarLogin, setMostrarLogin] = useState(false);

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setAutenticado(false);
    setMostrarLogin(false);
  };

  // Landing inicial
  if (!autenticado && !mostrarLogin) {
    return (
      <Landing
        onIrLogin={() => setMostrarLogin(true)}
      />
    );
  }

  // Login
  if (!autenticado && mostrarLogin) {
    return (
      <Login
        onLoginExitoso={() =>
          setAutenticado(true)
        }
      />
    );
  }

  // Admin
  if (usuario?.rol === "admin") {
    return (
      <DashboardAdmin
        usuario={usuario}
        onCerrarSesion={cerrarSesion}
      />
    );
  }

  // Empleado
  return (
    <PanelEmpleado
      usuario={usuario}
      onCerrarSesion={cerrarSesion}
    />
  );
}

export default App;