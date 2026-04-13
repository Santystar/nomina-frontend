import React, { useEffect, useState } from "react";
import EmpleadoCreate from "./components/EmpleadoCreate";
import EmpleadoTable from "./components/EmpleadoTable";
import EmpleadoEdit from "./components/EmpleadoEdit";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);
  const [autenticado, setAutenticado] = useState(
    !!localStorage.getItem("token")
  );

  const token = localStorage.getItem("token");

  const obtenerEmpleados = async () => {
    try {
      const respuesta = await fetch("http://localhost:3001/api/empleados", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setEmpleados(datos);
      } else {
        console.error(datos.mensaje);
      }
    } catch (error) {
      console.error("Error al obtener empleados:", error);
    }
  };

  const eliminarEmpleado = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este empleado?")) return;

    try {
      await fetch(`http://localhost:3001/api/empleados/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      obtenerEmpleados();
    } catch (error) {
      console.error("Error al eliminar empleado:", error);
    }
  };

  const editarEmpleado = (empleado) => {
    setEmpleadoSeleccionado(empleado);
  };

  const cerrarEdicion = () => {
    setEmpleadoSeleccionado(null);
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setAutenticado(false);
    setEmpleados([]);
  };

  useEffect(() => {
    if (autenticado) {
      obtenerEmpleados();
    }
  }, [autenticado]);

  if (!autenticado) {
    return (
      <Login
        onLoginExitoso={() => {
          setAutenticado(true);
        }}
      />
    );
  }

  return (
    <div className="contenedor">
      <h1>Gestión de Empleados</h1>

      <button onClick={cerrarSesion}>Cerrar Sesión</button>

      <EmpleadoCreate onEmpleadoCreado={obtenerEmpleados} />

      <EmpleadoTable
        empleados={empleados}
        onEliminarEmpleado={eliminarEmpleado}
        onEditarEmpleado={editarEmpleado}
      />

      {empleadoSeleccionado && (
        <EmpleadoEdit
          empleado={empleadoSeleccionado}
          onCancelar={cerrarEdicion}
          onActualizar={obtenerEmpleados}
        />
      )}
    </div>
  );
}

export default App;