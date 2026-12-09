# Supabase

## Preparação local

1. Crie um projeto no Supabase para o ambiente de desenvolvimento.
2. Copie `web/.env.example` para `web/.env.local`.
3. No painel do Supabase, em **Project Settings > API**, preencha a URL do projeto e a chave pública no arquivo local.
4. Execute a migração `supabase/migrations/202612090001_initial_access.sql` no SQL Editor ou via Supabase CLI.
5. Após cadastrar o primeiro usuário, altere manualmente o seu papel para `administrator` no SQL Editor. Os demais papéis passam a ser administrados pela aplicação.

## Segurança

- Nunca use nem exponha a chave `service_role` no aplicativo web.
- O administrador gerencia contas e papéis; estudantes não podem alterar os próprios privilégios.
- Dados de estudantes devem seguir o princípio de minimização e ser sempre sintéticos nos ambientes de desenvolvimento.
