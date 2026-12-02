import { useEffect, useState } from 'react'
import VacanteCard from '../components/VacanteCard'
import Filtros from '../components/Filtros'
import { IconoInfo } from '../components/Iconos'
import { supabase, supabaseConfigurado } from '../lib/supabase'

const filtrosIniciales = {
  busqueda: '',
  categoria: '',
  horario: '',
}

function textoBusqueda(valor) {
  return valor.trim().replace(/[%(),]/g, '')
}

function Vacantes() {
  const [filtros, setFiltros] = useState(filtrosIniciales)
  const [vacantes, setVacantes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mostrarFiltros, setMostrarFiltros] = useState(false)

  useEffect(() => {
    let activa = true

    async function cargar() {
      setCargando(true)
      setError('')

      if (!supabaseConfigurado || !supabase) {
        if (activa) {
          setVacantes([])
          setError('Faltan VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en .env.local.')
          setCargando(false)
        }
        return
      }

      const armarConsulta = (conLogo) => {
        let consulta = supabase
          .from('vacantes')
          .select(conLogo ? '*, empresa:perfiles(nombre, logo_url)' : '*, empresa:perfiles(nombre)')
          .eq('estado', 'activa')
          .order('creada_en', { ascending: false })

        const busqueda = textoBusqueda(filtros.busqueda)
        if (busqueda) {
          consulta = consulta.or(`titulo.ilike.%${busqueda}%,ubicacion.ilike.%${busqueda}%`)
        }
        if (filtros.horario) consulta = consulta.eq('horario', filtros.horario)
        if (filtros.categoria) consulta = consulta.eq('categoria', filtros.categoria)
        return consulta
      }

      let { data, error: errorConsulta } = await armarConsulta(true)
      if (errorConsulta) {
        const segundo = await armarConsulta(false)
        data = segundo.data
        errorConsulta = segundo.error
      }
      if (!activa) return
      if (errorConsulta) {
        setVacantes([])
        setError('No se pudieron cargar las vacantes.')
      } else {
        setVacantes(data ?? [])
      }
      setCargando(false)
    }

    cargar()
    return () => {
      activa = false
    }
  }, [filtros.busqueda, filtros.horario, filtros.categoria])

  const limpiar = () => setFiltros(filtrosIniciales)

  return (
    <main id="principal" className="pagina pagina--listado contenedor">
      <title>Vacantes disponibles | AMAC</title>

      <header className="cabecera-pagina">
        <p className="sobretitulo">Su experiencia tiene un lugar</p>
        <h1>Encuentre su próximo empleo</h1>
        <p>
          Oportunidades para personas de 60 años y más en Monterrey y su zona
          metropolitana.
        </p>
      </header>

      <form className="tarjeta buscador" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="busqueda">¿Qué trabajo busca?</label>
        <input
          type="search"
          id="busqueda"
          placeholder="Puesto o ubicación"
          autoComplete="off"
          value={filtros.busqueda}
          onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
        />
        <button className="boton boton--primario" type="submit">Buscar</button>
      </form>

      <button
        className="boton boton--secundario solo-movil"
        type="button"
        aria-expanded={mostrarFiltros}
        aria-controls="panel-filtros"
        onClick={() => setMostrarFiltros(!mostrarFiltros)}
      >
        {mostrarFiltros ? 'Ocultar filtros' : 'Filtrar vacantes'}
      </button>

      <aside
        id="panel-filtros"
        className={`panel-lateral ${mostrarFiltros ? 'panel-lateral--abierto' : ''}`}
        aria-labelledby="titulo-filtros"
      >
        <Filtros filtros={filtros} setFiltros={setFiltros} onLimpiar={limpiar} />
        <p className="aviso-info">
          <IconoInfo />
          <span>Elija un empleo que se adapte a sus horarios e intereses.</span>
        </p>
      </aside>

      <section className="resultados" aria-labelledby="titulo-resultados" aria-live="polite">
        <h2 id="titulo-resultados">
          {vacantes.length} {vacantes.length === 1 ? 'vacante encontrada' : 'vacantes encontradas'}
        </h2>

        {cargando && <p role="status">Cargando vacantes…</p>}
        {!cargando && error && <p role="alert">{error}</p>}
        {!cargando && !error && vacantes.length === 0 && (
          <p>No hay vacantes para mostrar.</p>
        )}
        {!cargando && !error && vacantes.length > 0 && (
          <ul className="lista-vacantes">
            {vacantes.map((v) => (
              <li key={v.id}>
                <VacanteCard vacante={v} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default Vacantes
