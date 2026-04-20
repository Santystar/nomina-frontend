import React, { useEffect, useState } from "react";

function PanelEmpleado({ usuario, onCerrarSesion }) {
  const token = localStorage.getItem("token");

  const [seccionActiva, setSeccionActiva] = useState("");

  const [perfil, setPerfil] = useState(null);
  const [desprendibles, setDesprendibles] = useState([]);
  const [asistencias, setAsistencias] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);

  const [nuevaSolicitud, setNuevaSolicitud] = useState({
    tipo: "Vacaciones",
    fecha_inicio: "",
    fecha_fin: "",
    motivo: "",
  });

  const toggleSeccion = (nombre) => {
    if (seccionActiva === nombre) {
      setSeccionActiva("");
    } else {
      setSeccionActiva(nombre);
    }
  };

  /* =========================
     CONSULTAS API
  ========================= */

  const obtenerPerfil = async () => {
    const r = await fetch(
      "http://localhost:3001/api/empleados/perfil",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const d = await r.json();

    if (r.ok) setPerfil(d);
  };

  const obtenerDesprendibles = async () => {
    const r = await fetch(
      "http://localhost:3001/api/empleados/desprendibles",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const d = await r.json();

    if (r.ok) setDesprendibles(d);
  };

  const obtenerAsistencia = async () => {
    const r = await fetch(
      "http://localhost:3001/api/empleados/asistencia",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const d = await r.json();

    if (r.ok) setAsistencias(d);
  };

  const obtenerSolicitudes = async () => {
    const r = await fetch(
      "http://localhost:3001/api/empleados/solicitudes",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const d = await r.json();

    if (r.ok) setSolicitudes(d);
  };

  const marcarAsistencia = async () => {
    await fetch(
      "http://localhost:3001/api/empleados/asistencia",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    obtenerAsistencia();
  };

  const crearSolicitud = async (e) => {
    e.preventDefault();

    const r = await fetch(
      "http://localhost:3001/api/empleados/solicitudes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(nuevaSolicitud),
      }
    );

    if (r.ok) {
      setNuevaSolicitud({
        tipo: "Vacaciones",
        fecha_inicio: "",
        fecha_fin: "",
        motivo: "",
      });

      obtenerSolicitudes();
    }
  };

  /* =========================
     AUTO CARGA SEGÚN CARD
  ========================= */

  useEffect(() => {
    if (seccionActiva === "perfil") obtenerPerfil();
    if (seccionActiva === "desprendibles")
      obtenerDesprendibles();
    if (seccionActiva === "asistencia")
      obtenerAsistencia();
    if (seccionActiva === "solicitudes")
      obtenerSolicitudes();
  }, [seccionActiva]);

  const hoy = new Date()
    .toISOString()
    .split("T")[0];

  const registroHoy = asistencias.find(
    (x) => x.fecha?.split("T")[0] === hoy
  );

  return (
    <div className="contenedor">
      <h1>Portal del Empleado</h1>

      <h3>
        Bienvenid@ {usuario?.nombre}
      </h3>

      <div className="cards-dashboard">
        <div
          className="card"
          onClick={() =>
            toggleSeccion("perfil")
          }
          style={{ cursor: "pointer" }}
        >
          <h2>Mi Perfil</h2>
          <p>
            Consulta tu información.
          </p>
        </div>

        <div
          className="card"
          onClick={() =>
            toggleSeccion(
              "desprendibles"
            )
          }
          style={{ cursor: "pointer" }}
        >
          <h2>Desprendibles</h2>
          <p>Consulta pagos.</p>
        </div>

        <div
          className="card"
          onClick={() =>
            toggleSeccion(
              "asistencia"
            )
          }
          style={{ cursor: "pointer" }}
        >
          <h2>Asistencia</h2>
          <p>Marca tu día.</p>
        </div>

        <div
          className="card"
          onClick={() =>
            toggleSeccion(
              "solicitudes"
            )
          }
          style={{ cursor: "pointer" }}
        >
          <h2>Solicitudes</h2>
          <p>
            Vacaciones y permisos.
          </p>
        </div>
      </div>

      {/* PERFIL */}

      {seccionActiva ===
        "perfil" &&
        perfil && (
          <div className="container">
            <h2>Mi Perfil</h2>

            <p>
              <b>ID:</b>{" "}
              {perfil.id_empleado}
            </p>

            <p>
              <b>Nombre:</b>{" "}
              {perfil.nombre}{" "}
              {perfil.apellido}
            </p>

            <p>
              <b>Cargo:</b>{" "}
              {perfil.cargo}
            </p>

            <p>
              <b>Salario:</b> $
              {Number(
                perfil.salario_base
              ).toLocaleString()}
            </p>

            <p>
              <b>Cuenta:</b>{" "}
              {
                perfil.cuenta_bancaria
              }
            </p>
          </div>
        )}

      {/* DESPRENDIBLES */}

      {seccionActiva ===
        "desprendibles" && (
        <div className="container">
          <h2>
            Desprendibles
          </h2>

          {desprendibles.length ===
          0 ? (
            <p>
              No tienes pagos.
            </p>
          ) : (
            <table className="tabla-empleados">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Método</th>
                  <th>Neto</th>
                </tr>
              </thead>

              <tbody>
                {desprendibles.map(
                  (
                    item
                  ) => (
                    <tr
                      key={
                        item.id_pago
                      }
                    >
                      <td>
                        {new Date(
                          item.fecha_pago
                        ).toLocaleDateString(
                          "es-CO"
                        )}
                      </td>

                      <td>
                        {
                          item.metodo_pago
                        }
                      </td>

                      <td>
                        $
                        {Number(
                          item.salario_neto
                        ).toLocaleString()}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ASISTENCIA */}

      {seccionActiva ===
        "asistencia" && (
        <div className="container">
          <h2>
            Asistencia
          </h2>

          {!registroHoy ? (
            <button
              onClick={
                marcarAsistencia
              }
            >
              Marcar Entrada
            </button>
          ) : !registroHoy.hora_salida ? (
            <button
              onClick={
                marcarAsistencia
              }
            >
              Marcar Salida
            </button>
          ) : (
            <p>
              Jornada
              completada ✅
            </p>
          )}

          <br />
          <br />

          <table className="tabla-empleados">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Entrada</th>
                <th>Salida</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {asistencias.map(
                (
                  item
                ) => (
                  <tr
                    key={item.id}
                  >
                    <td>
                      {new Date(
                        item.fecha
                      ).toLocaleDateString(
                        "es-CO"
                      )}
                    </td>

                    <td>
                      {item.hora_entrada ||
                        "-"}

                    </td>

                    <td>
                      {item.hora_salida ||
                        "-"}

                    </td>

                    <td>
                      {
                        item.estado
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* SOLICITUDES */}

      {seccionActiva ===
        "solicitudes" && (
        <div className="container">
          <h2>
            Solicitudes
          </h2>

          <form
            onSubmit={
              crearSolicitud
            }
            className="formulario"
          >
            <select
              value={
                nuevaSolicitud.tipo
              }
              onChange={(e) =>
                setNuevaSolicitud({
                  ...nuevaSolicitud,
                  tipo:
                    e.target
                      .value,
                })
              }
            >
              <option>
                Vacaciones
              </option>
              <option>
                Permiso
              </option>
            </select>

            <input
              type="date"
              required
              value={
                nuevaSolicitud.fecha_inicio
              }
              onChange={(e) =>
                setNuevaSolicitud({
                  ...nuevaSolicitud,
                  fecha_inicio:
                    e.target
                      .value,
                })
              }
            />

            <input
              type="date"
              required
              value={
                nuevaSolicitud.fecha_fin
              }
              onChange={(e) =>
                setNuevaSolicitud({
                  ...nuevaSolicitud,
                  fecha_fin:
                    e.target
                      .value,
                })
              }
            />

            <input
              required
              placeholder="Motivo"
              value={
                nuevaSolicitud.motivo
              }
              onChange={(e) =>
                setNuevaSolicitud({
                  ...nuevaSolicitud,
                  motivo:
                    e.target
                      .value,
                })
              }
            />

            <button type="submit">
              Enviar Solicitud
            </button>
          </form>

          <br />

          <table className="tabla-empleados">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {solicitudes.map(
                (
                  item
                ) => (
                  <tr
                    key={
                      item.id_solicitud
                    }
                  >
                    <td>
                      {
                        item.tipo
                      }
                    </td>

                    <td>
                      {new Date(
                        item.fecha_inicio
                      ).toLocaleDateString(
                        "es-CO"
                      )}
                    </td>

                    <td>
                      {new Date(
                        item.fecha_fin
                      ).toLocaleDateString(
                        "es-CO"
                      )}
                    </td>

                    <td>
                      {
                        item.estado
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}

      <br />

      <button
        onClick={
          onCerrarSesion
        }
      >
        Cerrar Sesión
      </button>
    </div>
  );
}

export default PanelEmpleado;