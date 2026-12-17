// Ilustrações botânicas próprias da Flora Recanto — um sistema único para as categorias:
// mesmo quadro (480×480), mesmo disco claro ao fundo, mesma paleta chapada e mesmo peso de traço.
// Usam preserveAspectRatio "meet": o desenho nunca é cortado, e a cor de fundo vem do container,
// então o mesmo arquivo funciona em qualquer proporção de tile (desktop, tablet e celular).
// Quando houver fotos reais de cada categoria, troque em src/data/site.js (campos image/imageAlt).

export const C = {
  forest: '#0f2e1c',
  green: '#1d4a2c',
  leaf: '#5f7a35',
  leafLight: '#7f9a4a',
  leafPale: '#a9bb7a',
  moss: '#a3b04a',
  sage: '#e4e9d6',
  cream: '#f7f2e8',
  sand: '#ecdfc9',
  terra: '#a9603a',
  terraLight: '#bf7650',
  terraDark: '#8a4a2b',
  orange: '#e08a2e',
  coral: '#d4553a',
  wood: '#c9955c',
  steel: '#3e4a43',
}

const VB = '0 0 480 480'

function Frame({ label, children }) {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      <circle cx="240" cy="232" r="176" fill={C.cream} opacity="0.75" />
      {children}
    </svg>
  )
}

// vaso de barro: boca larga, base estreita, borda mais escura
function Pot({ x, y, w, h, color = C.terra }) {
  const t = w / 2
  const b = w * 0.36
  return (
    <g>
      <path d={`M${x - t} ${y} L${x + t} ${y} L${x + b} ${y + h} L${x - b} ${y + h} Z`} fill={color} />
      <rect x={x - t - 7} y={y - 16} width={w + 14} height={22} rx="2" fill={C.terraDark} />
      <path d={`M${x - t + 10} ${y + 14} L${x + t - 10} ${y + 14}`} stroke={C.terraDark} strokeOpacity="0.25" strokeWidth="2" />
    </g>
  )
}

// folha lanceolada genérica (base em 0,0, ponta para cima)
function Leaf({ x, y, rot = 0, len = 60, w = 18, fill = C.leaf, vein = true }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        d={`M0 0 C${w} ${-len * 0.25} ${w} ${-len * 0.7} 0 ${-len} C${-w} ${-len * 0.7} ${-w} ${-len * 0.25} 0 0 Z`}
        fill={fill}
      />
      {vein && <path d={`M0 -4 L0 ${-len + 8}`} stroke={C.forest} strokeOpacity="0.28" strokeWidth="1.6" />}
    </g>
  )
}

/* ── Plantas ornamentais: costela-de-adão ─────────────────────────────── */
function MonsteraLeaf({ id, transform, fill }) {
  const ys = [-46, -96, -146, -192]
  return (
    <g transform={transform}>
      <mask id={id} maskUnits="userSpaceOnUse" x="-160" y="-280" width="320" height="320">
        <path
          d="M0 0 C-22 16 -72 20 -98 -12 C-128 -52 -124 -152 -72 -206 C-46 -233 -16 -242 0 -246 C16 -242 46 -233 72 -206 C124 -152 128 -52 98 -12 C72 20 22 16 0 0 Z"
          fill="#fff"
        />
        {ys.map((y, i) => (
          <g key={y} fill="#000">
            {/* fendas: largas na borda, finas perto da nervura */}
            <path d={`M-150 ${y - 7} L-150 ${y + 9} L-24 ${y - 26} L-26 ${y - 30} Z`} />
            <path d={`M150 ${y - 7} L150 ${y + 9} L24 ${y - 26} L26 ${y - 30} Z`} />
            {i < 3 && (
              <>
                <ellipse cx="-44" cy={y - 30} rx="9" ry="3.6" transform={`rotate(-28 -44 ${y - 30})`} />
                <ellipse cx="44" cy={y - 30} rx="9" ry="3.6" transform={`rotate(28 44 ${y - 30})`} />
              </>
            )}
          </g>
        ))}
      </mask>
      <g mask={`url(#${id})`}>
        <path
          d="M0 0 C-22 16 -72 20 -98 -12 C-128 -52 -124 -152 -72 -206 C-46 -233 -16 -242 0 -246 C16 -242 46 -233 72 -206 C124 -152 128 -52 98 -12 C72 20 22 16 0 0 Z"
          fill={fill}
        />
        <path d="M0 -2 C2 -80 2 -160 0 -236" stroke={C.forest} strokeOpacity="0.3" strokeWidth="3" fill="none" />
      </g>
    </g>
  )
}

