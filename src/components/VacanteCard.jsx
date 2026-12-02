import { Link } from 'react-router-dom'

function nombreEmpresa(vacante) {
  const nombre = vacante.empresa && typeof vacante.empresa === 'object'
    ? vacante.empresa.nombre
    : vacante.empresa
  if (!nombre || nombre === 'Sin nombre') return ''
  return nombre
}

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function VacanteCard({ vacante }) {
  const empresa = nombreEmpresa(vacante)
  const fecha = vacante.creada_en || vacante.fecha
  const sueldo = Number(vacante.sueldo)

  return (
    <article className="tarjeta vacante">
      <h3 className="vacante__titulo">{vacante.titulo}</h3>
      {empresa && <p className="vacante__empresa">{empresa}</p>}
      <p className="vacante__ubicacion">{vacante.ubicacion}</p>
      <p className="vacante__categoria">Categoría: {vacante.categoria}</p>
      <p className="vacante__sueldo">
        ${sueldo.toLocaleString('es-MX')} MXN al mes
      </p>
      <p className="vacante__horario">{vacante.horario}</p>
      {fecha && (
        <p className="vacante__fecha">
          Publicada el <time dateTime={fecha}>{formatearFecha(fecha)}</time>
        </p>
      )}
      <Link
        className="boton boton--secundario vacante__boton"
        to={`/vacante/${vacante.id}`}
      >
        Ver detalle
        <span className="solo-lectores">
          {' '}de {vacante.titulo}, {empresa}
        </span>
      </Link>
    </article>
  )
}

export default VacanteCard
