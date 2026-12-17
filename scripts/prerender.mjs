// Pré-renderização estática (SSG) + arquivos de SEO.
// Roda depois de `vite build` e `vite build --ssr`. Gera em dist/:
//   index.html com o conteúdo completo e as meta tags · robots.txt · sitemap.xml (com domínio) · site.webmanifest
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const ssrEntry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.m?js$/.test(f))
const { render, business, maps, seo } = await import(pathToFileURL(path.join(ssrDir, ssrEntry)).href)

const siteUrl = (process.env.SITE_URL || seo.siteUrl || '').replace(/\/+$/, '')
const abs = (p) => (siteUrl ? `${siteUrl}/${p.replace(/^\.?\//, '')}` : p)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// ── Dados estruturados: só propriedades confirmadas ──────────────────────────
const a = business.address
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Florist',
  // url, image e logo exigem endereço absoluto: só entram quando o domínio estiver definido
  ...(siteUrl && {
    '@id': `${siteUrl}/#floricultura`,
    url: `${siteUrl}/`,
    image: abs(seo.ogImage),
    logo: abs('icon-512.png'),
  }),
  name: business.legalName,
  alternateName: business.name,
  description: business.description,
  telephone: '+55-16-3372-9698',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${a.street} - ${a.district}`,
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.zip,
    addressCountry: 'BR',
  },
  hasMap: maps.place,
  sameAs: [business.facebook, business.instagram].filter(Boolean),
  ...(business.hours.length && {
    openingHoursSpecification: business.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.schemaDays.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
  }),
}

// ── <head> ───────────────────────────────────────────────────────────────────
const fonts = fs
  .readdirSync(path.join(dist, 'assets'))
  // fontes usadas no conteúdo da primeira tela (título do hero e textos)
  .filter((f) => /^(fraunces-latin-(normal|italic)|figtree-latin-400-normal)-.*\.woff2$/.test(f))

const head = [
  `<title>${esc(seo.title)}</title>`,
  `<meta name="description" content="${esc(seo.description)}" />`,
  `<meta name="robots" content="index, follow, max-image-preview:large" />`,
  `<meta name="claude:search" content="Site institucional da Floricultura Flora Recanto, floricultura e viveiro de plantas em São Carlos. Página em verde e creme com tipografia serifada, categorias de plantas, guia ilustrado de flores que gostam de sol, dicas de jardinagem, artes de divulgação, foto da fachada, mapa e rodapé com contato." />`,
  siteUrl && `<link rel="canonical" href="${siteUrl}/" />`,
  `<meta name="geo.region" content="BR-SP" />`,
  `<meta name="geo.placename" content="São Carlos" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:locale" content="${seo.locale}" />`,
  `<meta property="og:site_name" content="${esc(business.name)}" />`,
  `<meta property="og:title" content="${esc(seo.title)}" />`,
  `<meta property="og:description" content="${esc(seo.description)}" />`,
  siteUrl && `<meta property="og:url" content="${siteUrl}/" />`,
  `<meta property="og:image" content="${abs(seo.ogImage)}" />`,
  `<meta property="og:image:width" content="1200" />`,
  `<meta property="og:image:height" content="630" />`,
  `<meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:title" content="${esc(seo.title)}" />`,
  `<meta name="twitter:description" content="${esc(seo.description)}" />`,
  `<meta name="twitter:image" content="${abs(seo.ogImage)}" />`,
  ...fonts.map((f) => `<link rel="preload" href="./assets/${f}" as="font" type="font/woff2" crossorigin />`),
  `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
]
  .filter(Boolean)
  .join('\n    ')

// ── HTML final ───────────────────────────────────────────────────────────────
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('index.html sem o marcador <!--app-html-->')
// CSS embutido no <head>: ~7 kB comprimido, elimina uma requisição que bloqueava a renderização.
// As URLs relativas (fontes) passam a apontar para ./assets/, já que o CSS sai da pasta assets.
let page = template
for (const [tag, href] of [...template.matchAll(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/g)]) {
  const css = fs
    .readFileSync(path.join(dist, href), 'utf8')
    .replace(/url\((['"]?)\.\/(?!assets\/)/g, 'url($1./assets/')
  page = page.replace(tag, () => `<style>${css}</style>`)
  fs.rmSync(path.join(dist, href))
}
// O React 19 emite a pré-carga da imagem do hero no início do conteúdo (dentro do <body>);
// movê-la para o <head> faz o navegador descobri-la antes do CSS embutido.
let body = render()
const preloads = body.match(/<link rel="preload"[^>]*>/g) || []
for (const tag of preloads) body = body.replace(tag, '')
const html = page.replace('<!--app-head-->', [head, ...preloads].join('\n    ')).replace('<!--app-html-->', body)
fs.writeFileSync(path.join(dist, 'index.html'), html)

// ── robots.txt / sitemap.xml / manifest ──────────────────────────────────────
const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
)
if (siteUrl) {
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <image:image><image:loc>${abs('images/fachada-1440.webp')}</image:loc></image:image>
    <image:image><image:loc>${abs('images/arte-flores-sol-1402.webp')}</image:loc></image:image>
  </url>
</urlset>
`,
  )
} else {
  fs.rmSync(path.join(dist, 'sitemap.xml'), { force: true })
  console.warn('\n⚠  seo.siteUrl vazio: canonical, og:url e sitemap.xml não foram gerados (defina o domínio em src/data/site.js).')
}
fs.writeFileSync(
  path.join(dist, 'site.webmanifest'),
  JSON.stringify(
    {
      name: business.legalName,
      short_name: business.name,
      lang: 'pt-BR',
      start_url: './',
      display: 'browser',
      background_color: '#fbf8f2',
      theme_color: '#0f2e1c',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ),
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ pré-renderizado: dist/index.html (${(html.length / 1024).toFixed(1)} kB)${siteUrl ? ` · ${siteUrl}` : ''}`)
