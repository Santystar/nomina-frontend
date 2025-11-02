// src/components/EmpleadoTable.jsx
import React from "react";

const EmpleadoTable = ({ empleados, onEliminarEmpleado, onEditarEmpleado }) => {
  return (
    <div className="tabla-contenedor">
      <h2>Lista de Empleados</h2>
      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Identificación</th>
            <th>Cargo</th>
            <th>Salario Base</th>
            <th>Fecha Ingreso</th>
            <th>ID Cargo</th>
            <th>ID Departamento</th>
            <th>Departamento</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {empleados.length > 0 ? (
            empleados.map((emp) => (
              <tr key={emp.id_empleado}>
                <td>{emp.id_empleado}</td>
                <td>{emp.nombre}</td>
                <td>{emp.apellido || "—"}</td>
                <td>{emp.identificacion || "—"}</td>
                <td>{emp.cargo || "—"}</td>
                <td>
                  {emp.salario_base
                    ? `$${Number(emp.salario_base).toLocaleString()}`
                    : "—"}
                </td>
                <td>
                  {emp.fecha_ingreso
                    ? new Date(emp.fecha_ingreso).toLocaleDateString("es-CO")
                    : "—"}
                </td>
                <td>{emp.id_cargo || "—"}</td>
                <td>{emp.id_departamento || "—"}</td>
                <td>{emp.departamento || "—"}</td>
                <td>
                  <button
                    className="btn editar"
                    onClick={() => onEditarEmpleado(emp)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn eliminar"
                    onClick={() => onEliminarEmpleado(emp.id_empleado)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="11">No hay empleados registrados</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmpleadoTable;
