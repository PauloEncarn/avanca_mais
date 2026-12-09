-- RLS define quais linhas um usuário pode acessar; estes grants permitem
-- que o papel authenticated alcance a tabela para que as políticas sejam aplicadas.

grant usage on schema public to authenticated;
grant select, update on table public.profiles to authenticated;
