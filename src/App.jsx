// Logic of the portfolio: state, scroll effects, stickers, project viewer, chat, weather, i18n.
import { Component } from 'react';
import View from './View.jsx';

class App extends Component {
static defaultProps = { accent: '#161616' };

render() {
return <View v={this.renderVals()} />;
}


constructor(props) {
super(props);
this.state = {
open: { about: false, projects: false, contact: false, 'p-roblox': false, 'p-scratch': false, 'p-pedidos': false, 'p-video': false },
pos: { about: { x: 170, y: 8 }, projects: { x: 110, y: 40 }, contact: { x: 300, y: 140 }, 'p-roblox': { x: 400, y: 70 }, 'p-scratch': { x: 440, y: 100 }, 'p-pedidos': { x: 480, y: 130 }, 'p-video': { x: 520, y: 160 } },
stack: ['p-roblox', 'p-scratch', 'p-pedidos', 'p-video', 'projects', 'about', 'contact'],
min: { about: false, projects: false, contact: false, 'p-roblox': false, 'p-scratch': false, 'p-pedidos': false, 'p-video': false },
max: { about: true, projects: false, contact: false, 'p-roblox': false, 'p-scratch': false, 'p-pedidos': false, 'p-video': false },
size: { about: { w: 940, h: 0 }, projects: { w: 1000, h: 780 }, contact: { w: 880, h: 0 }, 'p-roblox': { w: 480, h: 0 }, 'p-scratch': { w: 480, h: 0 }, 'p-pedidos': { w: 480, h: 0 }, 'p-video': { w: 480, h: 0 } },
menuOpen: false,
menuClosing: false,
closing: {},
slide: {},
menuLeft: 12,
subOpen: false,
gadget: true,
notesOn: true,
cols: { l1: [], r2: [], r1: ['clock', 'cal', 'notes'] },
heights: { clock: 130, cal: 290, notes: 230 },
dragging: null,
dropCol: null,
calOff: 8 - new Date().getMonth(),
chat: [],
typing: false,
draft: '',
note: '',
now: new Date(),
wx: null,
lang: 'es',
pvOpen: false
};
try { this.state.note = window.localStorage.getItem('aero-notas') || ''; } catch (err) {}
try { const lg = window.localStorage.getItem('aero-lang'); if (lg === 'en' || lg === 'es') this.state.lang = lg; } catch (err) {}
['p-gracija', 'p-unseen'].forEach((k, n) => {
if (this.state.open[k] !== undefined) return;
this.state.open[k] = false;
this.state.min[k] = false;
this.state.max[k] = false;
this.state.pos[k] = { x: 560 + n * 40, y: 190 + n * 30 };
this.state.size[k] = { w: 480, h: 0 };
this.state.stack.unshift(k);
});
}
initStickers() {
if (this._stk) return;
this._stk = true;
const go = (k) => {
const b = k === 'notes' ? document.querySelector('.icons button[aria-pressed]') : document.querySelector('.ico[data-tab="' + k + '"]');
if (b) b.click();
};
const mq = window.matchMedia('(max-width: 760px)');
const lay = () => {
document.querySelectorAll('.estk[data-m]').forEach((el) => {
if (el._ds == null) el._ds = el.getAttribute('style') || '';
if (mq.matches) {
const m = el.dataset.m.split(',');
el.style.left = m[0]; el.style.top = m[1]; el.style.width = m[2]; el.style.right = 'auto'; el.style.bottom = 'auto';
} else el.setAttribute('style', el._ds);
});
};
lay();
if (mq.addEventListener) mq.addEventListener('change', lay);
this._slideT = setInterval(() => {
const upd = {};
document.querySelectorAll('.pview .pvitem').forEach((it) => {
const k = 'pv-' + it.dataset.pv;
if (it.querySelector('.dimg:hover') || (this._swipeAt && Date.now() - this._swipeAt < 6000)) return;
const n = it.querySelectorAll('.ctrack > div').length;
if (n > 1) upd[k] = ((this.state.slide[k] || 0) + 1) % n;
});
if (Object.keys(upd).length) this.setState((s) => ({ slide: Object.assign({}, s.slide, upd) }));
}, 5200);
document.addEventListener('wheel', (e) => {
const b = e.target.closest && e.target.closest('.win[data-win^="p-"] .dbody');
if (!b) return;
const w = b.closest('.win');
const btn = b.querySelector('.dnext');
const atEnd = b.scrollTop + b.clientHeight >= b.scrollHeight - 3;
if (!atEnd || e.deltaY <= 0) { this._ov = 0; if (btn) btn.style.setProperty('--ov', '0'); return; }
this._ov = (this._ov || 0) + Math.min(80, e.deltaY);
if (btn) btn.style.setProperty('--ov', Math.min(1, this._ov / 320).toFixed(3));
clearTimeout(this._ovT);
this._ovT = setTimeout(() => { this._ov = 0; if (btn) btn.style.setProperty('--ov', '0'); }, 700);
if (this._ov > 320) { clearTimeout(this._ovT); this.goNextP(w.dataset.win); }
}, { passive: true });
let sw = null;
document.addEventListener('pointerdown', (e) => {
const box = e.target.closest && e.target.closest('.pview .pvimg');
if (!box || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest('button')) return;
const tr = box.querySelector('.ctrack');
if (!tr) return;
sw = { box, tr, x: e.clientX, y: e.clientY, dx: 0, on: false, base: tr.style.transform, id: box.closest('.pvitem').dataset.pv };
});
document.addEventListener('pointermove', (e) => {
if (!sw) return;
const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
if (!sw.on) {
if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; }
if (Math.abs(dx) < 8) return;
sw.on = true;
this._swipeAt = Date.now();
sw.box.classList.add('swiping');
sw.tr.style.transition = 'none';
}
sw.dx = dx;
sw.tr.style.transform = sw.base + ' translateX(' + dx + 'px)';
});
const endSwipe = () => {
if (!sw) return;
const s0 = sw; sw = null;
if (!s0.on) return;
s0.box.classList.remove('swiping');
s0.tr.style.transition = '';
this._swipeAt = Date.now();
const n = s0.tr.children.length;
const k = 'pv-' + s0.id;
const w = s0.box.clientWidth || 1;
if (Math.abs(s0.dx) > Math.min(60, w * 0.15) && n > 1) {
const cur = this.state.slide[k] || 0;
const nx = ((cur + (s0.dx < 0 ? 1 : -1)) % n + n) % n;
s0.tr.style.transform = s0.base;
this.setState((st) => ({ slide: Object.assign({}, st.slide, { [k]: nx }) }));
} else {
s0.tr.style.transform = s0.base;
}
};
document.addEventListener('pointerup', endSwipe);
document.addEventListener('pointercancel', endSwipe);
let cur = null;
document.addEventListener('pointerdown', (e) => {
const pill = e.target.closest && e.target.closest('.epill[data-go], .einl[data-go]');
if (pill) { go(pill.dataset.go); return; }
const el = e.target.closest && e.target.closest('.estk');
if (!el || e.button !== 0) return;
e.preventDefault();
const par = el.offsetParent.getBoundingClientRect();
const r0 = { l: el.offsetLeft, t: el.offsetTop };
el.style.left = r0.l + 'px'; el.style.top = r0.t + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto';
this._stkZ = (this._stkZ || 1) + 1; el.style.zIndex = this._stkZ;
cur = { el, x: e.clientX, y: e.clientY, l: r0.l, t: r0.t, moved: false, w: par.width, h: par.height };
el.classList.add('drag');
});
document.addEventListener('pointermove', (e) => {
if (!cur) return;
const dx = e.clientX - cur.x, dy = e.clientY - cur.y;
if (Math.abs(dx) + Math.abs(dy) > 4) cur.moved = true;
cur.el.style.left = Math.max(-40, Math.min(cur.w - 40, cur.l + dx)) + 'px';
cur.el.style.top = Math.max(-40, Math.min(cur.h - 40, cur.t + dy)) + 'px';
});
document.addEventListener('pointermove', (e) => {
const tag = document.querySelector('.eproj .eclk');
if (!tag) return;
const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => !n.closest('.eclk'));
const it = hit && hit.closest('.eproj .zitem');
const on = it && it.style.pointerEvents !== 'none';
tag.classList.toggle('on', !!on);
if (on) { const r = tag.parentElement.getBoundingClientRect(); const k = r.width / (tag.parentElement.offsetWidth || r.width); tag.style.left = ((e.clientX - r.left) / k) + 'px'; tag.style.top = ((e.clientY - r.top) / k) + 'px'; }
});
document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) { const t = document.querySelector('.eproj .eclk'); if (t) t.classList.remove('on'); } });
document.addEventListener('pointerup', () => {
if (!cur) return;
const c = cur; cur = null;
c.el.classList.remove('drag');
if (!c.moved && c.el.dataset.go) go(c.el.dataset.go);
});
}
componentDidMount() {
this.initStickers();
this.timer = setInterval(() => this.setState({ now: new Date() }), 15000);
this.loadWeather();
this.wxTimer = setInterval(() => this.loadWeather(), 30 * 60 * 1000);
this.measure();
}
componentDidUpdate() {
if (this.pvScrollTo && this.state.pvOpen) {
const v = document.querySelector('.pview');
const t = v && v.querySelector('[data-pv="' + this.pvScrollTo + '"]');
if (t) { v.scrollTop = t.offsetTop; this.pvScrollTo = null; }
}
if (this.pendingMax) {
const pm = this.pendingMax;
this.pendingMax = null;
const mel = document.querySelector('.win[data-win="' + pm.id + '"]');
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (mel && mel.animate && !reduce) {
const f = pm.from;
const t = { left: mel.offsetLeft, top: mel.offsetTop, w: mel.offsetWidth, h: mel.offsetHeight };
mel.animate([
{ left: f.left + 'px', top: f.top + 'px', width: f.w + 'px', height: f.h + 'px' },
{ left: t.left + 'px', top: t.top + 'px', width: t.w + 'px', height: t.h + 'px' }
], { duration: 420, easing: 'cubic-bezier(.22,.8,.24,1)' });
}
}
if (this.pendingBubble) {
const bid = this.pendingBubble;
this.pendingBubble = null;
this.animateBubble(bid);
}
if (this.pendingGenie) {
const gid = this.pendingGenie;
this.pendingGenie = null;
this.animateGenie(gid, false);
}
if (this.pendingJumps && this.pendingJumps.length) {
const js = this.pendingJumps;
this.pendingJumps = [];
js.forEach((k) => this.animateJump(k));
}
if (this.pendingAnim) {
const id = this.pendingAnim;
this.pendingAnim = null;
this.animateOpen(id);
}
if (this.state.open.contact && !this.state.min.contact && !this.greeted) {
this.greeted = true;
this.rijadSays(this.state.lang === 'en' ? "Hi! I'm Fernanda. Write to me here or use any of the other ways." : '¡Hola! Soy Fernanda. Escríbeme por aquí o usa cualquiera de las otras vías.', 450, 1600);
}
const chatKey = this.state.chat.length + (this.state.typing ? 't' : '');
if (this.lastChat !== chatKey) {
this.lastChat = chatKey;
const log = document.querySelector('.chatlog');
if (log) log.scrollTop = log.scrollHeight;
}
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.dimg video, .himg video, .zimg video').forEach((v) => {
if (!v.muted) v.muted = true;
v.loop = true;
v.playsInline = true;
if (calm) { v.controls = true; return; }
if (v.paused && !v.dataset.tried) { v.dataset.tried = '1'; const pr = v.play(); if (pr && pr.catch) pr.catch(() => { v.controls = true; }); }
});
this.measure();
this.zUpdate();
}
sendMsg() {
const text = this.state.draft.trim();
if (!text) return;
const first = !this.replied;
this.replied = true;
this.setState((s) => ({ chat: s.chat.concat({ from: 'visit', text: text }), draft: '' }));
if (first) {
this.rijadSays(this.state.lang === 'en' ? "This is a mock-up: messages aren't sent anywhere yet. In the meantime, reach me through the other ways." : 'Esto es una maqueta: el mensaje todavía no se envía a ningún sitio. Mientras tanto, escríbeme por las otras vías.', 500, 1500);
}
}
rijadSays(text, delay, typeMs) {
setTimeout(() => {
this.setState({ typing: true });
setTimeout(() => this.setState((s) => ({ typing: false, chat: s.chat.concat({ from: 'rijad', text: text }) })), typeMs);
}, delay);
}
animateBubble(id) {
const el = document.querySelector('.win[data-win="' + id + '"]');
if (!el || !el.animate) return;
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
el.animate([
{ offset: 0, opacity: 0, transform: 'scale(.2)', filter: 'blur(6px)' },
{ offset: 0.5, opacity: 1, transform: 'scale(1.06)', filter: 'blur(0px)' },
{ offset: 0.72, opacity: 1, transform: 'scale(.97)', filter: 'blur(0px)' },
{ offset: 0.88, opacity: 1, transform: 'scale(1.01)', filter: 'blur(0px)' },
{ offset: 1, opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' }
], { duration: 560, easing: 'ease-out' });
}
animateOpen(id) {
const el = document.querySelector('.win[data-win="' + id + '"]');
if (!el || !el.animate) return;
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const icon = document.querySelector('.ico[data-tab="' + (id.indexOf('p-') === 0 ? 'projects' : id) + '"]');
const r = el.getBoundingClientRect();
let dx = 0;
let dy = 0;
if (icon) {
const ir = icon.getBoundingClientRect();
dx = ir.left + ir.width / 2 - r.left;
dy = ir.top + ir.height / 2 - r.top;
}
const rolled = 'inset(-60px -60px calc(100% - 44px) -60px)';
const full = 'inset(-60px -60px -60px -60px)';
el.animate([
{ offset: 0, easing: 'ease-out', transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.05)', clipPath: rolled, opacity: 0 },
{ offset: 0.22, easing: 'ease-in-out', transformOrigin: '0 0', transform: 'translate(' + (dx * 0.45) + 'px,' + (dy * 0.45 - 50) + 'px) scale(.6)', clipPath: rolled, opacity: 1 },
{ offset: 0.45, easing: 'ease-in-out', transformOrigin: '0 0', transform: 'translate(0px,0px) scale(1)', clipPath: rolled, opacity: 1 },
{ offset: 1, transformOrigin: '0 0', transform: 'translate(0px,0px) scale(1)', clipPath: full, opacity: 1 }
], { duration: 1000, easing: 'linear' });
}
measure() {
const hs = {};
let changed = false;
['clock', 'cal', 'notes'].forEach((id) => {
const el = document.querySelector('[data-w="' + id + '"]');
hs[id] = el ? el.offsetHeight : this.state.heights[id];
if (hs[id] !== this.state.heights[id]) changed = true;
});
if (changed) this.setState({ heights: hs });
}
componentWillUnmount() {
clearInterval(this.timer);
clearInterval(this.wxTimer);
clearInterval(this._slideT);
}
loadWeather() {
if (typeof fetch !== 'function') return;
fetch('https://api.open-meteo.com/v1/forecast?latitude=42.115&longitude=-1.786&current=temperature_2m,weather_code,is_day&timezone=Europe%2FMadrid')
.then((r) => (r.ok ? r.json() : null))
.then((d) => {
const c = d && d.current;
if (c && typeof c.temperature_2m === 'number') this.setState({ wx: { t: c.temperature_2m, code: c.weather_code, day: c.is_day } });
})
.catch(() => {});
}
raise(id) {
this.setState((s) => ({ stack: s.stack.filter((k) => k !== id).concat(id) }));
}
show(id, kind) {
if (kind === 'genie') this.pendingGenie = id;
else if (kind === 'bubble') { if (!this.state.open[id] || this.state.min[id]) this.pendingBubble = id; }
else if (!this.state.open[id]) this.pendingAnim = id;
this.setState((s) => ({ open: Object.assign({}, s.open, { [id]: true }), min: Object.assign({}, s.min, { [id]: false }), stack: s.stack.filter((k) => k !== id).concat(id) }));
this.closeMenu();
}
scatterProjects() {
const area = document.querySelector('.area');
const ids = (this.pids || []).slice();
if (!area || !ids.length) { this.show('projects'); return; }
const a = area.getBoundingClientRect();
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = document.querySelector('.ico[data-tab="projects"]');
const w = 480;
const left = 168;
const right = Math.max(left + 1, a.width - w - 16);
const top = 8;
const bottom = Math.max(top + 1, a.height * 0.42);
const cols = 3;
const rows = Math.max(1, Math.ceil(ids.length / cols));
const cells = [];
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([c, r]);
for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
const cw = (right - left) / cols;
const ch = (bottom - top) / rows;
const spots = ids.map((id, i) => ({ x: Math.round(left + cw * (cells[i][0] + Math.random() * 0.85)), y: Math.round(top + ch * (cells[i][1] + Math.random() * 0.85)) }));
if (icon && icon.animate && !calm) {
icon.animate([
{ offset: 0, transform: 'scale(1)' },
{ offset: 0.2, transform: 'scale(1.12, .84)' },
{ offset: 0.45, transform: 'scale(.9, 1.14) translateY(-6px)' },
{ offset: 0.7, transform: 'scale(1.05, .96)' },
{ offset: 1, transform: 'scale(1)' }
], { duration: 560, easing: 'ease-out' });
}
ids.forEach((id, i) => {
setTimeout(() => {
if (!calm) this.pendingJumps = (this.pendingJumps || []).concat(id);
this.setState((s) => ({
open: Object.assign({}, s.open, { [id]: true }),
min: Object.assign({}, s.min, { [id]: false }),
max: Object.assign({}, s.max, { [id]: false }),
pos: Object.assign({}, s.pos, { [id]: spots[i] }),
stack: s.stack.filter((k) => k !== id).concat(id)
}));
}, calm ? 0 : 120 + i * 130);
});
this.closeMenu();
}
animateJump(id) {
const el = document.querySelector('.win[data-win="' + id + '"]');
if (!el || !el.animate) return;
const icon = document.querySelector('.ico[data-tab="projects"]');
const r = el.getBoundingClientRect();
let dx = 0;
let dy = 0;
if (icon) {
const ir = icon.getBoundingClientRect();
dx = ir.left + ir.width / 2 - (r.left + r.width / 2);
dy = ir.top + ir.height * 0.4 - (r.top + r.height / 2);
}
const rot = Math.random() * 18 - 9;
const tf = (x, y, sc, rt) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + sc + ') rotate(' + rt.toFixed(1) + 'deg)';
el.animate([
{ offset: 0, easing: 'ease-out', transform: tf(dx, dy, 0.04, rot * 3), opacity: 0 },
{ offset: 0.14, easing: 'ease-in-out', transform: tf(dx, dy - 70, 0.14, rot * 2), opacity: 1 },
{ offset: 0.58, easing: 'cubic-bezier(.4,0,.7,1)', transform: tf(dx * 0.35, dy * 0.35 - 150, 0.72, rot), opacity: 1 },
{ offset: 0.84, easing: 'ease-out', transform: tf(0, 0, 1.03, -rot * 0.15), opacity: 1 },
{ offset: 1, transform: tf(0, 0, 1, 0), opacity: 1 }
], { duration: 950, easing: 'linear' });
}
dockItems(bar) {
return Array.from(bar.querySelectorAll('.startbtn, .ico, [aria-pressed], .tabw')).filter((el) => !el.closest('.tabw') || el.classList.contains('tabw'));
}
dockMove(e) {
const bar = e.currentTarget;
if (!bar || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
const items = this.dockItems(bar);
if (!bar.dockBase || bar.dockBase.length !== items.length) {
items.forEach((el) => { el.style.scale = ''; el.style.marginTop = ''; el.style.marginBottom = ''; });
bar.dockBase = items.map((el) => el.offsetTop + el.offsetHeight / 2);
}
const br = bar.getBoundingClientRect();
const y = e.clientY - br.top;
items.forEach((el, i) => {
const d = Math.abs(y - bar.dockBase[i]);
const k = Math.max(0, Math.cos(Math.min(d / 120, 1) * Math.PI / 2));
const sc = 1 + 0.6 * k;
el.style.transformOrigin = 'left center';
el.style.scale = sc.toFixed(3);
const m = ((sc - 1) * el.offsetHeight / 2).toFixed(1) + 'px';
el.style.marginTop = m;
el.style.marginBottom = m;
});
}
dockLeave(e) {
const bar = e.currentTarget;
if (!bar) return;
bar.dockBase = null;
this.dockItems(bar).forEach((el) => { el.style.scale = ''; el.style.marginTop = ''; el.style.marginBottom = ''; });
}
zBase(box) {
const sec = box.classList && box.classList.contains('epage') ? box.querySelector('[data-sec="projects"]') : null;
return sec ? sec.offsetTop : 0;
}
pageScroll(box) {
if (!box) return;
this.zScroll(box);
const tg = box.querySelector('.eclk'); if (tg) tg.classList.remove('on');
const a = box.closest('.area');
const g = a && a.querySelector('.gadgets');
if (g) { const o = Math.max(0, 1 - box.scrollTop / (box.clientHeight * 0.3)); g.style.opacity = o.toFixed(3); g.style.pointerEvents = o < 0.3 ? 'none' : ''; }
}
goSec(k) {
if (this.state.pvOpen) this.setState({ pvOpen: false });
const p = document.querySelector('.epage');
const t = p && p.querySelector('[data-sec="' + k + '"]');
if (!p || !t) return;
p.scrollTo({ top: t.offsetTop, behavior: 'smooth' });
}
zUpdate(sc, posOverride) {
const box = sc || document.querySelector('.epage') || document.querySelector('.zscroll');
if (!box) return;
const root = box.classList.contains('epage') ? box.querySelector('[data-sec="projects"]') : box;
if (!root) return;
const items = root.querySelectorAll('.zitem');
const H = box.clientHeight || 1;
const seg = H * 1.2;
const rel = box.scrollTop - this.zBase(box);
const pos = posOverride == null ? (this.zCur == null ? rel : this.zCur) : posOverride;
const sPos = pos / seg;
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (x) => 1 - Math.pow(1 - x, 3);
let cur = 0;
items.forEach((el, i) => {
const d = sPos - i;
let ty = 0;
let sc2 = 1;
let op = 1;
let rx = 0;
let br = 1;
if (d < 0) {
const k = ease(Math.min(1, -d));
ty = 38 * k;
rx = -84 * k;
sc2 = 1;
op = 1 - 0.85 * Math.min(1, -d);
} else {
const k = Math.min(d, 3);
ty = -7 * k;
sc2 = 1 - 0.075 * k;
br = 1 - 0.12 * Math.min(k, 2.5);
op = d > 2 ? Math.max(0, 1 - (d - 2)) : 1;
}
if (calm) { ty = d < 0 ? (d < -0.5 ? 120 : 0) : 0; sc2 = 1; rx = 0; op = d > 0.5 ? 0 : 1; }
el.style.transformOrigin = d < 0 ? '50% 100%' : '50% 50%';
el.style.transform = 'translateY(' + ty.toFixed(2) + '%) rotateX(' + rx.toFixed(2) + 'deg) scale(' + sc2.toFixed(4) + ')';
const capEl = el.querySelector('.zcap');
if (capEl) capEl.style.opacity = Math.max(0, 1 - Math.abs(d) * 2.2).toFixed(3);
el.style.opacity = op.toFixed(3);
el.style.filter = br < 0.999 ? 'brightness(' + br.toFixed(3) + ')' : '';
el.style.zIndex = String(100 - Math.round(d * 10));
el.style.pointerEvents = d > -0.3 && d < 0.5 ? 'auto' : 'none';
el.style.visibility = op <= 0.01 || d <= -0.999 ? 'hidden' : 'visible';
if (d > -0.5) cur = i;
});
const c = root.querySelector('.zcount');
if (c) c.textContent = String(Math.min(items.length, cur + 1)).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
const h = root.querySelector('.zhint');
if (h) h.style.opacity = pos > 20 ? '0' : '1';
}
zScroll(box) {
if (!box) return;
this.zTarget = box.scrollTop - this.zBase(box);
if (this.zCur == null) this.zCur = this.zTarget;
if (this.zRaf) return;
const step = () => {
const diff = this.zTarget - this.zCur;
this.zCur += diff * 0.055;
if (Math.abs(diff) < 0.3) this.zCur = this.zTarget;
this.zUpdate(box, this.zCur);
if (this.zCur !== this.zTarget) this.zRaf = requestAnimationFrame(step);
else this.zRaf = null;
};
this.zRaf = requestAnimationFrame(step);
}
closeMenu() {
if (!this.state.menuOpen || this.state.menuClosing) return;
this.setState({ menuClosing: true });
clearTimeout(this.menuTimer);
this.menuTimer = setTimeout(() => this.setState({ menuOpen: false, menuClosing: false }), 210);
}
openMenu() {
clearTimeout(this.menuTimer);
this.setState({ menuOpen: true, menuClosing: false });
}
openPV(id) {
this.pvScrollTo = id;
this.setState({ pvOpen: true });
}
goNextP(id) {
const o = ['p-roblox', 'p-scratch', 'p-pedidos', 'p-gracija', 'p-unseen', 'p-video'];
const nx = o[(o.indexOf(id) + 1) % o.length];
this._ov = 0;
this.close(id);
this.state.max[nx] = true;
this.setState((s) => ({ max: Object.assign({}, s.max, { [nx]: true }) }));
this.show(nx);
}
close(id) {
this.closeMany([id]);
}
closeMany(ids) {
const tabbed = ids.filter((k) => k.indexOf('p-') === 0 && this.state.open[k]);
this.setState((s) => {
const o = Object.assign({}, s.open);
const c = Object.assign({}, s.closing);
ids.forEach((k) => { o[k] = false; });
tabbed.forEach((k) => { c[k] = true; });
return { open: o, closing: c };
});
if (tabbed.length) {
setTimeout(() => this.setState((s) => {
const c = Object.assign({}, s.closing);
tabbed.forEach((k) => { if (!s.open[k]) delete c[k]; });
return { closing: c };
}), 320);
}
}
colOf(id) {
const c = this.state.cols;
return c.l1.indexOf(id) >= 0 ? 'l1' : c.r2.indexOf(id) >= 0 ? 'r2' : 'r1';
}
place(id, col, idx) {
this.setState((s) => {
const cols = {
l1: s.cols.l1.filter((k) => k !== id),
r2: s.cols.r2.filter((k) => k !== id),
r1: s.cols.r1.filter((k) => k !== id)
};
const i = idx == null || idx > cols[col].length ? cols[col].length : idx;
cols[col].splice(i, 0, id);
return { cols: cols };
});
}
grabW(id, e) {
e.preventDefault();
const area = e.currentTarget.closest('.area');
if (!area) return;
this.setState({ dragging: id, dropCol: this.colOf(id) });
const move = (ev) => {
const ar = area.getBoundingClientRect();
const centers = { l1: ar.left + 260, r2: ar.right - 398, r1: ar.right - 144 };
let col = 'r1';
let best = Infinity;
Object.keys(centers).forEach((k) => {
const d = Math.abs(ev.clientX - centers[k]);
if (d < best) { best = d; col = k; }
});
const cur = this.state.cols[col];
const rest = cur.filter((k) => k !== id);
let idx = 0;
rest.forEach((k, n) => {
const el = area.querySelector('[data-w="' + k + '"]');
if (!el) return;
const r = el.getBoundingClientRect();
if (!r.height || ev.clientY > r.top + r.height / 2) idx = n + 1;
});
const next = rest.slice();
next.splice(idx, 0, id);
if (next.join() !== cur.join()) this.place(id, col, idx);
if (this.state.dropCol !== col) this.setState({ dropCol: col });
};
const up = () => {
window.removeEventListener('pointermove', move);
window.removeEventListener('pointerup', up);
this.setState({ dragging: null, dropCol: null });
};
window.addEventListener('pointermove', move);
window.addEventListener('pointerup', up);
}
keyW(id, e) {
const names = ['l1', 'r2', 'r1'];
const col = this.colOf(id);
const list = this.state.cols[col];
const i = list.indexOf(id);
if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); this.place(id, col, i - 1); }
else if (e.key === 'ArrowDown' && i < list.length - 1) { e.preventDefault(); this.place(id, col, i + 1); }
else if (e.key === 'ArrowLeft' && names.indexOf(col) > 0) { e.preventDefault(); this.place(id, names[names.indexOf(col) - 1], null); }
else if (e.key === 'ArrowRight' && names.indexOf(col) < 2) { e.preventDefault(); this.place(id, names[names.indexOf(col) + 1], null); }
}
widget(id) {
const s = this.state;
const col = this.colOf(id);
let top = 20;
const list = s.cols[col];
for (let n = 0; n < list.length && list[n] !== id; n++) {
const h = (list[n] === 'clock' && !s.gadget) || (list[n] === 'notes' && !s.notesOn) ? 0 : s.heights[list[n]];
if (h > 0) top += h + 14;
}
return {
left: col === 'l1' ? '140px' : 'auto',
right: col === 'r1' ? '24px' : col === 'r2' ? '278px' : 'auto',
top: top,
z: s.dragging === id ? 5 : 1,
order: s.cols.l1.concat(s.cols.r2, s.cols.r1).indexOf(id),
outline: s.dragging === id ? '3px solid #161616' : 'none',
grab: (e) => this.grabW(id, e),
key: (e) => this.keyW(id, e)
};
}
carousel(id, imgs, alts, fits, vids) {
const en = this.state.lang === 'en';
const vd = vids || [];
const ft = fits || [];
const n = (imgs && imgs.length) || 3;
const im = imgs || [];
const al = alts || [];
const cur = this.state.slide[id] || 0;
const go = (i) => this.setState((s) => ({ slide: Object.assign({}, s.slide, { [id]: (i + n) % n }) }));
return {
slides: Array.from({ length: n }, (x, i) => i).map((i) => ({
text: '[IMAGEN ' + (i + 1) + ' DE ' + n + ']',
label: al[i] || ((en ? 'Image ' : 'Imagen ') + (i + 1) + (en ? ' of ' : ' de ') + n),
img: im[i] || '',
vid: vd[i] || '',
hasVid: !!vd[i],
hasImg: !!im[i] && !vd[i],
fit: ft[i] || 'cover',
bg: ft[i] === 'contain' ? '#000000' : (ft[i] === 'containall' ? '#ffffff' : 'transparent'),
noImg: !im[i] && !vd[i],
border: (im[i] || vd[i]) ? '0' : '2px dashed #7f9ab3',
op: i === cur ? 1 : 0,
hidden: i === cur ? null : 'true',
cur: i === cur ? 'true' : null,
dotLabel: (vd[i] ? (en ? 'Show video ' : 'Ver vídeo ') : (en ? 'Show image ' : 'Ver imagen ')) + (i + 1),
dotW: i === cur ? 22 : 8,
dotBg: i === cur ? '#161616' : 'rgba(12,39,64,.35)',
go: () => go(i)
})),
trackX: -cur * 100,
prev: () => go(cur - 1),
next: () => go(cur + 1),
swipeStart: (e) => { this.swipeX = e.clientX; },
swipeEnd: (e) => {
if (this.swipeX == null) return;
const dx = e.clientX - this.swipeX;
this.swipeX = null;
if (Math.abs(dx) > 40) go(dx < 0 ? cur + 1 : cur - 1);
}
};
}
menuPos(el) {
const btn = (el && el.getBoundingClientRect ? el : null) || document.querySelector('.startbtn');
const area = (btn && btn.closest('.desk') ? btn.closest('.desk').querySelector('.area') : null) || document.querySelector('.area');
if (!area || !btn) return 12;
const a = area.getBoundingClientRect();
const b = btn.getBoundingClientRect();
const w = Math.min(340, a.width - 24);
const x = b.left + b.width / 2 - a.left - w / 2;
return Math.round(Math.max(12, Math.min(a.width - w - 12, x)));
}
minimize(id, kind) {
const done = () => this.setState((s) => ({ min: Object.assign({}, s.min, { [id]: true }) }));
const ok = kind === 'bubble' ? this.animateBubbleOut(id, done) : this.animateGenie(id, true, done);
if (!ok) done();
}
animateBubbleOut(id, done) {
const el = document.querySelector('.win[data-win="' + id + '"]');
if (!el || !el.animate) return false;
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
if (this.genieBusy === id) return true;
this.genieBusy = id;
const anim = el.animate([
{ offset: 0, opacity: 1, transform: 'scale(1)', filter: 'blur(0px)' },
{ offset: 0.3, opacity: 1, transform: 'scale(1.04)', filter: 'blur(0px)' },
{ offset: 1, opacity: 0, transform: 'scale(.2)', filter: 'blur(6px)' }
], { duration: 340, easing: 'ease-in', fill: 'forwards' });
anim.onfinish = () => {
this.genieBusy = null;
if (done) done();
setTimeout(() => { try { anim.cancel(); } catch (err) {} }, 60);
};
return true;
}
animateGenie(id, out, done) {
const el = document.querySelector('.win[data-win="' + id + '"]');
if (!el || !el.animate) return false;
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
if (out && this.genieBusy === id) return true;
const r = el.getBoundingClientRect();
const tab = document.querySelector('[data-tab="' + id + '"]');
let tabC = r.left + r.width / 2;
let tabW = 80;
let oy = r.height + 200;
if (tab) {
const t = tab.getBoundingClientRect();
tabC = t.left + t.width / 2;
tabW = t.width;
oy = t.top - r.top;
}
const hw = Math.max(2, Math.min(20, (tabW / r.width) * 50));
const cPct = Math.max(hw, Math.min(100 - hw, ((tabC - r.left) / r.width) * 100));
const tl = cPct - hw;
const tr = cPct + hw;
const shiftX = tabC - (r.left + (cPct / 100) * r.width);
const N = 16;
const ss = (e0, e1, x) => { const u = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return u * u * (3 - 2 * u); };
const poly = (a, b, k) => {
const L = [];
const R = [];
for (let i = 0; i <= N; i++) {
const v = i / N;
const w = Math.pow(v, k);
const sm = w * w * (3 - 2 * w);
const n = b + (a - b) * sm;
L.push((n * tl).toFixed(2) + '% ' + (v * 100).toFixed(2) + '%');
R.unshift((100 - n * (100 - tr)).toFixed(2) + '% ' + (v * 100).toFixed(2) + '%');
}
return 'polygon(' + L.concat(R).join(', ') + ')';
};
const steps = [];
const M = 28;
for (let j = 0; j <= M; j++) {
const p = j / M;
steps.push({
o: p,
a: ss(0, 0.5, p),
b: ss(0.3, 1, p),
k: 2.4 - 1.9 * ss(0.1, 0.9, p),
sy: 1 - 0.985 * Math.pow(ss(0.18, 1, p), 1.3),
dx: shiftX * ss(0.05, 0.8, p),
op: 1 - 0.75 * ss(0.8, 1, p)
});
}
const origin = '50% ' + oy + 'px';
const mk = (st, o) => ({ offset: o, easing: 'linear', transformOrigin: origin, transform: 'translateX(' + st.dx.toFixed(1) + 'px) scale(1,' + st.sy.toFixed(4) + ')', clipPath: poly(st.a, st.b, st.k), opacity: st.op });
if (out) {
this.genieBusy = id;
const anim = el.animate(steps.map((st) => mk(st, st.o)), { duration: 720, fill: 'forwards' });
anim.onfinish = () => {
this.genieBusy = null;
if (done) done();
setTimeout(() => { try { anim.cancel(); } catch (err) {} }, 60);
};
} else {
el.animate(steps.slice().reverse().map((st) => mk(st, 1 - st.o)), { duration: 720 });
}
return true;
}
toggleMax(id) {
const wel = document.querySelector('.win[data-win="' + id + '"]');
if (wel) this.pendingMax = { id: id, from: { left: wel.offsetLeft, top: wel.offsetTop, w: wel.offsetWidth, h: wel.offsetHeight } };
this.setState((s) => ({ max: Object.assign({}, s.max, { [id]: !s.max[id] }), stack: s.stack.filter((k) => k !== id).concat(id) }));
}
resize(id, e) {
e.preventDefault();
e.stopPropagation();
const box = e.currentTarget.parentElement.getBoundingClientRect();
const sx = e.clientX;
const sy = e.clientY;
this.raise(id);
const move = (ev) => {
const w = Math.max(300, Math.round(box.width + ev.clientX - sx));
const h = Math.max(180, Math.round(box.height + ev.clientY - sy));
this.setState((s) => ({ size: Object.assign({}, s.size, { [id]: { w: w, h: h } }) }));
};
const up = () => {
window.removeEventListener('pointermove', move);
window.removeEventListener('pointerup', up);
};
window.addEventListener('pointermove', move);
window.addEventListener('pointerup', up);
}
drag(id, e) {
if (this.state.max[id]) return;
if (e.target.closest && e.target.closest('button')) return;
const p = this.state.pos[id];
const sx = e.clientX;
const sy = e.clientY;
const move = (ev) => {
const x = Math.max(0, p.x + ev.clientX - sx);
const y = Math.max(0, p.y + ev.clientY - sy);
this.setState((s) => ({ pos: Object.assign({}, s.pos, { [id]: { x: x, y: y } }) }));
};
const up = () => {
window.removeEventListener('pointermove', move);
window.removeEventListener('pointerup', up);
};
window.addEventListener('pointermove', move);
window.addEventListener('pointerup', up);
}
win(id) {
const s = this.state;
const top = s.stack[s.stack.length - 1] === id;
return {
open: s.open[id] && !s.min[id],
x: s.max[id] ? 0 : s.pos[id].x,
y: s.max[id] ? 0 : s.pos[id].y,
w: s.max[id] ? '100%' : s.size[id].w + 'px',
h: s.max[id] ? '100%' : (s.size[id].h ? s.size[id].h + 'px' : 'auto'),
rzDisplay: s.max[id] ? 'none' : 'block',
bodyCls: s.max[id] ? 'dmax' : '',
minimize: () => this.minimize(id, 'bubble'),
menuShow: () => this.show(id, 'bubble'),
toggleMax: () => this.toggleMax(id),
resize: (e) => this.resize(id, e),
z: 10 + s.stack.indexOf(id),
taskBg: s.open[id] ? (s.min[id] ? 'rgba(255,255,255,.1)' : top ? 'rgba(255,255,255,.34)' : 'rgba(255,255,255,.18)') : 'rgba(255,255,255,.04)',
show: () => this.show(id),
close: () => this.close(id),
focus: () => this.raise(id),
toggle: () => (!s.open[id] || s.min[id] ? this.show(id, 'genie') : top ? this.minimize(id) : this.raise(id)),
drag: (e) => this.drag(id, e)
};
}
renderVals() {
const en = this.state.lang === 'en';
const loc = en ? 'en-GB' : 'es-ES';
const L = en ? {"hello": "Hi, I'm Fernanda", "role": "but everyone calls me Fer, it's shorter.", "intro": "I'm a fourth-year Graphic Design student at the Escuela de Arte y Superior de Diseño de Corella. I'm drawn to hands-on, multidisciplinary work: rather than sticking to one field, I enjoy moving from visual identity to packaging, illustration, layout, photography, UX/UI design and motion graphics.\n\nI believe getting to know the world opens doors and broadens the way you look at things, and that ends up showing in every project. For me, teamwork and communication are essential: listening, sharing ideas and reaching a common solution together that is strong and solid.\n\nIf you have a project in mind or would like to know more about my work, I'd be glad to talk.", "htmlcss": "HTML & CSS", "seeProjects": "See projects", "getInTouch": "Get in touch", "tagBrandPack": "Branding & packaging", "tagLayoutIllu": "Layout & illustration", "tagPhotoLayout": "Photography & layout", "tagLayoutBrand": "Layout & branding", "tagWeb": "Web design", "beerTitle": "Beer catalogue", "dSap": "Brand refresh and packaging design.", "dKuk": "Brand and products for a graphic design workflow, made as a team.", "dBeer": "Product photography and layout for a printed catalogue.", "dCum": "Opening animations for the speakers at Cumbres, the EASDi design event.", "dGra": "Layout and branding for a magazine for contemporary women.", "dUns": "Travel website and mobile app for posting and editing photos and videos.", "otherWays": "Other ways", "phone": "Phone", "yourMsg": "Your message", "send": "Send", "menuRole": "4th-year Graphic Design · Corella", "mAbout": "Who I am and what I study", "mProjects": "Branding, editorial, web and motion", "mContact": "Email, GitHub and Instagram", "clock": "Clock", "closeAll": "Close all windows", "rightNow": "Right now", "notepad": "Notepad", "menu": "Menu", "about": "About me", "projects": "Projects", "contact": "Contact", "chatLog": "Conversation", "typing": "Fernanda is typing", "msgPh": "Type and press Enter…", "projImgs": "Project images", "prevImg": "Previous image", "nextImg": "Next image", "moveClock": "Move the clock: drag it or use the up and down arrows", "moveCal": "Move the calendar: drag it or use the up and down arrows", "moveNotes": "Move the notepad: drag it or use the up and down arrows", "calendar": "Calendar", "prevMonth": "Previous month", "nextMonth": "Next month", "notesPh": "Write here…", "photoAlt": "Portrait of Fernanda smiling, wearing a black T-shirt, against a light grey background", "minimize": "Minimise", "maximize": "Maximise or restore", "close": "Close", "viewProject": "View project:", "langCode": "ES", "langLabel": "Switch language to Spanish", "langTip": "Español", "langAttr": "es"} : {"hello": "Hola, soy Fernanda", "role": "pero todos me llaman Fer, es más corto.", "intro": "Soy estudiante de 4.º de Diseño Gráfico en la Escuela de Arte y Superior de Diseño de Corella. Me atrae lo manual y lo multidisciplinar: más que quedarme con una sola disciplina, disfruto pasando de la identidad visual al packaging, la ilustración, la maquetación, la fotografía, el diseño UX/UI o el motion graphics.\n\nCreo que conocer mundo abre puertas y enriquece la forma de mirar, y eso acaba notándose en cada proyecto. Para mí, el trabajo en equipo y la comunicación son fundamentales: escuchar, compartir ideas y llegar juntos a una solución común, fuerte y sólida.\n\nSi tienes un proyecto en mente o quieres conocer más de mi trabajo, estaré encantada de comunicarme\u00a0contigo.", "htmlcss": "HTML y CSS", "seeProjects": "Ver proyectos", "getInTouch": "Contactar", "tagBrandPack": "Branding y packaging", "tagLayoutIllu": "Maquetación e ilustración", "tagPhotoLayout": "Fotografía y maquetación", "tagLayoutBrand": "Maquetación y branding", "tagWeb": "Diseño web", "beerTitle": "Catálogo de cervezas", "dSap": "Rebranding de marca y desarrollo de packaging.", "dKuk": "Marca y productos para un flujo de trabajo de diseño gráfico, creados en equipo.", "dBeer": "Fotografía de producto y maquetación de un catálogo impreso.", "dCum": "Animaciones de apertura para los ponentes de Cumbres, el evento de diseño de la EASDi.", "dGra": "Maquetación y marca para una revista dedicada a la mujer contemporánea.", "dUns": "Web y app móvil de viajes para publicar y editar fotos y vídeos.", "otherWays": "Otras vías", "phone": "Teléfono", "yourMsg": "Tu mensaje", "send": "Enviar", "menuRole": "4.º de Diseño Gráfico · Corella", "mAbout": "Quién soy y qué estudio", "mProjects": "Branding, editorial, web y motion", "mContact": "Email, GitHub e Instagram", "clock": "Reloj", "closeAll": "Cerrar todas las ventanas", "rightNow": "Ahora mismo", "notepad": "Bloc de notas", "menu": "Menú", "about": "Sobre mí", "projects": "Proyectos", "contact": "Contacto", "chatLog": "Conversación", "typing": "Fernanda está escribiendo", "msgPh": "Escribe y pulsa Enter…", "projImgs": "Imágenes del proyecto", "prevImg": "Imagen anterior", "nextImg": "Imagen siguiente", "moveClock": "Mover el reloj: arrastra o usa las flechas arriba y abajo", "moveCal": "Mover el calendario: arrastra o usa las flechas arriba y abajo", "moveNotes": "Mover el bloc de notas: arrastra o usa las flechas arriba y abajo", "calendar": "Calendario", "prevMonth": "Mes anterior", "nextMonth": "Mes siguiente", "notesPh": "Escribe aquí…", "photoAlt": "Retrato de Fernanda sonriendo, con camiseta negra, sobre fondo gris claro", "minimize": "Minimizar", "maximize": "Maximizar o restaurar", "close": "Cerrar", "viewProject": "Ver proyecto:", "langCode": "EN", "langLabel": "Cambiar el idioma a inglés", "langTip": "English", "langAttr": "en"};
try { document.documentElement.lang = en ? 'en' : 'es'; } catch (err) {}
const now = this.state.now;
const accentColor = this.props.accent ?? '#161616';
const hx = /^#?([0-9a-f]{6})$/i.exec(accentColor);
const rgb = hx ? [parseInt(hx[1].slice(0, 2), 16), parseInt(hx[1].slice(2, 4), 16), parseInt(hx[1].slice(4, 6), 16)].join(',') : '11,99,184';
const menuBg = 'linear-gradient(180deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.12) 48%, rgba(255,255,255,0) 52%), linear-gradient(180deg, rgba(' + rgb + ',.55), rgba(' + rgb + ',.88))';
const calOff = this.state.calOff;
const base = new Date(now.getFullYear(), now.getMonth() + calOff, 1);
const lead = (base.getDay() + 6) % 7;
const daysInMonth = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
const P = [
{ id: 'roblox', short: 'Sapunica Studio', tag: 'Branding y packaging', title: 'Sapunica Studio', tool: 'Illustrator y Photoshop', tagColor: '#a8262b', imgs: ['/media/4f03706ede.jpg', '/media/51d25bdf29.jpg', '/media/a779f8d5c9.jpg'], alts: ['Dos cajas de cartón kraft con el patrón rojo de Sapunica Studio y su etiqueta con el logotipo', 'Caja de regalo de Sapunica Studio junto a una pastilla de jabón Golden Whisper', 'Tres pastillas de jabón de Sapunica Studio: Golden Whisper, Cristal Forest y Ash & Blush'], detail: 'Durante mi Erasmus en Sarajevo, en la asignatura de Comunicación Visual, se nos encargó realizar el rebranding de marca y de packaging de una tienda que se encontrase en la ciudad. La propuesta venía enlazada con el propósito de entablar conversación con un posible cliente real, con el fin de llevar a cabo un producto completo que el usuario pudiese aprovechar y, a su vez, que el estudiante diese a conocer su profesión.\n\nUn estudio del terreno permitió conocer los fallos y aciertos durante el desarrollo del proyecto, y se buscó la forma de reflejar lo que el usuario quería transmitir en su tienda y en los productos que vendía, ya que el diseño anterior no encajaba con el mensaje del producto.\n\nUna propuesta sutil y limpia que encaja con los valores de la marca y del producto: un diseño que envuelve el concepto de la marca y facilita a otros usuarios reconocer a simple vista las propiedades del producto, acompañado por la presencia de la marca en todo momento.' },
{ id: 'scratch', short: 'Kukara Studio', tag: 'Maquetación e ilustración', title: 'Kukara Studio', tool: '', tagColor: '#c2185b', imgs: ['/media/303a0887c4.jpg', '/media/73a8a53fcd.jpg', '/media/2f6ab8fdff.jpg'], alts: ['Conjunto de piezas de Kukara Studio: casetes Diseño Gráfico, pósteres infográficos, librillos y stickers', 'Librillo abierto de Kukara Studio junto a una hoja de stickers y un casete con el librillo dentro', 'Casetes rosas apilados con el título Flujo de trabajo del Diseño Gráfico en el lomo'], detail: 'En la asignatura de Cultura del Diseño se nos permitió formar equipos de trabajo en los que a cada uno se nos asignó un rol, para funcionar como un estudio de diseño y desarrollar un producto físico que consistía en realizar un flujo de trabajo para estudiantes de diseño gráfico.\n\nSe desarrolló la marca del proyecto y se diseñaron una serie de productos pensados para envolver al usuario en la experiencia: un packaging en formato casete, teniendo en cuenta el público objetivo y su estilo de vida; un póster infográfico con los pasos del flujo de trabajo; stickers, y un librillo con la información detallada del flujo de trabajo. En todos ellos se aplicó la ilustración como medio visual para facilitar la comunicación de cada apartado.' },
{ id: 'pedidos', short: 'Catálogo de cervezas', tag: 'Fotografía y maquetación', title: 'Catálogo de cervezas', tool: '', tagColor: '#8a4f06', imgs: ['/media/1f1ca0034c.jpg', '/media/f629c18ee7.jpg', '/media/d4dcce658a.jpg'], fits: ['cover', 'cover', 'contain'], alts: ['Portada del catálogo Beers, con el título en letras amarillas con burbujas', 'Doble página del catálogo con una botella de Sarajevsko y un primer plano de dos botellas con gotas', 'Cuadrícula con todas las páginas del catálogo: botellas fotografiadas enteras y en detalle'], detail: 'En la asignatura de Fotografía se nos encargó realizar un catálogo de producto en el que, mediante la fotografía, la edición y la maquetación, realizamos un libro impreso de 8 objetos diferentes. En este caso se fotografiaron 8 botellas de cerveza de la ciudad de Sarajevo, ya que es un producto bastante arraigado a sus costumbres e historia.\n\nEn el set de fotografía se realizaron diferentes composiciones fotográficas para poder obtener detalles precisos de las botellas.\n\nPosteriormente se trataron y editaron las imágenes para componerlas en una maqueta y poder enviar el producto final a imprenta.' },
{ id: 'video', short: 'Cumbres Inclusivas', tag: 'Motion graphics', title: 'Cumbres Inclusivas', tool: '', tagColor: '#1f7a0f', vids: ['/media/1bffafab8a.mp4', '/media/ad3c789721.mp4', '/media/e68f7f9c4a.mp4'], imgs: ['/media/9b64508aaa.jpg', '/media/031c522de1.jpg', '/media/8b3a8498e4.jpg'], fits: ['contain', 'contain', 'contain'], alts: ['Animación de apertura de Alex Dobaño: ondas verde flúor sobre negro, el rótulo Ahora y su foto como ponente', 'Animación de apertura de Patricia Romanov: ondas rosas, el rombo de Cumbres y su foto como ponente', 'Animación de apertura de Anna Devís y Daniel Rueda: ondas naranjas, el rombo de Cumbres y su foto como ponentes'], detail: 'Cumbres es un evento de diseño gráfico que se celebra todos los años en la EASDi de Corella y que organizan los estudiantes de 3.º de Enseñanzas Superiores de Diseño Gráfico. En esta edición se me dio la oportunidad de participar y colaborar con las animaciones de apertura de cada ponente del evento.\n\nSe realizaron varias reuniones con los estudiantes de 3.º para establecer una estética común a todo el proyecto y, a continuación, se desarrolló una serie de gráficos visuales que se proyectaron antes de cada ponencia para dar paso a la charla.' },
{ id: 'gracija', short: 'Magazine Gracija', tag: 'Maquetación y branding', title: 'Magazine Gracija', tool: '', tagColor: '#c8102e', imgs: ['/media/ac454a92dc.jpg', '/media/febffa192f.jpg', '/media/00632eabf4.jpg'], fits: ['cover', 'contain', 'containall'], alts: ['Portada de la revista Gracija apoyada en un sillón de terciopelo', 'Portada de Gracija junto a una doble página interior con la entrevista Manje priče, više rada', 'Objetos de marca de Gracija: libreta, paraguas, chapas y bolsa de tela con el patrón rojo'], detail: 'Propuesta de maquetación y marca para una revista dedicada a la mujer contemporánea. El proyecto, propuesto por la propia marca, buscaba atraer la atención de un público más joven con el fin de extender la voz y el legado de la marca a las nuevas generaciones.\n\nSe concretaron varias reuniones con el cliente para entender sus necesidades y facilitar el desarrollo del proyecto, cuyo resultado ofrece una propuesta diferente a lo que estaban acostumbrados a ver: una marca reconocible y memorable que funciona y encaja con aquellos valores que la marca quería transmitir.\n\nEl diseño de una maquetación que juega con los colores y elementos de la marca para envolver al usuario en el mundo Gracija.' },
{ id: 'unseen', short: 'UNSEEN', tag: 'Diseño web', title: 'UNSEEN', tool: '', tagColor: '#c2410c', imgs: ['/media/4314fe7601.jpg', '/media/23100365be.jpg'], fits: ['cover', 'cover'], alts: ['Móvil con el icono de la app UNSEEN en la pantalla de inicio', 'Tableta, portátil y móvil mostrando las pantallas de inicio de sesión, la guía de Kioto y la bienvenida de UNSEEN'], detail: 'Un proyecto de clase desarrollado por dos compañeras y yo, en el que se nos encargó desarrollar la web y la app móvil de una red social dedicada a subir y editar fotos y vídeos de viajes.\n\nEn el proyecto se diseñaron la marca de la web app, la estética, el UX y UI de la web y de la app móvil, y un prototipo para comprobar la funcionalidad de la web.\n\nEl concepto de la web app está relacionado con aquellos lugares nunca antes vistos, de ahí el nombre de la marca, “UNSEEN”: se promocionan a los usuarios lugares increíbles y poco visitados para motivarlos a viajar y publicar contenido de esos lugares en la web.' }
];
this.pids = P.map((p) => 'p-' + p.id);
if (en) { const EN_P = {"roblox": {"tag": "Branding & packaging", "alts": ["Two kraft cardboard boxes with the red Sapunica Studio pattern and its logo label", "Sapunica Studio gift box next to a Golden Whisper soap bar", "Three Sapunica Studio soap bars: Golden Whisper, Cristal Forest and Ash & Blush"], "detail": "During my Erasmus in Sarajevo, in the Visual Communication course, we were asked to rebrand and redesign the packaging of a shop in the city. The brief was tied to starting a conversation with a potential real client, so as to deliver a complete product the client could actually use while the student made their profession known.\n\nStudying the setting showed what worked and what didn't as the project developed, and we looked for ways to reflect what the client wanted their shop to convey.\n\nA subtle, clean proposal that fits the values of the brand and the product: a design that wraps up the brand concept and helps other customers recognise the product's qualities at a glance, with the brand present at all times."}, "scratch": {"tag": "Layout & illustration", "alts": ["Set of Kukara Studio pieces: Graphic Design cassettes, infographic posters, booklets and stickers", "Open Kukara Studio booklet next to a sticker sheet and a cassette with the booklet inside", "Stacked pink cassettes with the title Graphic Design Workflow on the spine"], "detail": "In the Design Culture course we formed teams in which each of us was given a role, working as a design studio to develop a physical product: a workflow for graphic design students.\n\nWe kept in regular contact with the “client” to understand the needs and gaps of the idea, and solved each of them as a team.\n\nWe developed the project's brand and designed a series of products to immerse the user in the experience: packaging in cassette format, with the target audience and their lifestyle in mind; an infographic poster with the steps of the workflow; stickers; and a booklet with the workflow in detail."}, "pedidos": {"tag": "Photography & layout", "title": "Beer catalogue", "short": "Beer catalogue", "alts": ["Cover of the Beers catalogue, with the title in yellow bubbly letters", "Catalogue spread with a bottle of Sarajevsko and a close-up of two bottles with droplets", "Grid with every page of the catalogue: bottles photographed whole and in detail"], "detail": "In the Photography course we were asked to make a product catalogue: through photography, editing and layout we produced a printed book of 8 different objects. In this case we photographed 8 beer bottles from Sarajevo, a product deeply rooted in the city's customs and history.\n\nOn set, we created different photographic compositions to capture precise details of the bottles.\n\nThe images were then retouched and edited, laid out in a dummy and the final product was sent to print."}, "video": {"tag": "Motion graphics", "alts": ["Opening animation for Alex Dobaño: neon green waves on black, the word Ahora and his photo as a speaker", "Opening animation for Patricia Romanov: pink waves, the Cumbres diamond and her photo as a speaker", "Opening animation for Anna Devís and Daniel Rueda: orange waves, the Cumbres diamond and their photo as speakers"], "detail": "Cumbres is a graphic design event held every year at the EASDi in Corella and organised by third-year Graphic Design students. This year I had the chance to take part and contribute the opening animations for each of the event's speakers.\n\nWe held several meetings with the third-year students to agree on a shared look for the whole project, and then I developed a series of motion graphics that were projected before each talk to introduce it."}, "gracija": {"tag": "Layout & branding", "alts": ["Gracija magazine cover resting on a velvet armchair", "Gracija cover next to an inside spread with the interview Manje priče, više rada", "Gracija branded items: notebook, umbrella, badges and tote bag with the red pattern"], "detail": "A layout and branding proposal for a magazine devoted to contemporary women. The project, commissioned by the brand itself, aimed to attract a younger audience so as to carry the brand's voice and legacy to new generations.\n\nSeveral meetings with the client helped us understand their needs and move the project forward. The result is a different proposal from what they were used to: a recognisable, memorable brand that works and fits the values the brand wanted to convey.\n\nA layout that plays with the brand's colours and elements to draw the reader into the world of Gracija."}, "unseen": {"tag": "Web design", "alts": ["Phone with the UNSEEN app icon on the home screen", "Tablet, laptop and phone showing the UNSEEN login, Kyoto guide and welcome screens"], "detail": "A class project developed by two classmates and me, in which we were asked to design the website and mobile app of a social network for uploading and editing travel photos and videos.\n\nWe designed the web app's brand, its look, the UX and UI of the website and the mobile app, and a prototype to test how the website works.\n\nThe concept is about places never seen before, hence the brand name, “UNSEEN”: it shows users amazing, little-visited places to encourage them to travel and post content about them on the site."}}; P.forEach((p, i) => { if (EN_P[p.id]) P[i] = Object.assign({}, p, EN_P[p.id]); }); }
const openP = {};
P.forEach((p) => { openP[p.id] = () => this.openPV(p.id); });
const PVO = ['roblox', 'scratch', 'pedidos', 'gracija', 'unseen', 'video'];
const cells = [];
for (let i = 0; i < lead; i++) cells.push({ d: '', cls: '', fw: 400, bg: 'transparent', fg: '#0c2740' });
for (let d = 1; d <= daysInMonth; d++) {
const today = calOff === 0 && d === now.getDate();
const bday = base.getMonth() === 8 && d === 30;
cells.push({ d: d, cls: bday ? 'bday' : '', fw: today || bday ? 700 : 400, bg: bday ? '#f6a6c1' : today ? accentColor : 'transparent', fg: bday ? '#161616' : today ? '#ffffff' : '#0c2740' });
}
return {
cal: {
title: (() => { const t = base.toLocaleDateString(loc, { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); })(),
heads: (en ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'X', 'J', 'V', 'S', 'D']).map((l) => ({ l: l })),
cells: cells,
isBday: base.getMonth() === 8,
prev: () => this.setState((s) => ({ calOff: s.calOff - 1 })),
next: () => this.setState((s) => ({ calOff: s.calOff + 1 }))
},
w: { clock: this.widget('clock'), cal: this.widget('cal'), notes: this.widget('notes') },
clockDisplay: this.state.gadget ? 'flex' : 'none',
remeasure: () => this.measure(),
menuBg: menuBg,
menuOff: (() => { const n = 5 + P.filter((p) => this.state.open['p-' + p.id]).length; return Math.round(23 - (n * 46 + (n - 1) * 10) / 2); })(),
notesOn: this.state.notesOn,
notesBg: this.state.notesOn ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.06)',
toggleNotes: () => this.setState((s) => ({ notesOn: !s.notesOn })),
openP: openP,
L: L,
dockMove: (e) => this.dockMove(e),
zScroll: (e) => this.zScroll(e.currentTarget),
pageScroll: (e) => this.pageScroll(e.currentTarget),
goSec: { home: () => this.goSec('home'), projects: () => this.goSec('projects'), about: () => this.goSec('about'), contact: () => this.goSec('contact'), files: () => this.goSec('files') },
dockLeave: (e) => this.dockLeave(e),
toggleLang: () => { const nl = en ? 'es' : 'en'; try { window.localStorage.setItem('aero-lang', nl); } catch (err) {} this.setState({ lang: nl }); },
scatter: () => this.scatterProjects(),
T: en ? { h1: 'I design ', h2: ', therefore I am: I came into this world to solve ', h3: ', innovate ', h4: ' and express ', h5: ' the ideas others want to project ', h6: '.', proj: 'Projects', about: 'About me', files: 'Files', click: 'Click me', close: 'Close', backTop: 'Back to projects ↑', langLabel: 'EN', langAria: 'Cambiar a español', home: 'Home' } : { h1: 'Diseño ', h2: ', luego existo: vine a este mundo para resolver ', h3: ', innovar ', h4: ' y expresar ', h5: ' las ideas que otros quieren proyectar ', h6: '.', proj: 'Proyectos', about: 'Sobre mí', files: 'Archivos', click: 'Clícame', close: 'Cerrar', backTop: 'Volver a proyectos ↑', langLabel: 'ES', langAria: 'Switch to English', home: 'Inicio' },
pv: { open: !!this.state.pvOpen, close: () => this.setState({ pvOpen: false }), items: PVO.map((id, i) => { const p = P.find((x) => x.id === id); return Object.assign({}, p, { pid: id, num: String(i + 1).padStart(2, '0') + ' / 06', tagColor: p.tagColor || '#161616' }, this.carousel('pv-' + id, p.imgs, p.alts, p.fits, p.vids)); }) },
details: P.filter((p) => this.state.open['p-' + p.id] && !this.state.min['p-' + p.id]).map((p) => Object.assign({}, p, this.win('p-' + p.id), {
id: 'p-' + p.id,
tagColor: p.tagColor || '#0b5cab',
minLabel: L.minimize + ' ' + p.title,
maxLabel: L.maximize + ' ' + p.title,
closeLabel: L.close + ' ' + p.title,
nextTitle: (() => { const o = ['roblox', 'scratch', 'pedidos', 'gracija', 'unseen', 'video']; const nx = o[(o.indexOf(p.id) + 1) % o.length]; const q = P.find((x) => x.id === nx); return q ? q.title : ''; })(),
goNext: () => this.goNextP('p-' + p.id)
}, this.carousel('p-' + p.id, p.imgs, p.alts, p.fits, p.vids))),
tabs: P.map((p) => {
const w = this.win('p-' + p.id);
const k = 'p-' + p.id;
const cls = this.state.open[k] ? 'tabin' : (this.state.closing[k] ? 'tabout' : 'tabhide');
const icm = { roblox: 'soap', scratch: 'tape', pedidos: 'bottle', video: 'peaks', gracija: 'mag', unseen: 'eye' };
const ick = icm[p.id] || 'doc';
const ic = { soap: false, tape: false, bottle: false, peaks: false, mag: false, eye: false, doc: false };
ic[ick] = true;
return { cls: cls, id: k, short: p.short, ic: ic, taskBg: w.taskBg, toggle: w.toggle, close: w.close, closeLabel: L.close + ' ' + p.title };
}),
chat: this.state.chat.map((m) => {
const mine = m.from === 'visit';
return {
text: m.text,
rijad: !mine,
side: mine ? 'flex-end' : 'flex-start',
bg: mine ? accentColor : '#ffffff',
fg: mine ? '#ffffff' : '#0c2740',
border: mine ? 'rgba(0,0,0,.2)' : '#c4d6e6'
};
}),
draft: this.state.draft,
typing: this.state.typing,
setDraft: (e) => this.setState({ draft: e.target.value }),
draftKey: (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.sendMsg(); } },
send: () => this.sendMsg(),
dz: {
on: !!this.state.dragging,
l1: this.state.dropCol === 'l1' ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.1)',
r2: this.state.dropCol === 'r2' ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.1)',
r1: this.state.dropCol === 'r1' ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.1)'
},
note: this.state.note,
setNote: (e) => {
const v = e.target.value;
this.setState({ note: v });
try { window.localStorage.setItem('aero-notas', v); } catch (err) {}
},
accent: this.props.accent ?? '#161616',
about: this.win('about'),
projects: this.win('projects'),
contact: this.win('contact'),
menuOpen: this.state.menuOpen,
toggleMenu: () => {
if (this.state.menuOpen && !this.state.menuClosing) this.closeMenu();
else this.openMenu();
},
menuAnim: this.state.menuClosing ? 'menuout' : 'menuin',
menuBtnKey: (e) => {
if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
e.preventDefault();
this.openMenu();
setTimeout(() => { const b = document.querySelector('.menu button'); if (b) b.focus(); }, 60);
},
menuKey: (e) => {
const items = Array.from(e.currentTarget.querySelectorAll('button'));
const i = items.indexOf(document.activeElement);
if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
else if (e.key === 'Escape') { this.closeMenu(); const b = document.querySelector('.icons .startbtn'); if (b) b.focus(); }
},
subOpen: this.state.subOpen,
subDeg: this.state.subOpen ? 90 : 0,
toggleSub: () => this.setState((s) => ({ subOpen: !s.subOpen })),
subs: P.map((p) => ({ title: p.title, pick: () => this.show('p-' + p.id, 'bubble') })),
gadgetOn: this.state.gadget,
gadgetLabel: this.state.gadget ? (en ? 'Shown on the desktop' : 'Visible en el escritorio') : (en ? 'Hidden' : 'Oculto'),
toggleGadget: () => this.setState((s) => ({ gadget: !s.gadget })),
closeAll: () => {
this.closeMany(Object.keys(this.state.open));
this.closeMenu();
},
wx: (() => {
let w = this.state.wx;
let demo = false;
try { demo = !w && /claude/i.test(window.location.hostname); } catch (err) {}
if (demo) w = { t: 14, code: 2, day: 1 };
if (!w) return { none: true, temp: '–°', text: 'Corella', label: en ? 'Weather in Corella: no data right now' : 'El tiempo en Corella: sin datos ahora mismo' };
const c = w.code;
const kind = c >= 95 ? 'rain' : (c >= 85 ? 'snow' : (c >= 80 ? 'rain' : (c >= 71 ? 'snow' : (c >= 51 ? 'rain' : (c >= 45 ? 'cloud' : (c >= 2 ? 'cloud' : 'sun'))))));
const namesEn = { 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy', 45: 'Fog', 48: 'Fog', 51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle', 56: 'Freezing drizzle', 57: 'Freezing drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain', 71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow', 80: 'Showers', 81: 'Showers', 82: 'Heavy showers', 85: 'Snow showers', 86: 'Snow showers', 95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm' };
const names = { 0: 'Despejado', 1: 'Casi despejado', 2: 'Algo nuboso', 3: 'Nublado', 45: 'Niebla', 48: 'Niebla', 51: 'Llovizna', 53: 'Llovizna', 55: 'Llovizna', 56: 'Llovizna helada', 57: 'Llovizna helada', 61: 'Lluvia débil', 63: 'Lluvia', 65: 'Lluvia fuerte', 66: 'Lluvia helada', 67: 'Lluvia helada', 71: 'Nieve débil', 73: 'Nieve', 75: 'Nieve fuerte', 77: 'Nieve', 80: 'Chubascos', 81: 'Chubascos', 82: 'Chubascos fuertes', 85: 'Chubascos de nieve', 86: 'Chubascos de nieve', 95: 'Tormenta', 96: 'Tormenta', 99: 'Tormenta' };
const text = (en ? namesEn[c] : names[c]) || (en ? 'Current weather' : 'Tiempo actual');
const temp = Math.round(w.t) + '°';
const night = !w.day && kind === 'sun';
return { none: false, temp: temp, text: text, label: demo ? (en ? 'Sample weather in Corella (the live site will show the real one)' : 'Ejemplo del tiempo en Corella (en la web publicada se mostrar\u00e1 el real)') : (en ? 'Weather in Corella: ' : 'El tiempo en Corella: ') + temp + ', ' + text.toLowerCase(), sun: kind === 'sun' && !night, moon: night, cloud: kind === 'cloud', rain: kind === 'rain', snow: kind === 'snow' };
})(),
time: now.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }),
date: now.toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' }),
dateLong: now.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' })
};
}
}

export default App;
