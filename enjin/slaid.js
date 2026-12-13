// SkillSlideMarvis: enjin slaid daripada slaid.json. Tiada rangka kerja, hanya DOM, SVG dan three.js.
const D = JSON.parse(document.getElementById('data').textContent);
const EN = document.documentElement.lang.startsWith('en'), T = (ms, en) => EN ? en : ms;
const $ = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const url = s => /^(https:|aset\/)/.test(s) ? esc(s) : '';
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const IK = {
  orang: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0', dokumen: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', ai: 'M12 3v4M12 17v4M3 12h4M17 12h4M8 8h8v8H8z',
  semak: 'm5 12 5 5 9-10', data: 'M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0', cari: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
  hantar: 'M3 11 21 3l-7 18-3-7z', masa: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l4 2', kunci: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3', idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10Z',
  gambar: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5', amaran: 'M12 3 2 20h20zM12 9v5M12 17v.5', kiri: 'm15 5-7 7 7 7', kanan: 'm9 5 7 7-7 7', rumah: 'm3 11 9-8 9 8M6 9v12h12V9', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', penuh: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', salin: 'M8 8h12v12H8zM4 16V4h12'
};
const ikon = n => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n] || IK.idea}"/></svg>`;
const gambar = (g, kelas = '') => { if (!g) return ''; const o = typeof g === 'string' ? { fail: g } : g; return `<figure class="gbr ${kelas}"><img src="${url(o.fail)}" alt="${esc(o.alt || '')}">${o.sumber ? `<figcaption>${esc(o.sumber)}</figcaption>` : ''}</figure>`; };
const kepala = s => (s.kecil ? `<p class="kecil">${esc(s.kecil)}</p>` : '') + (s.tajuk ? `<h2>${md(s.tajuk)}</h2>` : '');
const hasTiga = new Set();

