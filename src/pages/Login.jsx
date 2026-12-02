import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { sesion, perfil, cerrarSesion } = useAuth() || {};

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data?.user) {
        setError('Correo o contraseña incorrectos');
        setCargando(false);
        return;
      }

      const { data: perfilUsuario } = await supabase
        .from('perfiles')
        .select('rol')
        .eq('id', data.user.id)
        .single();

      if (perfilUsuario?.rol === 'empresa') {
        navigate('/empresa-vacantes');
      } else {
        navigate('/mis-solicitudes');
      }
    } catch {
      setError('Correo o contraseña incorrectos');
    } finally {
      setCargando(false);
    }
  };

  const handleCerrarSesion = async () => {
    if (cerrarSesion) {
      await cerrarSesion();
    } else {
      await supabase.auth.signOut();
    }
    navigate('/login');
  };

  return (
    <>
      <a className="saltar-contenido" href="#principal">
        Saltar al contenido
      </a>

      <header className="encabezado contenedor">
        <Link className="marca-header" to="/">
          <img
            className="logo-header"
            src="/img/logo-amac.png"
            alt=""
            width="669"
            height="333"
          />
          <span className="textos-marca">
            <span className="nombre-empresa-nav">AMAC</span>
            <span className="descripcion-web-nav">Bolsa de trabajo</span>
          </span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link className="menu-movil solo-movil" to="/menu">
            <span>Menú</span>
          </Link>
          <ul className="nav-lista">
            <li>
              <Link to="/">Vacantes</Link>
            </li>
            <li>
              <Link to="/mis-solicitudes">Mis solicitudes</Link>
            </li>
            <li>
              <Link to="/login" aria-current="page">
                Iniciar sesión
              </Link>
            </li>
            <li>
              <Link to="/empresa-vacantes">Modo empresa</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main id="principal" className="pagina pagina--angosta contenedor">
        <header className="cabecera-pagina">
          <p className="sobretitulo">Acceso</p>
          <h1>Iniciar sesión</h1>
          <p>Escriba su correo electrónico y contraseña para entrar a su cuenta.</p>
        </header>

        {sesion ? (
          <section className="tarjeta" aria-label="Sesión activa">
            <p>
              Ya inició sesión como{' '}
              <strong>{perfil?.nombre || sesion.user?.email}</strong>.
            </p>
            <Link
              className="boton boton--primario boton--bloque"
              to={perfil?.rol === 'empresa' ? '/empresa-vacantes' : '/mis-solicitudes'}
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

            <Link
              className="boton boton--secundario boton--bloque"
              to="/registro-candidato"
            >
              Crear cuenta de candidato
            </Link>
          </form>
        )}
      </main>

      <aside aria-label="Ayuda de AMAC">
        <a className="ayuda" href="#contacto-amac">
          ¿Necesita ayuda? Ver contacto de AMAC
        </a>
      </aside>

      <footer className="pie contenedor">
        <p>AMAC · Empleo para personas de 60 años y más</p>
        <p>Monterrey y su zona metropolitana, Nuevo León</p>
        <div id="contacto-amac">
          <p>
            <strong>Ayuda de AMAC</strong>
          </p>
        </div>
      </footer>
    </>
  );
}