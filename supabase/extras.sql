alter table public.perfiles add column if not exists logo_url text;

alter table public.solicitudes add column if not exists etapa text
  check (etapa in ('Documentos', 'Entrevista', 'Decisión'));

alter table public.solicitudes add column if not exists estatus_actualizado_en timestamptz;

grant update (logo_url) on public.perfiles to authenticated;
grant update (etapa, estatus_actualizado_en) on public.solicitudes to authenticated;

create or replace function public.marcar_cambio_estatus()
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

drop trigger if exists al_cambiar_estatus on public.solicitudes;
create trigger al_cambiar_estatus
before update on public.solicitudes
for each row execute function public.marcar_cambio_estatus();

create or replace function public.aprobar_candidato(cid uuid, valor boolean)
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

drop policy if exists "El admin ve los perfiles" on public.perfiles;
create policy "El admin ve los perfiles" on public.perfiles
for select using (public.mi_rol() = 'admin');

create table if not exists public.favoritos (
  id bigint generated always as identity primary key,
  candidato_id uuid not null references public.perfiles (id) on delete cascade,
  vacante_id bigint not null references public.vacantes (id) on delete cascade,
  creada_en timestamptz not null default now(),
  unique (candidato_id, vacante_id)
);

alter table public.favoritos enable row level security;

drop policy if exists "El candidato ve sus favoritas" on public.favoritos;
create policy "El candidato ve sus favoritas" on public.favoritos
for select using (candidato_id = auth.uid());

drop policy if exists "El candidato guarda favoritas" on public.favoritos;
create policy "El candidato guarda favoritas" on public.favoritos
for insert with check (candidato_id = auth.uid() and public.mi_rol() = 'candidato');

drop policy if exists "El candidato quita favoritas" on public.favoritos;
create policy "El candidato quita favoritas" on public.favoritos
for delete using (candidato_id = auth.uid());

grant select, insert, delete on public.favoritos to authenticated;
grant usage, select on all sequences in schema public to authenticated;

insert into storage.buckets (id, name, public)
values ('logos', 'logos', true)
on conflict (id) do nothing;

drop policy if exists "Logos públicos" on storage.objects;
create policy "Logos públicos" on storage.objects
for select using (bucket_id = 'logos');

drop policy if exists "Cada empresa sube su logo" on storage.objects;
create policy "Cada empresa sube su logo" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Cada empresa cambia su logo" on storage.objects;
create policy "Cada empresa cambia su logo" on storage.objects
for update to authenticated
using (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Cada empresa borra su logo" on storage.objects;
create policy "Cada empresa borra su logo" on storage.objects
for delete to authenticated
using (
  bucket_id = 'logos'
  and (storage.foldername(name))[1] = auth.uid()::text
);
