# Área de discípulos da Igreja Eco

Home nova em `/` (comunidade de discípulos). A home dos e-books da fazenda passou para `/fazenda`.

## O que existe
- `/` — home com cartão de criar conta / entrar e três assistentes (respostas prontas).
- `/membros` — painel do participante: avisos, mural, quadro de discípulos e perfil.
- `/admin/discipulos` — painel do dono: aprovar pedidos, cargos, avisos, mural e senha provisória.
- `/api/discipulos/*` e `/api/admin/discipulos` — servidor. Tudo passa pelo servidor; o navegador nunca fala direto com o Supabase.

## Antes de usar (uma vez)
1. Supabase → SQL Editor → rode `supabase-discipulos.sql` (pode rodar mais de uma vez).
2. Na Vercel já devem existir `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` (ou `_ROLE_KEY`), `ADMIN_SESSION_SECRET` (16+ caracteres) e `ADMIN_PASSWORD`. Nada novo para criar.
3. Opcional: `N8N_AVISO_URL` avisa no Telegram quando alguém se inscreve ou pede para ser discípulo.

## Regras
- Inscrito vê avisos. Discípulo (aprovado em `/admin/discipulos`) também escreve no mural e vê o quadro.
- WhatsApp e e-mail nunca aparecem para outros discípulos; o quadro mostra nome, cidade, estado e apresentação de quem marcou "quero aparecer".
- Esqueceu a senha: o dono gera uma senha provisória em `/admin/discipulos`; a pessoa troca em "Meu perfil".
