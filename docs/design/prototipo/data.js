/* Made-up data, only for the prototype. */
const leaf = (x, y, r, c = '#5f9e3a') => `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`
const stem = `<rect x="30.500" y="9" width="3" height="10" rx="1.500" fill="#6b4a1f"/>`
const round = (c, h, top) => `<circle cx="32" cy="36" r="21" fill="${c}"/><path d="M50 25a21 21 0 0 1-31 27 24 24 0 0 0 31-27z" fill="#0002"/><ellipse cx="23" cy="28" rx="6" ry="4.500" fill="${h}" transform="rotate(-35 23 28)"/>${top}`
const root = (c, d) => `${leaf(22, 14, 50)}${leaf(42, 14, -50)}${leaf(32, 11, 90, '#7dbb4e')}<path d="M19 22q13-7 26 0q4 14-13 39q-17-25-13-39z" fill="${c}"/><path d="M22 32h9M34 40h8M27 47h7" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`
const leafy = (a, b, c) => `<ellipse cx="32" cy="37" rx="25" ry="21" fill="${a}"/><ellipse cx="19" cy="31" rx="12" ry="16" fill="${b}"/><ellipse cx="45" cy="31" rx="12" ry="16" fill="${b}"/><ellipse cx="32" cy="36" rx="13" ry="18" fill="${c}"/><path d="M32 54V26M32 40l-7-6M32 40l7-6" stroke="${a}" stroke-width="2" fill="none" stroke-linecap="round"/>`
const bunch = (c, d) => `<path d="M32 60L18 26M32 60V20M32 60L46 26M32 60L25 22M32 60L39 22" stroke="${d}" stroke-width="3" stroke-linecap="round"/>${[[16, 22], [48, 22], [32, 14], [24, 17], [41, 17], [21, 30], [43, 30], [32, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.500" fill="${c}"/>`).join('')}<rect x="25" y="45" width="14" height="5" rx="2" fill="#b5371f"/>`
const jar = (c, l) => `<rect x="17" y="8" width="30" height="10" rx="3" fill="#b5371f"/><rect x="13" y="17" width="38" height="42" rx="8" fill="${c}"/><rect x="13" y="29" width="38" height="19" fill="#fff6e4"/><circle cx="32" cy="38.500" r="6" fill="${l}"/><rect x="18" y="21" width="4" height="34" rx="2" fill="#fff6"/>`
const G = {
  abobora: `<ellipse cx="32" cy="38" rx="27" ry="20" fill="#d96b1c"/><ellipse cx="19" cy="38" rx="11" ry="19" fill="#ee8430"/><ellipse cx="45" cy="38" rx="11" ry="19" fill="#ee8430"/><ellipse cx="32" cy="38" rx="10" ry="20" fill="#f79b4b"/><path d="M30 20q0-8 7-12l3 4q-5 3-4 8z" fill="#5c7a2a"/>`,
  alface: leafy('#5f9e3a', '#7dbb4e', '#b1dc80'),
  couve: leafy('#2f6b35', '#4a8a45', '#7fb56a'),
  espinafres: leafy('#27602d', '#3b7e36', '#4f9a45'),
  alho: `<path d="M32 6q1 15 10 20q12 8 8 22q-4 10-18 10t-18-10q-4-14 8-22q9-5 10-20z" fill="#f7efe4"/><path d="M32 22q-9 17-4 36M32 22q9 17 4 36" stroke="#b79bb0" stroke-width="2" fill="none"/>`,
  azeite: `<rect x="27" y="4" width="10" height="9" rx="2" fill="#6b4a1f"/><path d="M27 12h10v7q10 4 10 13v22q0 6-6 6H23q-6 0-6-6V32q0-9 10-13z" fill="#a8a32a"/><rect x="17" y="35" width="30" height="16" fill="#fff6e4"/><ellipse cx="32" cy="43" rx="7" ry="5" fill="#5c6b1e"/><circle cx="35" cy="43" r="1.800" fill="#b5371f"/>`,
  batata: `<ellipse cx="31" cy="36" rx="25" ry="18" fill="#c9985a" transform="rotate(-14 31 36)"/><ellipse cx="25" cy="31" rx="10" ry="5" fill="#deb47b" transform="rotate(-20 25 31)"/><circle cx="40" cy="32" r="1.800" fill="#8a6030"/><circle cx="33" cy="43" r="1.800" fill="#8a6030"/><circle cx="20" cy="41" r="1.800" fill="#8a6030"/>`,
  beterraba: `<path d="M32 24V8M26 24L18 9M38 24l8-15" stroke="#a3214f" stroke-width="3" stroke-linecap="round"/>${leaf(17, 11, 60)}${leaf(47, 11, -60)}${leaf(32, 9, 90)}<path d="M12 38q0-16 20-16t20 16q0 13-16 18l-4 6-4-6q-16-5-16-18z" fill="#8e1f4b"/><ellipse cx="23" cy="33" rx="6" ry="4" fill="#bb4674"/>`,
  broa: `<ellipse cx="32" cy="38" rx="28" ry="19" fill="#b87333"/><ellipse cx="32" cy="34" rx="26" ry="16" fill="#dba05a"/><path d="M18 30l8 9M29 26l8 13M41 27l6 9" stroke="#fbe6c2" stroke-width="4" stroke-linecap="round"/>`,
  cebola: `<path d="M32 5q2 13 12 19q11 8 8 19q-5 14-20 14T12 43q-3-11 8-19q10-6 12-19z" fill="#c8782e"/><path d="M32 18q-14 15-8 37M32 18q14 15 8 37M32 18v39" stroke="#e7a860" stroke-width="2.500" fill="none"/>`,
  cenoura: root('#ec7a24', '#b8520c'),
  nabo: `${leaf(21, 12, 55)}${leaf(43, 12, -55)}${leaf(32, 9, 90, '#7dbb4e')}<path d="M11 34q0-14 21-14t21 14q0 12-17 19l-4 8-4-8q-17-7-17-19z" fill="#f8f1ea"/><path d="M11 34q0-14 21-14t21 14q-21 7-42 0z" fill="#a44c8e"/>`,
  doce: jar('#e0791f', '#ee8430'),
  mel: jar('#e8a51c', '#e8a51c'),
  marmelada: jar('#b4512a', '#d98b2b'),
  feijao: `<g fill="none" stroke-width="7" stroke-linecap="round"><path d="M10 50Q24 22 50 12" stroke="#4d8f34"/><path d="M14 57Q34 34 57 26" stroke="#6bb04a"/><path d="M8 38Q18 16 36 8" stroke="#7dc25a"/></g>`,
  kiwi: `<ellipse cx="32" cy="35" rx="25" ry="22" fill="#7b5a34"/><ellipse cx="32" cy="35" rx="21" ry="18" fill="#8cc24a"/><ellipse cx="32" cy="35" rx="7" ry="6" fill="#f0f3d2"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(32 + 12 * Math.cos(i * 0.524)).toFixed(1)}" cy="${(35 + 10 * Math.sin(i * 0.524)).toFixed(1)}" r="1.600" fill="#25310f"/>`).join('')}`,
  laranja: round('#f08a1d', '#ffb964', stem + leaf(42, 14, -20)),
  tangerina: round('#e96a12', '#ff9d55', leaf(24, 15, 20) + leaf(41, 15, -20)),
  limao: `<path d="M6 36q6-5 10-11q16-13 32 0q4 6 10 11q-6 5-10 11q-16 13-32 0q-4-6-10-11z" fill="#f3cf2b"/><ellipse cx="25" cy="29" rx="8" ry="4" fill="#fbe98a" transform="rotate(-20 25 29)"/>${leaf(44, 14, -25)}`,
  maca: `<circle cx="24" cy="38" r="18" fill="#d13c34"/><circle cx="40" cy="38" r="18" fill="#c4322b"/><ellipse cx="17" cy="31" rx="4" ry="6" fill="#ef8d80"/>${stem}${leaf(43, 13, -20)}`,
  morangos: `<path d="M9 26q12-11 23-4q11-7 23 4q0 20-23 35Q9 46 9 26z" fill="#d8283a"/><path d="M32 22l-15-6 7-3-3-7 11 7 11-7-3 7 7 3z" fill="#4c8a2f"/>${[[20, 31], [32, 32], [44, 31], [26, 40], [38, 40], [32, 49]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.500" ry="2.300" fill="#ffd98a"/>`).join('')}`,
  ovos: `<ellipse cx="19" cy="38" rx="13" ry="17" fill="#d9a066"/><ellipse cx="45" cy="38" rx="13" ry="17" fill="#e8bd8c"/><ellipse cx="32" cy="42" rx="13" ry="17" fill="#f6dfc0"/><ellipse cx="28" cy="36" rx="3.500" ry="5" fill="#fff5e6"/>`,
  pera: `<path d="M32 14q9 0 10 13q12 8 10 20q-4 12-20 12T12 47q-2-12 10-20q1-13 10-13z" fill="#b9c23b"/><ellipse cx="22" cy="42" rx="5" ry="8" fill="#dbe176"/><rect x="31" y="5" width="3" height="11" rx="1.500" fill="#6b4a1f"/>${leaf(43, 11, -15)}`,
  pimento: `<path d="M12 30q-2-12 10-12q10-5 20 0q12 0 10 12q-1 18-9 27q-5 3-11-1q-6 4-11 1q-8-9-9-27z" fill="#cf2f22"/><path d="M27 20q-5 18 1 35M38 20q4 18 0 35" stroke="#9f1c12" stroke-width="2" fill="none"/><path d="M28 19q4-4 2-12h6q0 8 1 12z" fill="#4c8a2f"/>`,
  queijo: `<path d="M5 37L46 15q12 4 13 18z" fill="#fbe08a"/><path d="M5 37l54-4v20L5 56z" fill="#f2c14b"/><circle cx="21" cy="46" r="4.500" fill="#d79f2b"/><circle cx="41" cy="43" r="5.500" fill="#d79f2b"/><circle cx="51" cy="49" r="2.500" fill="#d79f2b"/>`,
  salsa: bunch('#4f9a3c', '#3a7a2c'),
  coentros: bunch('#78b94c', '#4d8a30'),
  tomate: `<ellipse cx="32" cy="38" rx="25" ry="21" fill="#dc4128"/><path d="M54 29a25 21 0 0 1-38 27a27 23 0 0 0 38-27z" fill="#0002"/><ellipse cx="19" cy="31" rx="6" ry="4.500" fill="#f28a70" transform="rotate(-30 19 31)"/><path d="M32 22l-15-5 10 9-4 8 9-6 9 6-4-8 10-9z" fill="#4c8a2f"/><rect x="30.500" y="10" width="3.500" height="12" rx="1.500" fill="#3c6f25"/>`,
  quinta: `<circle cx="20" cy="23" r="9" fill="#dc4128"/><circle cx="44" cy="23" r="9" fill="#f08a1d"/><ellipse cx="32" cy="20" rx="9" ry="11" fill="#7dbb4e"/><rect x="10" y="28" width="44" height="28" rx="3" fill="#a8683a"/><rect x="10" y="28" width="44" height="6" fill="#c07d49"/><path d="M10 37h44M10 46h44" stroke="#7e4924" stroke-width="2"/>`,
}

const CATS = [
  { id: 'fruta', n: 'Fruta', g: 'maca', t: '#fbdcd3' },
  { id: 'legumes', n: 'Legumes', g: 'cenoura', t: '#e5f0cf' },
  { id: 'ervas', n: 'Ervas', g: 'salsa', t: '#d8ecd0' },
  { id: 'mercearia', n: 'Mercearia', g: 'mel', t: '#f9e5ae' },
  { id: 'queijos', n: 'Ovos e queijos', g: 'ovos', t: '#f8e3c8' },
  { id: 'cabazes', n: 'Cabazes', g: 'quinta', t: '#f4dfc0' },
]

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const T0 = new Date()
T0.setHours(0, 0, 0, 0)
const plus = (n) => {
  const d = new Date(T0)
  d.setDate(d.getDate() + n)
  return +d
}

// id, name, category, price, unit, VAT, months, threshold, lots [quantity, harvested days ago, expires in], tint, description
const PR = [
  ['abobora', 'Abóbora', 'legumes', 120, 'kg', 6, [9, 10, 11, 12, 1], 8, [[34, 12, 40]], '#fde3c4', 'Menina, de polpa firme e doce. Boa para sopa, assada ou em doce.'],
  ['alface', 'Alface', 'legumes', 95, 'un', 6, ALL, 6, [[18, 1, 4]], '#e2f1d0', 'Frisada, apanhada de manhã.'],
  ['alho', 'Alho', 'legumes', 650, 'kg', 6, [6, 7, 8], 2, [[5.5, 90, 60]], '#e6d3e2', 'Roxo, seco ao ar no telheiro.'],
  ['azeite', 'Azeite', 'mercearia', 950, 'l', 6, ALL, 10, [[31, 30, 400]], '#f1edc4', 'Virgem extra, da última campanha. Acidez baixa.'],
  ['batata', 'Batata', 'legumes', 110, 'kg', 6, [5, 6, 7, 8, 9], 20, [[62, 40, 50]], '#f3e2c8', 'Branca, boa para cozer e fritar.'],
  ['beterraba', 'Beterraba', 'legumes', 160, 'molho', 6, [6, 7, 8, 9, 10, 11], 4, [[9, 2, 9]], '#f6d8e2', 'Em molho, com rama.'],
  ['broa', 'Broa de milho', 'mercearia', 280, 'un', 6, ALL, 5, [[7, 0, 2]], '#f8e2be', 'Cozida em forno de lenha, às quartas e aos sábados.'],
  ['cebola', 'Cebola', 'legumes', 130, 'kg', 6, [6, 7, 8, 9], 10, [[28, 60, 45]], '#f7e0c6', 'Amarela, de guardar.'],
  ['cenoura', 'Cenoura', 'legumes', 115, 'kg', 6, ALL, 8, [[14.5, 3, 12]], '#fde1c8', 'Com terra, para durar mais.'],
  ['coentros', 'Coentros', 'ervas', 90, 'molho', 6, ALL, 5, [[8, 0, 4]], '#dff0cf', 'Apanhados no dia.'],
  ['couve', 'Couve-portuguesa', 'legumes', 180, 'un', 6, [10, 11, 12, 1, 2], 6, [[16, 1, 6]], '#d9ebd0', 'A do caldo e da consoada.'],
  ['doce', 'Doce de abóbora', 'mercearia', 420, 'un', 23, ALL, 4, [[12, 30, 300]], '#fbdfc0', 'Com noz e canela. Frasco de 250 g.'],
  ['espinafres', 'Espinafres', 'legumes', 190, 'molho', 6, [10, 11, 12, 1, 2, 3], 5, [[3, 1, 4]], '#d7ebd0', 'Folha tenra.'],
  ['feijao', 'Feijão-verde', 'legumes', 340, 'kg', 6, [6, 7, 8, 9], 4, [], '#ddf0d0', 'Plano, sem fio.'],
  ['kiwi', 'Kiwi', 'fruta', 260, 'kg', 6, [11, 12, 1, 2], 6, [[19, 10, 30]], '#e5f1cb', 'Doce, pronto a comer em dois dias.'],
  ['laranja', 'Laranja', 'fruta', 140, 'kg', 6, [12, 1, 2, 3, 4], 15, [[48, 2, 18]], '#fde4bf', 'De sumo e de mesa.'],
  ['limao', 'Limão', 'fruta', 150, 'kg', 6, ALL, 5, [[11, 4, 20]], '#fbf1bd', 'Sem tratamento depois da colheita.'],
  ['maca', 'Maçã', 'fruta', 180, 'kg', 6, [8, 9, 10, 11, 12], 8, [[4, 20, 9]], '#fbdcd8', 'Bravo de Esmolfe, pequena e perfumada.'],
  ['marmelada', 'Marmelada', 'mercearia', 380, 'un', 23, ALL, 3, [], '#f7dac8', 'Cubo de 300 g, feito no outono.'],
  ['mel', 'Mel', 'mercearia', 750, 'un', 6, ALL, 4, [[22, 120, 600]], '#fbe7a9', 'De rosmaninho. Frasco de 500 g.'],
  ['morangos', 'Morangos', 'fruta', 480, 'kg', 6, [4, 5, 6], 5, [], '#fcd8dc', 'Voltam na primavera.'],
  ['nabo', 'Nabo', 'legumes', 125, 'kg', 6, [10, 11, 12, 1, 2, 3], 5, [[13, 2, 14]], '#f0dcea', 'Com a rama fresca, para sopa.'],
  ['ovos', 'Ovos', 'queijos', 320, 'duzia', 6, ALL, 8, [[2, 16, -1], [15, 2, 19]], '#f8e6cf', 'De galinhas ao ar livre.'],
  ['pera', 'Pera-rocha', 'fruta', 195, 'kg', 6, [8, 9, 10, 11], 8, [[17, 30, 12]], '#eef0c4', 'Do Oeste, firme.'],
  ['pimento', 'Pimento', 'legumes', 280, 'kg', 6, [7, 8, 9], 2, [[2.4, 5, 1]], '#fbd9d3', 'Vermelho, para assar.'],
  ['queijo', 'Queijo de ovelha', 'queijos', 1650, 'kg', 6, ALL, 3, [[6.2, 45, 50]], '#fbeebb', 'Curado 45 dias. Cortado ao peso.'],
  ['salsa', 'Salsa', 'ervas', 90, 'molho', 6, ALL, 5, [[11, 0, 4]], '#d9edcf', 'Apanhada no dia.'],
  ['tangerina', 'Tangerina', 'fruta', 170, 'kg', 6, [11, 12, 1], 10, [[26, 2, 10]], '#fddcc0', 'Com folha, fácil de descascar.'],
  ['tomate', 'Tomate', 'legumes', 250, 'kg', 6, [6, 7, 8, 9], 6, [[12, 3, 5]], '#fddbd1', 'Coração-de-boi. De estufa fora da época.'],
].map(([id, n, c, p, u, vat, m, min, l, t, desc]) => ({
  id, n, c, p, u, vat, m, min, t, desc, g: id, on: true, pub: true, hist: id !== 'marmelada', img: null,
  lots: l.map(([q, h, e], i) => ({ id: id + i, q, h: plus(-h), e: plus(e) })),
}))

const USERS = [
  { id: 'u1', n: 'Marta Reis', e: 'marta@exemplo.pt', r: 'gestor', on: true, hist: true },
  { id: 'u2', n: 'João Pinto', e: 'joao@exemplo.pt', r: 'funcionario', on: true, hist: true },
  { id: 'u3', n: 'Sofia Lopes', e: 'sofia@exemplo.pt', r: 'funcionario', on: true, hist: false },
  { id: 'u4', n: 'Rui Matos', e: 'rui@exemplo.pt', r: 'funcionario', on: false, hist: true },
]

// Sales of the last 60 days, always the same (seeded generator).
const SALES = []
{
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const sell = PR.filter((p) => p.lots.length)
  let no = 412
  for (let d = -59; d <= 0; d++) {
    const wd = new Date(plus(d)).getDay()
    if (wd === 0 && d !== 0) continue
    const n = d === 0 ? 9 : 8 + Math.floor(rnd() * 7) + (wd === 6 ? 6 : 0)
    const ts = Array.from({ length: n }, () => 540 + Math.floor(rnd() * (d === 0 ? 270 : 570))).sort((a, b) => a - b)
    ts.forEach((t, i) => {
      const it = new Map()
      for (let k = 1 + Math.floor(rnd() * 4); k > 0; k--) {
        const p = sell[Math.floor(rnd() * sell.length)]
        const q = p.p > 1000 ? 0.25 * (1 + Math.floor(rnd() * 3)) : p.u === 'kg' ? 0.5 * (1 + Math.floor(rnd() * 5)) : 1 + Math.floor(rnd() * 2)
        it.set(p.id, { id: p.id, n: p.n, u: p.u, p: p.p, vat: p.vat, q })
      }
      SALES.push({ no: ++no, at: plus(d) + t * 6e4, pay: rnd() < 0.45 ? 'num' : 'mb', by: rnd() < 0.6 ? 'João Pinto' : 'Marta Reis', it: [...it.values()], off: d === 0 && i === 3 ? 'O cliente devolveu os artigos' : null })
    })
  }
}

const H = 36e5
const AUD = [
  [plus(0) + 9.1 * H, 'João Pinto', 'Stock', 'Registou entrada de 8 molhos de Coentros', 'Validade de 4 dias'],
  [plus(0) + 8.9 * H, 'João Pinto', 'Sessão', 'Entrou na app', 'IP 192.0.2.20'],
  [plus(0) + 8.8 * H, 'Marta Reis', 'Sessão', 'Entrou na app', 'IP 192.0.2.14'],
  [plus(-1) + 17.5 * H, 'Marta Reis', 'Produto', 'Mudou o preço de Laranja', 'Antes 1,30 €/kg, depois 1,40 €/kg'],
  [plus(-1) + 9 * H, 'Desconhecido', 'Sessão', 'Tentativa de entrada falhada', 'IP 198.51.100.7'],
  [plus(-2) + 16 * H, 'Marta Reis', 'Utilizador', 'Criou a conta de Sofia Lopes', 'Papel: funcionário'],
  [plus(-3) + 11 * H, 'Marta Reis', 'Produto', 'Criou o produto Marmelada', '3,80 €/un.'],
  [plus(-4) + 10 * H, 'Marta Reis', 'Utilizador', 'Desativou a conta de Rui Matos', 'As sessões abertas terminaram'],
  [plus(-5) + 15 * H, 'Marta Reis', 'Stock', 'Registou quebra de 1,5 kg de Tomate', 'Motivo: caixa caiu ao descarregar'],
].map(([at, w, k, t, d]) => ({ at, w, k, t, d }))
