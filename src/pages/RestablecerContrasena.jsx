import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function RestablecerContrasena() {
  const navigate = useNavigate()
  const [lista, setLista] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (!supabase) return undefined
    const { data: { subscription } } = supabase.auth.onAuthStateChange((evento) => {
      if (evento === 'PASSWORD_RECOVERY') setLista(true)
    })
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setLista(true)
    })
    return () => subscription.unsubscribe()
  }, [])

  const guardar = async (e) => {
    e.preventDefault()
    setError('')
    setGuardando(true)
    const { error: errorUpdate } = await supabase.auth.updateUser({ password })
    setGuardando(false)
    if (errorUpdate) {
      setError('No se pudo guardar la contraseña. Abra de nuevo el enlace del correo.')
      return
    }
    navigate('/login')
  }

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Acceso</p>
        <h1>Nueva contraseña</h1>
      </header>
      {!lista ? (
        <p>Abra el enlace que llegó a su correo para continuar.</p>
      ) : (
        <form className="tarjeta formulario-filtros" onSubmit={guardar}>
          <p className="campo-formulario">
            <label htmlFor="password">Contraseña nueva</label>
            <input id="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
          </p>
          {error && <p role="alert">{error}</p>}
          <button className="boton boton--primario boton--bloque" type="submit" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Guardar contraseña'}
          </button>
        </form>
      )}
    </main>
  )
}
