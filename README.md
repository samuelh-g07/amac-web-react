# AMAC — Bolsa de trabajo

Aplicación web para que personas de 60 años y más consulten empleos en Monterrey y su zona metropolitana, se postulen y las empresas publiquen vacantes. La entrega final usa React, Supabase y Vercel.

Repositorio: https://github.com/samuelh-g07/amac-web-react

Sitio: https://amac-web-react-nine.vercel.app

El SQL que crea las tablas, el trigger, las funciones y las políticas está en `supabase/esquema.sql`. Los puntos extra (admin, favoritos, logo, etapas y fecha de estatus) están en `supabase/extras.sql`.

## Integrantes

| Integrante | Usuario de GitHub | Qué hizo |
|---|---|---|
| Samuel Holguín | samuelh-g07 | Creó el proyecto, las rutas iniciales, los filtros, los iconos y la tarjeta de vacante. |
| Diego Velázquez | diegovelazquezgit | Publicó la aplicación en Vercel, conectó el repositorio y dejó el sitio en línea. |
| Juan Pablo Ramos | JuanPRamos2 | Creó el proyecto de Supabase, las tablas, las políticas RLS, la conexión de la app con la base y los puntos extra. |

## Tecnologías

- React 19 y React Router
- Vite 8
- Supabase: PostgreSQL, Auth, Row Level Security y Storage
- Vercel

## Cómo correrlo en local

```bash
npm install
```

Copia `.env.example` a `.env.local` y pon la Project URL y la publishable key del proyecto de Supabase. No uses la secret key. No subas `.env` ni `.env.local`.

```bash
npm run dev
```

La app abre en http://localhost:5173. Si cambias el archivo de entorno, detén el servidor y vuelve a correr `npm run dev`.

En Vercel, las mismas dos variables van en el entorno Production, como Config, porque empiezan con `VITE_`. Después hay que redeployar.

## Diagrama

```mermaid
erDiagram
  AUTH_USERS ||--|| PERFILES : tiene
  PERFILES ||--o{ VACANTES : publica
  PERFILES ||--o{ SOLICITUDES : envia
  VACANTES ||--o{ SOLICITUDES : recibe
  PERFILES ||--o{ FAVORITOS : guarda
  VACANTES ||--o{ FAVORITOS : aparece

  PERFILES {
    uuid id
    text rol
    text nombre
    text telefono
    int edad
    text colonia
    text experiencia
    text giro
    boolean aprobado
    text logo_url
  }
  VACANTES {
    bigint id
    uuid empresa_id
    text titulo
    numeric sueldo
    text ubicacion
    text horario
    text categoria
    text estado
  }
  SOLICITUDES {
    bigint id
    bigint vacante_id
    uuid candidato_id
    text estatus
    text etapa
    timestamptz estatus_actualizado_en
  }
  FAVORITOS {
    bigint id
    uuid candidato_id
    bigint vacante_id
  }
```

`perfiles.id` es el mismo id del usuario en Supabase Auth. Al registrarse, el trigger `crear_perfil` crea la fila. Una solicitud no puede repetirse para la misma vacante y el mismo candidato.

## Políticas RLS

| Política | Qué protege |
|---|---|
| Cada quien ve su perfil | Un usuario solo lee su propia fila de `perfiles`. |
| Todos ven los perfiles de empresas | El listado puede mostrar el nombre de la empresa. |
| La empresa ve a quien aplicó a sus vacantes | La empresa lee el perfil de quien se postuló a sus vacantes. |
| Cada quien edita su perfil | Solo puede cambiar su fila, y no el rol ni `aprobado`. |
| El admin ve los perfiles | Un admin puede ver a los candidatos para aprobarlos. |
| Ver vacantes activas o las propias | El público ve las activas. La empresa también ve las suyas pausadas o cerradas. |
| El candidato sigue viendo las vacantes a las que aplicó | Una vacante pausada sigue visible para quien ya se postuló. |
| Solo empresas publican, a su nombre | Una empresa solo inserta vacantes con su propio id. |
| La empresa edita sus vacantes | Solo cambia el estado de las vacantes que publicó. |
| Candidato ve las suyas; empresa ve las de sus vacantes | Cada quien lee solo las solicitudes que le corresponden. |
| Solo candidatos aprobados se postulan | El insert exige candidato aprobado y estatus `Enviada`. |
| Candidato cancela si no está resuelta | Solo pasa a `Cancelada` si estaba `Enviada` o `En revisión`. |
| Empresa cambia el estatus | La empresa pone `En revisión`, `Aceptada` o `Rechazada`. |
| El candidato ve, guarda y quita sus favoritas | Las favoritas son solo del candidato que las guardó. |
| Logos públicos y políticas del bucket `logos` | Cualquiera puede ver el archivo. Solo la empresa escribe el suyo. |

## Requerimientos

