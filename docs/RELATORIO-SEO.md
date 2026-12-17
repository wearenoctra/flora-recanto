# Relatório — SEO, SEO local e performance

Floricultura Flora Recanto · São Carlos/SP · dezembro de 2026

## 1. Auditoria do estado anterior

| Problema encontrado | Impacto |
|---|---|
| HTML entregue com `<div id="root"></div>` vazio; todo o conteúdo dependia de JavaScript | Indexação dependia da fila de renderização do Google; nada aparecia antes do JS (FCP 2,4 s) |
| H1 sem a palavra-chave local ("Um pouco mais de verde…") | Sinal fraco para "floricultura em São Carlos" |
| Sem robots.txt, sitemap.xml, canonical e Twitter Cards | Falha no Lighthouse SEO (92) |
| CSS em arquivo separado, bloqueando a renderização | Uma ida e volta extra antes da primeira pintura |
| Fraunces variável completa (pesos 100–900), itálica com 80 kB | Fonte do LCP pesada e descoberta tarde |
| Verde-oliva `#5f7a35` em textos pequenos: 4,35:1 no creme e 3,92:1 no verde-claro | Abaixo do AA (4,5:1) |
| Foto da Dona Ivete sem `height: auto` | Imagem achatada no celular (proporção 0,54 em vez de 0,67) |
| Miniaturas de 52 px usando ilustrações de 360 px, e as 10 pré-carregadas ao abrir a página | ~130 kB desnecessários |
| Texto citava "vasos e cachepôs", itens não confirmados | Informação comercial não confirmada |

## 2. Palavras-chave e onde foram aplicadas

| Palavra-chave | Intenção | Onde |
|---|---|---|
| floricultura em São Carlos / floricultura São Carlos SP | local, transacional | title, H1, texto institucional, JSON-LD |
| viveiro de plantas em São Carlos | local | title ("Floricultura e Viveiro"), H1, texto institucional |
| loja de plantas em São Carlos | local | introdução das categorias |
| plantas ornamentais / plantas ornamentais para jardim | produto | meta description, H3 e texto da categoria, introdução |
| plantas frutíferas | produto | meta description, H3 e texto da categoria |
| flores para jardim | produto | texto e alt da categoria Flores |
| suculentas / plantas fáceis de cuidar | produto, informacional | meta description, categoria Suculentas, alt da arte |
| acessórios para jardinagem / ferramentas de jardinagem | produto | meta description, categorias, alt do kit |
| flores que gostam de sol | informacional | texto da seção de flores, alt das 10 ilustrações |

Ficaram de fora "comprar plantas em São Carlos" e "plantas para jardim" literais, porque soariam forçados no texto. A intenção de busca delas já é coberta pelas variações acima.

## 3. Resultados medidos (Lighthouse 12.8, mobile, servidor local)

| Métrica | Antes | Depois |
|---|---|---|
| Performance | 94 | 96 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 96 | 100 |
| SEO | 92 | 100 |
| FCP (simulado) | 2,4 s | 1,6 s |
| LCP (simulado, 3 rodadas) | 2,6 s | 2,7 s |
| LCP (throttling aplicado: 4G lento + CPU 4×) | — | 0,9–1,0 s |
| CLS | 0 | 0 |
| TBT | 50 ms | 10–30 ms |
| Peso total transferido | 468 KiB | 322 KiB |
| Pior interação medida (Event Timing, CPU 4×) | — | 72 ms (abrir menu) |

Observações:
- O LCP **simulado** fica em 2,7 s porque o modelo do Lighthouse considera a fonte do título obrigatória antes do texto. No navegador real, com `font-display: swap`, o texto aparece na fonte de fallback, e o LCP medido com throttling aplicado foi de 0,9–1,0 s.
- São medições de laboratório em servidor local. Os valores reais (dados de campo do Chrome/CrUX) só existem depois da publicação: consultar o PageSpeed Insights após o site estar no ar.

## 4. Pendências que dependem do proprietário

1. **Domínio definitivo** → preencher `seo.siteUrl` em `src/data/site.js`. Isso ativa automaticamente canonical, og:url, og:image absoluto, url/image/logo no JSON-LD e o sitemap.xml.
2. **Horários de segunda a sábado** → `business.hours` em `src/data/site.js` (o texto e o JSON-LD são gerados juntos).
3. **WhatsApp** → as artes mostram dois DDDs diferentes (18 e 16 99154-5299). Confirmar antes de publicar.
4. **Coordenadas geográficas** → não foram incluídas (`geo`) por não terem sido verificadas. Usar as coordenadas do Perfil da Empresa no Google.
5. **Logo oficial em vetor** e **foto real da proprietária**, para substituir a versão redesenhada e a ilustração.
6. **Endereço**: a arte de domingo diz "Rua Henrique Gregori"; o site usa "Avenida", conforme o briefing e o Google. Padronizar nas próximas artes.

## 5. Configurações na publicação

- `npm run build` gera `dist/` completo (HTML pré-renderizado, robots.txt, sitemap.xml, manifest). Hospedagem estática: Netlify, Vercel, Cloudflare Pages ou similar.
- Forçar HTTPS e escolher uma versão do domínio (com ou sem www), redirecionando a outra com 301.
- Cache: `assets/*` e `images/*` com `Cache-Control: public, max-age=31536000, immutable`; `index.html` com `no-cache`.
- Compressão Brotli ou gzip ativada (o HTML de 76 kB cai para ~15 kB).
- Google Search Console: verificar o domínio, enviar `sitemap.xml` e inspecionar a URL inicial.
- Perfil da Empresa no Google: o nome, o endereço e o telefone devem ser idênticos aos do site; adicionar a URL do site e conferir horários.
- Depois de publicar, validar em: PageSpeed Insights, Rich Results Test (resultados enriquecidos), validator.schema.org e o depurador de compartilhamento do Facebook (Open Graph).
