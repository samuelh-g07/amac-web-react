import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SolicitudCard from '../components/SolicitudCard'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const ESTADOS = {
  Enviada: 'enviada',
  'En revisión': 'revision',
  Aceptada: 'aceptada',
  Rechazada: 'no-seleccionada',
  Cancelada: 'cancelada',
}

function MisSolicitudes() {
  const { sesion } = useAuth() || {}
  const [solicitudes, setSolicitudes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const cargar = async () => {
    if (!supabase || !sesion?.user?.id) return
    setCargando(true)
    setError('')

    const { data, error: errorConsulta } = await supabase
      .from('solicitudes')
      .select('id, estatus, etapa, estatus_actualizado_en, creada_en, vacante:vacantes(id, titulo, ubicacion, empresa:perfiles(nombre))')
      .eq('candidato_id', sesion.user.id)
      .order('creada_en', { ascending: false })

    if (errorConsulta) {
      setError('No se pudieron cargar las solicitudes.')
      setSolicitudes([])
    } else {
      setSolicitudes(data || [])
    }
    setCargando(false)
  }

  useEffect(() => {
    cargar()
  }, [sesion?.user?.id])

  const cancelar = async (id) => {
    if (!window.confirm('¿Seguro que quieres cancelar esta solicitud?')) return
    const { error: errorUpdate } = await supabase
      .from('solicitudes')
      .update({ estatus: 'Cancelada' })
      .eq('id', id)

    if (errorUpdate) {
      setError('No se pudo cancelar la solicitud.')
      return
    }
    cargar()
  }

  const lista = solicitudes.map((solicitud) => ({
    id: solicitud.id,
    estado: ESTADOS[solicitud.estatus],
    fecha: solicitud.creada_en,
    etapa: solicitud.etapa,
    fechaEstatus: solicitud.estatus_actualizado_en,
    vacante: {
      id: solicitud.vacante?.id,
      titulo: solicitud.vacante?.titulo,
      empresa: solicitud.vacante?.empresa?.nombre,
      ubicacion: solicitud.vacante?.ubicacion,
    },
  }))

  return (
    <main id="principal" className="pagina contenedor" tabIndex={-1}>
      <header className="cabecera-pagina">
        <p className="sobretitulo">Su búsqueda, paso a paso</p>
        <h1>Mis solicitudes</h1>
        <p>Aquí puede consultar los empleos a los que se ha postulado y el avance de cada solicitud.</p>
      </header>

      <section className="resultados" aria-labelledby="titulo-solicitudes">
        <h2 id="titulo-solicitudes">
          {lista.length} {lista.length === 1 ? 'solicitud' : 'solicitudes'}
        </h2>
        {cargando && <p role="status">Cargando solicitudes…</p>}
        {error && <p role="alert">{error}</p>}
        {!cargando && lista.length === 0 && <p>No hay solicitudes para mostrar.</p>}
        <div className="contenedor-solicitudes">
          {lista.map((solicitud) => (
            <SolicitudCard key={solicitud.id} solicitud={solicitud} onCancelar={cancelar} />
          ))}
        </div>
        <Link className="boton boton--primario" to="/">
          Buscar más vacantes
        </Link>
      </section>
    </main>
  )
}

export default MisSolicitudes
