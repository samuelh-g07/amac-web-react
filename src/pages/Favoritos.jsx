import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function Favoritos() {
  const { sesion } = useAuth() || {}
  const [favoritos, setFavoritos] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)

  const cargar = async () => {
    if (!sesion?.user?.id) return
    setCargando(true)
    const { data, error: errorConsulta } = await supabase
      .from('favoritos')
      .select('id, vacante:vacantes(id, titulo, ubicacion, sueldo, horario, empresa:perfiles(nombre))')
      .eq('candidato_id', sesion.user.id)
      .order('creada_en', { ascending: false })

    if (errorConsulta) {
      setError('No se pudieron cargar las vacantes favoritas. Ejecute supabase/extras.sql.')
      setFavoritos([])
    } else {
      setFavoritos(data || [])
    }
    setCargando(false)
  }

  useEffect(() => {
    cargar()
  }, [sesion?.user?.id])

  const quitar = async (id) => {
    const { error: errorDelete } = await supabase.from('favoritos').delete().eq('id', id)
    if (errorDelete) {
      setError('No se pudo quitar la vacante.')
      return
    }
    cargar()
  }

  return (
    <main id="principal" className="pagina contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Su selección</p>
        <h1>Vacantes favoritas</h1>
      </header>
      {cargando && <p role="status">Cargando favoritas…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && favoritos.length === 0 && !error && <p>No hay vacantes favoritas.</p>}
      <div className="contenedor-solicitudes">
        {favoritos.map((favorito) => (
          <article className="solicitud" key={favorito.id}>
            <h2>{favorito.vacante?.titulo}</h2>
            <p>{favorito.vacante?.empresa?.nombre}</p>
            <p>{favorito.vacante?.ubicacion} · {favorito.vacante?.horario}</p>
            <Link className="boton boton--secundario" to={`/vacante/${favorito.vacante?.id}`}>Ver vacante</Link>
            <button className="boton boton--secundario" type="button" onClick={() => quitar(favorito.id)}>Quitar</button>
          </article>
        ))}
      </div>
    </main>
  )
}
