import React, {
  useEffect,
  useState,
} from "react";
import Swal from "sweetalert2";

const EmpleadoCreate = ({
  onEmpleadoCreado,
}) => {
  const token =
    localStorage.getItem("token");

  const [cargos, setCargos] =
    useState([]);

  const [
    cargosFiltrados,
    setCargosFiltrados,
  ] = useState([]);

  const [
    departamentos,
    setDepartamentos,
  ] = useState([]);

  const [nuevoEmpleado, setNuevoEmpleado] =
    useState({
      nombre: "",
      apellido: "",
      identificacion: "",
      cargo: "",
      salario_base: "",
      fecha_ingreso: "",
      id_cargo: "",
      id_departamento: "",
      banco: "",
      tipo_cuenta: "",
      cuenta_bancaria: "",
    });

  useEffect(() => {
    cargarCatalogos();
  }, []);

  const cargarCatalogos =
    async () => {
      try {
        const resCargos =
          await fetch(
            "http://localhost:3001/api/catalogos/cargos",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

        const dataCargos =
          await resCargos.json();

        setCargos(dataCargos);

        const resDeptos =
          await fetch(
            "http://localhost:3001/api/catalogos/departamentos",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

        const dataDeptos =
          await resDeptos.json();

        setDepartamentos(
          dataDeptos
        );
      } catch (error) {
        console.error(error);
      }
    };

  const cambiarValor = (e) => {
    const { name, value } =
      e.target;

    if (name === "id_departamento") {
      let lista = [];

      if (value === "1") {
        lista = cargos.filter((c) =>
          [
            "Cargue",
            "Cajero/a",
            "Auxiliar de Bodega",
            "Despachador",
            "Inventarios",
          ].includes(c.nombre_cargo)
        );
      }

      if (value === "2") {
        lista = cargos.filter((c) =>
          [
            "Contador/a",
            "Auxiliar Contable",
            "Líder / Gerente",
            "Analista de Nómina",
            "Recursos Humanos",
          ].includes(c.nombre_cargo)
        );
      }

      if (value === "3") {
        lista = cargos.filter((c) =>
          [
            "Asesor Comercial",
            "Supervisor de Tienda",
            "Vendedor/a",
          ].includes(c.nombre_cargo)
        );
      }

      setNuevoEmpleado({
        ...nuevoEmpleado,
        id_departamento:
          value,
        id_cargo: "",
        cargo: "",
      });

      setCargosFiltrados(
        lista
      );

      return;
    }

    if (name === "id_cargo") {
      const cargoElegido =
        cargos.find(
          (c) =>
            String(
              c.id_cargo
            ) === value
        );

      setNuevoEmpleado({
        ...nuevoEmpleado,
        id_cargo: value,
        cargo:
          cargoElegido?.nombre_cargo ||
          "",
      });

      return;
    }

    setNuevoEmpleado({
      ...nuevoEmpleado,
      [name]: value,
    });
  };

  const agregarEmpleado =
    async (e) => {
      e.preventDefault();

      try {
        const respuesta =
          await fetch(
            "http://localhost:3001/api/empleados",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify(
                nuevoEmpleado
              ),
            }
          );

        const data =
          await respuesta.json();

        if (respuesta.ok) {
          await Swal.fire({
            title:
              "Nuevo empleado creado",
            html: `
              <b>Correo:</b><br>${data.correo_generado}
              <br><br>
              <b>Contraseña:</b><br>${data.password_temporal}
            `,
            icon: "success",
            confirmButtonText:
              "Entendido",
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
            banco: "",
            tipo_cuenta: "",
            cuenta_bancaria: "",
          });

          setCargosFiltrados([]);

          onEmpleadoCreado();
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text:
              data.error ||
              "No fue posible crear empleado",
          });
        }
      } catch (error) {
        console.error(error);

        Swal.fire({
          icon: "error",
          title:
            "Error servidor",
          text:
            "No se pudo conectar",
        });
      }
    };

  return (
    <form
      className="formulario"
      onSubmit={agregarEmpleado}
    >
      <input
        name="nombre"
        placeholder="Nombre"
        value={
          nuevoEmpleado.nombre
        }
        onChange={cambiarValor}
        required
      />

      <input
        name="apellido"
        placeholder="Apellido"
        value={
          nuevoEmpleado.apellido
        }
        onChange={cambiarValor}
        required
      />

      <input
        name="identificacion"
        placeholder="Identificación"
        value={
          nuevoEmpleado.identificacion
        }
        onChange={cambiarValor}
        required
      />

      <input
        name="salario_base"
        placeholder="Salario"
        type="number"
        value={
          nuevoEmpleado.salario_base
        }
        onChange={cambiarValor}
        required
      />

      <input
        type="date"
        name="fecha_ingreso"
        value={
          nuevoEmpleado.fecha_ingreso
        }
        onChange={cambiarValor}
        required
      />

      <select
        name="id_departamento"
        value={
          nuevoEmpleado.id_departamento
        }
        onChange={cambiarValor}
        required
      >
        <option value="">
          Seleccione Departamento
        </option>

        {departamentos.map(
          (item) => (
            <option
              key={
                item.id_departamento
              }
              value={
                item.id_departamento
              }
            >
              {
                item.nombre_departamento
              }
            </option>
          )
        )}
      </select>

      <select
        name="id_cargo"
        value={
          nuevoEmpleado.id_cargo
        }
        onChange={cambiarValor}
        required
      >
        <option value="">
          Seleccione Cargo
        </option>

        {cargosFiltrados.map(
          (item) => (
            <option
              key={
                item.id_cargo
              }
              value={
                item.id_cargo
              }
            >
              {item.nombre_cargo}
            </option>
          )
        )}
      </select>

      <input
        name="banco"
        placeholder="Banco"
        value={
          nuevoEmpleado.banco
        }
        onChange={cambiarValor}
        required
      />

      <input
        name="tipo_cuenta"
        placeholder="Tipo Cuenta"
        value={
          nuevoEmpleado.tipo_cuenta
        }
        onChange={cambiarValor}
        required
      />

      <input
        name="cuenta_bancaria"
        placeholder="Cuenta Bancaria"
        value={
          nuevoEmpleado.cuenta_bancaria
        }
        onChange={cambiarValor}
        required
      />

      <button type="submit">
        Agregar
      </button>
    </form>
  );
};

export default EmpleadoCreate;