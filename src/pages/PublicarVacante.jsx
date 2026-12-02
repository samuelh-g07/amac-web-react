import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CATEGORIAS, HORARIOS } from '../components/Filtros'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const inicial = {
  titulo: '',
  sueldo: '',
  ubicacion: '',
  horario: '',
  categoria: '',
  descripcion: '',
  requisitos: '',
  prestaciones: '',
  porTelefono: false,
  telefono: '',
}

export default function PublicarVacante() {
  const navigate = useNavigate()
  const { sesion } = useAuth() || {}
  const [formData, setFormData] = useState(inicial)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!supabase || !sesion?.user?.id) {
      setError('Inicie sesión como empresa para publicar.')
      return
    }

    if (Number(formData.sueldo) <= 0) {
      setError('El sueldo debe ser mayor a cero.')
      return
    }

    setCargando(true)

    const { error: insertError } = await supabase.from('vacantes').insert({
      empresa_id: sesion.user.id,
      titulo: formData.titulo.trim(),
      sueldo: Number(formData.sueldo),
      ubicacion: formData.ubicacion.trim(),
      horario: formData.horario,
      categoria: formData.categoria,
      descripcion: formData.descripcion.trim(),
      requisitos: formData.requisitos.trim(),
      prestaciones: formData.prestaciones.trim(),
      telefono_contacto: formData.porTelefono ? formData.telefono.trim() : null,
      estado: 'activa',
    })

    setCargando(false)

    if (insertError) {
      setError('No se pudo publicar la vacante. Revise los datos e intente de nuevo.')
      return
    }

    navigate('/empresa-vacantes')
  }

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">Espacio de empresa</p>
        <h1>Publicar vacante</h1>
        <p>Todos los campos son obligatorios. El teléfono solo si acepta postulaciones por llamada.</p>
      </header>

      <form className="tarjeta formulario-filtros" onSubmit={handleSubmit}>
        <p className="campo-formulario">
          <label htmlFor="titulo">Puesto</label>
          <input id="titulo" name="titulo" required value={formData.titulo} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="sueldo">Sueldo mensual</label>
          <input id="sueldo" name="sueldo" type="number" min="1" step="0.01" required value={formData.sueldo} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="ubicacion">Ubicación</label>
          <input id="ubicacion" name="ubicacion" required value={formData.ubicacion} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="horario">Horario</label>
          <select id="horario" name="horario" required value={formData.horario} onChange={handleChange}>
            <option value="">Elija un horario</option>
            {HORARIOS.map((horario) => (
              <option key={horario} value={horario}>{horario}</option>
            ))}
          </select>
        </p>
        <p className="campo-formulario">
          <label htmlFor="categoria">Categoría</label>
          <select id="categoria" name="categoria" required value={formData.categoria} onChange={handleChange}>
            <option value="">Elija una categoría</option>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>
        </p>
        <p className="campo-formulario">
          <label htmlFor="descripcion">Descripción</label>
          <textarea id="descripcion" name="descripcion" rows={4} required value={formData.descripcion} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="requisitos">Requisitos</label>
          <textarea id="requisitos" name="requisitos" rows={4} required value={formData.requisitos} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="prestaciones">Prestaciones</label>
          <textarea id="prestaciones" name="prestaciones" rows={3} required value={formData.prestaciones} onChange={handleChange} />
        </p>
        <label className="opcion" htmlFor="porTelefono">
          <input
            id="porTelefono"
            name="porTelefono"
            type="checkbox"
            checked={formData.porTelefono}
            onChange={handleChange}
          />
          También acepto postulaciones por teléfono
        </label>
        {formData.porTelefono && (
          <p className="campo-formulario">
            <label htmlFor="telefono">Teléfono de contacto</label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              minLength={10}
              maxLength={10}
              required
              value={formData.telefono}
              onChange={handleChange}
            />
          </p>
        )}

        {error && (
          <p className="error" role="alert">
            <strong>{error}</strong>
          </p>
        )}

        <button className="boton boton--primario boton--bloque" type="submit" disabled={cargando}>
          {cargando ? 'Publicando...' : 'Publicar vacante'}
        </button>
        <Link className="boton boton--secundario boton--bloque" to="/empresa-vacantes">
          Cancelar
        </Link>
      </form>
    </main>
  )
}
