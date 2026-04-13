import React, { useEffect, useState } from "react";

import EmpleadoCreate from "./EmpleadoCreate";
import EmpleadoTable from "./EmpleadoTable";
import EmpleadoEdit from "./EmpleadoEdit";

function DashboardAdmin({ usuario, onCerrarSesion }) {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const token = localStorage.getItem("token");

  const obtenerEmpleados = async () => {
    try {
      const respuesta = await fetch("http://localhost:3001/api/empleados", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await respuesta.json();

      if (respuesta.ok) {
        setEmpleados(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarEmpleado = async (id) => {
    if (!window.confirm("¿Eliminar empleado?")) return;

    await fetch(`http://localhost:3001/api/empleados/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    obtenerEmpleados();
  };

  useEffect(() => {
    obtenerEmpleados();
  }, []);

  return (
    <div className="contenedor">
      <h1>Dashboard Administrativo</h1>

      <h3>Bienvenido {usuario.nombre}</h3>

      <div className="cards-dashboard">
        <div className="card">
          <h2>{empleados.length}</h2>
          <p>Empleados</p>
        </div>

        <div className="card">
          <h2>5</h2>
          <p>Departamentos</p>
        </div>

        <div className="card">
          <h2>12</h2>
          <p>Nóminas procesadas</p>
        </div>

        <div className="card">
          <h2>14</h2>
          <p>Asistencias hoy</p>
        </div>

        <div
          className="card"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          style={{ cursor: "pointer" }}
        >
          <h2>+</h2>
          <p>Crear empleado</p>
        </div>
      </div>

      {mostrarFormulario && (
        <>
          <h2>Gestión de Empleados</h2>

          <EmpleadoCreate onEmpleadoCreado={obtenerEmpleados} />
        </>
      )}

      <EmpleadoTable
        empleados={empleados}
        onEliminarEmpleado={eliminarEmpleado}
        onEditarEmpleado={(emp) => setEmpleadoSeleccionado(emp)}
      />

      {empleadoSeleccionado && (
        <EmpleadoEdit
          empleado={empleadoSeleccionado}
          onCancelar={() => setEmpleadoSeleccionado(null)}
          onActualizar={obtenerEmpleados}
        />
      )}

      <br />

      <button onClick={onCerrarSesion}>Cerrar Sesión</button>
    </div>
  );
}

export default DashboardAdmin;
