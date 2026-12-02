import { Link } from 'react-router-dom'

const ESTATUS = {
  enviada: {
    texto: 'Enviada',
    clase: 'etiqueta-estatus etiqueta-estatus--enviada',
    mensaje: 'Su solicitud ya está en manos de la empresa.',
  },
  revision: {
    texto: 'En revisión',
    clase: 'etiqueta-estatus etiqueta-estatus--revision',
    mensaje: 'La empresa está revisando su experiencia.',
  },
  aceptada: {
    texto: 'Aceptada',
    clase: 'etiqueta-estatus etiqueta-estatus--aceptada',
    mensaje: 'La empresa se comunicará con usted para el siguiente paso.',
  },
  'no-seleccionada': {
    texto: 'No seleccionada',
    clase: 'etiqueta-estatus etiqueta-estatus--no-seleccionada',
    mensaje: 'En esta ocasión la empresa eligió otro perfil. Puede seguir buscando.',
  },
  cancelada: {
    texto: 'Cancelada',
    clase: 'etiqueta-estatus etiqueta-estatus--cerrada',
    mensaje: 'Usted canceló esta solicitud.',
  },
}

const PUEDE_CANCELAR = ['enviada', 'revision']

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function SolicitudCard({ solicitud, onCancelar }) {
  const estatus = ESTATUS[solicitud.estado]
  const vacante = solicitud.vacante

  return (
    <article className="solicitud">
      <span className={estatus.clase}>{estatus.texto}</span>
      <h3>{vacante.titulo}</h3>
      <p className="ubicacion">{vacante.empresa}</p>
      <p>{vacante.ubicacion || [vacante.colonia, vacante.municipio].filter(Boolean).join(', ')}</p>
      <p>Fecha de postulación:</p>
      <p>
        <time dateTime={solicitud.fecha}>{formatearFecha(solicitud.fecha)}</time>
      </p>
      {solicitud.etapa && <p>Etapa: {solicitud.etapa}</p>}
      {solicitud.fechaEstatus && (
        <p>
          Último cambio de estatus:{' '}
          <time dateTime={solicitud.fechaEstatus}>{formatearFecha(solicitud.fechaEstatus)}</time>
        </p>
      )}
      <p>{estatus.mensaje}</p>
      <Link className="boton boton--secundario" to={`/vacante/${vacante.id}`}>
        Ver vacante
      </Link>
      {PUEDE_CANCELAR.includes(solicitud.estado) && (
        <button
          className="boton boton--secundario"
          type="button"
          onClick={() => onCancelar(solicitud.id)}
        >
          Cancelar
        </button>
      )}
    </article>
  )
}

export default SolicitudCard