export function Monstera() {
  return (
    <Frame label="Ilustração de costela-de-adão, planta ornamental, em vaso de barro">
      <g stroke={C.green} strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M240 352 C232 300 196 262 158 238" />
        <path d="M240 352 C250 296 286 258 324 236" />
        <path d="M240 352 C238 300 240 250 242 196" />
      </g>
      <MonsteraLeaf id="mx1" transform="translate(158 240) rotate(-46) scale(0.6)" fill={C.leaf} />
      <MonsteraLeaf id="mx2" transform="translate(324 238) rotate(42) scale(0.56)" fill={C.green} />
      <MonsteraLeaf id="mx3" transform="translate(242 200) rotate(3) scale(0.64)" fill={C.leafLight} />
      <Pot x={240} y={350} w={132} h={84} />
    </Frame>
  )
}

/* ── Plantas frutíferas: galho de laranjeira ──────────────────────────── */
export function Citrus() {
  // pontos sobre o galho (y ≈ 352 − 0,74·(x − 86)); folhas alternam para cima e para baixo
  const leaves = [
    [124, 324, -28, C.leaf], [150, 305, 146, C.green], [190, 276, -18, C.leafLight], [214, 258, 152, C.leaf],
    [262, 222, -30, C.green], [290, 201, 140, C.leafLight], [326, 170, -10, C.leaf], [352, 140, 128, C.green],
    [368, 120, -36, C.leafLight],
  ]
  const fruits = [
    [176, 330, 34], [254, 270, 38], [318, 214, 26],
  ]
  return (
    <Frame label="Ilustração de galho de laranjeira com frutos e flores, planta frutífera">
      <path d="M86 352 C150 300 230 250 310 186 C340 162 362 136 382 104" stroke={C.terraDark} strokeWidth="8" fill="none" strokeLinecap="round" />
      {leaves.map(([x, y, r, f], i) => (
        <Leaf key={i} x={x} y={y} rot={r} len={66} w={19} fill={f} />
      ))}
      {fruits.map(([x, y, r], i) => (
        <g key={i}>
          <path d={`M${x} ${y - r} L${x - 4} ${y - r - 12}`} stroke={C.terraDark} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx={x} cy={y} r={r} fill={C.orange} />
          <circle cx={x - r * 0.36} cy={y - r * 0.36} r={r * 0.2} fill="#f3b25e" />
          <circle cx={x} cy={y - r + 5} r="2.6" fill={C.leaf} />
        </g>
      ))}
      {[[392, 100], [340, 132], [236, 222]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-8" rx="5.5" ry="9" fill="#fffaf0" transform={`rotate(${a})`} />
          ))}
          <circle r="3.6" fill={C.moss} />
        </g>
      ))}
    </Frame>
  )
}

/* ── Flores: hibisco ──────────────────────────────────────────────────── */
function Hibiscus({ x, y, s = 1, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          d="M0 0 C-34 -18 -46 -66 -16 -86 C-6 -92 6 -92 16 -86 C46 -66 34 -18 0 0 Z"
          fill={C.coral}
          stroke="#b43c27"
          strokeWidth="1.5"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="13" fill="#9e2a1c" />
      <path d="M0 0 C10 -20 18 -38 30 -54" stroke="#f3d07a" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[[26, -50], [33, -56], [28, -60], [35, -48]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.2" fill="#f0b43c" />
      ))}
    </g>
  )
}

export function Flowers() {
  return (
    <Frame label="Ilustração de hibisco vermelho em flor, flor para jardim">
      <path d="M240 400 C236 340 228 290 224 236" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M236 330 C266 318 296 300 318 270" stroke={C.green} strokeWidth="4" fill="none" strokeLinecap="round" />
      {[
        [238, 376, -58, C.leaf, 78], [240, 360, 52, C.green, 82], [230, 300, -42, C.leafLight, 74],
        [234, 286, 40, C.leaf, 70], [300, 292, 70, C.green, 56], [262, 322, 14, C.leafLight, 52],
      ].map(([x, y, r, f, l], i) => (
        <Leaf key={i} x={x} y={y} rot={r} len={l} w={22} fill={f} />
      ))}
      <Hibiscus x={222} y={210} s={1.02} rot={-8} />
      {/* botão */}
      <g transform="translate(320 266) rotate(28)">
        <path d="M0 0 C-10 -12 -10 -34 0 -46 C10 -34 10 -12 0 0 Z" fill={C.coral} />
        <path d="M0 2 C-12 -6 -12 -18 -6 -22 L0 -10 L6 -22 C12 -18 12 -6 0 2 Z" fill={C.leaf} />
      </g>
    </Frame>
  )
}

