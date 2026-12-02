import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(undefined)
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setSesion(null)
      setCargando(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => setSesion(data.session))

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSesion(nuevaSesion)
    })

    return () => subscription.unsubscribe()
  }, [])

  const sesionLista = sesion !== undefined
  const usuarioId = sesion?.user?.id

  useEffect(() => {
    if (!sesionLista) return
    if (!usuarioId || !supabase) {
      setPerfil(null)
      setCargando(false)
      return
    }

    setCargando(true)
    supabase
      .from('perfiles')
      .select('*')
      .eq('id', usuarioId)
      .single()
      .then(({ data, error }) => {
        if (error) {
          setPerfil(null)
        } else {
          setPerfil(data)
        }
        setCargando(false)
      })
  }, [sesionLista, usuarioId])

  const cerrarSesion = async () => {
    if (supabase) await supabase.auth.signOut()
  }

  const actualizarPerfil = (datos) => {
    setPerfil((actual) => ({ ...actual, ...datos }))
  }

  return (
    <AuthContext.Provider value={{ sesion, perfil, cargando, cerrarSesion, actualizarPerfil }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
