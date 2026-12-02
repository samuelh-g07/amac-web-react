import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Login() {
  const { entrar } = useAuth()
  const navigate = useNavigate()
  const [rol, setRol] = useState('candidato')

  function enviar(evento) {
    evento.preventDefault()
    entrar({
      id: 'local',
      rol,
      nombre: rol === 'empresa' ? 'Empresa de prueba' : 'Candidato de prueba',
    })
    navigate(rol === 'candidato' ? '/mis-solicitudes' : '/')
  }

  return (
    <main id="principal" className="pagina contenedor">
      <header className="cabecera-pagina">
        <h1>Iniciar sesión</h1>
        <p>Esta entrada es local. El registro real queda para Supabase Auth.</p>
      </header>
      <form className="tarjeta" onSubmit={enviar}>
        <p className="campo-formulario">
          <label htmlFor="rol">Entrar como</label>
          <select id="rol" value={rol} onChange={(evento) => setRol(evento.target.value)}>
            <option value="candidato">Candidato</option>
            <option value="empresa">Empresa</option>
          </select>
        </p>
        <button className="boton boton--primario" type="submit">
          Entrar
        </button>
      </form>
    </main>
  )
}

export default Login