/* ── Suculentas: echeveria vista de cima ──────────────────────────────── */
export function Echeveria() {
  const rings = [
    { n: 12, r: 84, w: 27, h: 54, fill: C.leaf },
    { n: 10, r: 58, w: 24, h: 46, fill: C.leafLight },
    { n: 8, r: 35, w: 20, h: 36, fill: '#9db56a' },
    { n: 6, r: 15, w: 14, h: 26, fill: '#c3cf96' },
  ]
  return (
    <Frame label="Ilustração de suculenta echeveria vista de cima, em vaso de barro">
      <circle cx="240" cy="236" r="142" fill={C.terra} />
      <circle cx="240" cy="236" r="124" fill="#6b3a22" />
      {rings.map((ring, k) =>
        Array.from({ length: ring.n }, (_, i) => {
          const a = (360 / ring.n) * i + k * 14
          return (
            <ellipse
              key={`${k}-${i}`}
              cx="240"
              cy={236 - ring.r}
              rx={ring.w}
              ry={ring.h / 2}
              fill={ring.fill}
              stroke={C.forest}
              strokeOpacity="0.25"
              strokeWidth="1.5"
              transform={`rotate(${a} 240 236)`}
            />
          )
        }),
      )}
      <circle cx="240" cy="236" r="8" fill="#dfe5bf" />
    </Frame>
  )
}

/* ── Acessórios: vasos ───────────────────────────────────────────────── */
export function Pots() {
  return (
    <Frame label="Ilustração de vasos de barro de tamanhos variados, acessórios para jardinagem">
      <path d="M70 380 L410 380" stroke={C.terraDark} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <g stroke={C.green} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M150 290 C146 258 130 240 116 232" />
        <path d="M150 290 C154 254 172 238 186 230" />
        <path d="M262 226 L262 150" />
      </g>
      <Leaf x={116} y={234} rot={-64} len={44} w={15} fill={C.leaf} />
      <Leaf x={186} y={232} rot={60} len={44} w={15} fill={C.green} />
      {[[-1, 196, C.leafLight], [1, 184, C.leaf], [-1, 166, C.leaf], [1, 158, C.leafLight]].map(([s, y, f], i) => (
        <Leaf key={i} x={262} y={y} rot={s * 58} len={40} w={13} fill={f} />
      ))}
      <Pot x={150} y={300} w={108} h={80} />
      <Pot x={262} y={238} w={156} h={142} color={C.terraLight} />
      <Pot x={364} y={330} w={70} h={50} color={C.terraDark} />
    </Frame>
  )
}

/* ── Kits e ferramentas: pá e ancinho de mão ──────────────────────────── */
export function Tools() {
  return (
    <Frame label="Ilustração de pá e ancinho de mão, ferramentas de jardinagem">
      {/* monte de terra */}
      <path d="M96 388 C150 350 330 350 384 388 Z" fill="#5a3a24" />
      {/* pá */}
      <g transform="translate(206 250) rotate(-16)">
        <rect x="-11" y="22" width="22" height="104" rx="11" fill={C.wood} />
        <rect x="-11" y="40" width="22" height="5" fill="#a87841" />
        <rect x="-8" y="4" width="16" height="22" rx="3" fill="#8b9490" />
        <path d="M0 -132 C30 -112 38 -60 26 -18 C20 -4 10 4 0 6 C-10 4 -20 -4 -26 -18 C-38 -60 -30 -112 0 -132 Z" fill={C.steel} />
        <path d="M0 -118 L0 -6" stroke="#5c6862" strokeWidth="3" />
      </g>
      {/* ancinho */}
      <g transform="translate(290 250) rotate(16)">
        <rect x="-11" y="22" width="22" height="104" rx="11" fill={C.wood} />
        <rect x="-11" y="40" width="22" height="5" fill="#a87841" />
        <rect x="-8" y="4" width="16" height="22" rx="3" fill="#8b9490" />
        <g stroke={C.steel} strokeWidth="7" fill="none" strokeLinecap="round">
          <path d="M0 6 L0 -96" />
          <path d="M0 -8 C-26 -14 -30 -40 -30 -96" />
          <path d="M0 -8 C26 -14 30 -40 30 -96" />
        </g>
      </g>
      {/* broto */}
      <path d="M352 366 L352 334" stroke={C.green} strokeWidth="3.5" strokeLinecap="round" />
      <Leaf x={352} y={338} rot={-56} len={28} w={10} fill={C.leaf} vein={false} />
      <Leaf x={352} y={340} rot={52} len={26} w={10} fill={C.leafLight} vein={false} />
    </Frame>
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 300" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M60 296 C58 220 62 140 60 8" />
      {[40, 80, 120, 160, 200, 240].map((y, i) => (
        <g key={y}>
          <path d={`M60 ${y + 20} C${i % 2 ? 90 : 30} ${y + 8} ${i % 2 ? 104 : 16} ${y - 8} ${i % 2 ? 108 : 12} ${y - 26} C${i % 2 ? 86 : 34} ${y - 22} ${i % 2 ? 66 : 54} ${y - 4} 60 ${y + 20}`} />
        </g>
      ))}
    </svg>
  )
}

export const illustrations = {
  monstera: Monstera,
  citrus: Citrus,
  flowers: Flowers,
  echeveria: Echeveria,
  pots: Pots,
  tools: Tools,
}
