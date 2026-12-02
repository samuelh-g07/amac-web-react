import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import MisSolicitudes from './pages/MisSolicitudes'
import Vacantes from './pages/Vacantes'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Vacantes />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/mis-solicitudes"
        element={
          <ProtectedRoute rol="candidato">
            <MisSolicitudes />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
