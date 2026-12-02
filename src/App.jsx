import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import MisSolicitudes from './pages/MisSolicitudes'
import Vacantes from './pages/Vacantes'
import Vacante from './pages/Vacante'
import RegistroCandidato from './pages/RegistroCandidato'
import NoEncontrada from './pages/NoEncontrada'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Vacantes />} />
        <Route path="/vacante/:id" element={<Vacante />} />
        <Route path="/registro-candidato" element={<RegistroCandidato />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/mis-solicitudes"
          element={
            <ProtectedRoute rol="candidato">
              <MisSolicitudes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empresa-vacantes"
          element={
            <main id="principal" className="pagina contenedor">
              <h1>Mis vacantes</h1>
              <p>Sección en construcción.</p>
            </main>
          }
        />
        <Route
          path="/publicar-vacante"
          element={
            <main id="principal" className="pagina contenedor">
              <h1>Publicar vacante</h1>
              <p>Sección en construcción.</p>
            </main>
          }
        />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
