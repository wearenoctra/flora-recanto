# Flora Recanto — site institucional

Landing page da Floricultura Flora Recanto Plantas e Acessórios (São Carlos - SP).
React 19 + Vite, CSS por componente, sem bibliotecas de UI.

## Rodar e publicar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera dist/: HTML pré-renderizado + robots.txt, sitemap.xml e manifest
SITE_URL=https://www.seudominio.com.br npm run build   # alternativa a preencher seo.siteUrl
```

O build tem três etapas: `vite build` (cliente), `vite build --ssr` (gera o HTML no Node) e
`scripts/prerender.mjs` (grava o conteúdo no index.html, embute o CSS, cria meta tags, JSON-LD,
robots.txt, sitemap.xml e site.webmanifest). O navegador recebe a página completa e o React só
"hidrata" os eventos. Relatórios: `docs/RELATORIO-SEO.md` (SEO e performance) e `docs/AUDITORIA-FINAL.md` (visual e qualidade).

A pasta `dist/` funciona na raiz do domínio ou em subpasta (base relativa).

## Estrutura

```
src/
  data/site.js              ← TODOS os dados: telefone, endereço, horários, categorias, flores, dicas
  index.css                 ← paleta, tipografia, botões, animações
  hooks/                    ← useReveal (animação ao rolar), useScrolled (header)
  components/
    Header, Hero, About, Categories, SunFlowers, Gardening,
    Moments (artes de divulgação), CallToAction, Location (fachada + mapa), Footer, Logo, Icon
    illustrations/Botanicals.jsx  ← ilustrações vetoriais próprias
  fonts/                    ← Fraunces enxuta (pesos 300–400), gerada por scripts/subset-fonts.py
  entry-server.jsx          ← renderização do HTML no build
scripts/prerender.mjs       ← pré-renderização + arquivos de SEO
public/images/              ← imagens otimizadas (WebP) recortadas das artes da marca
public/favicon.*, icon-*.png, apple-touch-icon.png  ← ícones da marca
```

## Pendências antes de ir ao ar

1. **Horários de funcionamento** — domingo (8h às 12h) já está no site. Acrescente os demais dias em
   `hours` em `src/data/site.js`; quando a semana estiver completa, deixe `hoursNote: ''`.
   O JSON-LD de horários é gerado a partir dos mesmos dados (campos schemaDays/opens/closes).
2. **Logo oficial** — o símbolo em `src/components/Logo.jsx` foi redesenhado em vetor a partir das artes.
   Substitua pelo arquivo oficial (SVG de preferência) quando disponível; atualize também `public/favicon.svg`.
3. **Foto da proprietária** — a seção “A floricultura” usa a Dona Ivete da arte “10 Flores”.
   Para usar a fotografia real, salve-a em `public/images/` e troque o `src` em `src/components/About.jsx`.
4. **Fotografias** — ornamentais, frutíferas, suculentas e acessórios usam ilustrações próprias.
   Para trocar por fotos da loja, adicione `image` e `imageAlt` na categoria em `src/data/site.js`
   (o componente já usa a foto automaticamente quando existir).
5. **Domínio** — preencha `seo.siteUrl` em `src/data/site.js`. Canonical, og:url, imagens absolutas,
   url no JSON-LD e sitemap.xml passam a ser gerados automaticamente.

6. **Assinatura "Desenvolvido por NOCTRA"** — opcional, em `credits` (`src/data/site.js`). Manter só com
   autorização do proprietário; `show: false` remove. Sem link enquanto não houver endereço oficial.

## Decisões

- Nenhum dado inventado: sem depoimentos, preços, horários, números ou histórico.
- Botões de “Consultar disponibilidade” ligam para (16) 3372-9698; não há formulário falso.
- Mapa: incorporação do Google Maps sem chave de API + links para abrir no Maps e traçar rota.
- Fontes Fraunces (títulos, versão enxuta em src/fonts) e Figtree (texto, @fontsource) hospedadas no próprio site.
- Acessibilidade: HTML semântico, link “pular para o conteúdo”, foco visível, menu com Esc,
  `prefers-reduced-motion` respeitado, textos alternativos em todas as imagens.
