import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import MisSolicitudes from './pages/MisSolicitudes'
import Vacantes from './pages/Vacantes'
import Vacante from './pages/Vacante'
import RegistroCandidato from './pages/RegistroCandidato'
import RegistroEmpresa from './pages/RegistroEmpresa'
import PublicarVacante from './pages/PublicarVacante'
import EmpresaVacantes from './pages/EmpresaVacantes'
import NoEncontrada from './pages/NoEncontrada'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Vacantes />} />
        <Route path="/vacante/:id" element={<Vacante />} />
        <Route path="/registro-candidato" element={<RegistroCandidato />} />
        <Route path="/registro-empresa" element={<RegistroEmpresa />} />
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
            <ProtectedRoute rol="empresa">
              <EmpresaVacantes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/publicar-vacante"
          element={
            <ProtectedRoute rol="empresa">
              <PublicarVacante />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
