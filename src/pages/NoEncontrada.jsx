import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Error 404</p>
        <h1>Página no encontrada</h1>
      </header>

      <section className="mensaje-pagina" aria-label="Aviso de página no encontrada">
        <p>
          La dirección que escribió no existe o la página cambió de lugar.
        </p>
        <Link className="boton boton--primario boton--bloque" to="/">
          Volver a las vacantes
        </Link>
      </section>
    </main>
  );
}