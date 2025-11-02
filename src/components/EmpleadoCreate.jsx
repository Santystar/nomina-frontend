import React, { useState } from "react";

const EmpleadoCreate = ({ onEmpleadoCreado }) => {
  const [nuevoEmpleado, setNuevoEmpleado] = useState({
    nombre: "",
    apellido: "",
    identificacion: "",
    cargo: "",
    salario_base: "",
    fecha_ingreso: "",
    id_cargo: "",
    id_departamento: "",
  });

  const agregarEmpleado = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await fetch("http://localhost:3000/api/empleados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoEmpleado),
      });

      if (respuesta.ok) {
        setNuevoEmpleado({
          nombre: "",
          apellido: "",
          identificacion: "",
          cargo: "",
          salario_base: "",
          fecha_ingreso: "",
          id_cargo: "",
          id_departamento: "",
        });
        onEmpleadoCreado();
      } else {
        console.error("Error al agregar empleado:", respuesta.statusText);
      }
    } catch (error) {
      console.error("Error al agregar empleado:", error);
    }
  };

  return (
    <form className="formulario" onSubmit={agregarEmpleado}>
      <input type="text" placeholder="Nombre" value={nuevoEmpleado.nombre}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, nombre: e.target.value })} required />
      <input type="text" placeholder="Apellido" value={nuevoEmpleado.apellido}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, apellido: e.target.value })} required />
      <input type="text" placeholder="Identificación" value={nuevoEmpleado.identificacion}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, identificacion: e.target.value })} required />
      <input type="text" placeholder="Cargo" value={nuevoEmpleado.cargo}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, cargo: e.target.value })} required />
      <input type="number" placeholder="Salario base" value={nuevoEmpleado.salario_base}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, salario_base: e.target.value })} required />
      <input type="date" placeholder="Fecha de ingreso" value={nuevoEmpleado.fecha_ingreso}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, fecha_ingreso: e.target.value })} required />
      <input type="number" placeholder="ID Cargo" value={nuevoEmpleado.id_cargo}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, id_cargo: e.target.value })} required />
      <input type="number" placeholder="ID Departamento" value={nuevoEmpleado.id_departamento}
        onChange={(e) => setNuevoEmpleado({ ...nuevoEmpleado, id_departamento: e.target.value })} required />
      <button type="submit">Agregar</button>
    </form>
  );
};

export default EmpleadoCreate;
