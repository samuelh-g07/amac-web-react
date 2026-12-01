import { createContext, useContext, useState } from 'react'
import { solicitudesIniciales } from '../data/solicitudes'
import { vacantes } from '../data/vacantes'

const SolicitudesContext = createContext(null)

const ABIERTAS = ['enviada', 'revision']

function unir(solicitud) {
  const vacante = vacantes.find((v) => v.id === solicitud.vacanteId)
  return { ...solicitud, vacante }
}

export function SolicitudesProvider({ children }) {
  const [solicitudes, setSolicitudes] = useState(() =>
    solicitudesIniciales.map(unir).filter((s) => s.vacante),
  )

  function cancelar(vacanteId) {
    const actual = solicitudes.find((s) => s.vacanteId === vacanteId)
    if (!actual || !ABIERTAS.includes(actual.estado)) return
    if (!window.confirm('¿Seguro que quieres cancelar esta solicitud?')) return
    setSolicitudes((lista) =>
      lista.map((s) =>
        s.vacanteId === vacanteId ? { ...s, estado: 'cancelada' } : s,
      ),
    )
  }

  return (
    <SolicitudesContext.Provider value={{ solicitudes, cancelar }}>
      {children}
    </SolicitudesContext.Provider>
  )
}

export function useSolicitudes() {
  return useContext(SolicitudesContext)
}
