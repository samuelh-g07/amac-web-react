import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Vacante from './pages/Vacante';
import RegistroCandidato from './pages/RegistroCandidato';
import Login from './pages/Login';
import NoEncontrada from './pages/NoEncontrada';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />

        <Routes>
          <Route path="/" element={<Navigate to="/vacante/1" replace />} />
          <Route path="/vacante/:id" element={<Vacante />} />
          <Route path="/registro-candidato" element={<RegistroCandidato />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/mis-solicitudes"
            element={
              <main id="principal" className="pagina pagina--angosta contenedor">
                <h1>Mis solicitudes</h1>
                <p>Sección en construcción.</p>
                <Link to="/vacante/1">Volver a la vacante</Link>
              </main>
            }
          />
          <Route
            path="/empresa-vacantes"
            element={
              <main id="principal" className="pagina pagina--angosta contenedor">
                <h1>Modo empresa</h1>
                <p>Sección en construcción.</p>
                <Link to="/vacante/1">Volver a la vacante</Link>
              </main>
            }
          />

          {/* Ruta comodín para cualquier URL que no exista */}
          <Route path="*" element={<NoEncontrada />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;