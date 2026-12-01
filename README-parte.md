# Parte terminada: Mis solicitudes y cancelar

Esta parte cubre la pantalla en la que el candidato consulta sus postulaciones y cancela las que siguen abiertas (RF-005 y RF-006).

La página reutiliza las clases de la Entrega 2: `solicitud`, `etiqueta-estatus`, `contenedor-solicitudes`, `cabecera-pagina` y `boton`. Los estados usan las mismas claves que `src/data/solicitudes.js`.

| Clave | Texto en pantalla | Se puede cancelar |
|---|---|---|
| `enviada` | Enviada | Sí |
| `revision` | En revisión | Sí |
| `aceptada` | Aceptada | No |
| `no-seleccionada` | No seleccionada | No |
| `cancelada` | Cancelada | No |

## Qué hace el código

1. Al abrir la página, cada solicitud se une con su vacante por `vacanteId`.
2. La tarjeta muestra el estatus, el puesto, la empresa, la colonia, el municipio y la fecha en español.
3. «Ver vacante» lleva a `/vacante/:id`.
4. «Cancelar» solo aparece en Enviada y En revisión. Antes de cambiar el estado pide confirmación. Si la persona acepta, el estado pasa a `cancelada` y el botón desaparece.
5. Aceptada, No seleccionada y Cancelada no tienen botón de cancelar. La función `cancelar` también rechaza esos estados aunque alguien la llame.
6. Si la lista queda vacía, la página dice «No hay solicitudes para mostrar» y deja el enlace «Buscar más vacantes».
7. `ProtectedRoute` con `rol="candidato"` manda a `/login` si no hay perfil y al inicio si el rol es otro. Mientras `cargando` es verdadero, muestra «Cargando…».

## Qué queda fuera de esta parte

Los datos salen de `solicitudesIniciales` y se actualizan solo en memoria. Al recargar la página, la lista vuelve al ejemplo. La sesión de `AuthContext` también vive en memoria: `entrar` y `salir` no consultan Supabase.

Para cerrar la entrega, esta pantalla tiene que leer y actualizar la tabla `solicitudes`, y el inicio de sesión tiene que crear el perfil real.
