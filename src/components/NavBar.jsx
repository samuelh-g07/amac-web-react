import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function NavBar() {
  const { sesion, perfil, cerrarSesion } = useAuth() || {};
  const navigate = useNavigate();

  const rol = perfil?.rol;

  const handleSalir = async () => {
    if (cerrarSesion) {
      await cerrarSesion();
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
            {/* 1. Visitante (sin sesión iniciada) */}
            {!sesion && (
              <>
                <li>
                  <NavLink to="/">Vacantes</NavLink>
                </li>
                <li>
                  <NavLink to="/registro-candidato">Crear cuenta</NavLink>
                </li>
                <li>
                  <NavLink to="/registro-empresa">Registrar empresa</NavLink>
                </li>
                <li>
                  <NavLink to="/login">Iniciar sesión</NavLink>
                </li>
              </>
            )}

            {/* 2. Rol: Candidato */}
            {sesion && rol === 'candidato' && (
              <>
                <li>
                  <NavLink to="/">Vacantes</NavLink>
                </li>
                <li>
                  <NavLink to="/mis-solicitudes">Mis solicitudes</NavLink>
                </li>
                <li>
                  <NavLink to="/favoritos">Favoritas</NavLink>
                </li>
                <li>
                  <NavLink to="/perfil">Mi perfil</NavLink>
                </li>
                <li>
                  <button
                    type="button"
                    className="enlace-accion"
                    onClick={handleSalir}
                    style={{ color: '#ffffff' }}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}

            {/* 3. Rol: Empresa */}
            {sesion && rol === 'empresa' && (
              <>
                <li>
                  <NavLink to="/empresa-vacantes">Mis vacantes</NavLink>
                </li>
                <li>
                  <NavLink to="/publicar-vacante">Publicar vacante</NavLink>
                </li>
                <li>
                  <NavLink to="/perfil">Mi perfil</NavLink>
                </li>
                <li>
                  <button
                    type="button"
                    className="enlace-accion"
                    onClick={handleSalir}
                    style={{ color: '#ffffff' }}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}

            {/* 4. Rol: Administrador (o fallback si hay sesión sin rol definido aún) */}
            {sesion && rol !== 'candidato' && rol !== 'empresa' && (
              <>
                <li>
                  <NavLink to="/">Vacantes</NavLink>
                </li>
                {rol === 'admin' && (
                  <li>
                    <NavLink to="/admin">Administración</NavLink>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    className="enlace-accion"
                    onClick={handleSalir}
                    style={{ color: '#ffffff' }}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </header>
    </>
  );
}