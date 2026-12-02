import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [candidatos, setCandidatos] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)

  const cargar = async () => {
    setCargando(true)
    setError('')
    const { data, error: errorConsulta } = await supabase
      .from('perfiles')
      .select('id, nombre, telefono, edad, colonia, experiencia, aprobado')
      .eq('rol', 'candidato')
      .order('nombre')

    if (errorConsulta) {
      setError('No se pudieron cargar los candidatos. Ejecute supabase/extras.sql y confirme que su rol es admin.')
      setCandidatos([])
    } else {
      setCandidatos(data || [])
    }
    setCargando(false)
  }

  useEffect(() => {
    cargar()
  }, [])

  const aprobar = async (id, valor) => {
    const { error: errorRpc } = await supabase.rpc('aprobar_candidato', { cid: id, valor })
    if (errorRpc) {
      setError('No se pudo cambiar la aprobación.')
      return
    }
    cargar()
  }

  return (
    <main id="principal" className="pagina contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">AMAC</p>
        <h1>Aprobar candidatos</h1>
        <p>Solo un perfil con rol admin puede usar esta pantalla. El primer admin se asigna en el Table Editor.</p>
      </header>

      {cargando && <p role="status">Cargando candidatos…</p>}
      {error && <p role="alert">{error}</p>}
      {!cargando && candidatos.length === 0 && !error && <p>No hay candidatos para mostrar.</p>}

      <div className="contenedor-solicitudes">
        {candidatos.map((candidato) => (
          <article className="solicitud" key={candidato.id}>
            <h2>{candidato.nombre}</h2>
            <p>{candidato.edad} años · {candidato.colonia}</p>
            <p>{candidato.telefono}</p>
            <p>{candidato.experiencia}</p>
            <p>{candidato.aprobado ? 'Aprobado' : 'Sin aprobar'}</p>
            <button
              className="boton boton--primario"
              type="button"
              onClick={() => aprobar(candidato.id, !candidato.aprobado)}
            >
              {candidato.aprobado ? 'Quitar aprobación' : 'Aprobar'}
            </button>
          </article>
        ))}
      </div>
    </main>
  )
}
