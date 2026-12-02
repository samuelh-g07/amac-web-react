import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../css/variables.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/componentes.css';

export default function Vacante() {
  const { id } = useParams();
  const [vacante, setVacante] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch(`/api/vacantes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setVacante(data);
        setCargando(false);
      })
      .catch((error) => {
        console.error('Error al cargar la vacante:', error);
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return (
      <main id="principal" className="pagina pagina--angosta contenedor">
        <p>Cargando vacante...</p>
      </main>
    );
  }

  if (!vacante) {
    return (
      <main id="principal" className="pagina pagina--angosta contenedor">
        <p>No se encontró la vacante solicitada.</p>
        <Link to="/">Volver a las vacantes</Link>
      </main>
    );
  }

  const formatearLista = (campo) => {
    if (!campo) return [];
    if (Array.isArray(campo)) return campo;
    return campo.split('\n').filter((item) => item.trim() !== '');
  };

  const actividades = formatearLista(vacante.actividades || vacante.funciones);
  const requisitos = formatearLista(vacante.requisitos);
  const prestaciones = formatearLista(vacante.prestaciones);

  return (
    <>
      <a className="saltar-contenido" href="#principal">
        Saltar al contenido
      </a>

      <header className="encabezado contenedor">
        <Link className="marca-header" to="/">
          <img
            className="logo-header"
            src="/img/logo-amac.png"
            alt=""
            width="669"
            height="333"
          />
          <span className="textos-marca">
            <span className="nombre-empresa-nav">AMAC</span>
            <span className="descripcion-web-nav">Bolsa de trabajo</span>
          </span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link className="menu-movil solo-movil" to="/menu">
            <span>Menú</span>
          </Link>
          <ul className="nav-lista">
            <li>
              <Link to="/" aria-current="page">
                Vacantes
              </Link>
            </li>
            <li>
              <Link to="/mis-solicitudes">Mis solicitudes</Link>
            </li>
            <li>
              <Link to="/login">Iniciar sesión</Link>
            </li>
            <li>
              <Link to="/empresa-vacantes">Modo empresa</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main id="principal" className="pagina pagina--angosta contenedor">
        <header className="cabecera-pagina">
          <p className="sobretitulo">Detalle de vacante</p>
          <h1>{vacante.titulo}</h1>
          <p>{vacante.empresa}</p>
        </header>

        <section className="tarjeta" aria-label="Información del empleo">
          {vacante.ubicacion && (
            <p>
              <strong>Ubicación:</strong> {vacante.ubicacion}
            </p>
          )}
          {vacante.categoria && (
            <p>
              <strong>Categoría:</strong> {vacante.categoria}
            </p>
          )}
          {vacante.jornada && (
            <p>
              <strong>Jornada:</strong> {vacante.jornada}
            </p>
          )}
          {vacante.horario && (
            <p>
              <strong>Horario:</strong> {vacante.horario}
            </p>
          )}
          {vacante.sueldo && (
            <p>
              <strong>Sueldo:</strong> {vacante.sueldo}
            </p>
          )}
          {vacante.fechaPublicacion && (
            <p>
              <strong>Publicada:</strong>{' '}
              <time dateTime={vacante.fechaISO || vacante.fechaPublicacion}>
                {vacante.fechaPublicacion}
              </time>
            </p>
          )}

          {vacante.subtitulo && <h2>{vacante.subtitulo}</h2>}
          {vacante.descripcion && <p>{vacante.descripcion}</p>}

          {actividades.length > 0 && (
            <section>
              <h2>¿Qué hará?</h2>
              <ul>
                {actividades.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {requisitos.length > 0 && (
            <section>
              <h2>Requisitos</h2>
              <ul>
                {requisitos.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {prestaciones.length > 0 && (
            <section>
              <h2>Prestaciones</h2>
              <ul>
                {prestaciones.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          <p>
            Su experiencia cuenta. La selección se basa en sus habilidades y en
            lo que necesita el puesto.
          </p>

          {/* =================================================================
              ZONA PARA JUAN: Aquí va la lógica/botón de Postularme
              ================================================================= */}
          <div
            id="zona-postularme-juan"
            data-vacante-id={vacante.id || id}
            style={{ display: 'contents' }}
          >
            <Link
              className="boton boton--primario boton--bloque"
              to="/mis-solicitudes"
            >
              Postularme
            </Link>
          </div>
          {/* ================================================================= */}

          <Link className="boton boton--secundario boton--bloque" to="/login">
            Guardar y continuar
          </Link>

          {/* Enlace Llamar con tel: — aparece SOLO si la vacante tiene teléfono */}
          {vacante.telefono && (
            <a
              className="boton boton--secundario boton--bloque"
              href={`tel:${vacante.telefono.replace(/\s+/g, '')}`}
            >
              Llamar
            </a>
          )}

          <Link to="/">Volver a las vacantes</Link>
        </section>
      </main>

      <aside aria-label="Ayuda de AMAC">
        <a className="ayuda" href="#contacto-amac">
          ¿Necesita ayuda? Ver contacto de AMAC
        </a>
      </aside>

      <footer className="pie contenedor">
        <p>AMAC · Empleo para personas de 60 años y más</p>
        <p>Monterrey y su zona metropolitana, Nuevo León</p>
        <div id="contacto-amac">
          <p>
            <strong>Ayuda de AMAC</strong>
          </p>
        </div>
      </footer>
    </>
  );
}