| RF | Función | Estado |
|---|---|---|
| RF-001 | Listado de vacantes activas desde la base | ✅ |
| RF-002, RF-007 | Búsqueda por título o ubicación, filtro por horario o categoría, mensaje vacío | ✅ |
| RF-003, RF-051 | Detalle de la vacante y botón Llamar solo si hay teléfono | ✅ |
| RF-011, RF-012, RF-013 | Registro de candidato, con términos obligatorios | ✅ |
| RF-008, RF-009 | Inicio y cierre de sesión, con error genérico | ✅ |
| RF-004, RF-054 | Postularme solo si está aprobado, sin postularse dos veces | ✅ |
| RF-005, RF-006 | Mis solicitudes y cancelar, con confirmación | ✅ |
| RF-015 | Registro de empresa | ✅ |
| RF-019 | Publicar vacante. El teléfono solo si acepta llamadas | ✅ |
| RF-020, RF-021 | Mis vacantes, con pausar, reanudar y cerrar | ✅ |
| RF-022, RF-024 | Solicitudes recibidas y cambio de estatus | ✅ |
| RF-010 | Rutas protegidas por rol y RLS | ✅ |
| RF-054 extra | Panel de admin para aprobar candidatos | ✅ |
| RF-014, RF-017 | Editar perfil del candidato y de la empresa | ✅ |
| RF-016 | Logo de empresa en Supabase Storage | ✅ |
| RF-041 | Vacantes favoritas | ✅ |
| RF-029 | Recuperar contraseña | ✅ |
| RF-055 | Etapas del proceso: Documentos, Entrevista, Decisión | ✅ |
| RF-024 extra | Fecha del cambio de estatus | ✅ |

## Cuentas de prueba

El candidato aprobado tiene `aprobado` en true. El otro se deja en false. La empresa tiene `rol` = `empresa`. El admin tiene `rol` = `admin`.

| Uso | Correo | Contraseña |
|---|---|---|
| Candidato aprobado | samual.holguin@udem.edu | samuelsamuel650741! |
| Candidato sin aprobar | juan.perez@amac.com | demo123! |
| Empresa | empresa@amac.com | demo123 |
| Admin | admin@amac.com | demo123 |

## supabase/esquema.sql

