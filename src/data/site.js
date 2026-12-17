// Informações oficiais da Flora Recanto.
// Tudo que aparece no site vem daqui: altere apenas este arquivo para atualizar dados.

export const business = {
  name: 'Flora Recanto',
  legalName: 'Floricultura Flora Recanto Plantas e Acessórios',
  tagline: 'Plante amor, colha bem-estar.',
  description:
    'Floricultura e viveiro de plantas ornamentais e frutíferas em São Carlos, com flores e acessórios para jardinagem.',
  phoneDisplay: '(16) 3372-9698',
  phoneHref: 'tel:+551633729698',
  facebook: 'https://www.facebook.com/FloriculturaFloraRecanto/',
  instagram: 'https://www.instagram.com/florarecantosc/',
  instagramHandle: '@florarecantosc',
  address: {
    street: 'Avenida Henrique Gregori, 209',
    district: 'Vila Boa Vista 1',
    city: 'São Carlos',
    state: 'SP',
    zip: '13575-000',
  },
  // Horários confirmados. Domingo vem da arte "Aberto aos domingos".
  // Acrescente os demais dias quando confirmados, ex.: { days: 'Segunda a sábado', hours: '8h às 18h' }
  // days/hours: texto exibido; schemaDays/opens/closes: usados nos dados estruturados (Schema.org).
  hours: [{ days: 'Domingo', hours: '8h às 12h', schemaDays: ['Sunday'], opens: '08:00', closes: '12:00' }],
  // Aviso exibido abaixo dos horários enquanto a semana não estiver completa (deixe '' para ocultar).
  hoursNote: 'Demais dias: ligue para confirmar o horário.',
}

const mapsQuery = encodeURIComponent(
  'Floricultura Flora Recanto Plantas e Acessórios, Avenida Henrique Gregori, 209, Vila Boa Vista 1, São Carlos - SP, 13575-000',
)

