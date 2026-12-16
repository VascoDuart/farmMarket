/* Throwaway prototype: it settles the design, it is not app code. */
{
  const $ = (s) => document.querySelector(s)
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
  const low = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
  const eur = (c) => (Math.round(c) / 100).toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'
  const dec = (n) => (Math.round(n * 1000) / 1000).toLocaleString('pt-PT')
  const num = (s) => (/^\d+([.,]\d{1,3})?$/.test(String(s).trim()) ? Number(String(s).trim().replace(',', '.')) : NaN)
  const UN = { kg: ['kg', 'kg'], l: ['L', 'L'], un: ['un.', 'un.'], molho: ['molho', 'molhos'], duzia: ['dúzia', 'dúzias'] }
  const UL = { kg: 'Quilo', l: 'Litro', un: 'Unidade', molho: 'Molho', duzia: 'Dúzia' }
  const isDec = (u) => u === 'kg' || u === 'l'
  const qt = (q, u) => `${dec(q)} ${UN[u][q === 1 ? 0 : 1]}`
  const pu = (p) => `${eur(p.p)}/${UN[p.u][0]}`
  const MES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
  const NOW = new Date().getMonth() + 1
  const df = (o) => (t) => new Intl.DateTimeFormat('pt-PT', o).format(t)
  const dShort = df({ day: 'numeric', month: 'short' }), dLong = df({ weekday: 'long', day: 'numeric', month: 'long' }), hm = df({ hour: '2-digit', minute: '2-digit' })
  const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
  const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return +new Date(y, m - 1, d) }
  const PAY = { num: 'Numerário', mb: 'MB Way' }, ROLE = { gestor: 'Gestor', funcionario: 'Funcionário' }

  const I = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', venda: 'M3 4h2l2.500 11h10L20 7H6M9 20h.01M17 20h.01', rec: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6', stock: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8',
    prod: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19c3-5 6-8 10-10', chart: 'M4 20V10M10 20V4M16 20v-8M21 20H3', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6', aud: 'M4 6h16M4 12h16M4 18h10',
    out: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', x: 'M6 6l12 12M18 6L6 18', trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
    eye: 'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', eyeoff: 'M3 3l18 18M7 7c-2 1-4 3-5 5 3 5 6 7 10 7 2 0 3.500-.500 5-1M10 5c5-1 9 2 12 7l-2 3M10 10a3 3 0 0 0 4 4', down: 'M6 9l6 6 6-6', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
    moon: 'M20 14A8.500 8.500 0 0 1 10 4a8 8 0 1 0 10 10z', sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01', ok: 'M5 13l4 4L19 7', cash: 'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', phone: 'M7 2h10v20H7zM11 18h2',
  }
  const ic = (n, s = 21) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`
  const art = (g, s = 64) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true">${G[g]}</svg>`
  const pic = (p, s = 44) => `<span class="pic" style="background:${p.t}">${p.img ? `<img src="${p.img}" alt="">` : art(p.g, s)}</span>`

  const S = { v: 'painel', me: 'u1', sel: {}, q: {}, fc: '', fs: '', cart: [], pay: '', day: +T0, rep: 30, rt: '', person: '', more: 8, grp: 'day', dlg: null, d: null, err: {}, dirty: false, eye: {}, menu: true, pp: null, season: false, ccat: '', cartOpen: false, af: { w: '', k: '' }, nu: 0, aopen: null }
  const me = () => USERS.find((u) => u.id === S.me)
  const boss = () => me().r === 'gestor'
  const P = (id) => PR.find((p) => p.id === id)
  const cat = (id) => CATS.find((c) => c.id === id)
  const live = () => PR.filter((p) => !p.gone)
  const staff = () => USERS.filter((u) => !u.gone)
  const inCat = (id) => live().filter((p) => p.c === id)
  const lotDays = (l) => Math.round((l.e - T0) / 864e5)
  const sellable = (p) => p.lots.reduce((a, l) => a + (lotDays(l) >= 0 ? l.q : 0), 0)
  const inStock = (p) => p.lots.reduce((a, l) => a + l.q, 0)
  const flags = (p) => ({ bad: p.lots.filter((l) => l.q > 0 && lotDays(l) < 0), soon: p.lots.filter((l) => l.q > 0 && lotDays(l) >= 0 && lotDays(l) <= 3), low: p.on && sellable(p) < p.min })
  const season = (p) => p.m.includes(NOW)
  const total = (s) => s.it.reduce((a, l) => a + Math.round(l.p * l.q), 0)
  const vatOf = (s) => s.it.reduce((a, l) => a + (Math.round(l.p * l.q) * l.vat) / (100 + l.vat), 0)
  const salesOn = (t) => SALES.filter((s) => iso(s.at) === iso(t))
  const log = (k, t, d) => AUD.unshift({ at: Date.now(), w: me().n, k, t, d })
  let tt
  const toast = (m, undo) => { clearTimeout(tt); S.undo = undo; $('#toast').innerHTML = `<div>${esc(m)}${undo ? '<button data-a="undo">Anular</button>' : ''}</div>`; tt = setTimeout(() => ($('#toast').innerHTML = ''), undo ? 7000 : 3500) }

  /* Shared pieces */
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches }
  const themeBt = () => `<button type="button" class="bt ic thb" data-a="theme" aria-label="Mudar para o modo ${isDark() ? 'claro' : 'escuro'}" title="Mudar para o modo ${isDark() ? 'claro' : 'escuro'}">${ic(isDark() ? 'sun' : 'moon')}</button>`
  const bt = (a, label, o = {}) => `<button type="${o.submit ? 'submit' : 'button'}" class="bt ${o.c || ''}" ${a ? `data-a="${a}"` : ''} ${o.id !== undefined ? `data-id="${o.id}"` : ''} ${o.l ? `aria-label="${esc(o.l)}" title="${esc(o.l)}"` : ''}>${o.i ? ic(o.i) : ''}${label}</button>`
  const chip = (a, id, label, on) => `<button type="button" class="ch" data-a="${a}" data-id="${id}" aria-pressed="${!!on}">${label}</button>`
  const search = (k, label) => `<label class="se">${ic('search', 20)}<input id="q-${k}" type="search" data-q="${k}" value="${esc(S.q[k])}" placeholder="${label}" aria-label="${label}" autocomplete="off"></label>`
  const er = (k) => (S.err[k] ? `<span class="er" role="alert">${esc(S.err[k])}</span>` : '')
  const field = (k, label, o = {}) => `<label class="f ${S.err[k] ? 'bad' : ''}"><span>${label}</span><input id="f-${k}" data-f="${k}" type="${o.type || 'text'}" value="${esc(S.d[k])}" ${o.mode ? `inputmode="${o.mode}"` : ''} placeholder="${esc(o.ph || '')}" autocomplete="off">${er(k)}${o.hint ? `<small>${o.hint}</small>` : ''}</label>`
  const pass = (k, label, hint) => `<div class="f ${S.err[k] ? 'bad' : ''}"><label class="lb" for="f-${k}">${label}</label><div class="pw"><input id="f-${k}" data-f="${k}" type="${S.eye[k] ? 'text' : 'password'}" value="${esc(S.d[k])}" autocomplete="off"><button type="button" data-a="eye" data-id="${k}" aria-pressed="${!!S.eye[k]}" aria-label="${S.eye[k] ? 'Esconder' : 'Mostrar'} a palavra-passe" title="${S.eye[k] ? 'Esconder' : 'Mostrar'}">${ic(S.eye[k] ? 'eyeoff' : 'eye')}</button></div>${er(k)}${hint ? `<small>${hint}</small>` : ''}</div>`
  const choose = (k, label, opts) => `<fieldset role="group" aria-label="${label}"><span class="lb">${label}</span><div class="chs">${opts.map(([v, t]) => chip('set', `${k}:${v}`, t, String(S.d[k]) === String(v))).join('')}</div>${er(k)}</fieldset>`
  const sw = (k, label, hint) => `<label class="sw"><input type="checkbox" id="f-${k}" data-f="${k}" ${S.d[k] ? 'checked' : ''}><span>${label}${hint ? `<small class="hint" style="font-weight:400;margin:0">${hint}</small>` : ''}</span></label>`
  const sel = (id, val, opts, label) => `<select id="${id}" data-s="${id}" aria-label="${label}">${opts.map(([v, t]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`
  const md = (k, w, items, det) => `<div class="md ${det ? 'open' : ''}"><div class="ls ${w}" data-keep="l-${k}">${items || '<p class="empty">Nada com estes filtros.</p>'}</div>${det || ''}</div>`
  const detail = (head, body, foot) => `<section class="det"><div class="dh">${head}${bt('close', '', { c: 'ic', i: 'x', l: 'Fechar o detalhe' })}</div><div class="db" data-keep="db">${body}</div>${foot ? `<div class="df">${foot}</div>` : ''}</section>`
  const saveBar = (a, label) => `<span class="mu sm" id="dirty">${S.dirty ? 'Alterações por guardar' : ''}</span>${bt('close', 'Cancelar', { c: 'sp' })}${bt(a, label, { c: 'p' })}`
  const page = (title, actions, body, fix = true) => `<main class="main"><div class="aw" aria-hidden="true"></div><div class="top"><h1>${title}</h1>${actions}${themeBt()}</div><div class="bd ${fix ? 'fix' : ''}" data-keep="bd">${body}</div></main>`
  const who = (u) => `<span class="pic" style="background:${u.r === 'gestor' ? '#f7d58b' : '#e5f0cf'};font:700 20px/1 var(--head)">${esc(u.n.split(' ').map((x) => x[0]).slice(0, 2).join(''))}</span>`

  /* Staff area */
  const NAV = [['painel', 'Painel', 'home'], ['venda', 'Venda', 'venda'], ['vendas', 'Vendas', 'rec', 1], ['stock', 'Stock', 'stock'], ['produtos', 'Produtos', 'prod', 1], ['relatorios', 'Relatórios', 'chart', 1], ['utilizadores', 'Utilizadores', 'users', 1], ['auditoria', 'Auditoria', 'aud', 1]]
  const side = () => {
    const inP = S.v === 'produtos' || S.v === 'categorias'
    const cur = (v) => (S.v === v ? 'aria-current="page"' : '')
    return `<aside class="side"><div class="logo">${art('quinta', 32)}<span>Farm Market</span></div><nav aria-label="Equipa">${NAV.filter((n) => !n[3] || boss()).map(([v, t, i]) => v !== 'produtos' ? `<a href="#${v}" ${cur(v)} title="${t}">${ic(i)}<span>${t}</span></a>`
      : `<button class="na" data-a="menu" aria-expanded="${S.menu}" title="Produtos" ${inP && !S.menu ? 'style="background:var(--side2)"' : ''}>${ic(i)}<span>Produtos</span><span class="sp" style="${S.menu ? 'transform:rotate(180deg)' : ''}">${ic('down', 17)}</span></button>${S.menu ? `<a class="sub" href="#produtos" ${cur('produtos')}>Lista</a><a class="sub" href="#categorias" ${cur('categorias')}>Categorias</a>` : ''}`).join('')}</nav>
    <div class="sf"><p class="who">${esc(me().n)}<small>${ROLE[me().r]}</small></p><button class="na" data-a="signout" title="Terminar sessão">${ic('out')}<span>Terminar sessão</span></button></div></aside>`
  }
  const prodTabs = () => `<div class="chs mob">${chip('go', 'produtos', 'Lista', S.v === 'produtos')}${chip('go', 'categorias', 'Categorias', S.v === 'categorias')}</div>`
  const bars = (rows) => {
    const max = Math.max(1, ...rows.map((r) => r[1])), step = Math.ceil(rows.length / 10)
    return `<div class="bars">${rows.map(([l, c, long], i) => `<div tabindex="0" aria-label="${long || l}: ${eur(c)}"><em>${long || l}: ${eur(c)}</em><div class="b"><i style="height:${((c / max) * 100).toFixed(1)}%"></i></div><span>${i % step ? '' : l}</span></div>`).join('')}</div>`
  }

  const V = {}
  V.painel = () => {
    const t = salesOn(T0).filter((s) => !s.off), sum = t.reduce((a, s) => a + total(s), 0)
    const tasks = live().flatMap((p) => { const f = flags(p); return [...f.bad.map((l) => [0, p, 'ba', 'Fora de validade', `${qt(l.q, p.u)} para dar como quebra`, boss() ? bt('lot', 'Dar quebra', { id: `${p.id}|${l.id}|quebra` }) : '']), ...f.soon.map((l) => [1, p, 'wa', 'A expirar', `${qt(l.q, p.u)}, até ${dShort(l.e)}`, bt('openStock', 'Ver lote', { id: p.id })]), ...(f.low && (season(p) || p.lots.length) ? [[2, p, 'wa', 'Stock baixo', sellable(p) ? `Restam ${qt(sellable(p), p.u)}` : 'Não há nada para vender', bt('entry', 'Dar entrada', { id: p.id })]] : [])] }).sort((a, b) => a[0] - b[0])
    const hrs = Array.from({ length: 10 }, (_, i) => i + 9)
    const last = t[t.length - 1]
    const hero = boss() ? `<div><p>Vendido hoje</p><p class="num">${eur(sum)}</p></div><div><p>Vendas</p><p class="num s">${t.length}</p></div>${Object.entries(PAY).map(([k, n]) => `<div><p>${n}</p><p class="num s">${eur(t.filter((s) => s.pay === k).reduce((a, s) => a + total(s), 0))}</p></div>`).join('')}` : `<div><p>Olá, ${esc(me().n.split(' ')[0])}</p><p class="num s">${dLong(T0)}</p></div>`
    return page('Painel', `<span class="mu sp">${boss() ? dLong(T0) : ''}</span>`, `<section class="hero">${hero}<span class="sp row wrap">${bt('entry', 'Dar entrada', { i: 'stock', c: 'big' })}${bt('go', 'Nova venda', { i: 'venda', c: 'p big', id: 'venda' })}</span></section>
    <div class="two"><section class="card"><h2>Para tratar hoje <span class="pill ${tasks.length ? 'wa' : 'ok'}">${tasks.length}</span></h2><div>${tasks.slice(0, 5).map(([, p, c, l, x, b]) => `<div class="task">${pic(p, 38)}<div><b>${esc(p.n)}</b> <span class="pill ${c}">${l}</span><p class="mu sm">${x}</p></div>${b}</div>`).join('') || '<p class="empty">Nada por tratar. Bom trabalho.</p>'}</div>${tasks.length > 5 ? `<button class="lk" data-a="stockIssues">Ver os ${tasks.length} no stock</button>` : ''}</section>
    <section class="card">${boss() ? `<h2>Vendas por hora</h2>${bars(hrs.map((h) => [`${h}h`, t.filter((s) => new Date(s.at).getHours() === h).reduce((a, s) => a + total(s), 0), `Das ${h}h às ${h + 1}h`]))}${last ? `<p class="mu sm">Última venda às ${hm(last.at)}, de ${eur(total(last))}. <a class="lk" href="#vendas">Ver vendas</a></p>` : ''}` : `<h2>Da época</h2><p class="mu">Bom para sugerir ao balcão.</p><div class="cats">${live().filter((p) => p.m.length < 12 && season(p) && sellable(p)).slice(0, 6).map((p) => `<div class="row">${pic(p, 34).replace('class="pic" style="', 'class="pic" style="width:44px;height:44px;')}<b>${esc(p.n)}</b></div>`).join('')}</div>`}</section></div>`, false)
  }

  V.venda = () => {
    const q = low(S.q.venda || ''), list = live().filter((p) => p.on && (!S.fc || p.c === S.fc) && low(p.n).includes(q)).sort((a, b) => a.n.localeCompare(b.n, 'pt'))
    const all = live().filter((p) => p.on).length, sum = S.cart.reduce((a, l) => a + Math.round(P(l.id).p * l.q), 0)
    const tile = (p) => { const s = sellable(p), l = S.cart.find((x) => x.id === p.id); return `<button class="ti ${l ? 'on' : ''}" data-a="add" data-id="${p.id}" aria-disabled="${!s}">${pic(p, 58)}${l ? `<span class="q">${qt(l.q, p.u)}</span>` : ''}<span class="tx"><b>${esc(p.n)}</b><span class="sm mu">${pu(p)}</span>${!s ? '<br><span class="pill ba">Esgotado</span>' : s < p.min ? `<br><span class="pill wa">Restam ${qt(s, p.u)}</span>` : ''}</span></button>` }
    const line = (l) => { const p = P(l.id); return `<div class="li"><b>${esc(p.n)}</b><b>${eur(p.p * l.q)}</b><div class="st"><button data-a="dec" data-id="${p.id}" aria-label="Tirar de ${esc(p.n)}">${ic(l.q <= (isDec(p.u) ? 0.5 : 1) ? 'trash' : 'minus', 18)}</button><button class="v" data-a="qty" data-id="${p.id}" aria-label="Mudar a quantidade de ${esc(p.n)}">${qt(l.q, p.u)}</button><button data-a="inc" data-id="${p.id}" aria-label="Juntar a ${esc(p.n)}">${ic('plus', 18)}</button></div><span class="mu sm r">${pu(p)}</span></div>` }
    return page('Venda', `<span class="mu">${list.length === all ? `${all} produtos` : `${list.length} de ${all} produtos`}</span>`, `<div class="pos ${S.cartOpen ? 'cart-open' : ''}"><div class="pl1"><div class="bar">${search('venda', 'Pesquisar produto')}</div><div class="chs">${chip('fc', '', 'Todos', !S.fc)}${CATS.filter((c) => inCat(c.id).length).map((c) => chip('fc', c.id, esc(c.n), S.fc === c.id)).join('')}</div><div class="tiles" data-keep="tiles">${list.map(tile).join('') || '<p class="empty">Nenhum produto encontrado.</p>'}</div>
    <button class="bt p big cbar" data-a="cartOpen">Ver venda <span class="sp">${S.cart.length} ${S.cart.length === 1 ? 'produto' : 'produtos'}, ${eur(sum)}</span></button></div>
    <div class="cw"><section class="cart" aria-label="Venda atual"><div class="row" style="padding:12px 16px 4px"><button class="bt ic cbar" data-a="cartOpen" aria-label="Voltar aos produtos">${ic('left')}</button><h2>Venda atual</h2>${S.cart.length ? '<button class="lk sp" data-a="clear">Limpar</button>' : ''}</div><div class="cl" data-keep="cl">${S.cart.map(line).join('') || `<div class="empty"><div style="display:grid;place-items:center;margin-bottom:8px">${art('quinta', 84)}</div>Toca num produto para o juntar.</div>`}</div>
    <div class="cf"><p class="tot"><span>Total</span><span class="num" aria-live="polite">${eur(sum)}</span></p><div class="pay" role="group" aria-label="Pagamento">${chip('pay', 'num', ic('cash') + 'Numerário', S.pay === 'num')}${chip('pay', 'mb', ic('phone') + 'MB Way', S.pay === 'mb')}</div>${er('cart')}${bt('confirm', 'Registar venda', { c: 'p big' })}<p class="mu" style="font-size:13px;text-align:center">Registo interno, não é uma fatura.</p></div></section></div></div>`)
  }

  V.vendas = () => {
    const l = salesOn(S.day).slice().reverse(), ok = l.filter((s) => !s.off), s = l.find((x) => x.no === S.sel.vendas), today = iso(S.day) === iso(T0)
    const det = s && detail(`<div><h2>Venda ${s.no}</h2><p>${hm(s.at)}, por ${esc(s.by)}</p></div><span class="sp">${s.off ? '<span class="pill ba">Anulada</span>' : '<span class="pill ok">Concluída</span>'}</span>`,
      `${s.off ? `<p class="al">Anulada. Motivo: ${esc(s.off)}. O stock voltou aos lotes.</p>` : ''}<div>${s.it.map((i) => `<div class="ln"><span class="row">${P(i.id) ? pic(P(i.id), 30).replace('style="', 'style="width:40px;height:40px;') : ''}<b>${esc(i.n)}</b></span><span class="mu">${qt(i.q, i.u)}</span><b class="r" style="min-width:76px">${eur(i.p * i.q)}</b></div>`).join('')}</div><div class="card"><p class="tot"><span>Total, pago por ${PAY[s.pay]}</span><span class="num" style="font-size:32px">${eur(total(s))}</span></p><p class="mu sm">IVA incluído: ${eur(vatOf(s))}</p></div>`,
      s.off ? '' : bt('void', 'Anular venda', { c: 'd sp', id: s.no }))
    return page('Vendas', `<div class="row sp">${bt('day', '', { id: -1, c: 'ic', i: 'left', l: 'Dia anterior' })}<b style="min-width:150px;text-align:center">${today ? 'Hoje' : dShort(S.day)}</b>${bt('day', '', { id: 1, c: 'ic', i: 'right', l: 'Dia seguinte' })}<input type="date" id="vd" data-s="vd" value="${iso(S.day)}" max="${iso(T0)}" aria-label="Escolher o dia" style="width:auto"></div>`,
      `<p><b class="num" style="font-size:24px">${eur(ok.reduce((a, x) => a + total(x), 0))}</b> <span class="mu">em ${ok.length} vendas${l.length > ok.length ? `, mais ${l.length - ok.length} anulada` : ''}</span></p>${md('vendas', 'w', l.map((x) => `<button class="it" data-a="pick" data-id="vendas:${x.no}" aria-current="${x === s}"><span class="pic" style="background:${x.pay === 'num' ? '#e5f0cf' : '#fbdcd3'}">${ic(x.pay === 'num' ? 'cash' : 'phone', 24)}</span><span class="tx"><b>${eur(total(x))}</b><span class="mu sm">${hm(x.at)}, n.º ${x.no}</span></span>${x.off ? '<span class="pill ba sp">Anulada</span>' : ''}</button>`).join('') || '<p class="empty">Não há vendas neste dia.</p>', det)}`)
  }

  const stockPill = (p) => { const f = flags(p); return f.bad.length ? '<span class="pill ba">Fora de validade</span>' : f.soon.length ? '<span class="pill wa">A expirar</span>' : f.low ? `<span class="pill ${sellable(p) ? 'wa' : 'ba'}">${sellable(p) ? 'Stock baixo' : 'Sem stock'}</span>` : '' }
  V.stock = () => {
    const q = low(S.q.stock || ''), F = { '': () => true, any: (p) => { const f = flags(p); return f.bad.length || f.soon.length || (f.low && (season(p) || p.lots.length)) }, low: (p) => flags(p).low, soon: (p) => flags(p).soon.length, bad: (p) => flags(p).bad.length }, base = live().filter((p) => p.on || inStock(p))
    const list = base.filter((p) => F[S.fs](p) && low(p.n).includes(q)), p = live().find((x) => x.id === S.sel.stock)
    const det = p && detail(`${pic(p, 66)}<div><h2>${esc(p.n)}</h2><p><b>${qt(sellable(p), p.u)}</b> para vender</p></div><span class="sp">${stockPill(p)}</span>`,
      `<p class="mu">Aviso de stock baixo quando restarem menos de ${qt(p.min, p.u)}.</p><div><h3>Lotes</h3>${p.lots.filter((l) => l.q > 0).map((l) => { const d = lotDays(l); return `<div class="ln" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${qt(l.q, p.u)}</b> ${d < 0 ? '<span class="pill ba">Fora de validade</span>' : d <= 3 ? '<span class="pill wa">A expirar</span>' : ''}<p class="mu sm">Colhido a ${dShort(l.h)}, válido até ${dShort(l.e)}${d >= 0 && d < 60 ? ` (${d === 0 ? 'hoje' : d === 1 ? 'amanhã' : `${d} dias`})` : ''}</p></div>${boss() ? `<div class="row">${bt('lot', 'Quebra', { id: `${p.id}|${l.id}|quebra` })}${d >= 0 ? bt('lot', 'Acertar', { id: `${p.id}|${l.id}|menos` }) : ''}</div>` : ''}</div>` }).join('') || '<p class="empty">Não há lotes com stock.</p>'}</div>`,
      bt('entry', 'Dar entrada', { c: 'p sp', i: 'plus', id: p.id }))
    return page('Stock', bt('entry', 'Dar entrada', { c: 'p sp', i: 'plus' }), `<div class="bar">${search('stock', 'Pesquisar produto')}<div class="chs">${[['', 'Tudo'], ['any', 'Por tratar'], ['bad', 'Fora de validade'], ['soon', 'A expirar'], ['low', 'Stock baixo']].map(([k, t]) => chip('fs', k, `${t}&nbsp;<span style="font-weight:500">${base.filter(F[k]).length}</span>`, S.fs === k)).join('')}</div></div>${md('stock', 'w', list.map((x) => `<button class="it" data-a="pick" data-id="stock:${x.id}" aria-current="${x === p}">${pic(x)}<span class="tx"><b>${esc(x.n)}</b><span class="mu">${qt(sellable(x), x.u)}</span>${stockPill(x)}</span></button>`).join(''), det)}`)
  }

  V.produtos = () => {
    const q = low(S.q.produtos || ''), list = live().filter((p) => (!S.fc || p.c === S.fc) && low(p.n).includes(q)).sort((a, b) => a.n.localeCompare(b.n, 'pt')), id = S.sel.produtos
    const det = id && S.d && productForm(id === 'novo' ? null : P(id))
    return page('Produtos', `${prodTabs()}${bt('newP', 'Novo produto', { c: 'p sp', i: 'plus' })}`, `<div class="bar">${search('produtos', 'Pesquisar produto')}${sel('fc', S.fc, [['', 'Todas as categorias'], ...CATS.map((c) => [c.id, c.n])], 'Categoria')}</div>${md('produtos', '', list.map((x) => `<button class="it ${x.on ? '' : 'off'}" data-a="pick" data-id="produtos:${x.id}" aria-current="${x.id === id}">${pic(x, det ? 44 : 84)}<span class="tx"><b>${esc(x.n)}</b><span class="mu">${pu(x)}</span>${x.on ? '' : '<span class="pill">Inativo</span>'}</span></button>`).join(''), det)}`)
  }
  function productForm(p) {
    const d = S.d, c = cat(d.c)
    return detail(`${pic({ t: p ? p.t : c ? c.t : '#f4e3c3', img: d.img, g: p ? p.g : c ? c.g : 'quinta' }, 66)}<div><h2>${p ? esc(p.n) : 'Novo produto'}</h2><p>${p ? `${qt(sellable(p), p.u)} em stock` : 'Preenche e guarda tudo de uma vez'}</p></div><span class="sp"></span>${p ? bt('delP', '', { c: 'ic d', i: 'trash', id: p.id, l: 'Eliminar produto' }) : ''}`,
      `<div class="g2">${field('n', 'Nome', { ph: 'Tomate' })}<label class="f ${S.err.c ? 'bad' : ''}"><span>Categoria</span><select id="f-c" data-f="c">${['', ...CATS.map((x) => x.id)].map((v) => `<option value="${v}" ${v === d.c ? 'selected' : ''}>${v ? esc(cat(v).n) : 'Escolhe uma categoria'}</option>`).join('')}</select>${er('c')}</label><label class="f"><span>Vende-se por</span><select id="f-u" data-f="u" data-re>${Object.entries(UL).map(([v, t]) => `<option value="${v}" ${v === d.u ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${field('price', `Preço por ${UL[d.u].toLowerCase()}, com IVA`, { mode: 'decimal', ph: '2,50' })}${field('min', `Avisar abaixo de (${UN[d.u][1]})`, { mode: 'decimal', ph: '5' })}</div>
      ${choose('vat', 'IVA', [[0, '0 % (isento)'], [6, '6 %'], [13, '13 %'], [23, '23 %']])}
      <div><div class="row" style="margin-bottom:5px"><span class="lb" style="margin:0">Época</span><button type="button" class="lk sm sp" data-a="allM">${d.m.length === 12 ? 'Limpar' : 'Todo o ano'}</button></div><div class="mo" role="group" aria-label="Meses da época">${MES.map((m, i) => `<button type="button" data-a="month" data-id="${i + 1}" aria-pressed="${d.m.includes(i + 1)}">${m}</button>`).join('')}</div>${er('m')}</div>
      <div class="g2"><label class="f"><span>Descrição para o catálogo</span><textarea id="f-desc" data-f="desc" rows="3">${esc(d.desc)}</textarea></label><div>${sw('on', 'Ativo', 'À venda no balcão')}${sw('pub', 'No catálogo', 'Os clientes veem-no')}</div></div>
      <div><span class="lb">Imagem</span><div class="row wrap">${pic({ t: p ? p.t : c ? c.t : '#f4e3c3', img: d.img, g: p ? p.g : c ? c.g : 'quinta' }, 70).replace('style="', 'style="width:110px;height:84px;')}<label class="bt" tabindex="0" style="cursor:pointer">${ic('photo')}${d.img ? 'Trocar imagem' : 'Escolher imagem'}<input type="file" id="file" accept="image/*" hidden></label>${d.img ? '<button type="button" class="lk" data-a="noImg">Tirar imagem</button>' : '<span class="mu sm">Sem fotografia, mostra-se uma ilustração.</span>'}</div></div>`, saveBar('saveP', p ? 'Guardar produto' : 'Criar produto'))
  }

  V.categorias = () => {
    const id = S.sel.categorias, c = id && id !== 'novo' ? cat(id) : null, items = c ? inCat(c.id) : []
    const det = id && S.d && detail(`<span class="pic" style="background:${c ? c.t : '#f4dfc0'}">${art(c ? c.g : 'quinta', 66)}</span><div><h2>${c ? esc(c.n) : 'Nova categoria'}</h2><p>${c ? `${items.length} ${items.length === 1 ? 'produto' : 'produtos'}` : 'Por exemplo, Flores'}</p></div><span class="sp"></span>${c ? bt('delC', '', { c: 'ic d', i: 'trash', id: c.id, l: 'Eliminar categoria' }) : ''}`,
      `${field('n', 'Nome da categoria', { ph: 'Flores' })}${c ? `<div><h3 style="margin-bottom:8px">Produtos desta categoria</h3><div class="cats">${items.map((p) => `<button class="it" style="flex-direction:row" data-a="openProd" data-id="${p.id}">${pic(p)}<span class="tx"><b>${esc(p.n)}</b></span></button>`).join('') || '<p class="empty">Ainda não tem produtos.</p>'}</div></div>` : ''}`, saveBar('saveC', c ? 'Guardar nome' : 'Criar categoria'))
    return page('Categorias', `${prodTabs()}${bt('newC', 'Nova categoria', { c: 'p sp', i: 'plus' })}`, md('categorias', '', CATS.map((x) => `<button class="it" data-a="pick" data-id="categorias:${x.id}" aria-current="${x.id === id}"><span class="pic" style="background:${x.t}">${art(x.g, det ? 42 : 84)}</span><span class="tx"><b>${esc(x.n)}</b><span class="mu">${inCat(x.id).length} produtos</span></span></button>`).join(''), det))
  }

  const repTabs = () => `<div class="chs" role="group" aria-label="Relatório">${chip('rt', '', 'Loja', !S.rt)}${chip('rt', 'team', 'Equipa', S.rt === 'team')}</div>`
  const repDays = () => `<div class="chs sp">${[[1, 'Hoje'], [7, '7 dias'], [30, '30 dias'], [60, '60 dias']].map(([d, t]) => chip('rep', d, t, S.rep === d)).join('')}</div>`
  const groupRows = (l) => {
    const m = new Map(), key = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); if (S.grp === 'week') d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); if (S.grp === 'month') d.setDate(1); return +d }
    for (let i = 0; i < S.rep; i++) m.set(key(plus(-i)), 0)
    for (const s of l) m.set(key(s.at), (m.get(key(s.at)) || 0) + total(s))
    return [...m].sort((a, b) => a[0] - b[0]).map(([t, c]) => [S.grp === 'month' ? MES[new Date(t).getMonth()] : dShort(t).replace(/ de |\./g, ' ').trim(), c, S.grp === 'week' ? `Semana de ${dShort(t)}` : S.grp === 'month' ? MES[new Date(t).getMonth()] : dShort(t)])
  }
  const groupChips = () => `<div class="chs sp">${[['day', 'Dia'], ['week', 'Semana'], ['month', 'Mês']].map(([k, t]) => chip('grp', k, t, S.grp === k)).join('')}</div>`
  const topOf = (l) => { const by = new Map(); for (const s of l) for (const i of s.it) { const x = by.get(i.id) || { ...i, q: 0, t: 0 }; x.q += i.q; x.t += Math.round(i.p * i.q); by.set(i.id, x) } return [...by.values()].sort((a, b) => b.t - a.t) }
  const hb = (n, x, c, mx) => `<div class="hb"><span>${n} <span class="mu sm">${x}</span></span><b>${eur(c)}</b><i style="--w:${((c / mx) * 100).toFixed(1)}%"></i></div>`
  const nSales = (n) => `${n} ${n === 1 ? 'venda' : 'vendas'}`

  const teamReport = () => {
    const every = SALES.filter((s) => s.at >= plus(-S.rep + 1)), sum = (l) => l.reduce((a, s) => a + total(s), 0), all = sum(every.filter((s) => !s.off))
    const names = [...new Set([...staff().filter((u) => u.on).map((u) => u.n), ...every.map((s) => s.by)])]
    const rank = names.map((n) => { const l = every.filter((s) => s.by === n && !s.off); return { n, l, t: sum(l) } }).sort((a, b) => b.t - a.t || a.n.localeCompare(b.n, 'pt'))
    const p = rank.find((x) => x.n === S.person) || rank[0], u = USERS.find((x) => x.n === p.n), hist = every.filter((s) => s.by === p.n).reverse(), top = topOf(p.l).slice(0, 5)
    return page('Relatórios', `${repTabs()}${repDays()}${bt('csv', 'Exportar CSV')}`, `<div class="team"><section class="card"><h2>Quem vendeu mais</h2>${rank.map((x) => { const r = USERS.find((y) => y.n === x.n); return `<button class="pr" data-a="person" data-id="${esc(x.n)}" aria-pressed="${x === p}">${hb(esc(x.n), `${r ? ROLE[r.r] : 'Conta eliminada'}, ${nSales(x.l.length)}`, x.t, rank[0].t || 1)}</button>` }).join('')}<p class="mu sm">As vendas anuladas não contam.</p></section>
    <section class="card"><div class="row wrap"><h2>${esc(p.n)}</h2><span class="pill">${u ? ROLE[u.r] : 'Conta eliminada'}</span>${groupChips()}</div><dl class="kv"><div><dt>Vendido</dt><dd class="num">${eur(p.t)}</dd></div><div><dt>Vendas</dt><dd class="num">${p.l.length}</dd></div><div><dt>Valor médio</dt><dd class="num">${eur(p.l.length ? p.t / p.l.length : 0)}</dd></div><div><dt>Parte do total</dt><dd class="num">${all ? Math.round((p.t / all) * 100) : 0} %</dd></div></dl>${bars(groupRows(p.l))}
    <div class="g2 team2"><div><h3>O que mais vendeu</h3>${top.map((x) => hb(esc(x.n), qt(x.q, x.u), x.t, top[0].t)).join('') || '<p class="empty">Sem vendas neste período.</p>'}</div><div><h3>Histórico de vendas</h3>${hist.slice(0, S.more).map((s) => `<details class="hs"><summary><span><b>${dShort(s.at)}, ${hm(s.at)}</b> <span class="mu sm">n.º ${s.no}</span></span>${s.off ? '<span class="pill ba">Anulada</span>' : ''}<b class="sp">${eur(total(s))}</b></summary>${s.it.map((i) => `<p class="row"><span>${esc(i.n)} <span class="mu sm">${qt(i.q, i.u)}</span></span><span class="sp">${eur(i.p * i.q)}</span></p>`).join('')}<p class="mu sm">Pago por ${PAY[s.pay]}${s.off ? `. Motivo da anulação: ${esc(s.off)}` : ''}</p></details>`).join('') || '<p class="empty">Sem vendas neste período.</p>'}${hist.length > S.more ? bt('more', `Mostrar mais (faltam ${hist.length - S.more})`) : ''}</div></div></section></div>`, false)
  }

  V.relatorios = () => {
    if (S.rt) return teamReport()
    const l = SALES.filter((s) => !s.off && s.at >= plus(-S.rep + 1)), sum = l.reduce((a, s) => a + total(s), 0), rows = groupRows(l), top = topOf(l).slice(0, 10)
    return page('Relatórios', `${repTabs()}${repDays()}${bt('csv', 'Exportar CSV')}`, `<section class="hero"><div><p>Total vendido</p><p class="num">${eur(sum)}</p></div><div><p>Vendas</p><p class="num s">${l.length}</p></div><div><p>Valor médio</p><p class="num s">${eur(l.length ? sum / l.length : 0)}</p></div><div><p>IVA incluído</p><p class="num s">${eur(l.reduce((a, s) => a + vatOf(s), 0))}</p></div></section>
    <div class="two"><section class="card"><div class="row wrap"><h2>Ao longo do tempo</h2>${groupChips()}</div>${bars(rows)}<h3 style="margin-top:8px">Pagamento</h3><div class="g2">${Object.entries(PAY).map(([k, n]) => { const x = l.filter((s) => s.pay === k); return hb(n, `${x.length} vendas`, x.reduce((a, s) => a + total(s), 0), sum || 1) }).join('')}</div></section><section class="card"><h2>O que mais vendeu</h2>${top.map((x) => hb(esc(x.n), qt(x.q, x.u), x.t, top[0].t)).join('') || '<p class="empty">Não há vendas neste período.</p>'}</section></div><p class="mu sm">As vendas anuladas não contam.</p>`, false)
  }

  V.utilizadores = () => {
    const id = S.sel.utilizadores, u = id && id !== 'novo' ? USERS.find((x) => x.id === id) : null, self = u && u.id === S.me
    const det = id && S.d && detail(`${u ? who(u) : `<span class="pic" style="background:#e5f0cf">${ic('users', 34)}</span>`}<div><h2>${u ? esc(u.n) : 'Novo utilizador'}</h2><p>${u ? esc(u.e) : 'Vai poder entrar na zona da equipa'}</p></div><span class="sp"></span>${u && !self ? bt('delU', '', { c: 'ic d', i: 'trash', id: u.id, l: 'Eliminar utilizador' }) : ''}`,
      `<div class="g2">${field('n', 'Nome')}${u ? '' : field('e', 'E-mail', { type: 'email', ph: 'nome@exemplo.pt' })}</div>${self ? '<p class="al i">Esta é a tua conta: não podes tirar-te o papel de gestor, desativá-la nem eliminá-la.</p>' : `${choose('r', 'Papel', [['funcionario', 'Funcionário'], ['gestor', 'Gestor']])}${u ? sw('on', 'Conta ativa', 'Desativada, não entra, e as sessões abertas terminam logo') : ''}`}
      ${u && !S.d.chg ? `<div>${bt('chg', 'Definir palavra-passe nova')}</div>` : `<div class="g2">${pass('pw', u ? 'Palavra-passe nova' : 'Palavra-passe', 'Pelo menos 12 caracteres, diferente do e-mail e do nome.')}${pass('pw2', 'Repete a palavra-passe')}</div>`}`, saveBar('saveU', u ? 'Guardar' : 'Criar utilizador'))
    return page('Utilizadores', bt('newU', 'Novo utilizador', { c: 'p sp', i: 'plus' }), md('users', 'w', staff().map((x) => `<button class="it ${x.on ? '' : 'off'}" data-a="pick" data-id="utilizadores:${x.id}" aria-current="${x.id === id}">${who(x)}<span class="tx"><b>${esc(x.n)}</b><span class="mu sm">${ROLE[x.r]}${x.id === S.me ? ', tu' : ''}</span>${x.on ? '' : '<span class="pill">Desativado</span>'}</span></button>`).join(''), det))
  }

  V.auditoria = () => {
    const q = low(S.q.aud || ''), l = AUD.filter((e) => (!S.af.w || e.w === S.af.w) && (!S.af.k || e.k === S.af.k) && low(e.t + e.w).includes(q)), u = (a) => [...new Set(a)]
    const e = AUD[S.aopen]
    const det = e && l.includes(e) && detail(`<div><h2>${esc(e.t)}</h2><p>${esc(e.w)}</p></div><span class="sp"></span>`, `<dl class="g2"><div><dt class="lb">Quando</dt><dd>${dLong(e.at)}, ${hm(e.at)}</dd></div><div><dt class="lb">Tipo</dt><dd>${e.k}</dd></div><div><dt class="lb">Detalhe</dt><dd>${esc(e.d)}</dd></div></dl>`)
    return page('Auditoria', '', `<div class="bar">${search('aud', 'Pesquisar no registo')}${sel('aw', S.af.w, [['', 'Todas as pessoas'], ...u(AUD.map((x) => x.w)).map((x) => [x, x])], 'Pessoa')}${sel('ak', S.af.k, [['', 'Todos os tipos'], ...u(AUD.map((x) => x.k)).map((x) => [x, x])], 'Tipo')}</div>${md('aud', 'w', l.map((x) => `<button class="it" data-a="audit" data-id="${AUD.indexOf(x)}" aria-current="${x === e}"><span class="tx"><b>${esc(x.t)}</b><span class="mu sm">${esc(x.w)}, ${iso(x.at) === iso(T0) ? 'hoje' : dShort(x.at)} às ${hm(x.at)}</span></span></button>`).join(''), det)}`)
  }

  /* Customer area */
  const shown = () => live().filter((p) => p.on && p.pub)
  const avail = (p) => (sellable(p) ? (sellable(p) < p.min ? ['wa', 'Últimas unidades'] : ['ok', 'Disponível']) : ['', season(p) ? 'Esgotado' : 'Fora da época'])
  const pub = (body) => `<div class="pub" data-keep="pub"><header><div class="in"><a class="logo" href="#inicio">${art('quinta', 36)}<span>Farm Market</span></a><a class="l" href="#inicio" ${S.v === 'inicio' ? 'aria-current="page"' : ''}>Início</a><a class="l" href="#catalogo" ${S.v === 'catalogo' || S.v === 'produto' ? 'aria-current="page"' : ''}>Catálogo</a>${themeBt()}</div></header><div class="aw" aria-hidden="true"></div>${body}<footer><div class="in"><span>Farm Market, produtos da quinta</span><a href="#entrar">Área da equipa</a></div></footer></div>`
  const crate = (p) => `<button class="cr" data-a="see" data-id="${p.id}"><span class="pl">${art(p.g)}${art(p.g)}${art(p.g)}</span><span class="bx"><span class="tg">${esc(p.n)}<small>${pu(p)}</small></span></span></button>`
  const ccard = (p) => `<button class="it" data-a="see" data-id="${p.id}">${pic(p, 112)}<span class="tx"><b>${esc(p.n)}</b><span class="price">${pu(p)}</span><span class="pill ${avail(p)[0]}" style="margin-top:4px">${avail(p)[1]}</span></span></button>`
  V.inicio = () => {
    const se = shown().filter((p) => season(p) && p.m.length < 12 && sellable(p))
    return pub(`<section class="stall"><div class="in"><div class="txt"><h1>O que a quinta dá em ${new Intl.DateTimeFormat('pt-PT', { month: 'long' }).format(new Date())}</h1>${bt('go', 'Ver o catálogo', { c: 'p big', id: 'catalogo' })}</div><div class="crs">${(se.length >= 6 ? se : shown()).slice(0, 6).map(crate).join('')}</div></div></section>
    <section class="in sec"><h2 style="font-size:30px">Procura por tipo</h2><div class="cats">${CATS.filter((c) => shown().some((p) => p.c === c.id)).map((c) => `<button class="it" data-a="ccatGo" data-id="${c.id}"><span class="pic" style="background:${c.t}">${art(c.g, 84)}</span><span class="tx"><b>${esc(c.n)}</b><span class="mu sm">${shown().filter((p) => p.c === c.id).length} produtos</span></span></button>`).join('')}</div></section>
    <section class="in sec" style="padding-top:0"><div class="row"><h2 style="font-size:30px">Mais da época</h2><a class="lk sp" href="#catalogo">Ver tudo</a></div><div class="cat">${[...se.slice(6), ...shown().filter((p) => p.m.length === 12 && sellable(p))].slice(0, 5).map(ccard).join('')}</div></section>`)
  }
  V.catalogo = () => {
    const q = low(S.q.cat || ''), l = shown().filter((p) => (!S.ccat || p.c === S.ccat) && (!S.season || season(p)) && low(p.n).includes(q)).sort((a, b) => !!sellable(b) - !!sellable(a) || a.n.localeCompare(b.n, 'pt'))
    return pub(`<section class="in sec"><div class="row wrap"><h1 style="font-size:40px">Catálogo</h1><span class="mu">${l.length} ${l.length === 1 ? 'produto' : 'produtos'}</span></div><div class="bar">${search('cat', 'O que procuras?')}<div class="chs">${chip('season', '', 'Só da época', S.season)}</div></div><div class="chs">${chip('ccat', '', 'Todos', !S.ccat)}${CATS.filter((c) => shown().some((p) => p.c === c.id)).map((c) => chip('ccat', c.id, esc(c.n), S.ccat === c.id)).join('')}</div><div class="cat">${l.map(ccard).join('') || '<p class="empty">Nenhum produto encontrado.</p>'}</div></section>`)
  }
  V.produto = () => {
    const p = P(S.pp) || P('laranja'), a = avail(p)
    return pub(`<section class="in sec"><a class="lk" href="#catalogo">Voltar ao catálogo</a><div class="pp">${pic(p, 290)}<div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start"><span class="mu">${esc(cat(p.c).n)}</span><h1>${esc(p.n)}</h1><p class="price" style="font-size:32px">${pu(p)}</p><span class="pill ${a[0]}">${a[1]}</span><p style="font-size:18px">${esc(p.desc)}</p><div style="width:100%"><span class="lb">Época</span><div class="mo">${MES.map((m, i) => `<button type="button" tabindex="-1" style="cursor:default" aria-pressed="${p.m.includes(i + 1)}">${m}</button>`).join('')}</div></div></div></div><h2 style="font-size:28px">Também em ${esc(cat(p.c).n.toLowerCase())}</h2><div class="cat">${shown().filter((x) => x.c === p.c && x !== p).sort((x, y) => !!sellable(y) - !!sellable(x)).slice(0, 5).map(ccard).join('')}</div></section>`)
  }
  V.entrar = () => `<div class="log">${themeBt()}<div class="pt"><div><div class="aw"></div><p class="num" style="font-size:clamp(34px,4.500vw,56px);padding:34px 32px;max-width:12ch">Bom dia, vamos abrir a banca</p></div><div class="crs">${['tomate', 'laranja', 'couve'].map((i) => `<div class="cr"><span class="pl">${art(i)}${art(i)}${art(i)}</span><span class="bx"></span></div>`).join('')}</div></div><div class="fm"><form data-form="login"><h1 style="font-size:36px">Entrar</h1><p class="al i">Protótipo: não uses a tua palavra-passe verdadeira. Carrega só em Entrar.</p>${field('e', 'E-mail', { type: 'email' })}${pass('pw', 'Palavra-passe')}${bt('', 'Entrar', { c: 'p big', submit: 1 })}<p class="sm mu">Experimenta também como <button type="button" class="lk" data-a="asStaff">funcionário</button>, que vê menos páginas.</p><a class="lk" href="#inicio">Voltar à loja</a></form></div></div>`

  /* Dialogs */
  const D = {}
  const dh = (t) => `<div class="row"><h2 id="dlg-t">${t}</h2>${bt('dclose', '', { c: 'ic sp', i: 'x', l: 'Fechar' })}</div>`
  D.del = (g) => `<form data-form="${g.a || ''}">${dh(g.h)}<p>${g.m}</p><div class="acts">${bt('dclose', g.a ? 'Cancelar' : 'Fechar')}${g.x || ''}${g.a ? bt('', g.b, { c: 'd', i: 'trash', submit: 1 }) : ''}</div></form>`
  D.qty = (g) => {
    const p = P(g.id), n = num(g.val), dc = isDec(p.u)
    return `<form data-form="qty">${dh(esc(p.n))}<div class="qty ${S.err.qty ? 'bad' : ''}"><label class="lb" for="kp">Quantidade em ${UN[p.u][1]}</label><input id="kp" data-kp inputmode="none" value="${esc(g.val)}" autocomplete="off">${er('qty')}<p class="row" style="margin-top:8px"><span class="mu">${pu(p)}</span><b class="sp num" id="kpt" style="font-size:24px">${eur(n ? n * p.p : 0)}</b></p></div><div class="chs">${(dc ? [0.25, 0.5, 1, 1.5, 2] : [1, 2, 3, 6, 12]).map((v) => chip('kpset', v, qt(v, p.u), n === v)).join('')}</div><div class="kp">${[1, 2, 3, 4, 5, 6, 7, 8, 9, dc ? ',' : 'C', 0, '⌫'].map((k) => `<button type="button" data-a="key" data-id="${k}" ${k === '⌫' ? 'aria-label="Apagar"' : k === 'C' ? 'aria-label="Limpar"' : ''}>${k}</button>`).join('')}</div>${bt('', 'Juntar à venda', { c: 'p big', submit: 1 })}</form>`
  }
  D.done = (g) => { const s = SALES.find((x) => x.no === g.no); return `<form data-form="next"><div style="text-align:center"><span style="display:inline-grid;place-items:center;width:62px;height:62px;border-radius:50%;background:var(--okb);color:var(--ok)">${ic('ok', 34)}</span><h2 id="dlg-t" style="margin-top:8px">Venda ${s.no} registada</h2><p class="num" style="font-size:46px">${eur(total(s))}</p><p class="mu">${PAY[s.pay]}, IVA incluído ${eur(vatOf(s))}</p></div><div>${s.it.map((i) => `<div class="ln"><span>${esc(i.n)}</span><span class="mu">${qt(i.q, i.u)}</span><b>${eur(i.p * i.q)}</b></div>`).join('')}</div>${bt('', 'Nova venda', { c: 'p big', submit: 1 })}</form>` }
  D.void = (g) => `<form data-form="void">${dh(`Anular a venda ${g.no}?`)}<p>O stock volta aos lotes de onde saiu. A venda fica no registo, marcada como anulada.</p>${field('why', 'Motivo', { ph: 'Engano na quantidade' })}<div class="acts">${bt('dclose', 'Cancelar')}${bt('', 'Anular venda', { c: 'd', submit: 1 })}</div></form>`
  D.entry = () => { const p = P(S.d.id); return `<form data-form="entry">${dh('Dar entrada')}<label class="f ${S.err.id ? 'bad' : ''}"><span>Produto</span><select id="f-id" data-f="id" data-re>${['', ...live().filter((x) => x.on).map((x) => x.id)].map((v) => `<option value="${v}" ${v === S.d.id ? 'selected' : ''}>${v ? esc(P(v).n) : 'Escolhe o produto'}</option>`).join('')}</select>${er('id')}</label>${field('q', `Quantidade${p ? ` em ${UN[p.u][1]}` : ''}`, { mode: 'decimal', ph: '10' })}<div class="g2">${field('h', 'Colhido a', { type: 'date' })}${field('x', 'Válido até', { type: 'date' })}</div><div class="acts">${bt('dclose', 'Cancelar')}${bt('', 'Registar entrada', { c: 'p', submit: 1 })}</div></form>` }
  D.lot = (g) => { const p = P(g.id), l = p.lots.find((x) => x.id === g.lot); return `<form data-form="lot">${dh(S.d.kind === 'quebra' ? 'Registar quebra' : 'Acertar o lote')}<p><b>${esc(p.n)}</b>: este lote tem ${qt(l.q, p.u)}, com validade até ${dShort(l.e)}.</p>${S.d.kind === 'quebra' ? '' : choose('kind', 'O que aconteceu', [['menos', 'Há menos'], ['mais', 'Há mais']])}${field('q', `Quantidade em ${UN[p.u][1]}`, { mode: 'decimal' })}${field('why', 'Motivo', { ph: S.d.kind === 'quebra' ? 'Passou a validade' : 'Contagem de inventário' })}<div class="acts">${bt('dclose', 'Cancelar')}${bt('', S.d.kind === 'quebra' ? 'Registar quebra' : 'Registar acerto', { c: 'p', submit: 1 })}</div></form>` }
  D.leave = () => `<form data-form="leave">${dh('Sair sem guardar?')}<p>As alterações que fizeste perdem-se.</p><div class="acts">${bt('dclose', 'Continuar a editar')}${bt('', 'Sair sem guardar', { c: 'd', submit: 1 })}</div></form>`
  const QA = [['Eliminar funcionários', 'Caixote no detalhe. Sem histórico, apaga; com histórico, perde o acesso.'], ['Recusar o e-mail como palavra-passe', 'Carrega em "Criar utilizador" para ver o erro.'], ['Repetir a palavra-passe ao criar', 'Dois campos, lado a lado.'], ['Ícone de lixo nas categorias', 'Só elimina se não tiver produtos.'], ['Menu Produtos com Lista e Categorias', 'Abre e fecha na barra lateral.'], ['Eliminar produtos', 'Caixote no detalhe do produto.'], ['IVA a 0 %', 'Nova opção, ao lado das outras taxas.'], ['Guardar no fundo do produto', 'Um só botão, depois da imagem.'], ['Ver a palavra-passe', 'Ícone do olho, também ao entrar.'], ['Venda mostra todos os produtos', 'Grelha com scroll e categorias.'], ['Venda repensada e catálogo do cliente', 'Página própria de catálogo.'], ['Terminar sessão sempre à vista', 'No fundo da barra, que não se move.'], ['Menos espaço vazio e mais vida', 'Grelha larga; abres para ver mais.']]
  D.qa = () => `<form>${dh('Os 13 pontos do teu QA')}<ol class="qa">${QA.map(([t, d], i) => `<li><div><b>${i + 1}. ${t}</b><p class="mu sm">${d}</p></div>${bt('qago', 'Ver', { id: i + 1, l: `Ver o ponto ${i + 1}` })}</li>`).join('')}</ol><p class="mu sm">Dados inventados. Ao recarregar a página, tudo volta ao início.</p></form>`

  /* Render, keeping the focus and the scroll positions */
  const CLIENT = ['inicio', 'catalogo', 'produto']
  function render() {
    const a = document.activeElement, keep = {}, dlg = $('#dlg')
    const key = a?.id && a.id !== 'dlg' ? `#${CSS.escape(a.id)}` : a?.dataset?.a ? `[data-a="${a.dataset.a}"]${a.dataset.id !== undefined ? `[data-id="${CSS.escape(a.dataset.id)}"]` : ''}` : a?.getAttribute?.('href') ? `a[href="${a.getAttribute('href')}"]` : ''
    let car = null
    try { car = [a.selectionStart, a.selectionEnd] } catch { /* some fields have no caret */ }
    document.querySelectorAll('[data-keep]').forEach((e) => (keep[e.dataset.keep] = e.scrollTop))
    if (!boss() && NAV.some((n) => n[0] === S.v && n[3])) S.v = 'painel'
    if (S.v === 'entrar' && (!S.d || S.d.k !== 'login')) S.d = { k: 'login', e: me().e, pw: 'cesto-de-laranjas-doces' }
    const cl = CLIENT.includes(S.v)
    $('#strip').innerHTML = `<b>Protótipo</b><button data-a="go" data-id="inicio" aria-pressed="${cl}">Cliente</button><button data-a="go" data-id="painel" aria-pressed="${!cl && S.v !== 'entrar'}">Equipa</button><button class="sp" data-a="qa" style="text-decoration:underline">13 pontos do QA</button>`
    $('#app').innerHTML = cl || S.v === 'entrar' ? V[S.v]() : side() + V[S.v]()
    document.querySelectorAll('[data-keep]').forEach((e) => (e.scrollTop = S.fresh ? 0 : keep[e.dataset.keep] || 0))
    S.fresh = false
    if (S.dlg) { dlg.className = S.dlg.t === 'qa' ? 'wide' : ''; const st = dlg.scrollTop; dlg.innerHTML = D[S.dlg.t](S.dlg); if (!dlg.open) { dlg.showModal(); dlg.querySelector('input:not([type=date]),select,.bt:not(.ic)')?.focus(); if (S.dlg.t === 'qty') $('#kp').select(); return } dlg.scrollTop = st } else if (dlg.open) dlg.close()
    if (key) { const e = (S.dlg ? dlg : document).querySelector(key); if (e) { e.focus({ preventScroll: true }); try { if (car && car[0] !== null) e.setSelectionRange(...car) } catch { /* same */ } } }
  }

  const go = (v) => { S.fresh = true; S.v = v; S.err = {}; S.eye = {}; S.dirty = false; S.cartOpen = false; if (v !== 'entrar') S.d = null; S.sel = {}; S.aopen = null; if (location.hash !== `#${v}`) location.hash = v; render() }
  const draft = {
    produtos: (id) => { const p = P(id); return p ? { n: p.n, c: p.c, price: dec2(p.p), u: p.u, vat: p.vat, min: dec(p.min), m: [...p.m], desc: p.desc, on: p.on, pub: p.pub, img: p.img } : { n: '', c: '', price: '', u: 'kg', vat: 6, min: '5', m: [...ALL], desc: '', on: true, pub: true, img: null } },
    categorias: (id) => ({ n: cat(id)?.n || '' }),
    utilizadores: (id) => { const u = USERS.find((x) => x.id === id); return u ? { n: u.n, e: u.e, r: u.r, on: u.on, pw: '', pw2: '' } : { n: '', e: '', r: 'funcionario', on: true, pw: '', pw2: '' } },
  }
  function dec2(c) { return (c / 100).toFixed(2).replace('.', ',') }
  const open = (v, id) => { if (S.v !== v) go(v); S.sel[v] = v === 'vendas' ? Number(id) : id; S.d = draft[v] ? draft[v](id) : null; S.err = {}; S.eye = {}; S.dirty = false }
  const dialog = (t, o = {}) => { S.err = {}; S.dlg = { t, ...o } }
  const shut = () => { S.dlg = null; S.err = {}; if (['vendas', 'stock', 'painel'].includes(S.v)) S.d = null }
  const addQty = (id, q) => { const l = S.cart.find((x) => x.id === id), p = P(id); if (q > sellable(p) + 1e-9) return toast(`Só há ${qt(sellable(p), p.u)} de ${p.n}.`); if (l) l.q = Math.round(q * 1000) / 1000; else S.cart.push({ id, q }); S.err = {} }
  const dropLine = (id) => { const old = S.cart.map((l) => ({ ...l })); S.cart = S.cart.filter((l) => l.id !== id); toast(`${P(id).n} saiu da venda.`, () => (S.cart = old)) }

  const A = {
    go, theme() { document.documentElement.dataset.theme = isDark() ? 'light' : 'dark' },
    menu() { if (matchMedia('(max-width:1040px)').matches) return go('produtos'); S.menu = !S.menu },
    signout() { go('entrar'); toast('Sessão terminada.') }, asStaff() { S.me = 'u2'; go('painel'); toast('Entraste como João Pinto, funcionário.') },
    undo() { S.undo?.(); $('#toast').innerHTML = '' }, close() { S.sel = {}; S.d = null; S.err = {}; S.dirty = false; S.aopen = null }, dclose: shut,
    pick(x) { const [v, id] = x.split(':'); open(v, id) }, fc(x) { S.fc = x; S.fresh = true }, fs(x) { S.fs = x; S.fresh = true }, rep(x) { S.rep = Number(x); S.more = 8; if (S.rep < 30 && S.grp === 'month') S.grp = 'day' }, grp(x) { S.grp = x }, rt(x) { S.rt = x; S.more = 8 }, person(x) { S.person = x; S.more = 8 }, more() { S.more += 8 }, pay(x) { S.pay = x; S.err = {} },
    day(x) { const d = new Date(S.day); d.setDate(d.getDate() + Number(x)); if (+d <= +T0) { S.day = +d; S.sel = {} } else toast('Hoje é o último dia.') },
    audit(x) { S.aopen = Number(x) }, csv() { toast('Na app, o ficheiro CSV é descarregado aqui.') },
    add(id) { const p = P(id); if (!sellable(p)) return toast(`${p.n} está esgotado.`); const l = S.cart.find((x) => x.id === id); if (isDec(p.u)) dialog('qty', { id, val: l ? dec(l.q) : '1', fresh: true }); else addQty(id, l ? l.q + 1 : 1) },
    qty(id) { dialog('qty', { id, val: dec(S.cart.find((x) => x.id === id).q), fresh: true }) },
    inc(id) { addQty(id, S.cart.find((x) => x.id === id).q + (isDec(P(id).u) ? 0.5 : 1)) }, dec(id) { const l = S.cart.find((x) => x.id === id), s = isDec(P(id).u) ? 0.5 : 1; if (l.q <= s) dropLine(id); else addQty(id, l.q - s) },
    clear() { const o = S.cart; S.cart = []; toast('Venda limpa.', () => (S.cart = o)) }, cartOpen() { S.cartOpen = !S.cartOpen },
    key(k) { const g = S.dlg; if (k === 'C') g.val = ''; else if (k === '⌫') g.val = g.fresh ? '' : g.val.slice(0, -1); else { const b = g.fresh ? '' : g.val; if (k === ',' && b.includes(',')) return; g.val = k === ',' && !b ? '0,' : b + k } g.fresh = false; S.err = {} }, kpset(v) { S.dlg.val = dec(Number(v)); S.dlg.fresh = true },
    confirm() {
      if (!S.cart.length) return (S.err = { cart: 'Junta primeiro um produto.' }); if (!S.pay) return (S.err = { cart: 'Escolhe como foi pago.' })
      const s = { no: Math.max(...SALES.map((x) => x.no)) + 1, at: Date.now(), pay: S.pay, by: me().n, it: S.cart.map((l) => { const p = P(l.id); return { id: p.id, n: p.n, u: p.u, p: p.p, vat: p.vat, q: l.q } }), off: null, from: [] }
      for (const l of S.cart) { let q = l.q; for (const x of P(l.id).lots.filter((y) => lotDays(y) >= 0).sort((a, b) => a.e - b.e)) { const t = Math.min(q, x.q); x.q = Math.round((x.q - t) * 1000) / 1000; q -= t; if (t) s.from.push([l.id, x.id, t]) } P(l.id).hist = true }
      SALES.push(s); me().hist = true; log('Venda', `Registou a venda ${s.no}`, eur(total(s))); S.cart = []; S.pay = ''; S.cartOpen = false; S.q.venda = ''; dialog('done', { no: s.no })
    },
    void(no) { dialog('void', { no: Number(no) }); S.d = { why: '' } },
    entry(id) { S.sel = S.v === 'stock' ? S.sel : {}; dialog('entry'); S.d = { id: id || '', q: '', h: iso(T0), x: iso(plus(7)) } },
    lot(x) { const [id, lot, kind] = x.split('|'); dialog('lot', { id, lot }); S.d = { kind, q: kind === 'quebra' ? dec(P(id).lots.find((l) => l.id === lot).q) : '', why: '' } },
    openStock(id) { open('stock', id) }, stockIssues() { go('stock'); S.fs = 'any' }, openProd(id) { open('produtos', id) },
    newP() { open('produtos', 'novo') }, newC() { open('categorias', 'novo') }, newU() { open('utilizadores', 'novo') }, chg() { S.d.chg = true },
    eye(k) { S.eye[k] = !S.eye[k] }, set(x) { const [k, v] = x.split(':'); S.d[k] = k === 'vat' ? Number(v) : v; if (!S.dlg) S.dirty = true; delete S.err[k] },
    month(x) { const n = Number(x), m = S.d.m; S.d.m = m.includes(n) ? m.filter((y) => y !== n) : [...m, n]; S.dirty = true; delete S.err.m }, allM() { S.d.m = S.d.m.length === 12 ? [] : [...ALL]; S.dirty = true }, noImg() { S.d.img = null; S.dirty = true },
    saveP() {
      const d = S.d, e = {}, pr = num(d.price), mn = num(d.min), id = S.sel.produtos
      if (!d.n.trim()) e.n = 'Escreve o nome.'; else if (live().some((p) => p.id !== id && low(p.n) === low(d.n))) e.n = 'Já existe um produto com este nome.'
      if (!d.c) e.c = 'Escolhe a categoria.'; if (!(pr > 0)) e.price = 'Escreve um preço, por exemplo 2,50.'; if (!(mn >= 0)) e.min = 'Escreve um número, por exemplo 5.'; if (!d.m.length) e.m = 'Escolhe pelo menos um mês.'
      S.err = e; if (Object.keys(e).length) return toast('Há campos por corrigir.')
      const v = { n: d.n.trim(), c: d.c, p: Math.round(pr * 100), min: mn, u: d.u, vat: d.vat, m: [...d.m].sort((a, b) => a - b), desc: d.desc, on: d.on, pub: d.pub, img: d.img }
      if (id === 'novo') { const c = cat(d.c), n = { id: `novo${++S.nu}`, ...v, t: c.t, g: c.g, hist: false, lots: [] }; PR.push(n); log('Produto', `Criou o produto ${n.n}`, pu(n)); open('produtos', n.id) } else { Object.assign(P(id), v); log('Produto', `Alterou o produto ${v.n}`, pu(P(id))) }
      S.dirty = false; toast(`${v.n} guardado.`)
    },
    saveC() { const n = S.d.n.trim(), id = S.sel.categorias; S.err = !n ? { n: 'Escreve o nome.' } : CATS.some((c) => c.id !== id && low(c.n) === low(n)) ? { n: 'Já existe uma categoria com este nome.' } : {}; if (S.err.n) return; if (id === 'novo') { const c = { id: `cat${++S.nu}`, n, g: 'quinta', t: '#f4dfc0' }; CATS.push(c); open('categorias', c.id) } else cat(id).n = n; S.dirty = false; log('Categoria', `Guardou a categoria ${n}`, ''); toast(`${n} guardada.`) },
    saveU() {
      const d = S.d, id = S.sel.utilizadores, nw = id === 'novo', e = {}
      if (!d.n.trim()) e.n = 'Escreve o nome.'; if (nw && !/^\S+@\S+\.\S+$/.test(d.e)) e.e = 'Escreve um e-mail válido.'; else if (nw && staff().some((u) => low(u.e) === low(d.e))) e.e = 'Já existe uma conta com este e-mail.'
      if (nw || d.chg) { const p = low(d.pw); if (p && (p === low(d.e) || p === low(d.e.split('@')[0]))) e.pw = 'A palavra-passe não pode ser o e-mail.'; else if (p && p === low(d.n)) e.pw = 'A palavra-passe não pode ser o nome.'; else if (d.pw.length < 12) e.pw = 'Usa pelo menos 12 caracteres.'; if (d.pw !== d.pw2) e.pw2 = 'As duas palavras-passe não são iguais.' }
      S.err = e; if (Object.keys(e).length) return
      if (nw) { const u = { id: `u${10 + ++S.nu}`, n: d.n.trim(), e: d.e, r: d.r, on: true, hist: false }; USERS.push(u); log('Utilizador', `Criou a conta de ${u.n}`, `Papel: ${ROLE[u.r].toLowerCase()}`); open('utilizadores', u.id) } else { Object.assign(USERS.find((u) => u.id === id), { n: d.n.trim(), r: d.r, on: d.on }); log('Utilizador', `Alterou a conta de ${d.n}`, ''); open('utilizadores', id) }
      toast(`${d.n.trim()} guardado.`)
    },
    delP(id) { const p = P(id), n = esc(p.n); if (inStock(p) > 0) dialog('del', { h: `${n} ainda tem stock`, m: `Há ${qt(inStock(p), p.u)} em lotes. Para eliminar, o stock tem de estar a zero: vende-o ou dá-o como quebra. Se só queres deixar de vender, desliga "Ativo".`, x: bt('openStock', 'Ver stock', { id, c: 'p' }) }); else dialog('del', { a: 'delP', id, h: `Eliminar ${n}?`, b: 'Eliminar', m: p.hist ? 'Desaparece das listas, da venda e do catálogo. As vendas antigas e os relatórios continuam a mostrá-lo.' : 'Nunca foi usado, por isso é apagado de vez. Não dá para recuperar.' }) },
    delC(id) { const c = cat(id), k = inCat(id).length; dialog('del', k ? { h: `${esc(c.n)} tem ${k} ${k === 1 ? 'produto' : 'produtos'}`, m: 'Só dá para eliminar categorias vazias. Muda primeiro os produtos para outra categoria.' } : { a: 'delC', id, h: `Eliminar ${esc(c.n)}?`, b: 'Eliminar', m: 'A categoria está vazia. Não dá para recuperar.' }) },
    delU(id) { const u = USERS.find((x) => x.id === id); dialog('del', { a: 'delU', id, h: `Eliminar ${esc(u.n)}?`, b: 'Eliminar', m: u.hist ? 'Perde o acesso de imediato e sai da lista. O nome continua nas vendas e na auditoria.' : 'Nunca usou a app, por isso a conta é apagada de vez. Não dá para recuperar.' }) },
    see(id) { S.pp = id; go('produto') }, ccat(x) { S.ccat = x }, ccatGo(x) { S.ccat = x; S.season = false; go('catalogo') }, season() { S.season = !S.season },
    qa() { dialog('qa') },
    qago(x) {
      const n = Number(x); S.dlg = null; S.me = 'u1'; S.fc = ''; S.fs = ''; S.q = {}; S.menu = true
      if (n === 1) open('utilizadores', 'u3'); if (n === 2 || n === 3) { open('utilizadores', 'novo'); Object.assign(S.d, { n: 'Inês Costa', e: 'ines.costa@exemplo.pt', pw: 'ines.costa@exemplo.pt', pw2: n === 2 ? 'ines.costa@exemplo.pt' : '' }); S.eye = { pw: true }; if (n === 2) A.saveU() }
      if (n === 4) open('categorias', 'cabazes'); if (n === 5) go('produtos'); if (n === 6) open('produtos', 'marmelada'); if (n === 7 || n === 8) open('produtos', 'laranja'); if (n === 9) go('entrar'); if (n === 10) go('venda'); if (n === 11) go('catalogo'); if (n === 12) go('painel'); if (n === 13) go('produtos')
      if (n === 8) setTimeout(() => { const e = $('.db'); if (e) e.scrollTop = e.scrollHeight })
    },
  }
  const F = {
    login() { const u = staff().find((x) => low(x.e) === low(S.d.e)); if (!u || !u.on || !S.d.pw) return (S.err = { pw: 'E-mail ou palavra-passe errados.' }); S.me = u.id; go('painel') },
    qty() { const g = S.dlg, p = P(g.id), n = num(g.val); if (!(n > 0) || (!isDec(p.u) && n % 1)) return (S.err = { qty: 'Escreve uma quantidade maior do que zero.' }); if (n > sellable(p)) return (S.err = { qty: `Só há ${qt(sellable(p), p.u)}.` }); addQty(g.id, n); S.dlg = null },
    next: shut,
    void() { if (!S.d.why.trim()) return (S.err = { why: 'Escreve o motivo.' }); const s = SALES.find((x) => x.no === S.dlg.no); s.off = S.d.why.trim(); (s.from || []).forEach(([p, l, q]) => { const x = P(p).lots.find((y) => y.id === l); if (x) x.q += q }); log('Venda', `Anulou a venda ${s.no}`, `Motivo: ${s.off}`); shut(); toast(`Venda ${s.no} anulada.`) },
    entry() { const d = S.d, p = P(d.id), q = num(d.q), e = {}; if (!p) e.id = 'Escolhe o produto.'; if (!(q > 0) || (p && !isDec(p.u) && q % 1)) e.q = p && !isDec(p.u) ? 'Escreve um número inteiro.' : 'Escreve a quantidade.'; if (!d.h) e.h = 'Indica a data.'; if (!d.x || d.x < iso(T0)) e.x = 'A validade tem de ser hoje ou depois.'; S.err = e; if (Object.keys(e).length) return; p.lots.push({ id: `${p.id}n${++S.nu}`, q, h: fromIso(d.h), e: fromIso(d.x) }); p.hist = true; log('Stock', `Registou entrada de ${qt(q, p.u)} de ${p.n}`, `Validade até ${dShort(fromIso(d.x))}`); shut(); toast(`Entraram ${qt(q, p.u)} de ${p.n}.`) },
    lot() { const d = S.d, p = P(S.dlg.id), l = p.lots.find((x) => x.id === S.dlg.lot), q = num(d.q), e = {}; if (!(q > 0) || (!isDec(p.u) && q % 1)) e.q = 'Escreve a quantidade.'; else if (d.kind !== 'mais' && q > l.q) e.q = `O lote só tem ${qt(l.q, p.u)}.`; if (!d.why.trim()) e.why = 'Escreve o motivo.'; S.err = e; if (Object.keys(e).length) return; l.q = Math.round((l.q + (d.kind === 'mais' ? q : -q)) * 1000) / 1000; log('Stock', `${d.kind === 'quebra' ? 'Registou quebra de' : 'Acertou'} ${qt(q, p.u)} de ${p.n}`, `Motivo: ${d.why}`); shut(); toast('Stock atualizado.') },
    delP() { const i = PR.findIndex((p) => p.id === S.dlg.id), p = PR[i]; if (p.hist) p.gone = true; else PR.splice(i, 1); S.cart = S.cart.filter((l) => l.id !== p.id); log('Produto', `Eliminou o produto ${p.n}`, p.hist ? 'Fica no histórico' : 'Sem histórico'); S.dlg = null; A.close(); toast(`${p.n} eliminado.`) },
    delC() { const i = CATS.findIndex((c) => c.id === S.dlg.id), [c] = CATS.splice(i, 1); if (S.fc === c.id) S.fc = ''; log('Categoria', `Eliminou a categoria ${c.n}`, ''); S.dlg = null; A.close(); toast(`${c.n} eliminada.`) },
    delU() { const i = USERS.findIndex((u) => u.id === S.dlg.id), u = USERS[i]; if (u.hist) { u.gone = true; u.on = false } else USERS.splice(i, 1); log('Utilizador', `Eliminou a conta de ${u.n}`, ''); S.dlg = null; A.close(); toast(`${u.n} eliminado.`) },
    leave() { const n = S.dlg.next; S.dlg = null; S.dirty = false; n() },
  }
  // Actions that leave an unsaved form.
  const LEAVES = ['go', 'pick', 'close', 'signout', 'newP', 'newC', 'newU', 'openProd', 'openStock', 'qa', 'fc']
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'), b = e.target.closest('[data-a]')
    if (!a && !b) return
    const run = a ? () => go(a.getAttribute('href').slice(1)) : () => A[b.dataset.a](b.dataset.id)
    if (a) e.preventDefault()
    if (S.dirty && !S.dlg && (a || LEAVES.includes(b.dataset.a))) dialog('leave', { next: run })
    else { if (S.dlg && b && ['openStock'].includes(b.dataset.a)) { S.dlg = null; S.dirty = false } run() }
    render()
  })
  document.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target.dataset.form; if (F[f]) { F[f](); render() } })
  document.addEventListener('input', (e) => {
    const t = e.target, f = t.dataset.f
    if (t.dataset.q) { S.q[t.dataset.q] = t.value; S.fresh = true; render() } else if ('kp' in t.dataset) { S.dlg.val = t.value; S.dlg.fresh = false; const n = num(t.value); $('#kpt').textContent = eur(n ? n * P(S.dlg.id).p : 0) } else if (f) { S.d[f] = t.type === 'checkbox' ? t.checked : t.value; if (!S.dlg && S.v !== 'entrar') { S.dirty = true; const m = $('#dirty'); if (m) m.textContent = 'Alterações por guardar' } if ('re' in t.dataset) render() }
  })
  document.addEventListener('change', (e) => {
    const t = e.target, s = t.dataset.s
    if (t.id === 'file' && t.files[0]) { const r = new FileReader(); r.onload = () => { S.d.img = r.result; S.dirty = true; render() }; r.readAsDataURL(t.files[0]) }
    if (s === 'fc') S.fc = t.value; else if (s === 'aw') S.af.w = t.value; else if (s === 'ak') S.af.k = t.value; else if (s === 'vd' && t.value) { S.day = Math.min(fromIso(t.value), +T0); S.sel = {} } else return
    render()
  })
  $('#dlg').addEventListener('cancel', (e) => { e.preventDefault(); shut(); render() })
  addEventListener('hashchange', () => { const v = location.hash.slice(1); if (V[v] && v !== S.v) go(v) })
  // Starts mid-use: a sale that already has products.
  S.cart = [{ id: 'laranja', q: 2 }, { id: 'couve', q: 1 }, { id: 'broa', q: 1 }]
  const h = location.hash.slice(1)
  if (V[h]) S.v = h
  render()
}
