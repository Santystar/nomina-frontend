import React, { useEffect, useState } from "react";
import EmpleadoCreate from "./components/EmpleadoCreate";
import EmpleadoTable from "./components/EmpleadoTable";
import EmpleadoEdit from "./components/EmpleadoEdit";
import "./App.css";

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);

  const obtenerEmpleados = async () => {
  try {
    const respuesta = await fetch("http://localhost:3000/api/empleados");
    const datos = await respuesta.json();
    setEmpleados(datos);
  } catch (error) {
    console.error("Error al obtener empleados:", error);
  }
};

  const eliminarEmpleado = async (id) => {
  console.log("🧩 ID recibido para eliminar:", id); // 👀 Aquí sabremos si llega bien

  if (!window.confirm("¿Seguro que deseas eliminar este empleado?")) return;
  try {
    await fetch(`http://localhost:3000/api/empleados/${id}`, {
      method: "DELETE",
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

  useEffect(() => {
    obtenerEmpleados();
  }, []);

  return (
    <div className="contenedor">
      <h1>Gestión de Empleados</h1>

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
