/* ==========================================================================
   TRILLINE — Aplikasi Katalog Mebel Rangka Besi & Kulit Oscar
   Tema biru terstruktur (inspirasi OSCHO) dengan ilustrasi vektor interaktif.
   ========================================================================== */

'use strict';

const categories = [
  { id: 'tamu', name: 'Ruang Tamu', short: 'Ruang Tamu', desc: 'Sofa Oscar, kursi santai & meja besi', kind: 'sofaOscar' },
  { id: 'makan', name: 'Ruang Makan', short: 'Ruang Makan', desc: 'Meja makan besi & kursi Oscar', kind: 'diningSetSteel' },
  { id: 'kerja', name: 'Ruang Kerja', short: 'Ruang Kerja', desc: 'Meja kerja rangka besi & kursi', kind: 'officeDeskSteel' },
  { id: 'tidur', name: 'Kamar Tidur', short: 'Kamar Tidur', desc: 'Ranjang besi headboard Oscar', kind: 'bedOscar' },
  { id: 'kabinet', name: 'Kabinet & Rak', short: 'Kabinet', desc: 'Credenza & rak penyimpanan besi', kind: 'cabinetSteel' }
];

const products = [
  {
    id: 'TRL-001',
    name: 'Sofa Tamu Rangka Besi & Oscar Aruna (3-Seater)',
    cat: 'tamu',
    kind: 'sofaOscar',
    color: '#1b4f85',
    base: 4650000,
    low: 4350000,
    tiers: [
      [1, 4650000],
      [2, 4500000],
      [5, 4350000]
    ],
    tag: 'Pilihan Terlaris',
    dim: '195 × 80 × 78 cm',
    ergo: 'Tinggi dudukan 42 cm · Busa D32 empuk lapis Oscar',
    material: 'Rangka Besi Hollow Powder Coating + Kulit Sintetis Oscar',
    leadTime: '10–14 hari kerja',
    care: 'Cukup lap permukaan Oscar dengan kain lembut lembap jika terkena debu atau tumpahan minuman.',
    finishes: [
      { name: 'Oscar Navy Blue', hex: '#1b4f85' },
      { name: 'Oscar Hitam Doff', hex: '#232b35' },
      { name: 'Oscar Abu-Abu Slate', hex: '#5c7083' },
      { name: 'Oscar Coklat Saddle', hex: '#7a4b2c' }
    ]
  },
  {
    id: 'TRL-002',
    name: 'Kursi Santai Besi & Oscar Senja',
    cat: 'tamu',
    kind: 'loungeOscar',
    color: '#164675',
    base: 1450000,
    low: 1290000,
    tiers: [
      [1, 1450000],
      [4, 1370000],
      [10, 1290000]
    ],
    tag: 'Favorit Interior',
    dim: '66 × 70 × 76 cm',
    ergo: 'Tinggi dudukan 41 cm · Sandaran miring santai',
    material: 'Pipa Besi Powder Coating + Bantalan Oscar Tebal',
    leadTime: '7–10 hari kerja',
    care: 'Lap rangka besi dengan kain kering; hindari cairan pembersih beralkohol tinggi pada kulit Oscar.',
    finishes: [
      { name: 'Oscar Biru Royal', hex: '#164675' },
      { name: 'Oscar Hitam Pekat', hex: '#1f262e' },
      { name: 'Oscar Krem Muda', hex: '#b6a897' }
    ]
  },
  {
    id: 'TRL-003',
    name: 'Meja Kopi Rangka Besi Minimalis Kala',
    cat: 'tamu',
    kind: 'coffeeTableSteel',
    color: '#284a6b',
    base: 1150000,
    low: 990000,
    tiers: [
      [1, 1150000],
      [3, 1080000],
      [10, 990000]
    ],
    tag: 'Kokoh & Ringan',
    dim: '100 × 55 × 43 cm',
    ergo: 'Kaki besi anti-gores lantai + tepi papan tumpul aman',
    material: 'Rangka Besi Hollow 2×2 cm + Top Multipleks Lapis HPL',
    leadTime: '7–10 hari kerja',
    care: 'Permukaan HPL tahan percikan air; cukup dilap kering dan gunakan tatakan untuk panci sangat panas.',
    finishes: [
      { name: 'Top Abu Slate · Besi Navy', hex: '#284a6b' },
      { name: 'Top Putih · Besi Hitam', hex: '#2a3038' },
      { name: 'Top Motif Semen · Besi Hitam', hex: '#5f6c78' }
    ]
  },
  {
    id: 'TRL-004',
    name: 'Set Meja Makan Besi & 4 Kursi Oscar Surya',
    cat: 'makan',
    kind: 'diningSetSteel',
    color: '#1b4f85',
    base: 4250000,
    low: 3890000,
    tiers: [
      [1, 4250000],
      [2, 4050000],
      [5, 3890000]
    ],
    tag: 'Paket Hemat',
    dim: 'Meja 140 × 80 × 75 cm · 4 Kursi 45 × 48 × 82 cm',
    ergo: 'Kursi Oscar anti-tumpahan kuah & meja kaki besi stabil',
    material: 'Rangka Besi Powder Coating + Top HPL + Kursi Oscar',
    leadTime: '10–14 hari kerja',
    care: 'Sangat praktis untuk ruang makan atau kafe: saus, kopi, dan minyak mudah dilap bersih dari bahan Oscar.',
    finishes: [
      { name: 'Oscar Navy · Besi Hitam', hex: '#1b4f85' },
      { name: 'Oscar Hitam · Besi Hitam', hex: '#222831' },
      { name: 'Oscar Abu · Besi Putih', hex: '#617487' }
    ]
  },
  {
    id: 'TRL-005',
    name: 'Meja Kerja & Belajar Rangka Besi Karsa',
    cat: 'kerja',
    kind: 'officeDeskSteel',
    color: '#2c5377',
    base: 1650000,
    low: 1450000,
    tiers: [
      [1, 1650000],
      [5, 1550000],
      [15, 1450000]
    ],
    tag: 'Favorit WFH',
    dim: '120 × 60 × 75 cm',
    ergo: 'Tinggi meja ergonomis 75 cm · Laci besi 3 susun',
    material: 'Rangka Besi 1.4 mm + Laci Metal + Top HPL Tebal',
    leadTime: '7–12 hari kerja',
    care: 'Lubang kabel sudah rapi; lap permukaan top table dengan kain mikrofiber.',
    finishes: [
      { name: 'Besi Navy · Top Terang', hex: '#2c5377' },
      { name: 'Besi Hitam · Top Abu', hex: '#252c35' },
      { name: 'Besi Putih · Top Biru Muda', hex: '#5c7c99' }
    ]
  },
  {
    id: 'TRL-006',
    name: 'Kursi Kerja Ergonomis Kulit Oscar Pro',
    cat: 'kerja',
    kind: 'officeChairOscar',
    color: '#19497a',
    base: 1350000,
    low: 1190000,
    tiers: [
      [1, 1350000],
      [5, 1270000],
      [20, 1190000]
    ],
    tag: 'Tinggi Bisa Diatur',
    dim: '62 × 60 × 96–106 cm',
    ergo: 'Hidrolik naik-turun + sandaran punggung Oscar empuk',
    material: 'Kaki Besi Chrome 5 Roda + Sandaran & Dudukan Oscar',
    leadTime: '5–7 hari kerja',
    care: 'Bersihkan roda dari rambut/debu secara berkala dan lap kulit Oscar dengan kain lembut.',
    finishes: [
      { name: 'Oscar Biru Navy', hex: '#19497a' },
      { name: 'Oscar Hitam Kantor', hex: '#1e242b' },
      { name: 'Oscar Abu-Abu', hex: '#637382' }
    ]
  },
  {
    id: 'TRL-007',
    name: 'Ranjang Besi Minimalis Headboard Oscar Nirmala',
    cat: 'tidur',
    kind: 'bedOscar',
    color: '#1b4f85',
    base: 3250000,
    low: 2950000,
    tiers: [
      [1, 3250000],
      [2, 3100000],
      [5, 2950000]
    ],
    tag: 'Anti Rayap',
    dim: '165 × 206 × 100 cm (Kasur Queen 160×200 cm)',
    ergo: 'Sandaran kepala busa lapis Oscar empuk untuk bersandar',
    material: 'Rangka Besi Tebal + Headboard Busa Kulit Oscar',
    leadTime: '10–14 hari kerja',
    care: 'Sistem baut knock-down mudah dibongkar pasang saat pindahan; bebas rayap dan lembap.',
    finishes: [
      { name: 'Oscar Navy · Besi Hitam', hex: '#1b4f85' },
      { name: 'Oscar Abu Muda · Besi Hitam', hex: '#6c7e8f' },
      { name: 'Oscar Hitam · Besi Hitam', hex: '#232931' }
    ]
  },
  {
    id: 'TRL-008',
    name: 'Credenza & Rak Penyimpanan Besi Loka',
    cat: 'kabinet',
    kind: 'cabinetSteel',
    color: '#2c5b84',
    base: 2450000,
    low: 2200000,
    tiers: [
      [1, 2450000],
      [3, 2320000],
      [10, 2200000]
    ],
    tag: 'Tahan Lembap',
    dim: '150 × 42 × 65 cm',
    ergo: 'Kolong kaki 16 cm mudah disapu · Sekat rak kuat 40 kg/ambalan',
    material: 'Rangka Besi + Plat Baja Powder Coating + Top HPL',
    leadTime: '10–14 hari kerja',
    care: 'Bersihkan permukaan cat powder coating dengan lap kering atau sedikit lembap.',
    finishes: [
      { name: 'Biru Baja (Steel Blue)', hex: '#2c5b84' },
      { name: 'Hitam Doff (Matte Black)', hex: '#252c34' },
      { name: 'Abu-Abu Industrial', hex: '#607487' }
    ]
  }
];

