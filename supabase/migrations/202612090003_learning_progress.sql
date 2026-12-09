create table public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  lesson_key text not null,
  correct_answers smallint not null check (correct_answers >= 0),
  total_answers smallint not null check (total_answers > 0),
  completed_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (student_id, lesson_key)
);

alter table public.learning_progress enable row level security;
grant select, insert, update on public.learning_progress to authenticated;

create policy "Students manage their own learning progress"
on public.learning_progress for all to authenticated
using (student_id = auth.uid())
with check (student_id = auth.uid());

create trigger learning_progress_updated_at
  before update on public.learning_progress
  for each row execute procedure public.set_updated_at();
