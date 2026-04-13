import React, { useState } from "react";
import Swal from "sweetalert2";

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

    const token = localStorage.getItem("token");

    try {
      const respuesta = await fetch(
        "http://localhost:3001/api/empleados",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(nuevoEmpleado),
        }
      );

      const data = await respuesta.json();

      if (respuesta.ok) {
        await Swal.fire({
          title: "Nuevo empleado creado",
          html: `
            <b>Correo:</b><br>${data.correo_generado}<br><br>
            <b>Contraseña temporal:</b><br>${data.password_temporal}
          `,
          icon: "success",
          confirmButtonColor: "#1a2a4e",
          confirmButtonText: "Entendido",
        });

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
        Swal.fire({
          title: "Error",
          text:
            data.error ||
            "No se pudo crear el empleado",
          icon: "error",
        });
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        title: "Error",
        text: "No se pudo conectar con el servidor",
        icon: "error",
      });
    }
  };

  return (
    <form
      className="formulario"
      onSubmit={agregarEmpleado}
    >
      <input
        type="text"
        placeholder="Nombre"
        value={nuevoEmpleado.nombre}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            nombre: e.target.value,
          })
        }
        required
      />

      <input
        type="text"
        placeholder="Apellido"
        value={nuevoEmpleado.apellido}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            apellido: e.target.value,
          })
        }
        required
      />

      <input
        type="text"
        placeholder="Identificación"
        value={nuevoEmpleado.identificacion}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            identificacion:
              e.target.value,
          })
        }
        required
      />

      <input
        type="text"
        placeholder="Cargo"
        value={nuevoEmpleado.cargo}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            cargo: e.target.value,
          })
        }
        required
      />

      <input
        type="number"
        placeholder="Salario base"
        value={nuevoEmpleado.salario_base}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            salario_base:
              e.target.value,
          })
        }
        required
      />

      <input
        type="date"
        value={nuevoEmpleado.fecha_ingreso}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            fecha_ingreso:
              e.target.value,
          })
        }
        required
      />

      <input
        type="number"
        placeholder="ID Cargo"
        value={nuevoEmpleado.id_cargo}
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            id_cargo:
              e.target.value,
          })
        }
        required
      />

      <input
        type="number"
        placeholder="ID Departamento"
        value={
          nuevoEmpleado.id_departamento
        }
        onChange={(e) =>
          setNuevoEmpleado({
            ...nuevoEmpleado,
            id_departamento:
              e.target.value,
          })
        }
        required
      />

      <button type="submit">
        Agregar
      </button>
    </form>
  );
};

export default EmpleadoCreate;