// ---------- jenis slaid. Setiap satu memulangkan { el, tahap, pergi(n) }
const J = {
  tajuk(s) { const e = $('div', 's-tajuk', `<canvas class="tiga" data-jenis="${esc(s.tiga_d || 'glob')}" aria-hidden="true"></canvas><div class="isi"><h1>${md(s.tajuk)}</h1>${s.subtajuk ? `<p>${md(s.subtajuk)}</p>` : ''}${s.penyampai ? `<small>${esc(s.penyampai)}</small>` : ''}</div>`); return { el: e }; },
  objektif(s) { const e = $('div', 's-objektif', kepala(s) + `<ol>${s.poin.map(p => `<li class="f"><span>${ikon('semak')}</span><div>${md(p)}</div></li>`).join('')}</ol>`); return pecahan(e); },
  poin(s) { const e = $('div', 's-poin' + (s.gambar ? ' dua' : ''), `<div>${kepala(s)}<ul>${s.poin.map(p => `<li class="f">${md(p)}</li>`).join('')}</ul></div>${gambar(s.gambar)}`); return pecahan(e); },
  gambar(s) { return { el: $('div', 's-gambar', kepala(s) + gambar(s.gambar, 'penuh') + (s.teks ? `<p>${md(s.teks)}</p>` : '')) }; },
  angka(s) {
    const e = $('div', 's-angka', kepala(s) + `<div class="baris">${s.angka.map(a => `<div><strong data-n="${+a.nilai}">${esc(a.awalan || '')}<i>0</i>${esc(a.akhiran || '')}</strong><span>${md(a.label)}</span></div>`).join('')}</div>${s.sumber ? `<small class="sumber">Sumber: ${esc(s.sumber)}</small>` : ''}`);
    return { el: e, masuk() { e.querySelectorAll('[data-n]').forEach(x => { const n = +x.dataset.n, i = x.querySelector('i'), per = Number.isInteger(n) ? 0 : 1, t0 = performance.now(); const f = t => { const p = tenang ? 1 : Math.min(1, (t - t0) / 1100); i.textContent = (n * (1 - (1 - p) ** 3)).toLocaleString('ms-MY', { minimumFractionDigits: per, maximumFractionDigits: per }); if (p < 1) requestAnimationFrame(f); }; f(t0 + (tenang ? 1100 : 0)); }); } };
  },
  langkah(s) {
    const L = s.langkah, F = g => (typeof g === 'string' ? g : g?.fail), A = g => (typeof g === 'string' ? '' : g?.alt) || '', e = $('div', 's-langkah', `${kepala(s)}<div class="kerja"><div class="skrin"><div class="zum">${[...new Map(L.map(l => l.gambar || s.gambar).map(g => [F(g), g])).values()].map(g => `<img src="${url(F(g))}" data-g="${esc(F(g))}" alt="${esc(A(g))}">`).join('')}<i class="tuding"><b></b></i></div></div><ol>${L.map((l, i) => `<li><button type="button" data-i="${i}"><span>${i + 1}</span><div>${md(l.teks)}</div></button></li>`).join('')}</ol></div>`);
    const z = e.querySelector('.zum'), t = e.querySelector('.tuding'), pergi = n => { const l = L[n], g = F(l.gambar || s.gambar); e.querySelectorAll('.zum img').forEach(i => i.classList.toggle('ada', i.dataset.g === g)); e.querySelectorAll('li').forEach((x, i) => { x.classList.toggle('kini', i === n); x.classList.toggle('lepas', i < n); }); const ol = e.querySelector('ol'), li = ol.children[n]; if (ol.scrollHeight > ol.clientHeight) ol.scrollTop = li.offsetTop - ol.offsetTop - ol.clientHeight / 3; const ada = l.x != null; t.hidden = !ada; if (ada) { t.style.left = l.x + '%'; t.style.top = l.y + '%'; t.firstChild.textContent = n + 1; } const k = l.zum || 1; z.style.transformOrigin = `${l.x ?? 50}% ${l.y ?? 50}%`; z.style.transform = `scale(${k})`; t.style.scale = 1 / k; };
    e.addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b) tahapKe(+b.dataset.i); });
    return { el: e, tahap: L.length, pergi };
  },
  alir: s => alir(s, ''),
  kes(s) { const a = alir({ ...s, tajuk: null, kecil: null }, 'padat'), e = $('div', 's-kes', `<div class="atas">${gambar(s.gambar)}<div>${kepala(s)}<p><b>${T('Masalah', 'Problem')}.</b> ${md(s.masalah)}</p>${s.hasil ? `<p class="hasil"><b>${T('Hasil', 'Result')}.</b> ${md(s.hasil)}</p>` : ''}</div></div>`); e.append(a.el); return { el: e, tahap: a.tahap, pergi: a.pergi }; },
  kronologi(s) { const e = $('div', 's-kronologi', kepala(s) + `<ol>${s.peristiwa.map(p => `<li class="f"><time>${esc(p.tarikh)}</time><i></i><div><b>${md(p.tajuk)}</b>${p.teks ? `<p>${md(p.teks)}</p>` : ''}</div></li>`).join('')}</ol>`); return pecahan(e); },
  banding(s) { const k = (x, c) => `<section class="${c}"><h3>${md(x.tajuk)}</h3>${gambar(x.gambar)}<ul>${(x.poin || []).map(p => `<li>${md(p)}</li>`).join('')}</ul></section>`; const e = $('div', 's-banding', kepala(s) + `<div class="dua">${k(s.kiri, 'f')}${k(s.kanan, 'f utama')}</div>`); return pecahan(e); },
  carta(s) { const e = $('div', 's-carta', kepala(s) + `<div class="carta">${carta(s)}</div>${s.rumusan ? `<p class="rumusan">${md(s.rumusan)}</p>` : ''}${s.sumber ? `<small class="sumber">Sumber: ${esc(s.sumber)}</small>` : ''}`); return { el: e, masuk() { e.classList.remove('main'); void e.offsetWidth; e.classList.add('main'); } }; },
  tiga_d(s) { return { el: $('div', 's-tiga', kepala(s) + `<div class="pentas3"><canvas class="tiga" data-jenis="${esc(s.jenis3d)}" data-fail="${url(s.fail || '')}" data-data="${esc(JSON.stringify(s.data || []))}" role="img" aria-label="${esc(s.alt || s.tajuk || T('Paparan 3D', '3D view'))}"></canvas><em>${T('Seret untuk pusing', 'Drag to rotate')}</em></div>${s.teks ? `<p>${md(s.teks)}</p>` : ''}`) }; },
  kod(s) { const e = $('div', 's-kod', kepala(s) + `<div class="kotak"><button class="salin" type="button">${ikon('salin')}<span>${T('Salin', 'Copy')}</span></button><pre>${esc(s.kod)}</pre></div>${s.teks ? `<p>${md(s.teks)}</p>` : ''}`); e.querySelector('.salin').onclick = async ev => { const x = ev.currentTarget.querySelector('span'); try { await navigator.clipboard.writeText(s.kod); x.textContent = T('Disalin', 'Copied'); } catch { const r = document.createRange(); r.selectNodeContents(e.querySelector('pre')); getSelection().removeAllRanges(); getSelection().addRange(r); x.textContent = T('Tekan Ctrl+C', 'Press Ctrl+C'); } setTimeout(() => x.textContent = T('Salin', 'Copy'), 1800); }; return { el: e }; },
  kuiz(s) { const e = $('div', 's-kuiz', kepala({ kecil: s.kecil || T('Semak kefahaman', 'Quick check'), tajuk: s.soalan }) + `<div class="pilihan">${s.pilihan.map((p, i) => `<button type="button" data-k="${i}"><span>${'ABCD'[i]}</span>${md(p)}</button>`).join('')}</div><p class="jawab" role="status" aria-live="polite"></p>`); e.addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (!b) return; const k = +b.dataset.k, ok = k === s.jawapan; e.querySelectorAll('[data-k]').forEach(x => x.classList.remove('betul', 'salah')); b.classList.add(ok ? 'betul' : 'salah'); e.querySelector('.jawab').innerHTML = ok ? `<b>${T('Betul', 'Correct')}.</b> ${md(s.sebab || '')}` : T('<b>Belum tepat.</b> Cuba sekali lagi.', '<b>Not quite.</b> Try again.'); }); return { el: e }; },
  tutup(s) { return { el: $('div', 's-tutup', `<h2>${md(s.tajuk)}</h2>${s.poin ? `<ul>${s.poin.map(p => `<li>${md(p)}</li>`).join('')}</ul>` : ''}${s.pautan ? `<a class="btn" href="${/^https:/.test(s.pautan.url) ? esc(s.pautan.url) : '#'}">${esc(s.pautan.teks)}</a>` : ''}`) }; }
};
function pecahan(el) { const F = [...el.querySelectorAll('.f')]; return { el, tahap: F.length || 1, pergi: n => F.forEach((f, i) => { f.classList.toggle('ada', i <= n); f.classList.toggle('kini', i === n); }) }; }
function alir(s, k) {
  const N = s.alir, e = $('div', 's-alir ' + k, kepala(s) + `<div class="aliran" style="--n:${N.length}">${N.map((n, i) => `${i ? '<i class="sambung"><b></b></i>' : ''}<div class="nod"><span>${ikon(n.ikon)}</span><strong>${md(n.tajuk)}</strong>${n.teks ? `<p>${md(n.teks)}</p>` : ''}</div>`).join('')}</div>`);
  const A = [...e.querySelectorAll('.nod')], S = [...e.querySelectorAll('.sambung')];
  return { el: e, tahap: N.length, pergi: n => { A.forEach((x, i) => { x.classList.toggle('kini', i === n); x.classList.toggle('lepas', i < n); }); S.forEach((x, i) => { x.classList.toggle('kini', i === n - 1); x.classList.toggle('lepas', i < n - 1); }); } };
}
function carta(s) {
  const d = s.data, mx = Math.max(...d.map(x => x.nilai), 1), nf = v => v.toLocaleString('ms-MY') + esc(s.unit || ''), kuat = s.serlah ?? d.findIndex(x => x.nilai === mx);
  if (s.carta === 'donat') { const j = d.reduce((a, x) => a + x.nilai, 0) || 1; let o = 0; const R = 150, C = 2 * Math.PI * R; return `<div class="donat"><svg viewBox="0 0 400 400" role="img" aria-label="${esc(s.tajuk)}">${d.map((x, i) => { const p = x.nilai / j, r = `<circle cx="200" cy="200" r="${R}" class="w${i % 5}" stroke-dasharray="${Math.max(0, p * C - 5)} ${C}" stroke-dashoffset="${-o * C}" style="--i:${i}"/>`; o += p; return r; }).join('')}<text x="200" y="196">${nf(j)}</text><text x="200" y="234" class="kcl">${esc(s.jumlahLabel || T('jumlah', 'total'))}</text></svg><ul>${d.map((x, i) => `<li><i class="w${i % 5}"></i>${esc(x.label)}<b>${nf(x.nilai)}</b></li>`).join('')}</ul></div>`; }
  if (s.carta === 'garis') { const W = 1200, H = 480, g = (W - 120) / Math.max(1, d.length - 1), P = d.map((x, i) => [60 + i * g, H - 60 - x.nilai / mx * (H - 140)]); return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.tajuk)}"><path class="paksi" d="M40 ${H - 58}H${W - 40}"/><path class="garis" pathLength="1" d="M${P.map(p => p.join(' ')).join('L')}"/>${P.map((p, i) => `<g class="ttk${i === kuat ? ' kuat' : ''}" style="--i:${i}"><circle cx="${p[0]}" cy="${p[1]}" r="${i === kuat ? 13 : 8}"/><text x="${p[0]}" y="${p[1] - 26}">${nf(d[i].nilai)}</text><text class="lbl" x="${p[0]}" y="${H - 18}">${esc(d[i].label)}</text></g>`).join('')}</svg>`; }
  return `<div class="bar" role="img" aria-label="${esc(s.tajuk)}">${d.map((x, i) => `<div class="${i === kuat ? 'kuat' : ''}" style="--p:${Math.max(0, x.nilai) / mx};--i:${i}"><span>${esc(x.label)}</span><i><u></u></i><b>${nf(x.nilai)}</b></div>`).join('')}</div>`;
}

