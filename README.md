# O Cidadão · Guia Prático de Controle Social e Ação Cívica

Guia interativo, gratuito e apartidário para ajudar qualquer cidadão brasileiro a descobrir quem realmente responde por um problema público, verificar documentos oficiais, escolher um canal seguro de cobrança e montar pedidos formais (LAI / e-SIC / Dossiê de 1 página).

- **Site ao vivo:** https://ocidadao.netlify.app/
- **Privacidade:** 100% estático e executado no navegador — sem cadastro, sem banco de dados e sem envio de dados pessoais.

## Estrutura dos arquivos

- `index.html` — estrutura semântica, acessibilidade e metadados Open Graph (WhatsApp/redes)
- `styles.css` — layout responsivo (desktop + mobile), tema claro/escuro e impressão
- `data.js` — base única de dados (27 UFs com TCE/TCM/MPE, Teste da Caneta, Portais, Gerador, Plano 30 dias, Radar de Brasília, Quiz, Glossário e FAQ)
- `app.js` — interatividade, Localizador Cívico, Gerador de cobrança, APIs abertas da Câmara e do Senado
- `og-image.jpg` — imagem de prévia (`1200×630`) para compartilhamento
- `netlify.toml`, `robots.txt`, `sitemap.xml` — cabeçalhos de segurança, cache e indexação

## Deploy no Netlify

Este repositório não exige etapa de build (`Publish directory: .`). Basta conectar este repositório no Netlify para publicar automaticamente a cada commit em `main`.
