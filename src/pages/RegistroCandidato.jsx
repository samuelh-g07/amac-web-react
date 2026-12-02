import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const OPCIONES_INTERESES = [
  { id: 'interes-administracion', value: 'administracion', label: 'Administración y recepción' },
  { id: 'interes-ventas', value: 'ventas', label: 'Ventas' },
  { id: 'interes-educacion', value: 'educacion', label: 'Educación y cultura' },
  { id: 'interes-comercio', value: 'comercio', label: 'Comercio' },
  { id: 'interes-logistica', value: 'logistica', label: 'Logística' },
  { id: 'interes-atencion', value: 'atencion', label: 'Atención a clientes' },
];

export default function RegistroCandidato() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    telefono: '',
    edad: '',
    colonia: '',
    experiencia: '',
    intereses: [],
    terminos: false,
  });

  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'intereses') {
      setFormData((prev) => ({
        ...prev,
        intereses: checked
          ? [...prev.intereses, value]
          : prev.intereses.filter((item) => item !== value),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.terminos) {
      setError('Debe aceptar los términos y el aviso de privacidad para continuar.');
      return;
    }

    setCargando(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            rol: 'candidato',
            nombre: formData.nombre.trim(),
            telefono: formData.telefono.trim(),
            edad: Number(formData.edad),
            colonia: formData.colonia.trim(),
            experiencia: formData.experiencia.trim(),
            intereses: formData.intereses,
          },
        },
      });

      if (signUpError) {
        throw signUpError;
      }

      if (data?.user) {
        navigate('/mis-solicitudes');
      }
    } catch (err) {
      setError(err.message || 'Ocurrió un error al crear la cuenta. Intente de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <main id="principal" className="pagina pagina--angosta contenedor">
        <header className="cabecera-pagina">
          <p className="sobretitulo">Registro de candidato</p>
          <h1>Cuéntenos sobre usted</h1>
          <p>Complete sus datos de contacto, experiencia e intereses.</p>
        </header>

        <form className="tarjeta formulario-filtros" onSubmit={handleSubmit}>
          <fieldset className="grupo campo-formulario">
            <legend>Datos personales</legend>
            <p className="campo-formulario">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                required
                minLength={3}
                value={formData.nombre}
                onChange={handleChange}
              />
            </p>
            <p className="campo-formulario">
              <label htmlFor="edad">Edad</label>
              <input
                id="edad"
                name="edad"
                type="number"
                inputMode="numeric"
                min={60}
                max={120}
                title="Debe tener 60 años o más."
                required
                value={formData.edad}
                onChange={handleChange}
              />
            </p>
          </fieldset>

          <fieldset className="grupo campo-formulario">
            <legend>Contacto</legend>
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
                title="Escriba un número de teléfono de 10 dígitos, sin espacios ni guiones."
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
          </fieldset>

          <fieldset className="grupo campo-formulario">
            <legend>Ubicación</legend>
            <p className="campo-formulario">
              <label htmlFor="colonia">Colonia</label>
              <input
                id="colonia"
                name="colonia"
                type="text"
                autoComplete="address-level3"
                required
                value={formData.colonia}
                onChange={handleChange}
              />
            </p>
          </fieldset>

          <fieldset className="grupo campo-formulario">
            <legend>Experiencia</legend>
            <p className="campo-formulario">
              <label htmlFor="experiencia">Experiencia laboral</label>
              <textarea
                id="experiencia"
                name="experiencia"
                rows={5}
                placeholder="Describa sus trabajos o habilidades."
                required
                value={formData.experiencia}
                onChange={handleChange}
              />
            </p>
          </fieldset>

          <fieldset className="grupo campo-formulario">
            <legend>Acceso</legend>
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
          </fieldset>

          <fieldset className="grupo-opciones">
            <legend>Áreas de interés</legend>
            {OPCIONES_INTERESES.map((opcion) => (
              <label className="opcion" key={opcion.id} htmlFor={opcion.id}>
                <input
                  id={opcion.id}
                  type="checkbox"
                  name="intereses"
                  value={opcion.value}
                  checked={formData.intereses.includes(opcion.value)}
                  onChange={handleChange}
                />
                {opcion.label}
              </label>
            ))}
          </fieldset>

          <label className="opcion" htmlFor="terminos">
            <input
              id="terminos"
              name="terminos"
              type="checkbox"
              required
              checked={formData.terminos}
              onChange={handleChange}
            />
            <span>Acepto los términos y el aviso de privacidad.</span>
          </label>

          {error && (
            <p className="error" role="alert">
              <strong>{error}</strong>
            </p>
          )}

          <button
            className="boton boton--primario boton--bloque"
            type="submit"
            disabled={!formData.terminos || cargando}
          >
            {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
          <Link className="boton boton--secundario boton--bloque" to="/login">
            Cancelar
          </Link>
        </form>
    </main>
  );
}