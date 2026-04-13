import React from "react";

function Landing({ onIrLogin }) {
  return (
    <div className="landing">

      <nav className="navbar">
        <div className="logo-box">
          <img src="/img/log.png" alt="Logo DOLLARTREE" className="logo" />
        </div>

        <div className="menu">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#empleo">Trabaja con Nosotros</a>
          <a href="#contacto">Contacto</a>
          <button onClick={onIrLogin}>Iniciar Sesión</button>
        </div>
      </nav>

      <section id="inicio" className="hero">
        <h1>Bienvenido a DOLLARTREE</h1>
        <p>
          Líder en productos para el hogar, innovación,
          empleo y crecimiento empresarial.
        </p>
      </section>

      <section id="nosotros" className="seccion">
        <h2>¿Quiénes Somos?</h2>
        <p>
          Somos una empresa especializada en venta de artículos
          para el hogar con presencia nacional.
        </p>
      </section>

      <section className="seccion">
        <h2>Misión</h2>
        <p>
          Mejorar la vida de nuestros clientes ofreciendo
          calidad al mejor precio.
        </p>

        <h2>Visión</h2>
        <p>
          Ser líderes en Colombia en soluciones para el hogar.
        </p>
      </section>

      <section id="servicios" className="seccion">
        <h2>Servicios</h2>
        <ul>
          <li>Venta retail</li>
          <li>Distribución mayorista</li>
          <li>Atención empresarial</li>
          <li>Logística nacional</li>
        </ul>
      </section>

      <section id="empleo" className="seccion">
        <h2>Trabaja con Nosotros</h2>
        <p>
          Únete a nuestro equipo en áreas administrativas,
          ventas y operaciones.
        </p>
      </section>

      <section id="contacto" className="seccion">
        <h2>Contacto</h2>
        <p>Medellín - Antioquia</p>
        <p>contacto@dollartree.com</p>
        <p>+57 604 0000000</p>
      </section>

      <footer className="footer">
        © 2026 DOLLARTREE
      </footer>

    </div>
  );
}

export default Landing;