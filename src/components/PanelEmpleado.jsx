import React from "react";

function PanelEmpleado({
  usuario,
  onCerrarSesion,
}) {
  return (
    <div className="contenedor">
      <h1>Portal del Empleado</h1>

      <h3>
        Bienvenid@ {usuario?.nombre}
      </h3>

      <div className="cards-dashboard">
        <div className="card">
          <h2>Mi Perfil</h2>
          <p>Consulta tu información.</p>
        </div>

        <div className="card">
          <h2>Desprendibles</h2>
          <p>Consulta tus pagos.</p>
        </div>

        <div className="card">
          <h2>Asistencia</h2>
          <p>Revisa tu historial.</p>
        </div>

        <div className="card">
          <h2>Solicitudes</h2>
          <p>Vacaciones y permisos.</p>
        </div>
      </div>

      <button onClick={onCerrarSesion}>
        Cerrar Sesión
      </button>
    </div>
  );
}

export default PanelEmpleado;