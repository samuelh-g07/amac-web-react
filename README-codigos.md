# Códigos agregados

Carpeta: `C:\Users\juanp\OneDrive\Desktop\ProyectoFinalDAW`

Estos archivos no se subieron al repositorio.

## Archivos nuevos

| Archivo | Qué hace |
|---|---|
| `src/pages/MisSolicitudes.jsx` | Página Mis solicitudes. Cuenta las solicitudes y muestra la lista o el mensaje vacío. |
| `src/components/SolicitudCard.jsx` | Tarjeta de una solicitud: estatus, vacante, empresa, ubicación, fecha y acciones. |
| `src/contexts/SolicitudesContext.jsx` | Junta cada solicitud con su vacante y cancela solo las que siguen abiertas. |
| `src/contexts/AuthContext.jsx` | Guarda sesión, perfil y rol en memoria para la ruta protegida. |
| `src/components/ProtectedRoute.jsx` | Deja pasar solo si hay perfil y el rol coincide. |

## Archivos con el mismo formato que el repositorio

Sirven para que los import de esta carpeta encuentren los datos. El contenido es el mismo que `src/data/` de `amac-web-react`.

| Archivo | Qué hace |
|---|---|
| `src/data/vacantes.js` | Seis vacantes de ejemplo, categorías, jornadas y modalidades. |
| `src/data/solicitudes.js` | Cuatro solicitudes de ejemplo: `vacanteId`, `estado` y `fecha`. |

## Cómo se conecta en App

La ruta usa el mismo patrón de componente que el resto de las páginas:

```jsx
<Route
  path="/mis-solicitudes"
  element={
    <ProtectedRoute rol="candidato">
      <MisSolicitudes />
    </ProtectedRoute>
  }
/>
```

`AuthProvider` envuelve la aplicación. `entrar({ id, rol, nombre })` abre la sesión local y `salir()` la cierra.