export const maps = {
  embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed&hl=pt-BR`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  place: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
}

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'floricultura', label: 'A floricultura' },
  { id: 'plantas', label: 'Plantas e flores' },
  { id: 'dicas', label: 'Dicas e inspirações' },
  { id: 'jardinagem', label: 'Jardinagem' },
  { id: 'contato', label: 'Contato' },
]

// Categorias apresentadas sem preços nem itens específicos:
// a disponibilidade é sempre confirmada por telefone.
export const categories = [
  // art: ilustração (src/components/illustrations); bg: cor do fundo do tile.
  // Para usar foto real, acrescente image, imageAlt, width e height (a foto substitui a ilustração).
  // span: 'wide' ou 'narrow' — alternam por linha para formar o zigue-zague editorial.
  {
    id: 'ornamentais',
    title: 'Plantas ornamentais',
    text: 'Folhagens e plantas ornamentais para jardim, varandas e ambientes internos.',
    art: 'monstera',
    bg: 'sage',
    span: 'wide',
  },
  {
    id: 'frutiferas',
    title: 'Plantas frutíferas',
    text: 'Mudas de plantas frutíferas para quem quer colher no próprio quintal.',
    art: 'citrus',
    bg: 'sand',
    span: 'narrow',
  },
  {
    id: 'flores',
    title: 'Flores',
    text: 'Flores para jardim, para presentear ou para decorar a casa.',
    art: 'flowers',
    bg: 'sand',
    span: 'narrow',
  },
  {
    id: 'suculentas',
    title: 'Suculentas',
    text: 'Pouca rega, muita personalidade: plantas fáceis de cuidar, ótimas para começar.',
    art: 'echeveria',
    bg: 'sage',
    span: 'wide',
  },
  {
    id: 'acessorios',
    title: 'Acessórios de jardinagem',
    text: 'Acessórios para jardinagem que ajudam a dar forma ao seu espaço verde.',
    art: 'pots',
    bg: 'sage',
    span: 'wide',
  },
  {
    id: 'kits',
    title: 'Kits e ferramentas',
    text: 'Kits de jardinagem e ferramentas de mão para plantar e trocar de vaso com mais conforto.',
    art: 'tools',
    bg: 'sand',
    span: 'narrow',
  },
]

// Conteúdo transcrito da arte "10 Flores que Adoram Sol o Dia Inteiro" da Flora Recanto.
export const sunFlowers = [
  { name: 'Primavera', latin: 'Bougainvillea', tip: 'Mais sol e seca = mais cor.' },
  { name: 'Onze-horas', latin: 'Portulaca grandiflora', tip: 'Abre quando o sol esquenta.' },
  { name: 'Hibisco', latin: 'Hibiscus rosa-sinensis', tip: 'Floração contínua em sol pleno.' },
  { name: 'Alamanda', latin: 'Allamanda cathartica', tip: 'Trombetas amarelas.' },
  { name: 'Ixora', latin: 'Ixora coccinea', tip: 'Cachos compactos o ano todo.' },
  { name: 'Girassol', latin: 'Helianthus annuus', tip: 'Segue o sol, literalmente.' },
  { name: 'Zínia', latin: 'Zinnia elegans', tip: 'Flores coloridas.' },
  { name: 'Cosmos', latin: 'Cosmos sulphureus', tip: 'Sol forte, floresce bem.' },
  { name: 'Vinca', latin: 'Catharanthus roseus', tip: 'Resistente ao calor.' },
  { name: 'Russélia', latin: 'Russelia equisetiformis', tip: 'Cascata de flores vermelhas.' },
].map((f, i) => {
  const n = String(i + 1).padStart(2, '0')
  return { ...f, image: `images/flores/flor-${n}.webp`, thumb: `images/flores/flor-${n}-thumb.webp` }
})

// Orientações gerais de cultivo (conteúdo editorial, não promessas comerciais).
export const gardeningTopics = [
  {
    title: 'Plantas fáceis de cultivar',
    text: 'Suculentas e cactos pedem pouca água e muita luz. São o melhor começo para quem ainda está pegando o jeito.',
  },
  {
    title: 'Cuidados básicos',
    text: 'Luz certa, rega na medida e um vaso com boa drenagem resolvem a maior parte dos problemas. Na dúvida, toque a terra antes de regar.',
  },
  {
    title: 'Jardinagem em casa',
    text: 'Uma janela ensolarada já é um jardim em potencial. Comece com poucas plantas e aumente a coleção aos poucos.',
  },
  {
    title: 'Ferramentas e acessórios',
    text: 'Luvas, pá e ancinho de mão deixam o plantio e a troca de vaso mais simples, e protegem as mãos.',
  },
  {
    title: 'Pequenos espaços',
    text: 'Vasos suspensos, prateleiras e jardineiras de parede levam o verde a varandas e apartamentos.',
  },
]

// ── Assinatura do desenvolvedor no rodapé ────────────────────────────────────
// OPCIONAL: só deve permanecer na versão final com autorização do proprietário.
// show: false remove a assinatura. url: deixe '' (sem link) até haver um endereço oficial.
export const credits = {
  show: true,
  name: 'NOCTRA',
  url: '',
}

// ── SEO ──────────────────────────────────────────────────────────────────────
// Domínio definitivo, SEM barra no final (ex.: 'https://www.florarecanto.com.br').
// Enquanto estiver vazio, o build não gera canonical, og:url nem sitemap.xml
// (exigem endereço absoluto). Também pode ser definido no build: SITE_URL=https://... npm run build
export const seo = {
  siteUrl: '',
  title: 'Floricultura e Viveiro em São Carlos - SP | Flora Recanto',
  description:
    'Plantas ornamentais e frutíferas, flores, suculentas e acessórios para jardinagem na Vila Boa Vista, em São Carlos. Aberto aos domingos. (16) 3372-9698.',
  ogImage: 'images/og-image.jpg',
  ogImageAlt: 'Suculentas em vaso de barro nas mãos de uma jardineira, Flora Recanto',
  locale: 'pt_BR',
}