// ---------- pentas dan navigasi
const pentas = document.getElementById('pentas'), S = D.slaid.map((s, i) => { const buat = J[s.jenis]; if (!buat) throw new Error('Jenis slaid tidak dikenali: ' + s.jenis); const o = buat(s); o.tahap ??= 1; const b = $('section', 'slaid j-' + s.jenis); b.setAttribute('aria-label', `${T('Slaid', 'Slide')} ${i + 1}: ${String(s.tajuk || s.soalan || '').replace(/\*/g, '')}`); b.append(o.el); pentas.append(b); o.b = b; o.s = s; return o; });
let kini = -1, tahap = 0; const cetak = new URLSearchParams(location.search).has('cetak'), bil = document.getElementById('bil'), prog = document.getElementById('prog');
// Isi yang terlalu panjang dikecilkan sedikit (hingga 80%) supaya tidak pernah terpotong.
function muat(o) {
  const e = o.b.firstChild, set = k => { e.style.fontSize = k === 1 ? '' : k + 'em'; e.style.width = k === 1 ? '' : 80 / k + 'em'; e.style.height = k === 1 ? '' : 45 / k + 'em'; };
  set(1); if (document.body.classList.contains('tegak') || e.classList.contains('s-tajuk')) return;
  for (let k = .96; k >= .8 && e.scrollHeight > e.clientHeight + 1; k -= .04) set(+k.toFixed(2));
}
function pergi(i, t = 0, rekod = true) {
  i = Math.max(0, Math.min(S.length - 1, i)); const o = S[i]; t = t < 0 ? o.tahap - 1 : Math.min(t, o.tahap - 1); const tukar = i !== kini;
  if (tukar) { S.forEach((x, n) => { x.b.classList.toggle('ada', n === i); x.b.classList.toggle('lepas', n < i); x.b.inert = n !== i; }); kini = i; o.b.scrollTop = 0; o.masuk?.(); muat(o); tiga(o.b); }
  tahap = t; o.pergi?.(t); if (document.body.classList.contains('tegak') && o.pergi) { const x = o.b.querySelector('.kini'); if (x) { const r = x.getBoundingClientRect(), q = o.b.getBoundingClientRect(); if (r.bottom > q.bottom - 12) o.b.scrollTop += r.bottom - q.bottom + 24; else if (r.top < q.top) o.b.scrollTop -= q.top - r.top + 24; } } bil.textContent = `${i + 1} / ${S.length}`; prog.style.width = `${(i + (t + 1) / o.tahap) / S.length * 100}%`;
  if (rekod) history.replaceState(null, '', '#' + (i + 1));
  document.querySelector('#nota div').innerHTML = md(o.s.nota || T('Tiada nota untuk slaid ini.', 'No notes for this slide.'));
}
const tahapKe = n => pergi(kini, n), maju = () => tahap < S[kini].tahap - 1 ? pergi(kini, tahap + 1) : kini < S.length - 1 && pergi(kini + 1), undur = () => tahap > 0 ? pergi(kini, tahap - 1) : kini > 0 && pergi(kini - 1, -1);
const peta = document.getElementById('peta'); peta.innerHTML = `<div>${D.slaid.map((s, i) => `<button type="button" data-p="${i}"><b>${i + 1}</b>${esc(String(s.tajuk || s.soalan || s.jenis).replace(/\*/g, ''))}</button>`).join('')}</div>`;
const bukaPeta = () => { peta.open ? peta.close() : (peta.showModal(), peta.querySelectorAll('button').forEach((b, i) => b.classList.toggle('kini', i === kini)), peta.querySelector('.kini')?.focus()); };
peta.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) pergi(+b.dataset.p); peta.close(); });
const penuh = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(), nota = () => document.getElementById('nota').toggleAttribute('hidden');
const AKSI = { undur, maju, peta: bukaPeta, penuh }; document.addEventListener('click', e => { const b = e.target.closest('[data-aksi]'); if (b) AKSI[b.dataset.aksi](); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (peta.open) { if (e.key === 'o') peta.close(); return; }
  const skrol = S[kini].b, K = { ArrowRight: maju, ArrowDown: maju, PageDown: maju, ArrowLeft: undur, ArrowUp: undur, PageUp: undur, Home: () => pergi(0), End: () => pergi(S.length - 1), o: bukaPeta, f: penuh, n: nota }[e.key] || (e.key === ' ' && e.target.tagName !== 'BUTTON' ? maju : null);
  if (K) { e.preventDefault(); K(); }
});
// Dalam bingkai (iframe) pautan keluar disekat, jadi butang rumah kembali ke slaid pertama.
if (self !== top) document.querySelector('#kawal a')?.addEventListener('click', e => { e.preventDefault(); pergi(0); });
let tx = null; pentas.addEventListener('pointerdown', e => { tx = e.pointerType !== 'mouse' && !e.target.closest('canvas,.skrin,pre') ? [e.clientX, e.clientY] : null; }); pentas.addEventListener('pointerup', e => { if (!tx) return; const dx = e.clientX - tx[0], dy = e.clientY - tx[1]; tx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) dx < 0 ? maju() : undur(); });
function saiz() { const w = pentas.clientWidth, h = pentas.clientHeight, tegak = w < h * 1.05; document.body.classList.toggle('tegak', tegak); pentas.style.fontSize = (tegak ? Math.max(15, Math.min(w / 25, 26)) : Math.min(w / 80, h / 45)) + 'px'; }
addEventListener('resize', () => { saiz(); if (S[kini]) muat(S[kini]); }); saiz(); document.fonts?.ready.then(() => { if (S[kini]) muat(S[kini]); });

