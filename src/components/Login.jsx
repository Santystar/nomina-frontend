import React, { useState } from "react";

function Login({ onLoginExitoso }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await fetch(
        "http://localhost:3001/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            correo,
            password,
          }),
        }
      );

      const data = await respuesta.json();

      if (respuesta.ok) {
        localStorage.setItem("token", data.token);

        // ✅ guardar usuario completo
        localStorage.setItem(
          "usuario",
          JSON.stringify(data.usuario)
        );

        onLoginExitoso();
      } else {
        setMensaje(data.mensaje);
      }
    } catch (error) {
      setMensaje("Error al conectar con servidor");
    }
  };

  return (
    <div className="contenedor">
      <h1>Iniciar Sesión</h1>

      <form onSubmit={iniciarSesion}>
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Ingresar</button>
      </form>

      {mensaje && <p className="error">{mensaje}</p>}
    </div>
  );
}

export default Login;