const fmt = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
const el = (id) => document.getElementById(id);
const esc = (t) =>
  String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let cart = {};
let businessWhatsApp = '6281234567890';
let selectedFinishIndex = 0;
let activeMessage = '';
let artSerial = 0;
let toastTimer;

try {
  cart = JSON.parse(localStorage.getItem('trilline_inquiry_cart') || '{}');
  businessWhatsApp = localStorage.getItem('trilline_whatsapp') || '6281234567890';
} catch (e) {
  cart = {};
}

const saveCart = () => {
  try {
    localStorage.setItem('trilline_inquiry_cart', JSON.stringify(cart));
  } catch (e) {}
  updateCartCount();
};

function updateCartCount() {
  const count = Object.keys(cart).filter((id) => cart[id] > 0 && getProd(id)).length;
  el('cart-count').textContent = count;
}

const categoryFor = (id) => categories.find((c) => c.id === id) || categories[0];
const getProd = (id) => products.find((p) => p.id === id);
const toQty = (n) => Math.min(1000, Math.max(1, parseInt(n, 10) || 1));

/* ==========================================================================
   Generator Ilustrasi Vektor Furnitur Besi & Kulit Oscar (Bukan Kayu)
   ========================================================================== */
function art(kind, color = '#1b4f85', opts = {}) {
  const id = 't' + (++artSerial);
  const frameDark = '#1a2736';
  const common = `
    <defs>
      <linearGradient id="steel${id}" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#60768a"/>
        <stop offset="0.5" stop-color="#2c3e50"/>
        <stop offset="1" stop-color="#172330"/>
      </linearGradient>
      <linearGradient id="oscar${id}" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="${color}"/>
        <stop offset="1" stop-color="#0f253c"/>
      </linearGradient>
      <linearGradient id="top${id}" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#eef4f9"/>
        <stop offset="1" stop-color="#c8d8e6"/>
      </linearGradient>
      <filter id="sh${id}" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="11"/>
      </filter>
    </defs>
  `;
  const shadow = `<ellipse cx="240" cy="308" rx="156" ry="17" fill="#0d2b49" opacity=".11" filter="url(#sh${id})"/>`;

  let obj = '';
  switch (kind) {
    case 'sofaOscar':
      obj = `
        <g>
          <!-- Rangka kaki besi bawah -->
          <path d="M84 236 L84 294 M396 236 L396 294 M240 245 L240 294" stroke="url(#steel${id})" stroke-width="10" stroke-linecap="round"/>
          <path d="M74 240 L406 240" stroke="url(#steel${id})" stroke-width="12" stroke-linecap="round"/>
          <!-- Sandaran & dudukan kulit Oscar empuk -->
          <rect x="86" y="108" width="308" height="92" rx="18" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
          <path d="M188 112 V196 M292 112 V196" stroke="#0c1c2e" stroke-width="2" opacity=".35"/>
          <rect x="70" y="150" width="32" height="86" rx="12" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
          <rect x="378" y="150" width="32" height="86" rx="12" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
          <!-- Bantal dudukan 3 seater -->
          <rect x="96" y="188" width="94" height="48" rx="10" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
          <rect x="193" y="188" width="94" height="48" rx="10" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
          <rect x="290" y="188" width="94" height="48" rx="10" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
          <!-- Highlight jahitan Oscar -->
          <path d="M108 197 H178 M205 197 H275 M302 197 H372" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".25"/>
        </g>
      `;
      break;

    case 'loungeOscar':
      obj = `
        <g>
          <!-- Rangka pipa besi melengkung -->
          <path d="M148 164 L132 296 M328 164 L344 296 M136 254 L340 254" stroke="url(#steel${id})" stroke-width="11" stroke-linecap="round"/>
          <path d="M148 166 Q142 152 162 152 M328 166 Q334 152 314 152" stroke="url(#steel${id})" stroke-width="9" fill="none" stroke-linecap="round"/>
          <!-- Sandaran Oscar -->
          <path d="M160 88 Q240 72 320 88 L308 188 Q240 202 172 188 Z" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
          <path d="M210 92 V185 M270 92 V185" stroke="#ffffff" stroke-width="1.8" opacity=".2"/>
          <!-- Dudukan Oscar -->
          <path d="M156 190 L324 190 L342 224 Q240 240 138 224 Z" fill="${color}" stroke="${frameDark}" stroke-width="3"/>
          <path d="M168 202 H312" stroke="#ffffff" stroke-width="2" opacity=".22" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'coffeeTableSteel':
      obj = `
        <g>
          <!-- Rangka besi kotak bawah -->
          <path d="M114 190 L114 294 M366 190 L366 294 M160 175 L160 272 M320 175 L320 272" stroke="url(#steel${id})" stroke-width="10" stroke-linecap="round"/>
          <path d="M114 288 L366 288 M114 288 L160 268 M366 288 L320 268" stroke="url(#steel${id})" stroke-width="8" stroke-linecap="round"/>
          <!-- Top table HPL + list besi -->
          <path d="M98 184 L154 154 L382 154 L326 184 Z" fill="url(#top${id})" stroke="url(#steel${id})" stroke-width="4"/>
          <path d="M98 184 L326 184 L382 154 L382 167 L326 198 L98 198 Z" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
        </g>
      `;
      break;

    case 'diningSetSteel':
      obj = `
        <g>
          <!-- 2 Kursi Oscar di belakang/samping -->
          <g transform="translate(-75 14) scale(0.84)">
            <rect x="172" y="102" width="68" height="68" rx="10" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
            <path d="M178 170 L174 286 M234 170 L238 286" stroke="url(#steel${id})" stroke-width="9" stroke-linecap="round"/>
          </g>
          <g transform="translate(155 14) scale(0.84)">
            <rect x="172" y="102" width="68" height="68" rx="10" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3"/>
            <path d="M178 170 L174 286 M234 170 L238 286" stroke="url(#steel${id})" stroke-width="9" stroke-linecap="round"/>
          </g>
          <!-- Meja Makan Rangka Besi -->
          <path d="M128 194 L128 296 M352 194 L352 296 M165 182 L165 276 M315 182 L315 276" stroke="url(#steel${id})" stroke-width="10" stroke-linecap="round"/>
          <path d="M106 182 L152 152 L374 152 L328 182 Z" fill="url(#top${id})" stroke="url(#steel${id})" stroke-width="3.5"/>
          <path d="M106 182 L328 182 L374 152 L374 166 L328 196 L106 196 Z" fill="url(#steel${id})"/>
          <!-- Kursi Oscar depan -->
          <rect x="195" y="196" width="90" height="22" rx="6" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
          <path d="M204 218 L200 296 M276 218 L280 296" stroke="url(#steel${id})" stroke-width="8" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'officeDeskSteel':
      obj = `
        <g>
          <!-- Top meja HPL -->
          <path d="M84 166 L342 152 L396 186 L144 205 Z" fill="url(#top${id})" stroke="#6b8399" stroke-width="3"/>
          <path d="M144 205 L396 186 L396 202 L144 221 Z" fill="url(#steel${id})"/>
          <!-- Rangka kaki besi -->
          <path d="M144 220 L144 296 M360 208 L360 298 M144 274 L268 274" stroke="url(#steel${id})" stroke-width="12" stroke-linecap="round"/>
          <!-- Laci metal 3 susun -->
          <rect x="268" y="212" width="88" height="82" rx="6" fill="${color}" stroke="${frameDark}" stroke-width="2.5"/>
          <path d="M278 238 H346 M278 265 H346" stroke="#d9e6f2" stroke-width="2"/>
          <path d="M304 225 H322 M304 251 H322 M304 278 H322" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        </g>
      `;
      break;

    case 'officeChairOscar':
      obj = `
        <g>
          <path d="M174 56 Q230 38 292 60 Q310 74 302 104 L288 188 Q274 206 184 186 L162 100 Q160 72 174 56 Z" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="4"/>
          <path d="M196 86 V172 M268 86 V172" stroke="#ffffff" stroke-width="2" opacity=".2"/>
          <path d="M168 182 L284 182 L312 204 Q238 232 154 204 Z" fill="${color}" stroke="${frameDark}" stroke-width="3.5"/>
          <path d="M152 164 L142 200 L180 206 M290 162 L316 198 L276 204" stroke="url(#steel${id})" stroke-width="10" fill="none" stroke-linecap="round"/>
          <path d="M234 224 L234 272" stroke="url(#steel${id})" stroke-width="11"/>
          <path d="M234 270 L160 290 M234 270 L308 290 M234 270 L195 304 M234 270 L268 304" stroke="#475c70" stroke-width="8" stroke-linecap="round"/>
          <g fill="#182736">
            <circle cx="160" cy="294" r="8"/><circle cx="308" cy="294" r="8"/><circle cx="195" cy="307" r="8"/><circle cx="268" cy="307" r="8"/>
          </g>
        </g>
      `;
      break;

    case 'bedOscar':
      obj = `
        <g>
          <!-- Rangka kaki & dipan besi -->
          <path d="M92 222 L92 296 M388 222 L388 296 M124 148 L124 236 M356 148 L356 236" stroke="url(#steel${id})" stroke-width="10" stroke-linecap="round"/>
          <!-- Headboard kulit Oscar empuk -->
          <rect x="118" y="88" width="244" height="94" rx="12" fill="url(#oscar${id})" stroke="${frameDark}" stroke-width="3.5"/>
          <path d="M178 92 V176 M240 92 V176 M302 92 V176" stroke="#ffffff" stroke-width="1.8" opacity=".2"/>
          <!-- Kasur & sprei rapi di atas rangka besi -->
          <path d="M116 180 L364 180 L394 226 L86 226 Z" fill="#eef4f9" stroke="#99b1c6" stroke-width="2.5"/>
          <path d="M134 176 H226 V196 H134 Z M254 176 H346 V196 H254 Z" fill="#d7e6f3" stroke="#90abc2" stroke-width="2"/>
          <rect x="84" y="224" width="312" height="22" rx="4" fill="url(#steel${id})"/>
        </g>
      `;
      break;

    case 'cabinetSteel':
      obj = `
        <g>
          <!-- Kaki besi ramping -->
          <path d="M104 240 L98 296 M376 240 L382 296 M240 240 V294" stroke="url(#steel${id})" stroke-width="10" stroke-linecap="round"/>
          <!-- Bodi plat besi powder coating -->
          <rect x="90" y="138" width="300" height="106" rx="8" fill="${color}" stroke="${frameDark}" stroke-width="3.5"/>
          <!-- Top panel HPL -->
          <rect x="86" y="128" width="308" height="14" rx="4" fill="url(#top${id})" stroke="#6b8296" stroke-width="2"/>
          <!-- Pintu kisi / laci besi -->
          <rect x="104" y="152" width="84" height="78" rx="4" fill="#d8e5f0" stroke="${frameDark}" stroke-width="2"/>
          <rect x="198" y="152" width="84" height="78" rx="4" fill="#d8e5f0" stroke="${frameDark}" stroke-width="2"/>
          <rect x="292" y="152" width="84" height="78" rx="4" fill="#d8e5f0" stroke="${frameDark}" stroke-width="2"/>
          <path d="M116 172 H176 M116 190 H176 M116 208 H176" stroke="#859eb4" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M232 184 H248 M326 184 H342" stroke="${frameDark}" stroke-width="4" stroke-linecap="round"/>
        </g>
      `;
      break;

    default:
      obj = `<rect x="120" y="120" width="240" height="140" rx="14" fill="url(#oscar${id})"/>`;
  }

  return `
    <svg viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi furnitur rangka besi dan Oscar">
      <rect width="480" height="360" fill="${opts.transparent ? 'transparent' : '#f1f6fa'}"/>
      ${common}
      <circle cx="362" cy="78" r="102" fill="#ffffff" opacity=".32"/>
      ${shadow}
      ${obj}
    </svg>
  `;
}

