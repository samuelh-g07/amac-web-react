import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function RegistroEmpresa() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nombre: '',
    giro: '',
    telefono: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!supabase) {
      setError('No se pudo crear la cuenta. Intente de nuevo.')
      return
    }

    setCargando(true)

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            rol: 'empresa',
            nombre: formData.nombre.trim(),
            telefono: formData.telefono.trim(),
            giro: formData.giro.trim(),
          },
        },
      })

      if (signUpError) throw signUpError
      if (data?.user) navigate('/empresa-vacantes')
    } catch {
      setError('No se pudo crear la cuenta. Revise el correo y la contraseña.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Registro de empresa</p>
        <h1>Publique empleos en AMAC</h1>
        <p>Nombre de la empresa, giro, teléfono, correo y contraseña.</p>
      </header>

      <form className="tarjeta formulario-filtros" onSubmit={handleSubmit}>
        <p className="campo-formulario">
          <label htmlFor="nombre">Nombre de la empresa</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="organization"
            required
            minLength={3}
            value={formData.nombre}
            onChange={handleChange}
          />
        </p>
        <p className="campo-formulario">
          <label htmlFor="giro">Giro</label>
          <input
            id="giro"
            name="giro"
            type="text"
            required
            value={formData.giro}
            onChange={handleChange}
          />
        </p>
        <p className="campo-formulario">
          <label htmlFor="telefono">Teléfono (10 dígitos)</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            minLength={10}
            maxLength={10}
            required
            value={formData.telefono}
            onChange={handleChange}
          />
        </p>
        <p className="campo-formulario">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </p>
        <p className="campo-formulario">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={formData.password}
            onChange={handleChange}
          />
          <span>Use al menos 8 caracteres.</span>
        </p>

        {error && (
          <p className="error" role="alert">
            <strong>{error}</strong>
          </p>
        )}

        <button className="boton boton--primario boton--bloque" type="submit" disabled={cargando}>
          {cargando ? 'Creando cuenta...' : 'Crear cuenta de empresa'}
        </button>
        <Link className="boton boton--secundario boton--bloque" to="/login">
          Ya tengo cuenta
        </Link>
      </form>
    </main>
  )
}
