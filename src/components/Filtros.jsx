export const CATEGORIAS = [
  'Administración y recepción',
  'Ventas',
  'Educación y cultura',
  'Comercio',
  'Logística',
  'Atención a clientes',
]

export const HORARIOS = ['Matutino', 'Vespertino', 'Medio tiempo', 'Fines de semana']

function Filtros({ filtros, setFiltros, onLimpiar }) {
  const cambiar = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value })
  }

  return (
    <form className="tarjeta formulario-filtros" onSubmit={(e) => e.preventDefault()}>
      <h2 className="tarjeta__titulo" id="titulo-filtros">Filtrar vacantes</h2>

      <p className="campo-formulario">
        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" name="categoria" value={filtros.categoria} onChange={cambiar}>
          <option value="">Todas las categorías</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria} value={categoria}>{categoria}</option>
          ))}
        </select>
      </p>

      <p className="campo-formulario">
        <label htmlFor="horario">Horario</label>
        <select id="horario" name="horario" value={filtros.horario} onChange={cambiar}>
          <option value="">Cualquier horario</option>
          {HORARIOS.map((horario) => (
            <option key={horario} value={horario}>{horario}</option>
          ))}
        </select>
      </p>

      <p className="formulario-filtros__acciones">
        <button className="boton boton--texto" type="button" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      </p>
    </form>
  )
}

export default Filtros