function productCard(p) {
  const c = categoryFor(p.cat);
  return `
    <article class="product-card">
      <a href="#/produk/${p.id}" class="product-media" aria-label="Lihat detail ${esc(p.name)}">
        ${art(p.kind, p.color)}
        ${p.tag ? `<span class="product-flag">${esc(p.tag)}</span>` : ''}
      </a>
      <div class="product-card-body">
        <div class="product-meta">${esc(c.short)} · ${esc(p.id)}</div>
        <h3 class="product-title"><a href="#/produk/${p.id}">${esc(p.name)}</a></h3>
        <div class="product-price"><small>Mulai </small>${fmt(p.low)}</div>
        <div class="product-tier">${esc(p.dim)} · Besi &amp; Oscar</div>
        <div class="product-card-actions">
          <a class="btn btn-navy" href="#/produk/${p.id}">Lihat detail <span aria-hidden="true">↗</span></a>
          <button class="btn btn-outline" aria-label="Tambahkan ${esc(p.name)} ke inquiry" data-action="add" data-id="${p.id}">+</button>
        </div>
      </div>
    </article>
  `;
}

function sectionHead(kicker, title, desc, link) {
  return `
    <div class="section-head">
      <div>
        <span class="eyebrow">${kicker}</span>
        <h2>${title}</h2>
        <p class="muted small">${desc}</p>
      </div>
      ${link ? `<a class="text-link" href="${link}">Lihat selengkapnya <span class="icon-arrow">→</span></a>` : ''}
    </div>
  `;
}