```sql
create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  rol text not null default 'candidato'
    check (rol in ('candidato', 'empresa', 'admin')),
  nombre text not null,
  telefono text,
  edad int check (edad between 18 and 120),
  colonia text,
  experiencia text,
  giro text,
  aprobado boolean not null default false,
  creado_en timestamptz not null default now()
);

create table public.vacantes (
  id bigint generated always as identity primary key,
  empresa_id uuid not null references public.perfiles (id) on delete cascade,
  titulo text not null,
  sueldo numeric(10,2) not null check (sueldo > 0),
  ubicacion text not null,
  horario text not null
    check (horario in ('Matutino', 'Vespertino', 'Medio tiempo', 'Fines de semana')),
  categoria text not null,
  descripcion text not null,
  requisitos text not null,
  prestaciones text not null,
  telefono_contacto text,
  estado text not null default 'activa'
    check (estado in ('activa', 'pausada', 'cerrada')),
  creada_en timestamptz not null default now()
);

create table public.solicitudes (
  id bigint generated always as identity primary key,
  vacante_id bigint not null references public.vacantes (id) on delete cascade,
  candidato_id uuid not null references public.perfiles (id) on delete cascade,
  estatus text not null default 'Enviada'
    check (estatus in ('Enviada', 'En revisión', 'Aceptada', 'Rechazada', 'Cancelada')),
  creada_en timestamptz not null default now(),
  unique (vacante_id, candidato_id)
);

create function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfiles (id, rol, nombre, telefono, edad, colonia, experiencia, giro)
  values (
    new.id,
    case when new.raw_user_meta_data->>'rol' = 'empresa' then 'empresa' else 'candidato' end,
    coalesce(new.raw_user_meta_data->>'nombre', 'Sin nombre'),
    new.raw_user_meta_data->>'telefono',
    nullif(new.raw_user_meta_data->>'edad', '')::int,
    new.raw_user_meta_data->>'colonia',
    new.raw_user_meta_data->>'experiencia',
    new.raw_user_meta_data->>'giro'
  );
  return new;
end;
$$;

create trigger al_crear_usuario
after insert on auth.users
for each row execute function public.crear_perfil();

create function public.mi_rol()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select rol from public.perfiles where id = auth.uid()
$$;

create function public.candidato_aprobado()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.perfiles
    where id = auth.uid() and rol = 'candidato' and aprobado
  )
$$;

create function public.candidato_aplico(vid bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.solicitudes
    where vacante_id = vid and candidato_id = auth.uid()
  )
$$;

create function public.empresa_ve_candidato(cid uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.solicitudes s
    join public.vacantes v on v.id = s.vacante_id
    where s.candidato_id = cid and v.empresa_id = auth.uid()
  )
$$;

alter table public.perfiles enable row level security;
alter table public.vacantes enable row level security;
alter table public.solicitudes enable row level security;

create policy "Cada quien ve su perfil" on public.perfiles
for select using (id = auth.uid());

create policy "Todos ven los perfiles de empresas" on public.perfiles
for select using (rol = 'empresa');

create policy "La empresa ve a quien aplicó a sus vacantes" on public.perfiles
for select using (public.empresa_ve_candidato(id));

create policy "Cada quien edita su perfil" on public.perfiles
for update using (id = auth.uid()) with check (id = auth.uid());

revoke update on public.perfiles from anon, authenticated;
grant update (nombre, telefono, edad, colonia, experiencia, giro)
on public.perfiles to authenticated;

create policy "Ver vacantes activas o las propias" on public.vacantes
for select using (estado = 'activa' or empresa_id = auth.uid());

create policy "El candidato sigue viendo las vacantes a las que aplicó" on public.vacantes
for select using (public.candidato_aplico(id));

create policy "Solo empresas publican, a su nombre" on public.vacantes
for insert with check (empresa_id = auth.uid() and public.mi_rol() = 'empresa');

create policy "La empresa edita sus vacantes" on public.vacantes
for update using (empresa_id = auth.uid()) with check (empresa_id = auth.uid());

create policy "Candidato ve las suyas; empresa ve las de sus vacantes" on public.solicitudes
for select using (
  candidato_id = auth.uid()
  or exists (
    select 1 from public.vacantes v
    where v.id = vacante_id and v.empresa_id = auth.uid()
  )
);

create policy "Solo candidatos aprobados se postulan" on public.solicitudes
for insert with check (
  candidato_id = auth.uid()
  and estatus = 'Enviada'
  and public.candidato_aprobado()
);

create policy "Candidato cancela si no está resuelta" on public.solicitudes
for update
using (candidato_id = auth.uid() and estatus in ('Enviada', 'En revisión'))
with check (candidato_id = auth.uid() and estatus = 'Cancelada');

create policy "Empresa cambia el estatus" on public.solicitudes
for update
using (
  estatus <> 'Cancelada'
  and exists (
    select 1 from public.vacantes v
    where v.id = vacante_id and v.empresa_id = auth.uid()
  )
)
with check (
  estatus in ('En revisión', 'Aceptada', 'Rechazada')
  and exists (
    select 1 from public.vacantes v
    where v.id = vacante_id and v.empresa_id = auth.uid()
  )
);

revoke update on public.solicitudes from anon, authenticated;
grant update (estatus) on public.solicitudes to authenticated;

alter table public.perfiles add column logo_url text;

alter table public.solicitudes add column etapa text
  check (etapa in ('Documentos', 'Entrevista', 'Decisión'));

alter table public.solicitudes add column estatus_actualizado_en timestamptz;

grant update (logo_url) on public.perfiles to authenticated;
grant update (etapa, estatus_actualizado_en) on public.solicitudes to authenticated;

create function public.marcar_cambio_estatus()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.estatus is distinct from old.estatus or new.etapa is distinct from old.etapa then
    new.estatus_actualizado_en = now();
  end if;
  return new;
end;
$$;

create trigger al_cambiar_estatus
before update on public.solicitudes
for each row execute function public.marcar_cambio_estatus();

create function public.aprobar_candidato(cid uuid, valor boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select rol from public.perfiles where id = auth.uid()) is distinct from 'admin' then
    raise exception 'No autorizado';
  end if;

  update public.perfiles
  set aprobado = valor
  where id = cid and rol = 'candidato';
end;
$$;

grant execute on function public.aprobar_candidato(uuid, boolean) to authenticated;

create policy "El admin ve los perfiles" on public.perfiles
for select using (public.mi_rol() = 'admin');

create table public.favoritos (
  id bigint generated always as identity primary key,
  candidato_id uuid not null references public.perfiles (id) on delete cascade,
  vacante_id bigint not null references public.vacantes (id) on delete cascade,
  creada_en timestamptz not null default now(),
  unique (candidato_id, vacante_id)
);

alter table public.favoritos enable row level security;

create policy "El candidato ve sus favoritas" on public.favoritos
for select using (candidato_id = auth.uid());

create policy "El candidato guarda favoritas" on public.favoritos
for insert with check (candidato_id = auth.uid() and public.mi_rol() = 'candidato');

create policy "El candidato quita favoritas" on public.favoritos
for delete using (candidato_id = auth.uid());

grant select, insert, delete on public.favoritos to authenticated;
grant usage, select on all sequences in schema public to authenticated;

insert into storage.buckets (id, name, public)
values ('logos', 'logos', true)
on conflict (id) do nothing;

create policy "Logos públicos" on storage.objects
for select using (bucket_id = 'logos');

create policy "Cada empresa sube su logo" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Cada empresa cambia su logo" on storage.objects
for update to authenticated
using (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Cada empresa borra su logo" on storage.objects
for delete to authenticated
using (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);
```