// ---------- 3D (dimuat hanya bila perlu)
let T3; async function tiga(b) {
  for (const c of b.querySelectorAll('canvas.tiga')) { if (hasTiga.has(c)) continue; hasTiga.add(c); try { T3 ??= await import('three'); await lukis(c); } catch (e) { console.warn('3D tidak tersedia', e); c.parentElement.classList.add('tiada3d'); c.hidden = true; } }
}
async function lukis(c) {
  const T = T3, warna = getComputedStyle(document.documentElement), ak = new T.Color(warna.getPropertyValue('--aksen').trim()), tk = new T.Color(warna.getPropertyValue('--teks').trim()), R = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true });
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 100), g = new T.Group(); sc.add(g, new T.HemisphereLight(0xffffff, 0x8899bb, 2.4)); const L = new T.DirectionalLight(0xffffff, 2.2); L.position.set(4, 7, 6); sc.add(L); cam.position.set(0, 0, 8); let pusing = .0025;
  const label = (t, s = .42) => { const k = document.createElement('canvas'), x = k.getContext('2d'), F = '700 64px "Plus Jakarta Sans",sans-serif'; x.font = F; k.width = x.measureText(t).width + 24; k.height = 84; x.font = F; x.fillStyle = '#' + tk.getHexString(); x.textBaseline = 'middle'; x.fillText(t, 12, 44); const m = new T.CanvasTexture(k); m.colorSpace = T.SRGBColorSpace; const p = new T.Sprite(new T.SpriteMaterial({ map: m, depthTest: false })); p.scale.set(s * k.width / 84, s, 1); return p; };
  const data = JSON.parse(c.dataset.data || '[]');
  if (c.dataset.jenis === 'bar' && data.length) { const mx = Math.max(...data.map(d => d.nilai), 1), n = data.length; data.forEach((d, i) => { const h = Math.max(.05, d.nilai / mx * 3.2), m = new T.Mesh(new T.BoxGeometry(.8, h, .8), new T.MeshStandardMaterial({ color: d.nilai === mx ? ak : ak.clone().lerp(new T.Color('#cbd5e1'), .72), roughness: .45 })); m.position.set((i - (n - 1) / 2) * 1.35, h / 2 - 1.6, 0); const a = label(d.nilai.toLocaleString('ms-MY')), b = label(d.label, .34); a.position.set(m.position.x, h - 1.25, 0); b.position.set(m.position.x, -1.95, .5); g.add(m, a, b); }); cam.position.set(0, 1.6, Math.max(7, n * 1.75)); cam.lookAt(0, 0, 0); pusing = 0; }
  else if (c.dataset.jenis === 'tangga' && data.length) { const n = data.length; data.forEach((d, i) => { const h = .6 + i * .5, m = new T.Mesh(new T.BoxGeometry(1.25, h, 1.25), new T.MeshStandardMaterial({ color: i === n - 1 ? ak : ak.clone().lerp(new T.Color('#e2e8f0'), .8 - i * .6 / n), roughness: .5 })); m.position.set((i - (n - 1) / 2) * 1.35, h / 2 - 1.5, 0); const a = label(d.label, .34); a.position.set(m.position.x, h - 1.2, .2); g.add(m, a); }); cam.position.set(0, 1.8, Math.max(7, n * 1.8)); cam.lookAt(0, 0, 0); pusing = 0; }
  else if (c.dataset.jenis === 'model' && c.dataset.fail) { const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js'); const m = (await new GLTFLoader().loadAsync(c.dataset.fail)).scene, k = new T.Box3().setFromObject(m), z = k.getSize(new T.Vector3()), p = k.getCenter(new T.Vector3()); m.position.sub(p); const w = new T.Group(); w.add(m); w.scale.setScalar(4 / Math.max(z.x, z.y, z.z)); g.add(w); }
  else { const P = [], N = 150; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push(new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(2.5)); } const gp = new T.BufferGeometry().setFromPoints(P), gl = []; P.forEach((p, i) => P.forEach((q, j) => { if (j > i && p.distanceTo(q) < .78) gl.push(p, q); })); g.add(new T.Points(gp, new T.PointsMaterial({ size: .085, color: tk })), new T.LineSegments(new T.BufferGeometry().setFromPoints(gl), new T.LineBasicMaterial({ color: ak, transparent: true, opacity: .55 }))); }
  let ry = 0, rx = 0, s = null; c.addEventListener('pointerdown', e => { s = [e.clientX, e.clientY, ry, rx]; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (s) { ry = s[2] + (e.clientX - s[0]) * .008; rx = Math.max(-.7, Math.min(.7, s[3] + (e.clientY - s[1]) * .005)); } }); c.addEventListener('pointerup', () => s = null); c.addEventListener('pointercancel', () => s = null);
  const kedai = c.closest('.slaid'), gelung = () => { if (kedai.classList.contains('ada') && !document.hidden) { const w = c.clientWidth, h = c.clientHeight; if (w && h) { const d = Math.min(devicePixelRatio, 2); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 62 : 42; cam.updateProjectionMatrix(); } if (!s && !tenang) ry += pusing; g.rotation.set(rx, ry, 0); R.render(sc, cam); } } requestAnimationFrame(gelung); }; gelung();
}

if (cetak) { document.body.classList.add('cetak'); S.forEach(o => { o.b.classList.add('ada'); o.b.inert = false; o.pergi?.(o.tahap - 1); if (o.pergi) o.el.querySelectorAll('.f').forEach(f => f.classList.add('ada')); o.masuk?.(); muat(o); tiga(o.b); }); kini = 0; }
else { const h = () => Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1); pergi(h()); addEventListener('hashchange', () => { if (h() !== kini) pergi(h(), 0, false); }); }
window.slaid = { jumlah: S.length, tahap: i => S[i].tahap, pergi }; document.documentElement.dataset.sedia = '1';
