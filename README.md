# Caetano Advocacia — site

Site estático (Astro) de página única + política de privacidade. Especificação em `.docs/`.

## Comandos

| Comando           | Ação                                              |
| ----------------- | ------------------------------------------------- |
| `npm install`     | Instala as dependências                           |
| `npm run dev`     | Servidor local em `http://localhost:4321`         |
| `npm run build`   | Gera o site estático em `dist/`                   |
| `npm run preview` | Serve o `dist/` localmente                        |
| `npm run images`  | Regera monograma, foto, fundos, ícones e imagem Open Graph a partir de `.docs/` |

## Onde editar

- **Dados e textos** (contato, áreas, correspondente, formação, dúvidas): `src/data/site.ts`
  — itens com `pendente: true` exibem um aviso de conteúdo provisório.
- **Cores e estilos** (variáveis `--cor-*`): `src/styles/global.css`
- **Domínio**: `SITE_URL` em `astro.config.mjs` e a linha `Sitemap:` em `public/robots.txt`

## Deploy

Vercel, com deploy automático a partir do branch `main` (preset Astro, saída `dist/`). `vercel.json` ativa URLs sem `.html` e cabeçalhos de cache/segurança.

## Imagens

- Retrato do advogado: `.docs/foto do adv.jpg`, recortado em círculo por `npm run images`.
- Fundos das seções: `.docs/fundos/`, imagens em domínio público ou CC0 do Wikimedia Commons. Origem e licença de cada uma em `.docs/fundos/CREDITOS.md`.
