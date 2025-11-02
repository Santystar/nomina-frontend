// src/components/EmpleadoEdit.jsx
import React, { useState, useEffect } from "react";

const EmpleadoEdit = ({ empleado, onCancelar, onActualizar }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    cargo: "",
    salario_base: "",
    fecha_ingreso: "",
    id_cargo: "",
    id_departamento: "",
  });

  // 🔹 Cargar los datos del empleado seleccionado
  useEffect(() => {
    if (empleado) {
      setFormData({
        nombre: empleado.nombre || "",
        apellido: empleado.apellido || "",
        cargo: empleado.cargo || "",
        salario_base: empleado.salario_base || "",
        fecha_ingreso: empleado.fecha_ingreso
          ? empleado.fecha_ingreso.split("T")[0] // para input tipo date
          : "",
        id_cargo: empleado.id_cargo || "",
        id_departamento: empleado.id_departamento || "",
      });
    }
  }, [empleado]);

  // 🔹 Actualizar los valores del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 🔹 Enviar los cambios al backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("🧩 Editando empleado:", empleado);

      const res = await fetch(
        `http://localhost:3000/api/empleados/${empleado.id}`, // ✅ corregido aquí
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) throw new Error("Error al actualizar empleado");

      onActualizar(); // recargar lista
      onCancelar(); // cerrar modal
    } catch (error) {
      console.error("❌ Error al actualizar:", error);
      alert("Error al actualizar el empleado");
    }
  };

  return (
    <div className="modal">
      <div className="modal-contenido">
        <h3>Editar Empleado</h3>
        <form onSubmit={handleSubmit} className="formulario">
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Nombre"
            required
          />
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
            placeholder="Apellido"
            required
          />
          <input
            type="text"
            name="cargo"
            value={formData.cargo}
            onChange={handleChange}
            placeholder="Cargo"
          />
          <input
            type="number"
            name="salario_base"
            value={formData.salario_base}
            onChange={handleChange}
            placeholder="Salario base"
            required
          />
          <input
            type="date"
            name="fecha_ingreso"
            value={formData.fecha_ingreso}
            onChange={handleChange}
            placeholder="Fecha de ingreso"
            required
          />
          <input
            type="number"
            name="id_cargo"
            value={formData.id_cargo}
            onChange={handleChange}
            placeholder="ID Cargo"
          />
          <input
            type="number"
            name="id_departamento"
            value={formData.id_departamento}
            onChange={handleChange}
            placeholder="ID Departamento"
          />

          <div className="acciones">
            <button type="submit" className="btn editar">
              Guardar
            </button>
            <button
              type="button"
              className="btn cancelar"
              onClick={onCancelar}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmpleadoEdit;
