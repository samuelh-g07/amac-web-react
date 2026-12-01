import { Link } from 'react-router-dom'
import SolicitudCard from '../components/SolicitudCard'
import { SolicitudesProvider, useSolicitudes } from '../contexts/SolicitudesContext'

function ListaSolicitudes() {
  const { solicitudes, cancelar } = useSolicitudes()
  const total = solicitudes.length

  return (
    <main id="principal" className="pagina contenedor" tabIndex={-1}>
      <title>Mis solicitudes | AMAC</title>

      <header className="cabecera-pagina">
        <p className="sobretitulo">Su búsqueda, paso a paso</p>
        <h1>Mis solicitudes</h1>
        <p>
          Aquí puede consultar los empleos a los que se ha postulado y el avance
          de cada solicitud.
        </p>
      </header>

      <section className="resultados" aria-labelledby="titulo-solicitudes">
        <h2 id="titulo-solicitudes">
          {total} {total === 1 ? 'solicitud' : 'solicitudes'}
        </h2>

        {total === 0 ? (
          <p>No hay solicitudes para mostrar.</p>
        ) : (
          <div className="contenedor-solicitudes">
            {solicitudes.map((solicitud) => (
              <SolicitudCard
                key={solicitud.vacanteId}
                solicitud={solicitud}
                onCancelar={cancelar}
              />
            ))}
          </div>
        )}

        <Link className="boton boton--primario" to="/">
          Buscar más vacantes
        </Link>
      </section>
    </main>
  )
}

function MisSolicitudes() {
  return (
    <SolicitudesProvider>
      <ListaSolicitudes />
    </SolicitudesProvider>
  )
}

export default MisSolicitudes
