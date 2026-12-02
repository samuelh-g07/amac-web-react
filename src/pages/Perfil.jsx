import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function Perfil() {
  const { sesion, perfil, actualizarPerfil } = useAuth() || {}
  const esEmpresa = perfil?.rol === 'empresa'
  const [formData, setFormData] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (!perfil) return
    setFormData({
      nombre: perfil.nombre || '',
      telefono: perfil.telefono || '',
      edad: perfil.edad || '',
      colonia: perfil.colonia || '',
      experiencia: perfil.experiencia || '',
      giro: perfil.giro || '',
    })
  }, [perfil])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const guardar = async (e) => {
    e.preventDefault()
    setMensaje('')
    setError('')
    setGuardando(true)

    const cambios = esEmpresa
      ? {
          nombre: formData.nombre.trim(),
          telefono: formData.telefono.trim(),
          giro: formData.giro.trim(),
        }
      : {
          nombre: formData.nombre.trim(),
          telefono: formData.telefono.trim(),
          edad: Number(formData.edad),
          colonia: formData.colonia.trim(),
          experiencia: formData.experiencia.trim(),
        }

    const { error: errorUpdate } = await supabase
      .from('perfiles')
      .update(cambios)
      .eq('id', sesion.user.id)

    setGuardando(false)
    if (errorUpdate) {
      setError('No se pudo guardar el perfil.')
      return
    }
    if (actualizarPerfil) actualizarPerfil(cambios)
    setMensaje('Perfil actualizado.')
  }

  const subirLogo = async (e) => {
    const archivo = e.target.files?.[0]
    if (!archivo || !sesion?.user?.id) return
    setMensaje('')
    setError('')

    const ruta = `${sesion.user.id}/logo`
    const { error: errorArchivo } = await supabase.storage
      .from('logos')
      .upload(ruta, archivo, { upsert: true, contentType: archivo.type })

    if (errorArchivo) {
      setError('No se pudo subir el logo. Confirme que ya ejecutó supabase/extras.sql.')
      return
    }

    const { data } = supabase.storage.from('logos').getPublicUrl(ruta)
    const logo_url = `${data.publicUrl}?v=${Date.now()}`
    const { error: errorUpdate } = await supabase
      .from('perfiles')
      .update({ logo_url })
      .eq('id', sesion.user.id)

    if (errorUpdate) {
      setError('El archivo se subió, pero no se pudo guardar en el perfil.')
      return
    }
    if (actualizarPerfil) actualizarPerfil({ logo_url })
    setMensaje('Logo actualizado.')
  }

  if (!formData) return <main id="principal" className="pagina contenedor"><p role="status">Cargando…</p></main>

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
      <header className="cabecera-pagina">
        <p className="sobretitulo">{esEmpresa ? 'Empresa' : 'Candidato'}</p>
        <h1>Editar perfil</h1>
      </header>

      <form className="tarjeta formulario-filtros" onSubmit={guardar}>
        <p className="campo-formulario">
          <label htmlFor="nombre">{esEmpresa ? 'Nombre de la empresa' : 'Nombre'}</label>
          <input id="nombre" name="nombre" required minLength={3} value={formData.nombre} onChange={handleChange} />
        </p>
        <p className="campo-formulario">
          <label htmlFor="telefono">Teléfono</label>
          <input id="telefono" name="telefono" type="tel" pattern="[0-9]{10}" minLength={10} maxLength={10} required value={formData.telefono} onChange={handleChange} />
        </p>
        {esEmpresa ? (
          <p className="campo-formulario">
            <label htmlFor="giro">Giro</label>
            <input id="giro" name="giro" required value={formData.giro} onChange={handleChange} />
          </p>
        ) : (
          <>
            <p className="campo-formulario">
              <label htmlFor="edad">Edad</label>
              <input id="edad" name="edad" type="number" min={60} max={120} required value={formData.edad} onChange={handleChange} />
            </p>
            <p className="campo-formulario">
              <label htmlFor="colonia">Colonia</label>
              <input id="colonia" name="colonia" required value={formData.colonia} onChange={handleChange} />
            </p>
            <p className="campo-formulario">
              <label htmlFor="experiencia">Experiencia</label>
              <textarea id="experiencia" name="experiencia" rows={4} required value={formData.experiencia} onChange={handleChange} />
            </p>
          </>
        )}

        {mensaje && <p role="status">{mensaje}</p>}
        {error && <p role="alert">{error}</p>}

        <button className="boton boton--primario boton--bloque" type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar cambios'}
        </button>
      </form>

      {esEmpresa && (
        <section className="tarjeta" aria-label="Logo de la empresa">
          <h2>Logo</h2>
          {perfil.logo_url && <img src={perfil.logo_url} alt="" width="120" height="120" />}
          <p className="campo-formulario">
            <label htmlFor="logo">Subir logo</label>
            <input id="logo" type="file" accept="image/png,image/jpeg,image/webp" onChange={subirLogo} />
          </p>
        </section>
      )}
    </main>
  )
}
