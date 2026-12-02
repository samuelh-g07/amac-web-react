import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function RecuperarContrasena() {
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const enviar = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')
    if (!supabase) {
      setError('No se pudo enviar el correo.')
      return
    }
    setEnviando(true)
    const { error: errorReset } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/restablecer`,
    })
    setEnviando(false)
    if (errorReset) {
      setError('No se pudo enviar el correo. Revise la dirección.')
      return
    }
    setMensaje('Si el correo está registrado, recibirá un enlace para elegir una contraseña nueva.')
  }

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Acceso</p>
        <h1>Recuperar contraseña</h1>
        <p>Escriba su correo. Le enviaremos un enlace para crear una contraseña nueva.</p>
      </header>
      <form className="tarjeta formulario-filtros" onSubmit={enviar}>
        <p className="campo-formulario">
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </p>
        {mensaje && <p role="status">{mensaje}</p>}
        {error && <p role="alert">{error}</p>}
        <button className="boton boton--primario boton--bloque" type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar enlace'}
        </button>
        <Link className="boton boton--secundario boton--bloque" to="/login">Volver a iniciar sesión</Link>
      </form>
    </main>
  )
}