function home() {
  return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="hero-accent"></div>
          <div class="eyebrow">TRILLINE · MEBEL RANGKA BESI &amp; KULIT OSCAR</div>
          <h1>Mebel rangka besi untuk <span>beragam ruang</span> modern.</h1>
          <p>Jelajahi katalog meja makan besi, sofa kulit sintetis Oscar, kursi kerja, hingga kabinet minimalis dari Trilline. Kuat, anti-rayap, mudah dilap bersih, dengan rincian ukuran standar yang jelas.</p>
          <div class="hero-actions">
            <a class="btn btn-navy" href="#/katalog">Jelajahi Produk <span class="icon-arrow">→</span></a>
            <button type="button" class="btn btn-outline" data-action="quick-wa">Hubungi Admin <span class="icon-arrow">↗</span></button>
          </div>
          <div class="hero-foot">
            <span><strong>Rangka Besi Powder Coating</strong></span>
            <span>•</span>
            <span><strong>Kulit Sintetis Oscar Tebal</strong></span>
            <span>•</span>
            <span><strong>Konsultasi via WhatsApp</strong></span>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-art">${art('sofaOscar', '#1b4f85', { transparent: true })}</div>
          <div class="hero-note">
            <strong>Kokoh &amp; Mudah Perawatan</strong>
            Rangka besi tahan rayap, bantalan Oscar tahan air &amp; noda.
          </div>
        </div>
      </div>
    </section>

    <section class="metrics-strip">
      <div class="container metrics">
        <div class="metric">
          <div class="metric-icon">▦</div>
          <div>
            <strong>Konstruksi Besi Presisi</strong>
            <span>Anti-rayap, bebas lapuk &amp; finishing powder coating</span>
          </div>
        </div>
        <div class="metric">
          <div class="metric-icon">▤</div>
          <div>
            <strong>Inquiry Multi-Produk</strong>
            <span>Pilih beberapa model &amp; jumlah unit sekaligus</span>
          </div>
        </div>
        <div class="metric">
          <div class="metric-icon">↗</div>
          <div>
            <strong>Konsultasi Langsung Admin</strong>
            <span>Ringkasan pesanan otomatis siap kirim ke WhatsApp</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead(
          'JELAJAHI KATEGORI',
          'Temukan furnitur sesuai kebutuhan ruang',
          'Akses cepat koleksi mebel rangka besi dan Oscar Trilline berdasarkan kategori ruangan.',
          '#/katalog'
        )}
        <div class="category-grid">
          ${categories
            .map(
              (c) => `
            <a href="#/katalog?cat=${c.id}" class="category-card">
              <div class="category-art">${art(c.kind, '#1b4f85')}</div>
              <div>
                <strong>${esc(c.name)}</strong>
                <p>${esc(c.desc)}</p>
              </div>
              <span class="category-arrow">↗</span>
            </a>
          `
            )
            .join('')}
          <a href="#/katalog" class="category-card">
            <div class="category-art">${art('loungeOscar', '#164675')}</div>
            <div>
              <strong>Semua Koleksi</strong>
              <p>Lihat seluruh 8 model furnitur besi &amp; Oscar</p>
            </div>
            <span class="category-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container">
        ${sectionHead(
          'PILIHAN PRODUK',
          'Mebel besi &amp; Oscar yang paling diminati',
          'Klik Lihat detail untuk mencoba pilihan warna kulit Oscar, melihat dimensi P × L × T, dan cara perawatan.',
          '#/katalog'
        )}
        <div class="product-grid">
          ${[products[0], products[3], products[4], products[7]].map(productCard).join('')}
        </div>
        <div style="text-align: center; margin-top: 28px">
          <a href="#/katalog" class="btn btn-outline">Lihat seluruh katalog (8 produk) <span class="icon-arrow">→</span></a>
        </div>
      </div>
    </section>

    <section class="section story-section">
      <div class="container story-grid">
        <div class="story-copy">
          <span class="eyebrow" style="color: #77d4eb">KEUNGGULAN BAHAN TRILLINE</span>
          <h2>Rangka besi kuat dipadu kulit sintetis Oscar yang praktis.</h2>
          <p>
            Berbeda dengan mebel kayu konvensional yang rentan rayap atau lembap, mebel Trilline mengutamakan rangka besi hollow &amp; pipa baja berlapis powder coating yang kokoh, serta dudukan kulit Oscar yang lembut dan sangat mudah dibersihkan.
          </p>
          <div class="story-points">
            <div class="story-point"><span class="story-point-icon">✓</span>100% bebas rayap &amp; tidak mudah memuai karena lembap</div>
            <div class="story-point"><span class="story-point-icon">✓</span>Kulit Oscar tahan percikan air, kopi, maupun noda makanan</div>
            <div class="story-point"><span class="story-point-icon">✓</span>Cat powder coating halus, rapi, dan tahan karat</div>
          </div>
          <a class="btn btn-white" href="#/tentang">Pelajari standar bahan Trilline <span class="icon-arrow">→</span></a>
        </div>
        <div class="story-image">
          ${art('diningSetSteel', '#1b4f85', { transparent: true })}
          <span class="picture-tag">Ilustrasi set meja makan rangka besi &amp; kursi Oscar</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead(
          'CARA MEMESAN',
          'Dua cara mudah untuk mulai memesan',
          'Alur yang sederhana untuk pembeli rumah tangga, kafe, kantor, maupun kebutuhan proyek.',
          ''
        )}
        <div class="solution-grid">
          <article class="solution-card">
            <div class="solution-icon">↗</div>
            <h3>Konsultasi satu produk</h3>
            <p>Pilih model yang Anda suka, cek pilihan warna yang tersedia, lalu klik Tanya via WhatsApp untuk menanyakan stok atau ongkos kirim.</p>
            <button class="text-link" data-action="quick-wa">Hubungi admin Trilline <span class="icon-arrow">→</span></button>
          </article>
          <article class="solution-card">
            <div class="solution-icon">▤</div>
            <h3>Inquiry beberapa produk sekaligus</h3>
            <p>Tambahkan beberapa meja atau kursi ke Daftar Inquiry, atur jumlah unitnya, lalu kirim ringkasan rapi ke WhatsApp admin.</p>
            <a class="text-link" href="#/katalog">Mulai pilih produk <span class="icon-arrow">→</span></a>
          </article>
        </div>
      </div>
    </section>

    ${cta()}
  `;
}

function cta() {
  return `
    <section class="cta-band">
      <div class="container">
        <div class="cta-panel">
          <div>
            <h2>Butuh bantuan memilih ukuran meja atau warna Oscar?</h2>
            <p>Konsultasikan ukuran ruangan, ketebalan rangka besi, dan estimasi ongkir langsung dengan tim Trilline.</p>
          </div>
          <button type="button" class="btn btn-white" data-action="quick-wa">Hubungi melalui WhatsApp <span class="icon-arrow">↗</span></button>
        </div>
      </div>
    </section>
  `;
}

function pageHead(label, title, desc) {
  return `
    <section class="page-heading">
      <div class="container">
        <span class="eyebrow">${label}</span>
        <h1>${title}</h1>
        <p>${desc}</p>
      </div>
    </section>
  `;
}

let catalogState = { cat: 'all', q: '', sort: 'featured' };

function filteredProducts() {
  const ps = products.filter(
    (p) =>
      (catalogState.cat === 'all' || p.cat === catalogState.cat) &&
      `${p.name} ${p.id} ${p.material} ${categoryFor(p.cat).name}`
        .toLowerCase()
        .includes(catalogState.q.trim().toLowerCase())
  );
  if (catalogState.sort === 'name') ps.sort((a, b) => a.name.localeCompare(b.name, 'id'));
  if (catalogState.sort === 'low') ps.sort((a, b) => a.low - b.low);
  if (catalogState.sort === 'high') ps.sort((a, b) => b.low - a.low);
  return ps;
}

function catalogFilters(mode) {
  const catList = [{ id: 'all', name: 'Semua produk' }, ...categories];
  if (mode === 'chip') {
    return catList
      .map((c) => `<button class="chip ${catalogState.cat === c.id ? 'active' : ''}" data-action="filter" data-cat="${c.id}">${c.name}</button>`)
      .join('');
  }
  return catList
    .map(
      (c) => `
    <button class="side-category ${catalogState.cat === c.id ? 'is-active' : ''}" data-action="filter" data-cat="${c.id}">
      <span>${c.name}</span>
      <span class="count-mini">${c.id === 'all' ? products.length : products.filter((p) => p.cat === c.id).length}</span>
    </button>
  `
    )
    .join('');
}

function catalog() {
  const pp = new URLSearchParams(location.hash.split('?')[1] || '');
  catalogState.cat = pp.get('cat') || 'all';
  if (catalogState.cat !== 'all' && !categories.some((c) => c.id === catalogState.cat)) {
    catalogState.cat = 'all';
  }
  catalogState.q = pp.get('q') || '';
  const arr = filteredProducts();

  return `
    ${pageHead(
      'KATALOG TRILLINE',
      'Temukan mebel besi & Oscar yang sesuai',
      'Pilih kategori di samping kiri atau cari berdasarkan nama produk, bahan besi/Oscar, dan kode SKU.'
    )}
    <section class="section" style="padding-top: 38px">
      <div class="container catalog-layout">
        <aside class="catalog-side">
          <div class="side-title">Filter Produk</div>
          <div class="filter-label">Kategori ruangan</div>
          ${catalogFilters('side')}
        </aside>

        <div class="catalog-body">
          <div class="catalog-tools">
            <div class="search-box">
              <span class="magnifier"></span>
              <input type="search" id="catalog-search" value="${esc(catalogState.q)}" placeholder="Cari meja besi, sofa oscar, atau SKU..." aria-label="Cari katalog" />
            </div>
            <select id="catalog-sort" class="sort-select" aria-label="Urutkan produk">
              <option value="featured" ${catalogState.sort === 'featured' ? 'selected' : ''}>Urutan pilihan</option>
              <option value="name" ${catalogState.sort === 'name' ? 'selected' : ''}>Nama A–Z</option>
              <option value="low" ${catalogState.sort === 'low' ? 'selected' : ''}>Harga terendah</option>
              <option value="high" ${catalogState.sort === 'high' ? 'selected' : ''}>Harga tertinggi</option>
            </select>
          </div>

          <div class="mobile-filter-row" id="mobile-filters">${catalogFilters('chip')}</div>
          <div class="catalog-status" id="catalog-status">Menampilkan ${arr.length} produk Trilline</div>
          <div class="product-grid" id="catalog-products">
            ${arr.map(productCard).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function updateCatalog() {
  const gp = el('catalog-products');
  if (!gp) return;
  const arr = filteredProducts();
  gp.innerHTML = arr.length
    ? arr.map(productCard).join('')
    : `<div class="empty-state" style="grid-column: 1 / -1">
         <h2>Produk tidak ditemukan</h2>
         <p>Coba kata kunci lain atau tekan Reset pencarian untuk menampilkan semua koleksi Trilline.</p>
         <button class="btn btn-navy" data-action="reset-filters">Reset pencarian</button>
       </div>`;
  el('catalog-status').textContent = `Menampilkan ${arr.length} produk Trilline`;
  document.querySelectorAll('[data-action="filter"]').forEach((b) => {
    b.classList.toggle('active', b.dataset.cat === catalogState.cat);
    b.classList.toggle('is-active', b.dataset.cat === catalogState.cat);
  });
}

function detail(id) {
  const p = getProd(id);
  if (!p) return notFound();
  const c = categoryFor(p.cat);
  const currentFinish = p.finishes[selectedFinishIndex % p.finishes.length];

  return `
    <section class="detail-section">
      <div class="container">
        <div class="breadcrumbs">
          <a href="#/">Beranda</a> / <a href="#/katalog">Produk</a> / <a href="#/katalog?cat=${c.id}">${esc(c.name)}</a> / <span>${esc(p.name)}</span>
        </div>

        <div class="detail-grid">
          <div>
            <div class="detail-image" id="detail-image">
              ${art(p.kind, currentFinish.hex)}
            </div>

            <div style="margin-top: 16px;">
              <div class="small" style="font-weight: 700; color: var(--navy); margin-bottom: 8px;">
                Pilih Warna Oscar / Finishing Rangka: <span id="selected-finish-name">${esc(currentFinish.name)}</span>
              </div>
              <div class="detail-thumbs">
                ${p.finishes
                  .map(
                    (f, i) => `
                  <button
                    type="button"
                    class="finish-chip-btn ${selectedFinishIndex === i ? 'active' : ''}"
                    data-action="finish"
                    data-index="${i}"
                  >
                    <span class="finish-dot" style="background-color: ${f.hex};"></span>
                    <span>${esc(f.name)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
            <p class="disclaimer">Klik pilihan warna di atas untuk melihat pratinjau ilustrasi warnanya secara langsung.</p>
          </div>

          <div class="detail-info">
            <div class="detail-category">${esc(c.name)} · ${esc(p.tag)}</div>
            <h1>${esc(p.name)}</h1>
            <div class="sku-line">Kode SKU: ${p.id} &nbsp; · &nbsp; Produksi ${esc(p.leadTime)}</div>

            <div class="detail-price">
              <div class="small muted">Harga mulai dari</div>
              <div class="price-big">${fmt(p.base)}</div>
              <p class="disclaimer">Harga belum termasuk ongkos kirim. Pemesanan dalam jumlah banyak / proyek mendapat potongan harga per unit.</p>
              <div class="tier-list">
                ${p.tiers
                  .map(
                    ([q, v]) => `
                  <div class="tier-row">
                    <span>Pembelian ${q}${q === 1 ? ' unit (Satuan)' : '+ unit (Paket / Proyek)'}</span>
                    <span>${fmt(v)}/unit</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="qty-label">Jumlah unit yang diinginkan</div>
            <div class="qty-control">
              <button type="button" data-action="detail-minus" aria-label="Kurangi jumlah">−</button>
              <input id="detail-qty" type="number" min="1" max="1000" value="1" aria-label="Jumlah unit" />
              <button type="button" data-action="detail-plus" aria-label="Tambah jumlah">+</button>
            </div>

            <div class="detail-actions">
              <button class="btn btn-navy" data-action="detail-add" data-id="${p.id}">＋ Tambah ke inquiry</button>
              <button class="btn btn-outline" data-action="ask-product" data-id="${p.id}">Tanya via WhatsApp ↗</button>
            </div>

            <div class="detail-note">
              <span style="font-size: 20px">ⓘ</span>
              <span>Daftar inquiry disimpan sementara di browser Anda. Ketersediaan stok, ongkos kirim, dan konfirmasi pemesanan ditangani langsung oleh admin via WhatsApp.</span>
            </div>
          </div>
        </div>

        <div class="details-bottom">
          <div class="info-panel">
            <h2>Spesifikasi Lengkap Produk <span class="badge-soft">Mudah Dipahami</span></h2>
            ${[
              ['Kategori Ruangan', c.name],
              ['Kode SKU', p.id],
              ['Dimensi (P × L × T)', p.dim],
              ['Detail Kenyamanan', p.ergo],
              ['Bahan Utama', p.material],
              ['Waktu Pengerjaan', p.leadTime],
              ['Garansi', 'Garansi rangka & las besi 3 tahun'],
              ['Cara Perawatan', p.care]
            ]
              .map(([a, b]) => `<div class="spec-row"><span>${a}</span><strong>${esc(b)}</strong></div>`)
              .join('')}
          </div>

          <div class="info-panel">
            <h2>Alur Pemesanan Singkat</h2>
            <p class="small muted" style="line-height: 1.9; margin-bottom: 16px">
              1. Tambahkan produk ke Daftar Inquiry atau hubungi admin.<br />
              2. Konfirmasi warna Oscar, cat rangka besi, dan ongkos kirim.<br />
              3. Produksi dimulai dengan DP 40% disertai update foto proses.<br />
              4. Pelunasan dilakukan setelah foto barang jadi disetujui.
            </p>
            <a class="text-link" href="#/inquiry">Buka daftar inquiry <span class="icon-arrow">→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-soft">
      <div class="container">
        ${sectionHead(
          'PRODUK TERKAIT',
          'Pilihan furnitur Trilline lainnya',
          'Jelajahi model rangka besi & Oscar lain yang serasi untuk melengkapi ruangan Anda.',
          '#/katalog?cat=' + c.id
        )}
        <div class="product-grid">
          ${products
            .filter((x) => x.cat === p.cat && x.id !== p.id)
            .concat(products.filter((x) => x.cat !== p.cat))
            .slice(0, 4)
            .map(productCard)
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function inquiry() {
  const items = Object.entries(cart).filter(([id, qty]) => qty > 0 && getProd(id));
  const totalQty = items.reduce((a, [, qty]) => a + qty, 0);
  const totalEst = items.reduce((a, [id, qty]) => a + getProd(id).base * qty, 0);

  return `
    ${pageHead(
      'DAFTAR INQUIRY',
      'Rangkum kebutuhan mebel Anda',
      'Periksa kembali daftar produk dan jumlah unit sebelum menyiapkan pesan otomatis ke WhatsApp admin Trilline.'
    )}
    <section class="section" style="padding-top: 42px">
      <div class="container">
        ${
          !items.length
            ? `<div class="empty-state">
                <div style="font-size: 44px">▤</div>
                <h2>Daftar inquiry masih kosong</h2>
                <p>Silakan pilih produk mebel besi &amp; Oscar dari katalog Trilline terlebih dahulu.</p>
                <a class="btn btn-navy" href="#/katalog">Jelajahi katalog →</a>
              </div>`
            : `<div class="inquiry-layout">
                <div>
                  <h2 style="font-size: 21px; letter-spacing: -0.025em; margin: 0 0 20px">Produk pilihan (${items.length})</h2>
                  <div class="inquiry-items">
                    ${items
                      .map(([id, qty]) => {
                        const p = getProd(id);
                        return `
                        <div class="inquiry-item">
                          <div class="inquiry-item-art">${art(p.kind, p.color)}</div>
                          <div class="inquiry-item-info">
                            <h3><a href="#/produk/${id}">${esc(p.name)}</a></h3>
                            <p>${p.id} · ${esc(p.dim)} · Estimasi ${fmt(p.base)}/unit</p>
                            <div class="qty-control">
                              <button type="button" data-action="cart-minus" data-id="${id}" aria-label="Kurangi ${esc(p.name)}">−</button>
                              <input type="number" min="1" max="1000" value="${qty}" data-cart-qty="${id}" aria-label="Jumlah ${esc(p.name)}" />
                              <button type="button" data-action="cart-plus" data-id="${id}" aria-label="Tambah ${esc(p.name)}">+</button>
                            </div>
                          </div>
                          <button class="remove-btn" data-action="remove" data-id="${id}">Hapus</button>
                        </div>
                      `;
                      })
                      .join('')}
                  </div>
                  <div style="margin-top: 20px">
                    <a href="#/katalog" class="text-link">＋ Tambah produk lain</a>
                  </div>
                </div>

                <div class="form-panel">
                  <h2>Detail permintaan pelanggan</h2>
                  <p class="form-intro">Isi data di bawah ini agar admin dapat menghitung total harga akhir dan ongkos kirim ke kota Anda.</p>
                  <div class="inquiry-total">
                    <span>${totalQty} unit (${items.length} jenis)</span>
                    <strong>${fmt(totalEst)}</strong>
                  </div>

                  <form id="inquiry-form">
                    <div class="field">
                      <label for="client-name">Nama lengkap <em>*</em></label>
                      <input id="client-name" name="name" required maxlength="100" placeholder="Contoh: Ibu Ratna Wijaya" autocomplete="name" />
                    </div>
                    <div class="field">
                      <label for="client-phone">Nomor WhatsApp Anda <em>*</em></label>
                      <input id="client-phone" name="phone" type="tel" required minlength="9" maxlength="24" placeholder="08xx atau +62xxx" autocomplete="tel" />
                    </div>
                    <div class="field">
                      <label for="client-city">Kota tujuan pengiriman <em>*</em></label>
                      <input id="client-city" name="city" required maxlength="100" placeholder="Contoh: Tangerang Selatan / Bandung" />
                    </div>
                    <div class="field">
                      <label for="client-note">Catatan varian warna / pengiriman (opsional)</label>
                      <textarea id="client-note" name="note" maxlength="600" placeholder="Contoh: Warna Oscar Navy Blue, kirim ke alamat kantor"></textarea>
                    </div>
                    <label class="checkline">
                      <input type="checkbox" required id="client-consent" />
                      <span>Saya mengerti ringkasan ini akan disiapkan menjadi pesan WhatsApp untuk dikirim ke admin Trilline.</span>
                    </label>
                    <button class="btn btn-navy" style="width: 100%" type="submit">Siapkan pesan WhatsApp ↗</button>
                  </form>
                </div>
              </div>`
        }
      </div>
    </section>
  `;
}

function about() {
  return `
    ${pageHead(
      'TENTANG & STANDAR BAHAN TRILLINE',
      'Mengenal bahan rangka besi & kulit Oscar Trilline',
      'Panduan sederhana mengenal kualitas rangka besi powder coating, kulit sintetis Oscar, dan top meja yang kami gunakan.'
    )}
    <section class="section">
      <div class="container about-grid">
        <div>
          <span class="eyebrow">STANDAR MATERIAL TRILLINE</span>
          <h2>Rangka besi kokoh berpadu dengan kulit sintetis Oscar yang praktis.</h2>
          <p>
            Mebel Trilline dirancang khusus untuk pemakaian harian yang awet dan tidak ribet perawatannya. Rangka besi dilas presisi dan dilapisi cat powder coating agar tahan karat, sementara dudukan dan sandaran memakai kulit Oscar tebal yang lembut dan tidak menyerap tumpahan air.
          </p>
          <p>
            Setiap barang melewati pengecekan kekuatan sambungan dan kerapian jahitan sebelum dikirim ke rumah, kafe, maupun kantor Anda.
          </p>
          <a href="#/katalog" class="btn btn-navy">Jelajahi katalog produk <span class="icon-arrow">→</span></a>
        </div>
        <div class="about-art">
          ${art('cabinetSteel', '#2c5b84', { transparent: true })}
        </div>
      </div>

      <div class="container">
        <div class="about-feature-grid">
          <article class="about-feature">
            <div class="wood-swatch swatch-besi"></div>
            <h3>1. Rangka Besi Powder Coating</h3>
            <p>Menggunakan besi hollow dan pipa baja berkualitas dengan finishing cat powder coating. Bebas rayap, tidak mudah patah, dan tampilan rapi.</p>
          </article>
          <article class="about-feature">
            <div class="wood-swatch swatch-oscar"></div>
            <h3>2. Kulit Sintetis Oscar Premium</h3>
            <p>Lembut, lentur, dan tahan air. Bila terkena tumpahan kopi, teh, atau debu, cukup dilap kain lembap tanpa perlu dicuci khusus seperti kain biasa.</p>
          </article>
          <article class="about-feature">
            <div class="wood-swatch swatch-hpl"></div>
            <h3>3. Top Meja Multipleks Lapis HPL</h3>
            <p>Daun meja rata dan kuat menggunakan multipleks tebal berlapis HPL (High Pressure Laminate) yang tahan lembap, rapi, dan mudah dibersihkan.</p>
          </article>
        </div>
      </div>
    </section>

    ${cta()}
  `;
}

function contact() {
  return `
    ${pageHead(
      'HUBUNGI TRILLINE',
      'Mari diskusikan kebutuhan mebel Anda',
      'Hubungi tim Trilline untuk menanyakan ukuran, warna Oscar, ketebalan besi, jadwal produksi, maupun estimasi ongkos kirim.'
    )}
    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-card">
            <div class="round-ico">◔</div>
            <h3>Konsultasi Langsung via WhatsApp</h3>
            <p>
              <strong>Workshop Las &amp; Produksi:</strong> Area Industri Mebel Modern Trilline<br />
              <strong>Jam Layanan Pelanggan:</strong> Senin – Sabtu, 08.30 – 17.30 WIB<br />
              <strong>Konsultasi Warna &amp; Ukuran:</strong> Kirim foto ruangan Anda melalui WhatsApp
            </p>
            <button class="btn btn-navy" data-action="quick-wa">Hubungi melalui WhatsApp ↗</button>
          </div>
          <div class="contact-card">
            <div class="round-ico">▤</div>
            <h3>Permintaan Multi-Produk &amp; Pengiriman</h3>
            <p>
              Cocok untuk pembelian rumah tangga, kafe, restoran, kantor, hingga pengisian apartemen. Kumpulkan model di Daftar Inquiry agar admin mudah menyiapkan rincian penawaran.
            </p>
            <a class="btn btn-outline" href="#/inquiry">Buka daftar inquiry →</a>
          </div>
        </div>

        <div class="faq">
          <h2 style="font-size: 26px; letter-spacing: -0.04em">Pertanyaan yang Sering Diajukan (FAQ)</h2>
          <details open>
            <summary>Apakah rangka besi Trilline mudah berkarat?</summary>
            <p>Tidak. Semua rangka besi diberi lapisan dasar anti-karat dan cat powder coating sehingga terlindungi dari lembap dan goresan ringan.</p>
          </details>
          <details>
            <summary>Apa kelebihan kulit sintetis Oscar dibanding bahan kain biasa?</summary>
            <p>Kulit Oscar tidak menyerap air maupun debu. Jika ketumpahan minuman atau makanan, cukup dilap dengan tisu atau kain basah dan langsung bersih kembali.</p>
          </details>
          <details>
            <summary>Apakah tersedia beberapa pilihan warna Oscar dan rangka besi?</summary>
            <p>Ya, setiap produk memiliki pilihan varian warna standar yang sudah ditampilkan di halaman detail produk. Anda cukup memilih varian warna yang tersedia sebelum mengirim inquiry.</p>
          </details>
          <details>
            <summary>Berapa lama waktu pengerjaannya?</summary>
            <p>Produk standar membutuhkan waktu sekitar 7–14 hari kerja tergantung antrean dan jumlah pesanan.</p>
          </details>
        </div>
      </div>
    </section>
  `;
}

function notFound() {
  return `
    ${pageHead('404', 'Halaman tidak ditemukan', 'Halaman yang Anda buka tidak tersedia di website Trilline.')}
    <section class="section">
      <div class="container text-center">
        <a class="btn btn-navy" href="#/">Kembali ke beranda</a>
      </div>
    </section>
  `;
}

function footer() {
  return `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-box">
            <img src="assets/images/trilline-logo.png" alt="Logo Trilline" style="height: 28px; width: auto; object-fit: contain;" />
            <span class="brand-name" style="font-size: 18px;">TRILLINE</span>
          </div>
          <p>Trilline menghadirkan mebel rangka besi dan kulit sintetis Oscar yang kokoh, anti-rayap, mudah dibersihkan, dengan pilihan model siap pesan untuk rumah dan usaha.</p>
        </div>

        <div class="footer-col">
          <h4>Navigasi</h4>
          <a href="#/">Beranda</a>
          <a href="#/katalog">Katalog produk</a>
          <a href="#/tentang">Tentang &amp; Bahan</a>
          <a href="#/kontak">Kontak &amp; FAQ</a>
        </div>

        <div class="footer-col">
          <h4>Kategori Ruang</h4>
          ${categories.map((c) => `<a href="#/katalog?cat=${c.id}">${esc(c.name)}</a>`).join('')}
        </div>

        <div class="footer-col">
          <h4>Layanan</h4>
          <a href="#/inquiry">Daftar Inquiry</a>
          <button type="button" data-action="quick-wa">Konsultasi WhatsApp</button>
          <button type="button" data-action="config-wa">Atur Nomor WhatsApp</button>
        </div>
      </div>

      <div class="footer-bottom">
        <div>&copy; ${new Date().getFullYear()} Trilline Mebel Besi &amp; Oscar. Seluruh hak cipta dilindungi.</div>
        <div>Katalog Interaktif Trilline · Rangka Besi &amp; Kulit Oscar</div>
      </div>
    </div>
  `;
}

function toast(msg) {
  const n = el('toast');
  n.textContent = msg;
  n.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => n.classList.remove('is-visible'), 3000);
}

function route() {
  const hash = decodeURIComponent(location.hash || '#/');
  const path = hash.split('?')[0];
  let page = 'home';

  if (path.startsWith('#/produk/')) page = 'product';
  else if (path === '#/katalog') page = 'catalog';
  else if (path === '#/inquiry') page = 'inquiry';
  else if (path === '#/tentang') page = 'about';
  else if (path === '#/kontak') page = 'contact';
  else if (path !== '#/' && path !== '#' && path !== '') page = '404';

  const main = el('main-content');
  selectedFinishIndex = 0;

  const content =
    page === 'home'
      ? home()
      : page === 'catalog'
      ? catalog()
      : page === 'product'
      ? detail(path.split('/').at(-1))
      : page === 'inquiry'
      ? inquiry()
      : page === 'about'
      ? about()
      : page === 'contact'
      ? contact()
      : notFound();

  main.innerHTML = content;
  el('footer').innerHTML = footer();
  updateCartCount();

  document.querySelectorAll('.desktop-nav [data-nav]').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === (page === 'product' ? 'catalog' : page));
  });

  el('mobile-nav').hidden = true;
  document.querySelector('.hamburger').setAttribute('aria-expanded', 'false');
  el('site-search-panel').hidden = true;
  el('wa-float').style.display = page === 'product' ? 'none' : 'flex';

  window.scrollTo({ top: 0, behavior: 'instant' });

  const pageTitleMap = {
    home: 'Trilline — Katalog Mebel Rangka Besi & Oscar',
    catalog: 'Katalog Produk | Trilline',
    product: (getProd(path.split('/').at(-1))?.name || 'Produk') + ' | Trilline',
    inquiry: 'Daftar Inquiry | Trilline',
    about: 'Tentang & Standar Bahan | Trilline',
    contact: 'Kontak & FAQ | Trilline',
    '404': 'Halaman Tidak Ditemukan | Trilline'
  };
  document.title = pageTitleMap[page] || 'Trilline';
}

function add(id, qty = 1) {
  if (!getProd(id)) return;
  cart[id] = toQty((cart[id] || 0) + qty);
  saveCart();
  toast('Produk ditambahkan ke Daftar Inquiry.');
}

function snapshotInquiryForm() {
  const f = el('inquiry-form');
  if (!f) return null;
  const data = {};
  for (const node of f.querySelectorAll('input,textarea')) {
    if (node.name) data[node.name] = node.value;
    if (node.type === 'checkbox') data._consent = node.checked;
  }
  return data;
}

function restoreInquiryForm(data) {
  if (!data) return;
  const f = el('inquiry-form');
  if (!f) return;
  for (const node of f.querySelectorAll('input,textarea')) {
    if (node.name && Object.prototype.hasOwnProperty.call(data, node.name)) node.value = data[node.name];
    if (node.type === 'checkbox') node.checked = !!data._consent;
  }
}

function modQty(id, qty) {
  if (!getProd(id)) return;
  const fields = snapshotInquiryForm();
  cart[id] = toQty(qty);
  saveCart();
  if (location.hash.startsWith('#/inquiry')) {
    route();
    restoreInquiryForm(fields);
  }
}

function closeModal() {
  el('modal-root').innerHTML = '';
  document.body.style.overflow = '';
}

function showDialog(html) {
  el('modal-root').innerHTML = `
    <div class="overlay" data-action="overlay-close">
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button class="dialog-close" data-action="close-modal" aria-label="Tutup">&times;</button>
        ${html}
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
  setTimeout(() => el('modal-root').querySelector('.dialog-close')?.focus(), 0);
}

function waDialog(message) {
  activeMessage = message;
  showDialog(`
    <div class="eyebrow">PRATINJAU PESAN WHATSAPP</div>
    <h2 id="dialog-title">Pesan siap dikirim ke admin Trilline</h2>
    <p>Periksa kembali rincian di bawah ini. Saat tombol WhatsApp ditekan, aplikasi WhatsApp akan terbuka dengan pesan sudah terisi otomatis.</p>
    <div class="message-preview">${esc(activeMessage)}</div>
    <div class="demo-config">
      <label for="demo-wa-number">Nomor WhatsApp Admin Trilline</label>
      <input id="demo-wa-number" inputmode="tel" value="${esc(businessWhatsApp)}" placeholder="Contoh: 6281234567890" />
      <div class="disclaimer" style="margin-top: 7px">Anda dapat mengganti nomor tujuan di atas sesuai nomor WhatsApp bisnis Anda.</div>
    </div>
    <div class="dialog-actions">
      <button class="btn btn-outline" data-action="copy-msg">Salin pesan</button>
      <button class="btn btn-green" data-action="wa-send">Buka WhatsApp ↗</button>
    </div>
  `);
}

function directMessage(p) {
  const finishName = p.finishes[selectedFinishIndex % p.finishes.length].name;
  return `Halo Admin Trilline, saya ingin menanyakan produk berikut:\n\nProduk: ${p.name}\nSKU: ${p.id}\nPilihan Warna: ${finishName}\nJumlah: ${toQty(
    el('detail-qty')?.value || 1
  )} unit\n\nMohon info ketersediaan, estimasi ongkos kirim, dan jadwal produksinya.`;
}

function inquiryMessage(data) {
  const lines = Object.entries(cart)
    .filter(([id, q]) => getProd(id) && q > 0)
    .map(([id, q], i) => `${i + 1}. ${getProd(id).name} (${id}) — ${q} unit`);
  return `Halo Admin Trilline, saya ingin mengajukan pemesanan / konsultasi mebel:\n\nNama: ${data.name}\nWhatsApp: ${data.phone}\nKota Pengiriman: ${
    data.city
  }\n\nDaftar Produk:\n${lines.join('\n')}${
    data.note ? '\n\nCatatan tambahan: ' + data.note : ''
  }\n\nMohon konfirmasi total harga, warna Oscar/besi, dan biaya pengirimannya.`;
}

function quickMessage() {
  return 'Halo Admin Trilline, saya ingin konsultasi mengenai pemilihan mebel rangka besi & kulit Oscar untuk ruangan saya. Mohon bantuannya.';
}

async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t);
    toast('Pesan berhasil disalin.');
  } catch (e) {
    const tx = document.createElement('textarea');
    tx.value = t;
    document.body.appendChild(tx);
    tx.select();
    try {
      document.execCommand('copy');
      toast('Pesan berhasil disalin.');
    } catch (err) {
      toast('Tidak bisa menyalin otomatis. Silakan salin manual dari kotak pratinjau.');
    }
    tx.remove();
  }
}

function saveWaInput() {
  const val = (el('demo-wa-number')?.value || '').replace(/[^0-9]/g, '');
  if (!/^\d{10,15}$/.test(val)) {
    toast('Masukkan nomor WhatsApp 10–15 digit dengan kode negara, misalnya 62812...');
    el('demo-wa-number')?.focus();
    return null;
  }
  businessWhatsApp = val;
  try {
    localStorage.setItem('trilline_whatsapp', val);
  } catch (e) {}
  return val;
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const act = btn.dataset.action;
  const id = btn.dataset.id;

  switch (act) {
    case 'toggle-search':
      el('site-search-panel').hidden = !el('site-search-panel').hidden;
      el('global-query')?.focus();
      break;
    case 'toggle-menu':
      el('mobile-nav').hidden = !el('mobile-nav').hidden;
      btn.setAttribute('aria-expanded', String(!el('mobile-nav').hidden));
      break;
    case 'filter':
      catalogState.cat = btn.dataset.cat;
      updateCatalog();
      break;
    case 'reset-filters':
      catalogState = { cat: 'all', q: '', sort: 'featured' };
      el('catalog-search').value = '';
      el('catalog-sort').value = 'featured';
      updateCatalog();
      break;
    case 'add':
      add(id);
      break;
    case 'detail-add':
      add(id, toQty(el('detail-qty')?.value));
      break;
    case 'detail-minus':
      el('detail-qty').value = Math.max(1, toQty(el('detail-qty').value) - 1);
      break;
    case 'detail-plus':
      el('detail-qty').value = toQty(el('detail-qty').value) + 1;
      break;
    case 'finish': {
      selectedFinishIndex = Number(btn.dataset.index) || 0;
      const prodId = location.hash.split('/').at(-1);
      const prod = getProd(prodId);
      if (prod) {
        const chosen = prod.finishes[selectedFinishIndex % prod.finishes.length];
        if (el('selected-finish-name')) el('selected-finish-name').textContent = chosen.name;
        if (el('detail-image')) el('detail-image').innerHTML = art(prod.kind, chosen.hex);
      }
      document.querySelectorAll('.finish-chip-btn').forEach((x, idx) => x.classList.toggle('active', idx === selectedFinishIndex));
      break;
    }
    case 'ask-product': {
      const p = getProd(id);
      if (p) waDialog(directMessage(p));
      break;
    }
    case 'quick-wa':
      waDialog(quickMessage());
      break;
    case 'cart-minus':
      modQty(id, Math.max(1, (cart[id] || 1) - 1));
      break;
    case 'cart-plus':
      modQty(id, (cart[id] || 1) + 1);
      break;
    case 'remove': {
      const fields = snapshotInquiryForm();
      delete cart[id];
      saveCart();
      route();
      restoreInquiryForm(fields);
      toast('Produk dihapus dari daftar inquiry.');
      break;
    }
    case 'close-modal':
      closeModal();
      break;
    case 'overlay-close':
      if (e.target === btn) closeModal();
      break;
    case 'copy-msg':
      copyText(activeMessage);
      break;
    case 'wa-send': {
      const num = saveWaInput();
      if (num) window.open(`https://wa.me/${num}?text=${encodeURIComponent(activeMessage)}`, '_blank', 'noopener,noreferrer');
      break;
    }
    case 'config-wa':
      waDialog('Halo Admin Trilline, ini pengujian nomor WhatsApp bisnis dari website katalog Trilline.');
      break;
  }
});

document.addEventListener('input', (e) => {
  if (e.target?.id === 'catalog-search') {
    catalogState.q = e.target.value;
    updateCatalog();
  }
});

document.addEventListener('change', (e) => {
  if (e.target?.id === 'catalog-sort') {
    catalogState.sort = e.target.value;
    updateCatalog();
  }
  if (e.target?.matches('[data-cart-qty]')) {
    modQty(e.target.dataset.cartQty, e.target.value);
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'search-global') {
    e.preventDefault();
    const q = el('global-query').value.trim();
    location.hash = '#/katalog' + (q ? '?q=' + encodeURIComponent(q) : '');
    return;
  }
  if (e.target.id === 'inquiry-form') {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (!/^[+\d][\d\s()\-]{8,23}$/.test(data.phone || '')) {
      toast('Mohon periksa kembali format nomor WhatsApp Anda.');
      el('client-phone').focus();
      return;
    }
    waDialog(inquiryMessage(data));
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
window.addEventListener('hashchange', route);

route();
