import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(null)
  const [perfil, setPerfil] = useState(null)
  const cargando = false

  function entrar(datos) {
    setSesion({ user: { id: datos.id } })
    setPerfil({
      rol: datos.rol,
      nombre: datos.nombre,
    })
  }

  function salir() {
    setSesion(null)
    setPerfil(null)
  }

  return (
    <AuthContext.Provider value={{ sesion, perfil, cargando, entrar, salir }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
