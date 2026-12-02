import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

function lineas(texto) {
  if (!texto) return []
  return String(texto).split('\n').map((linea) => linea.trim()).filter(Boolean)
}

export default function Vacante() {
  const { id } = useParams()
  const { sesion, perfil } = useAuth() || {}
  const [vacante, setVacante] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    let activa = true

    async function cargar() {
      setCargando(true)
      if (!supabase) {
        if (activa) setCargando(false)
        return
      }

      let { data, error } = await supabase
        .from('vacantes')
        .select('*, empresa:perfiles(nombre, logo_url)')
        .eq('id', id)
        .maybeSingle()

      if (error) {
        const segundo = await supabase
          .from('vacantes')
          .select('*, empresa:perfiles(nombre)')
          .eq('id', id)
          .maybeSingle()
        data = segundo.data
        error = segundo.error
      }

      if (!activa) return
      setVacante(error ? null : data)
      setCargando(false)
    }

    cargar()
    return () => {
      activa = false
    }
  }, [id])

  const guardarFavorita = async () => {
    setMensaje('')
    if (!supabase || !sesion?.user?.id) return
    const { error } = await supabase.from('favoritos').insert({
      candidato_id: sesion.user.id,
      vacante_id: Number(id),
    })
    if (!error) {
      setMensaje('Vacante guardada en favoritas.')
      return
    }
    if (error.code === '23505') {
      setMensaje('Esta vacante ya está en favoritas.')
      return
    }
    setMensaje('No se pudo guardar. Ejecute supabase/extras.sql.')
  }

  const postularme = async () => {
    setMensaje('')
    if (!supabase || !sesion?.user?.id) return

    setEnviando(true)
    const { error } = await supabase.from('solicitudes').insert({
      vacante_id: Number(id),
      candidato_id: sesion.user.id,
    })
    setEnviando(false)

    if (!error) {
      setMensaje('¡Listo! Tu solicitud fue enviada.')
      return
    }
    if (error.code === '23505') {
      setMensaje('Ya te postulaste a esta vacante.')
      return
    }
    setMensaje('Tu registro aún no ha sido aprobado por AMAC. Por favor espera.')
  }

  if (cargando) {
    return (
      <main id="principal" className="pagina pagina--angosta contenedor">
        <p role="status">Cargando vacante...</p>
      </main>
    )
  }

  if (!vacante) {
    return (
      <main id="principal" className="pagina pagina--angosta contenedor">
        <p>No se encontró la vacante solicitada.</p>
        <Link to="/">Volver a las vacantes</Link>
      </main>
    )
  }

  const requisitos = lineas(vacante.requisitos)
  const prestaciones = lineas(vacante.prestaciones)
  const sueldo = Number(vacante.sueldo).toLocaleString('es-MX')
  const telefono = vacante.telefono_contacto

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Detalle de vacante</p>
        <h1>{vacante.titulo}</h1>
        {vacante.empresa?.logo_url && (
          <img src={vacante.empresa.logo_url} alt="" width="96" height="96" />
        )}
        <p>{vacante.empresa?.nombre}</p>
      </header>

      <section className="tarjeta" aria-label="Información del empleo">
        <p><strong>Ubicación:</strong> {vacante.ubicacion}</p>
        <p><strong>Categoría:</strong> {vacante.categoria}</p>
        <p><strong>Horario:</strong> {vacante.horario}</p>
        <p><strong>Sueldo:</strong> ${sueldo} mensuales</p>
        <p>{vacante.descripcion}</p>

        {requisitos.length > 0 && (
          <section>
            <h2>Requisitos</h2>
            <ul>
              {requisitos.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        {prestaciones.length > 0 && (
          <section>
            <h2>Prestaciones</h2>
            <ul>
              {prestaciones.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        <p>Su experiencia cuenta. La selección se basa en sus habilidades y en lo que necesita el puesto.</p>

        {mensaje && <p role="status">{mensaje}</p>}

        {!sesion && (
          <Link className="boton boton--primario boton--bloque" to="/login">
            Inicie sesión para postularse
          </Link>
        )}

        {sesion && perfil?.rol === 'candidato' && (
          <>
            <button
              className="boton boton--primario boton--bloque"
              type="button"
              onClick={postularme}
              disabled={enviando}
            >
              {enviando ? 'Enviando...' : 'Postularme'}
            </button>
            <button
              className="boton boton--secundario boton--bloque"
              type="button"
              onClick={guardarFavorita}
            >
              Guardar en favoritas
            </button>
          </>
        )}

        {telefono && (
          <a className="boton boton--secundario boton--bloque" href={`tel:${String(telefono).replace(/\s+/g, '')}`}>
            Llamar
          </a>
        )}

        <Link to="/">Volver a las vacantes</Link>
      </section>
    </main>
  )
}
