import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function conteo(vacante) {
  return vacante.solicitudes?.[0]?.count || 0
}

export default function EmpresaVacantes() {
  const { sesion, perfil } = useAuth() || {}
  const [vacantes, setVacantes] = useState([])
  const [solicitudes, setSolicitudes] = useState([])
  const [vacanteAbierta, setVacanteAbierta] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargar = async () => {
    if (!supabase || !sesion?.user?.id) return
    setCargando(true)
    setError('')

    const { data, error: errorVacantes } = await supabase
      .from('vacantes')
      .select('id, titulo, horario, ubicacion, estado, creada_en, solicitudes(count)')
      .eq('empresa_id', sesion.user.id)
      .order('creada_en', { ascending: false })

    if (errorVacantes) {
      setError('No se pudieron cargar las vacantes.')
      setVacantes([])
    } else {
      setVacantes(data || [])
    }
    setCargando(false)
  }

  useEffect(() => {
    cargar()
  }, [sesion?.user?.id])

  const cambiarEstado = async (id, estado) => {
    const { error: errorUpdate } = await supabase.from('vacantes').update({ estado }).eq('id', id)
    if (errorUpdate) {
      setError('No se pudo actualizar la vacante.')
      return
    }
    cargar()
  }

  const verSolicitudes = async (vacante) => {
    setVacanteAbierta(vacante)
    setSolicitudes([])
    const { data, error: errorSolicitudes } = await supabase
      .from('solicitudes')
      .select('id, estatus, etapa, estatus_actualizado_en, creada_en, candidato:perfiles(nombre, edad, colonia, experiencia)')
      .eq('vacante_id', vacante.id)
      .neq('estatus', 'Cancelada')
      .order('creada_en', { ascending: false })

    if (errorSolicitudes) {
      setError('No se pudieron cargar las solicitudes.')
      return
    }
    setSolicitudes(data || [])
  }

  const cambiarEstatus = async (id, cambios) => {
    const { error: errorUpdate } = await supabase.from('solicitudes').update(cambios).eq('id', id)
    if (errorUpdate) {
      setError('No se pudo cambiar el estatus.')
      return
    }
    if (vacanteAbierta) verSolicitudes(vacanteAbierta)
  }

  const activas = vacantes.filter((vacante) => vacante.estado === 'activa').length
  const cerradas = vacantes.filter((vacante) => vacante.estado === 'cerrada').length
  const totalSolicitudes = vacantes.reduce((suma, vacante) => suma + conteo(vacante), 0)

  return (
    <main id="principal" className="pagina contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Espacio de empresa</p>
        <h1>Mis vacantes</h1>
        <p>Administre sus publicaciones y conozca a quienes desean trabajar con usted.</p>
        {perfil?.nombre && <p className="dato-fuerte">{perfil.nombre}</p>}
      </header>

      <p>
        <Link className="boton boton--primario" to="/publicar-vacante">
          + Publicar nueva vacante
        </Link>
      </p>

      <section className="resumenes" aria-label="Resumen de publicaciones">
        <div className="tarjeta resumen">
          <p className="resumen__numero">{activas}</p>
          <h2>Vacantes activas</h2>
        </div>
        <div className="tarjeta resumen">
          <p className="resumen__numero">{totalSolicitudes}</p>
          <h2>Solicitudes</h2>
        </div>
        <div className="tarjeta resumen">
          <p className="resumen__numero">{cerradas}</p>
          <h2>Vacantes cerradas</h2>
        </div>
      </section>

      {error && <p role="alert">{error}</p>}
      {cargando && <p role="status">Cargando vacantes…</p>}

      {!cargando && vacantes.length === 0 && <p>Todavía no ha publicado vacantes.</p>}

      {vacantes.length > 0 && (
        <section className="resultados" aria-labelledby="titulo-vacantes">
          <h2 id="titulo-vacantes">{vacantes.length} vacantes en total</h2>
          <table className="tabla-vacantes">
            <caption className="solo-lectores">Vacantes publicadas por su empresa</caption>
            <thead>
              <tr>
                <th scope="col">Puesto</th>
                <th scope="col">Publicación</th>
                <th scope="col">Solicitudes</th>
                <th scope="col">Estado</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vacantes.map((vacante) => (
                <tr key={vacante.id}>
                  <td data-titulo="Puesto">
                    <p className="dato-fuerte">{vacante.titulo}</p>
                    <p>{vacante.horario} · {vacante.ubicacion}</p>
                  </td>
                  <td data-titulo="Publicación">
                    <time dateTime={vacante.creada_en}>{formatearFecha(vacante.creada_en)}</time>
                  </td>
                  <td data-titulo="Solicitudes">{conteo(vacante)}</td>
                  <td data-titulo="Estado">
                    <span className={`etiqueta-estatus etiqueta-estatus--${vacante.estado}`}>
                      {vacante.estado}
                    </span>
                  </td>
                  <td data-titulo="Acciones">
                    <ul className="acciones-texto">
                      <li>
                        <button type="button" onClick={() => verSolicitudes(vacante)}>
                          Ver solicitudes
                        </button>
                      </li>
                      {vacante.estado === 'activa' && (
                        <li>
                          <button type="button" onClick={() => cambiarEstado(vacante.id, 'pausada')}>
                            Pausar
                          </button>
                        </li>
                      )}
                      {vacante.estado === 'pausada' && (
                        <li>
                          <button type="button" onClick={() => cambiarEstado(vacante.id, 'activa')}>
                            Reanudar
                          </button>
                        </li>
                      )}
                      {vacante.estado !== 'cerrada' && (
                        <li>
                          <button type="button" onClick={() => cambiarEstado(vacante.id, 'cerrada')}>
                            Cerrar
                          </button>
                        </li>
                      )}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {vacanteAbierta && (
        <section className="resultados" aria-labelledby="titulo-solicitudes">
          <h2 id="titulo-solicitudes">Solicitudes de {vacanteAbierta.titulo}</h2>
          {solicitudes.length === 0 && <p>No hay solicitudes para mostrar.</p>}
          <div className="contenedor-solicitudes">
            {solicitudes.map((solicitud) => (
              <article className="solicitud" key={solicitud.id}>
                <h3>{solicitud.candidato?.nombre}</h3>
                <p>{solicitud.candidato?.edad} años · {solicitud.candidato?.colonia}</p>
                <p>{solicitud.candidato?.experiencia}</p>
                <p>Estatus: {solicitud.estatus}</p>
                {solicitud.etapa && <p>Etapa: {solicitud.etapa}</p>}
                {solicitud.estatus_actualizado_en && (
                  <p>Último cambio: {formatearFecha(solicitud.estatus_actualizado_en)}</p>
                )}
                <p className="campo-formulario">
                  <label htmlFor={`etapa-${solicitud.id}`}>Etapa del proceso</label>
                  <select
                    id={`etapa-${solicitud.id}`}
                    defaultValue={solicitud.etapa || 'Documentos'}
                    onChange={(e) => cambiarEstatus(solicitud.id, {
                      etapa: e.target.value,
                      estatus: solicitud.estatus === 'Enviada' ? 'En revisión' : solicitud.estatus,
                    })}
                  >
                    <option value="Documentos">Documentos</option>
                    <option value="Entrevista">Entrevista</option>
                    <option value="Decisión">Decisión</option>
                  </select>
                </p>
                {solicitud.estatus !== 'Aceptada' && solicitud.estatus !== 'Rechazada' && (
                  <>
                    <button type="button" className="boton boton--secundario" onClick={() => cambiarEstatus(solicitud.id, { estatus: 'En revisión' })}>
                      En revisión
                    </button>
                    <button type="button" className="boton boton--primario" onClick={() => cambiarEstatus(solicitud.id, { estatus: 'Aceptada' })}>
                      Aceptar
                    </button>
                    <button type="button" className="boton boton--secundario" onClick={() => cambiarEstatus(solicitud.id, { estatus: 'Rechazada' })}>
                      Rechazar
                    </button>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <p className="aviso-info">
        Al pausar una vacante deja de verse en el listado público. Puede reanudarla cuando lo necesite.
      </p>
    </main>
  )
}
