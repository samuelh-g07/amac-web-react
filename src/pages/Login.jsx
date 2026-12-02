import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { sesion, perfil, cerrarSesion } = useAuth() || {}

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCargando(true)

    try {
      if (!supabase) {
        setError('Correo o contraseña incorrectos')
        return
      }

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (signInError || !data?.user) {
        setError('Correo o contraseña incorrectos')
        return
      }

      const { data: perfilUsuario } = await supabase
        .from('perfiles')
        .select('rol')
        .eq('id', data.user.id)
        .single()

      if (perfilUsuario?.rol === 'admin') {
        navigate('/admin')
      } else if (perfilUsuario?.rol === 'empresa') {
        navigate('/empresa-vacantes')
      } else {
        navigate('/mis-solicitudes')
      }
    } catch {
      setError('Correo o contraseña incorrectos')
    } finally {
      setCargando(false)
    }
  }

  const handleCerrarSesion = async () => {
    if (cerrarSesion) {
      await cerrarSesion()
    } else if (supabase) {
      await supabase.auth.signOut()
    }
    navigate('/login')
  }

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Acceso</p>
        <h1>Iniciar sesión</h1>
        <p>Escriba su correo electrónico y contraseña para entrar a su cuenta.</p>
      </header>

      {sesion ? (
        <section className="tarjeta" aria-label="Sesión activa">
          <p>
            Ya inició sesión como <strong>{perfil?.nombre || sesion.user?.email}</strong>.
          </p>
          <Link
            className="boton boton--primario boton--bloque"
            to={
              perfil?.rol === 'admin'
                ? '/admin'
                : perfil?.rol === 'empresa'
                  ? '/empresa-vacantes'
                  : '/mis-solicitudes'
            }
          >
            Ir a mi panel
          </Link>
          <button
            className="boton boton--secundario boton--bloque"
            type="button"
            onClick={handleCerrarSesion}
          >
            Cerrar sesión
          </button>
        </section>
      ) : (
        <form className="tarjeta formulario-filtros" onSubmit={handleSubmit}>
          <p className="campo-formulario">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </p>

          <p className="campo-formulario">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </p>

          {error && (
            <p className="error" role="alert">
              <strong>{error}</strong>
            </p>
          )}

          <button
            className="boton boton--primario boton--bloque"
            type="submit"
            disabled={cargando}
          >
            {cargando ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>

          <Link className="boton boton--secundario boton--bloque" to="/recuperar-contrasena">
            Olvidé mi contraseña
          </Link>
          <Link className="boton boton--secundario boton--bloque" to="/registro-candidato">
            Crear cuenta de candidato
          </Link>
          <Link className="boton boton--secundario boton--bloque" to="/registro-empresa">
            Crear cuenta de empresa
          </Link>
        </form>
      )}
    </main>
  )
}