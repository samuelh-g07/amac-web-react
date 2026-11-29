import { CATEGORIAS, JORNADAS, MODALIDADES } from '../data/vacantes'

const MUNICIPIOS = [
  'Monterrey',
  'San Pedro Garza García',
  'Guadalupe',
  'San Nicolás de los Garza',
  'Apodaca',
  'Santa Catarina',
  'General Escobedo',
]

const HORARIOS = {
  manana: 'Mañana (antes de las 14:00)',
  dia: 'Día (hasta las 17:00)',
  tarde: 'Tarde (desde las 10:00)',
}

function Filtros({ filtros, setFiltros, onLimpiar }) {
  const cambiar = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value })
  }

  const alternar = (campo, valor) => {
    const lista = filtros[campo]
    const nuevaLista = lista.includes(valor)
      ? lista.filter((v) => v !== valor)
      : [...lista, valor]
    setFiltros({ ...filtros, [campo]: nuevaLista })
  }

  return (
    <form className="tarjeta formulario-filtros" onSubmit={(e) => e.preventDefault()}>
      <h2 className="tarjeta__titulo" id="titulo-filtros">Filtrar vacantes</h2>

      <p className="campo-formulario">
        <label htmlFor="municipio">Municipio</label>
        <select id="municipio" name="municipio" value={filtros.municipio} onChange={cambiar}>
          <option value="">Todos los municipios</option>
          {MUNICIPIOS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </p>

      <p className="campo-formulario">
        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" name="categoria" value={filtros.categoria} onChange={cambiar}>
          <option value="">Todas las categorías</option>
          {Object.entries(CATEGORIAS).map(([valor, texto]) => (
            <option key={valor} value={valor}>{texto}</option>
          ))}
        </select>
      </p>

      <p className="campo-formulario">
        <label htmlFor="horario">Horario</label>
        <select id="horario" name="horario" value={filtros.horario} onChange={cambiar}>
          <option value="">Cualquier horario</option>
          {Object.entries(HORARIOS).map(([valor, texto]) => (
            <option key={valor} value={valor}>{texto}</option>
          ))}
        </select>
      </p>

      <fieldset className="grupo-opciones">
        <legend>Tipo de jornada</legend>
        {Object.entries(JORNADAS).map(([valor, texto]) => (
          <label key={valor} className="opcion" htmlFor={`jornada-${valor}`}>
            <input
              type="checkbox"
              id={`jornada-${valor}`}
              checked={filtros.jornadas.includes(valor)}
              onChange={() => alternar('jornadas', valor)}
            />
            <span>{texto}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="grupo-opciones">
        <legend>Modalidad</legend>
        {Object.entries(MODALIDADES).map(([valor, texto]) => (
          <label key={valor} className="opcion" htmlFor={`modalidad-${valor}`}>
            <input
              type="checkbox"
              id={`modalidad-${valor}`}
              checked={filtros.modalidades.includes(valor)}
              onChange={() => alternar('modalidades', valor)}
            />
            <span>{texto}</span>
          </label>
        ))}
      </fieldset>

      <p className="formulario-filtros__acciones">
        <button className="boton boton--texto" type="button" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      </p>
    </form>
  )
}

export default Filtros
