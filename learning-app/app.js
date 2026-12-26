{
/* ---------- Small helpers ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
/* **bold**, *italic*, `code` and links in one-line texts; everything else stays plain text. */
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/(^|[^\w*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
const pad = n => String(n).padStart(2, '0');
const key = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const noon = k => new Date(k + 'T12:00');                       // noon, so clock changes never shift a day
const plus = (k, n) => { const d = noon(k); d.setDate(d.getDate() + n); return key(d); };
const gap = (a, b) => Math.round((noon(b) - noon(a)) / 864e5);
const monday = k => plus(k, -((noon(k).getDay() + 6) % 7));
const day = k => noon(k).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(k.slice(0, 4) !== key().slice(0, 4) && { year: 'numeric' }) });
const span = sec => { const m = Math.round(sec / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };
const total = list => list.reduce((a, b) => a + b, 0);
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const STATES = { todo: 'To do', now: 'In progress', done: 'Done' };

/* ---------- State ---------- */
let D, db = null, ask;                                          // data.json, saved data, Claude
const S = { id: null, tab: 'progress', timer: null, sessions: [], progress: {}, reviews: [], hints: [], ready: false, off: '' };
let R = null, H = { text: '' }, pics = [], lastRoute = '';      // review in progress, hint form, photos

const stop = id => D.projects.find(p => p.id === id);
const place = id => D.projects.findIndex(p => p.id === id);
const state = (p, n) => S.progress[p.id]?.ms?.[n] ?? p.ms[n - 1].s;
const doneCount = p => p.ms.filter((m, i) => state(p, i + 1) === 'done').length;
const share = p => p.ms.length ? doneCount(p) / p.ms.length : 0;
const finished = p => Boolean(p.eval) || share(p) === 1;
const current = () => D.projects.find(p => p.ph > 0 && !finished(p)) ?? D.projects.at(-1);
const openMilestone = p => p.ms.findIndex((m, i) => state(p, i + 1) !== 'done') + 1;
const fixKey = (p, i) => `${p.eval.date}-${i}`;
const openFixes = p => (p.eval?.fixes ?? []).filter((f, i) => !S.progress[p.id]?.fixes?.[fixKey(p, i)]);
const past = () => S.timer ? S.sessions.filter(s => s.id !== `s${S.timer.start}`) : S.sessions;   // without the running one
const logged = id => total(past().filter(s => s.p === id).map(s => s.sec)) + (S.timer?.p === id ? running() : 0);
const running = () => S.timer ? Math.max(0, Math.floor((Date.now() - S.timer.start) / 1000)) : 0;
const since = from => total(past().filter(s => s.day >= from).map(s => s.sec)) + (S.timer && key(new Date(S.timer.start)) >= from ? running() : 0);

/* ---------- Saving: one write at a time per document ---------- */
const lines = new Map();
const write = (path, job) => {
  if (!db) return Promise.reject({ code: 'unavailable' });
  const next = (lines.get(path) ?? Promise.resolve()).catch(() => {}).then(job);
  lines.set(path, next);
  return next;
};
const put = (path, body) => write(path, () => db.doc(path).set(body()));
const drop = path => write(path, () => db.doc(path).delete());
/* Hours: one document per week with one field per session, null once deleted. So 18 months stay at about 80 documents. */
const hours = (s, gone) => { const path = `weeks/${monday(s.day)}`, field = { [s.id]: gone ? null : { p: s.p, day: s.day, start: s.start, sec: s.sec, by: s.by } }; return write(path, async () => { const ref = db.doc(path); return (await ref.get()).exists ? ref.update(field) : ref.set(field); }); };
const notSaved = e => toast(e?.code === 'quota_exceeded' ? 'Not saved: the storage is full. Tell Claude in your next session.' : 'Not saved. Check your connection and try again.');

let toastTimer;
function toast(text, label, action) {
  const box = $('#toast');
  box.replaceChildren(text);
  if (label) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.onclick = () => { box.replaceChildren(); action(); };
    box.append(b);
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.replaceChildren(), label ? 9000 : 5000);
}

/* ---------- Timer and orb ---------- */
let busy = false;
async function toggle() {
  if (!S.ready || busy) return;
  busy = true;
  const t = S.timer;
  try {
    if (!t) {
      S.timer = { p: S.id, start: Date.now() };
      paint();
      await put('timer/now', () => ({ p: S.timer.p, start: S.timer.start }));
    } else {
      const sec = running(), s = { id: `s${t.start}`, p: t.p, day: key(new Date(t.start)), start: t.start, sec, by: 'timer' };
      if (sec >= 60) await hours(s);
      await drop('timer/now');
      S.timer = null;
      if (sec >= 60) S.sessions = [...S.sessions.filter(x => x.id !== s.id), s];
      if (sec < 60) toast('Under a minute, so it isn’t saved.');
      else if (sec > 4 * 3600) toast(`${span(sec)} saved for ${t.p}. Is that right?`, 'Change it', openEntries);
      else toast(`${span(sec)} saved for ${t.p}.`);
    }
  } catch (e) { S.timer = t; notSaved(e); }
  busy = false;
  paint();
}

function clock() {
  const week = since(monday(key())), h = Math.floor(week / 3600);
  const text = `${h}:${pad(Math.floor(week / 60) % 60)}:${pad(week % 60)}`;
  const cells = [...text].map((c, i) => `<i${c === ':' ? ' class="c"' : i > text.length - 3 ? ' class="s"' : ''}>${c}</i>`).join('');
  if ($('#time').innerHTML !== cells) $('#time').innerHTML = cells;
  const note = S.off || (S.ready ? `of ${D.goal} h this week` : 'Loading your hours…');
  if ($('#cap').dataset.t !== note + S.open) {
    $('#cap').dataset.t = note + S.open;
    $('#cap').innerHTML = `${esc(note)} <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${S.open ? 'M2 9.500L7 4.500L12 9.500' : 'M2 4.500L7 9.500L12 4.500'}"/></svg>`;
  }
  const label = `${span(week)} of ${D.goal} hours this week. ${S.open ? 'Hide' : 'Show'} the hours per day`;
  if ($('#clock').getAttribute('aria-label') !== label) $('#clock').setAttribute('aria-label', label);
  const orb = S.timer ? `Pause<small>${esc(S.timer.p)}, ${running() < 60 ? 'just started' : span(running())}</small>` : `Start<small>${esc(S.id)}</small>`;
  if ($('#orbtext').dataset.t !== orb) { $('#orbtext').dataset.t = orb; $('#orbtext').innerHTML = orb; }
  $('#orb').disabled = !S.ready;
  $('#orb').classList.toggle('run', Boolean(S.timer));
}

/* The black circle is the weekly goal, one mark per hour. Areas: middle blob = this week, dark = today, smallest = this session. */
const blob = (cx, cy, r, seed, t, soft) => {
  const n = 10, f = v => v.toFixed(1);
  const P = Array.from({ length: n }, (_, i) => {
    const a = i / n * 2 * Math.PI, k = 1 + soft * (Math.sin(2 * a + t * .6 + seed) + .55 * Math.sin(3 * a - t * .45 + seed * 2));
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k];
  });
  return P.reduce((d, p, i) => {
    const a = P[(i + n - 1) % n], b = P[(i + 1) % n], c = P[(i + 2) % n];
    return `${d}C${f(p[0] + (b[0] - a[0]) / 6)} ${f(p[1] + (b[1] - a[1]) / 6)} ${f(b[0] - (c[0] - p[0]) / 6)} ${f(b[1] - (c[1] - p[1]) / 6)} ${f(b[0])} ${f(b[1])}`;
  }, `M${f(P[0][0])} ${f(P[0][1])}`) + 'Z';
};
let drift = 2, energy = 0, frame = 0, lastFrame = 0;
function drawOrb() {
  const goal = D.goal * 3600, size = (sec, min, max) => Math.min(max, Math.max(min, 100 * Math.sqrt(sec / goal)));
  const sway = (a, b) => 1 + energy * (a * Math.sin(drift * .5 + b));
  const [outer, week, today, session] = document.querySelectorAll('#orb .w'), sum = since(monday(key()));
  const w = size(sum, 52, 99), d = size(since(key()), 34, 92), x = (99 - w) * .12, y = (99 - w) * -.1;   // today always lies inside the week
  outer.setAttribute('d', blob(-3 * sway(1.2, 0), 4, 104 + 3 * energy, .6, drift, .022 + .02 * energy));
  week.setAttribute('d', blob(x * sway(1.4, 1), y * sway(1.4, 2), w, 2.4, drift, .03 + .04 * energy));
  today.setAttribute('d', blob(x + (w - d) * -.62 * sway(.8, 3), y + (w - d) * .5 * sway(.8, 4), d, 4.1, drift, .03 + .04 * energy));
  session.setAttribute('d', energy > .02 ? blob(Math.sin(drift * .37) * 26, -20 + Math.cos(drift * .29) * 16, size(running(), 24, 80) * energy, 5.3, drift, .06) : '');
  $('#orb .arc').style.display = sum ? '' : 'none';
  $('#orb .arc').setAttribute('stroke-dasharray', `${(Math.min(1, sum / goal) * 200 * Math.PI).toFixed(1)} 999`);
}
function drawDial() {
  $('#orb .marks').setAttribute('d', Array.from({ length: D.goal }, (_, i) => {
    const a = i / D.goal * 2 * Math.PI, at = r => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`;
    return `M${at(i ? 102 : 101)}L${at(i ? 107 : 112)}`;
  }).join(''));
}
function animate(now) {
  if (now - lastFrame < 30) { frame = requestAnimationFrame(animate); return; }   // 30 pictures a second are enough for slow water
  const dt = Math.min(.05, (now - lastFrame) / 1000 || 0), goal = S.timer ? 1 : 0;
  lastFrame = now;
  drift += dt * (.5 + energy);
  energy += (goal - energy) * Math.min(1, dt * 2.2);
  if (!goal && energy < .01) energy = 0;
  drawOrb();
  frame = goal || energy ? requestAnimationFrame(animate) : 0;
}
function moveOrb() {
  if (calm.matches || document.hidden) { cancelAnimationFrame(frame); frame = 0; energy = S.timer ? 1 : 0; drawOrb(); }
  else if (!frame && (S.timer || energy)) { lastFrame = 0; frame = requestAnimationFrame(animate); }
  else if (!frame) drawOrb();
}

/* ---------- Hours chart ---------- */
let placed = false;
function plot() {
  const box = $('#plotbox'), room = box.clientWidth;
  if (!S.open || !room) return;
  const today = key(), now = monday(today), base = 148, top = 20;
  const days = {};
  for (const s of past()) days[s.day] = (days[s.day] ?? 0) + s.sec / 3600;
  if (S.timer) { const k = key(new Date(S.timer.start)); days[k] = (days[k] ?? 0) + running() / 3600; }
  const oldest = plus(now, -7 * 40), first = Object.keys(days).filter(k => days[k] > 0 && k <= today).sort()[0] ?? today;
  const start = monday(first < oldest ? oldest : first), index = gap(start, now) / 7;
  const fit = room / Math.max(index + 1, room > 600 ? 4 : 2), bar = Math.min(34, Math.max(15, Math.floor((fit - 21) / 7))), wide = bar * 7 + 21;   // wide bars while there are few weeks
  const count = Math.max(index + 1, Math.floor(room / wide));
  const sums = Array.from({ length: count }, (_, w) => total(Array.from({ length: 7 }, (_, d) => days[plus(start, w * 7 + d)] ?? 0)));
  const high = Math.max(D.goal + 2, ...sums) * 1.06, y = h => base - h / high * (base - top), n = v => v.toFixed(1);
  let out = '', spoken = [];
  sums.forEach((sum, w) => {
    const x0 = w * wide + 8;
    let run = 0;
    for (let d = 0; d < 7; d++) {
      const k = plus(start, w * 7 + d), h = days[k] ?? 0, before = run, x = x0 + d * bar;
      if (k > today) break;
      run += h;
      if (before > 0) out += `<rect x="${x + 1}" y="${n(y(run))}" width="${bar - 2}" height="${n(y(h) - y(run))}" rx="3" fill="none" stroke="var(--pen)" stroke-width="1.2" stroke-dasharray="3 3"/>`;
      if (h > 0) out += `<rect x="${x + 1}" y="${n(y(h))}" width="${bar - 2}" height="${n(base - y(h))}" rx="3" fill="${k === today ? 'var(--pen)' : 'url(#bar)'}"><title>${esc(day(k))}: ${esc(span(h * 3600))}</title></rect>`;
    }
    if (sum > 0) { out += `<text class="sum" x="${x0 + bar * (Math.min(6, gap(plus(start, w * 7), today)) + .5)}" y="${n(Math.max(12, y(sum) - 6))}" text-anchor="middle">${n(sum)} h</text>`; spoken.push(`week of ${day(plus(start, w * 7))}: ${n(sum)} hours`); }
    out += `<path d="M${(w + 1) * wide - 3} ${base - 4}v8" stroke="var(--ink)" stroke-width="1.2"/><text x="${x0 + bar * 3.5}" y="168" text-anchor="middle"${w === index ? ' style="font-weight:700;fill:var(--ink)"' : ''}>${esc(day(plus(start, w * 7)))}</text>`;
  });
  const width = Math.max(room, count * wide);
  $('#plot').setAttribute('width', width);
  $('#plot').setAttribute('aria-label', `Hours per week, goal ${D.goal}. ${spoken.join(', ') || 'No hours logged yet.'}`);
  $('#plot').innerHTML = `<path d="M0 ${n(y(D.goal))}H${width}" stroke="var(--pen)" stroke-width="1.4" stroke-dasharray="7 6"/>${out}<path d="M0 ${base}H${width}" stroke="var(--ink)" stroke-width="1.2"/>`;
  $('#yaxis').innerHTML = `<g fill="none" stroke="var(--ink)" stroke-width="1.2"><path d="M33 ${base}V4"/><path d="M28.500 9.500L33 4"/></g><text x="26" y="${n(y(D.goal) + 4.500)}" text-anchor="end">${D.goal}</text>`;
  if (!placed) { box.scrollLeft = (index + 2) * wide - room; placed = true; }
}

/* ---------- Edit hours ---------- */
function openEntries() {
  $('#a-p').innerHTML = D.projects.map(p => `<option${p.id === S.id ? ' selected' : ''}>${esc(p.id)}</option>`).join('');
  $('#a-d').value = $('#a-d').max = key();
  $('#a-m').value = '';
  entries();
  $('#entries').showModal();
  $('#entries').append($('#toast'));   // everything outside an open dialog can't be tapped, so messages move into it
}
function entries() {
  const list = [...S.sessions].sort((a, b) => b.day.localeCompare(a.day) || b.start - a.start).slice(0, 40), long = list.find(s => s.sec > 4 * 3600);
  $('#long').hidden = !long;
  if (long) $('#long').textContent = `${long.p} on ${day(long.day)} has ${span(long.sec)} in one go. If the timer kept running, correct the minutes.`;
  $('#log').innerHTML = list.map(s => `<li data-id="${esc(s.id)}"><span>${esc(s.p)}, ${esc(day(s.day))}</span><input id="m-${esc(s.id)}" type="number" inputmode="numeric" min="1" max="1440" value="${Math.max(1, Math.round(s.sec / 60))}" aria-label="Minutes for ${esc(s.p)} on ${esc(day(s.day))}"><span class="mut">min</span><button type="button" aria-label="Delete ${esc(s.p)} on ${esc(day(s.day))}">×</button></li>`).join('')
    || '<li class="mut">No hours yet. Start the timer or add time above.</li>';
}
function setSessions(list) { S.sessions = list; paint(); entries(); }

/* ---------- Message and forecast ---------- */
function messages() {
  if (!S.ready) return [{ text: S.off ? 'Your saved progress isn’t here right now. This is the state of your last session with Claude.' : 'Loading your saved progress…' }];
  const out = [], today = key(), here = place(current().id);
  if (running() > 4 * 3600) out.push({ text: `The timer has been running for ${span(running())}. If you forgot it, pause it and correct the minutes.` });
  for (const d of D.dates) {
    const near = d.before && place(d.before) - here <= 2;
    if (d.fixes) {
      const open = openFixes(stop(d.fixes));
      if (near && open.length) out.push({ text: `${many(open.length, 'fix').replace('fixs', 'fixes')} ${open.length === 1 ? 'is' : 'are'} open in project ${d.fixes}, about ${total(open.map(f => f.min))} minutes. ${d.text}`, go: d.fixes, label: `Open ${d.fixes}` });
    } else if (d.before ? near && here < place(d.before) : today >= d.show && today <= d.until) out.push({ text: d.text });
  }
  if (!out.length) {
    const p = current(), m = openMilestone(p);
    out.push({ text: m ? `Next: ${p.id}, milestone ${m}: ${p.ms[m - 1].t}.` : `Next: ${p.id}, ${p.t}.`, go: p.id, label: `Open ${p.id}` });
  }
  return out;
}
function forecast() {
  const known = D.projects.filter(p => p.ph > 0 && share(p) === 1 && logged(p.id) > 0);
  if (!S.ready) return 'It needs your saved hours.';
  if (known.length < 2) return `No forecast yet. It needs the logged hours of two finished projects${known.length ? '. One is done' : ', so B01 and B02 will do'}.`;
  const factor = total(known.map(p => logged(p.id) / 3600)) / total(known.map(p => p.h)), today = key();
  const first = S.sessions.map(s => s.day).sort()[0], from = plus(today, -41) > first ? plus(today, -41) : first;
  const pace = since(from) / 3600 / Math.max(1, (gap(from, today) + 1) / 7);
  const left = to => total(D.projects.filter(p => p.ph > 0 && p.ph <= to && !finished(p)).map(p => p.h * factor * (1 - share(p))));
  if (pace < .5) return 'No forecast: you logged almost no hours in the last six weeks.';
  const ready = plus(today, Math.ceil(left(3) / pace * 7)), goal = '2027-12-31', month = k => noon(k).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const late = ready > goal, need = left(3) / Math.max(1, gap(today, goal) / 7);
  return `At ${pace.toFixed(1)} h a week, the portfolio is ready in ${month(ready)}. ${late ? `The goal is December 2027, which needs ${need.toFixed(1)} h a week.` : 'That is in time for December 2027.'} You need ${factor.toFixed(1)} times the planned hours.`;
}
let allMessages = false;
function card() {
  const list = messages(), more = list.length - 1;
  const html = `<h2>Important</h2>${(allMessages ? list : list.slice(0, 1)).map(m => `<p>${esc(m.text)}</p>${m.go ? `<button class="link" type="button" data-go="${esc(m.go)}/progress">${esc(m.label)}</button>` : ''}`).join('')}${more && !allMessages ? `<button class="link" type="button" id="more">${more} more</button>` : ''}`;
  if ($('#important').dataset.t !== html) { $('#important').dataset.t = html; $('#important').innerHTML = html; }
  $('#forecast').innerHTML = `<h2>Forecast</h2><p>${esc(forecast())}</p>`;
}

/* ---------- Path ---------- */
function strip() {
  $('#stops').innerHTML = D.projects.map(p => `<button type="button" data-id="${p.id}" title="${esc(p.t)}">${p.id}</button>`).join('');
}
function marks() {
  for (const b of $('#stops').children) {
    const p = stop(b.dataset.id), on = p.id === S.id;
    b.classList.toggle('fin', finished(p));
    b.classList.toggle('part', !finished(p) && share(p) > 0);
    b.setAttribute('aria-pressed', on);
    b.tabIndex = on ? 0 : -1;
    b.setAttribute('aria-label', `${p.id}: ${p.t}, ${finished(p) ? 'finished' : share(p) > 0 ? `${Math.round(share(p) * 100)} % done` : 'not started'}`);
  }
  const all = total(D.projects.map(p => finished(p) ? 1 : share(p))) / D.projects.length * 100;
  $('#done').style.width = `max(${all.toFixed(2)}%, 14px)`;
  trace();
  $('#pct').textContent = `${Math.round(all)} %`;
  $('#pct').title = `${Math.round(all)} % of the whole path is done`;
}
/* The finished part of the path is a made-up brain signal that grows with every milestone. */
function trace() {
  const w = $('#done').clientWidth, at = x => 9.6 + Math.min(1, x / 9, (w - x) / 9) * (3.4 * Math.sin(x * .52) + 2.6 * Math.sin(x * .21 + 1) + 1.7 * Math.sin(x * 1.07 + 2));
  $('#done path').setAttribute('d', `M${Array.from({ length: Math.floor(w / 1.5) + 1 }, (_, i) => `${i * 1.5} ${at(i * 1.5).toFixed(1)}`).join('L')}`);
}
function centre(smooth) {
  const box = $('#stops'), b = box.querySelector(`[data-id="${S.id}"]`);
  box.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - box.clientWidth / 2, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
}
function select(id, { scroll = true, tab, focus } = {}) {
  if (tab) S.tab = tab;
  if (id !== S.id || tab) {
    S.id = id;
    try { localStorage.setItem('stop', id); } catch {}
    marks(); clock(); panel();
  }
  if (scroll) centre(true);
  if (focus) $('#stops').querySelector(`[data-id="${id}"]`).focus({ preventScroll: true });
}
const step = (n, focus) => select(D.projects[Math.min(D.projects.length - 1, Math.max(0, place(S.id) + n))].id, { focus });

/* ---------- Details below the path ---------- */
let shown = 0;
const GLASS = '<svg viewBox="-74 -74 148 148" aria-hidden="true"><clipPath id="glass"><circle r="72"/></clipPath><g clip-path="url(#glass)"><g id="water"><path d="M-148 0C-124-9-98-9-74 0S-24 9 0 0 50-9 74 0 124 9 148 0V170H-148Z"/><path d="M-148 4C-124 13-98 13-74 4S-24-5 0 4 50 13 74 4 124-5 148 4V170H-148Z"/></g></g><circle r="72.500"/></svg>';
function panel() {
  shown++;
  for (const t of document.querySelectorAll('.tabs button')) {
    const on = t.id === `t-${S.tab}`;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    if (on) $('#panel').setAttribute('aria-labelledby', t.id);
  }
  S.tab === 'progress' ? progressPanel(stop(S.id)) : docPanel(stop(S.id), S.tab, shown);
}
function progressPanel(p) {
  const e = p.eval, off = S.ready ? '' : ' disabled';
  const steps = p.ms.map((m, i) => `<li data-m="${i + 1}"><i aria-hidden="true">${i + 1}</i><details><summary>${esc(m.t)}</summary><p>${inline(m.d.charAt(0).toUpperCase() + m.d.slice(1))}</p></details><select id="st-${p.id}-${i + 1}" aria-label="Status of milestone ${i + 1}"${off}>${Object.entries(STATES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></li>`).join('');
  const low = e ? e.crit.map(c => c[1]).sort((a, b) => a - b)[1] : 0;
  const weak = e
    ? `<div class="two"><div class="bars-box"><p class="mut">Points out of 4, weakest first</p><ul class="bars">${[...e.crit].sort((a, b) => a[1] - b[1]).map(([name, v]) => `<li${v <= low ? ' class="low"' : ''}>${esc(name)}<span><i style="width:${v / 4 * 100}%"></i></span><b>${v}</b></li>`).join('')}</ul></div>
       <div class="fix"><p class="mut" id="fixhead"></p>${e.fixes.map((f, i) => `<label><input type="checkbox" id="fix-${p.id}-${i}" data-fix="${i}"${off}><span>${inline(f.t)}${f.d ? `<small>${inline(f.d.charAt(0).toUpperCase() + f.d.slice(1))}</small>` : ''}</span><span class="mut">${f.min} min</span></label>`).join('')}</div></div>`
    : `<p class="mut">${p.id} hasn’t been evaluated. These points repeat across your evaluated projects, so watch out for them here:</p><ul class="two watch">${D.watch.map(w => `<li><b>${esc(w.t)}</b><span>${esc(w.d)}</span></li>`).join('')}</ul>`;
  $('#panel').innerHTML = `<div class="head"><div><h2><span>${p.id}</span> ${esc(p.t)}</h2>${p.sub ? `<p class="mut">${esc(p.sub)}</p>` : ''}<p class="mut" id="hoursline"></p></div>${p.ms.length ? `<div class="big">${GLASS}<span>Done</span><b id="share"></b></div>` : ''}</div>
    <section aria-labelledby="mh"><h3 id="mh">Milestones</h3>${p.ms.length ? `<ol class="ms">${steps}</ol>` : `<p class="mut">The brief for ${p.id} isn’t written yet. Briefs come one phase ahead, so they fit what you know by then.</p>`}</section>
    <section class="weak" aria-labelledby="wh"><div class="row"><h3 id="wh">Weak points</h3>${e ? `<span class="mut">${e.score} %, grade ${esc(e.grade)}, “${esc(e.verdict)}”</span>` : ''}</div>${weak}</section>`;
  patch();
}
/* Bring the visible panel up to date without rebuilding it, so focus and open details stay. */
function patch() {
  $('#panel').classList.toggle('wait', !S.ready);
  if (S.tab !== 'progress' || !$('#hoursline')) return;
  const p = stop(S.id), next = openMilestone(p), prep = p.prep?.[next];
  $('#hoursline').textContent = `About ${p.h} h planned, ${logged(p.id) ? span(logged(p.id)) : 'none'} logged${p.ph ? `. Phase ${p.ph}: ${D.phases[p.ph - 1].name}` : ''}`;
  for (const li of document.querySelectorAll('.ms li')) {
    const s = state(p, li.dataset.m), box = li.querySelector('select');
    li.dataset.s = s; box.disabled = !S.ready;
    if (box.value !== s) box.value = s;
    const old = li.querySelector('.prep');
    if (+li.dataset.m !== next || !prep) old?.remove();
    else if (!old) {
      const text = [prep.read && `read ${prep.read}`, prep.core && `do exercise ${prep.core}`, prep.quick && `check ${prep.quick} quickly`].filter(Boolean).join(', ');
      li.insertAdjacentHTML('beforeend', `<p class="prep mut">Before you start: ${esc(text)}. <button class="link" type="button" data-section="${esc(prep.read.match(/\d+/)?.[0] ?? '')}">Open Concepts</button></p>`);
    }
  }
  if ($('#share')) {
    const s = share(p);
    $('#share').textContent = `${Math.round(s * 100)} %`;
    $('#water').style.transform = `translateY(${s ? s < 1 ? 72 - 144 * s : -90 : 90}px)`;
  }
  if (p.eval) {
    const open = openFixes(p);
    $('#fixhead').textContent = open.length ? `To repair, about ${total(open.map(f => f.min))} minutes` : `All repaired. Say “evaluate project ${p.id}” in Claude Code for a new grade.`;
    for (const box of document.querySelectorAll('[data-fix]')) { box.checked = Boolean(S.progress[p.id]?.fixes?.[fixKey(p, box.dataset.fix)]); box.disabled = !S.ready; }
  }
}
function setProgress(id, part, k, v) {
  const old = S.progress[id];
  S.progress[id] = { ...old, [part]: { ...old?.[part], [k]: v } };
  paint();
  put(`progress/${id}`, () => S.progress[id]).catch(e => { S.progress[id] = old; paint(); notSaved(e); });
}

/* ---------- Documents: Markdown and formulas ---------- */
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); Object.assign(s, { src, onload: ok, onerror: no }); document.head.append(s); });
let tools;
const reader = () => tools ??= Promise.all([script('vendor/marked.umd.js'), script('vendor/purify.min.js'), script('vendor/katex.min.js')]).then(() => {
  document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="vendor/katex.min.css">');
  const math = (level, rule, start) => ({
    name: `math-${level}`, level, start: src => src.match(start)?.index,
    tokenizer(src) { const m = rule.exec(src); if (m) return { type: `math-${level}`, raw: m[0], tex: (m[1] ?? m[2]).trim(), big: m[1] != null }; },
    renderer: t => `<span class="${t.big ? 'math' : ''}" data-tex="${esc(t.tex)}"></span>`,
  });
  marked.use({
    extensions: [math('block', /^ {0,3}\$\$([\s\S]+?)\$\$[ \t]*(?:\n+|$)/, /^ {0,3}\$\$/m), math('inline', /^\$\$([\s\S]+?)\$\$|^\$(?!\s)((?:\\.|[^$\\\n])+?)(?<!\s)\$(?!\d)/, /\$/)],
    renderer: { checkbox: ({ checked }) => `<span class="tick${checked ? ' on' : ''}"></span>` },
  });
}).catch(e => { tools = null; throw e; });
/* KaTeX has no µ and ² of its own, but µV²/Hz is the unit of every EEG spectrum. */
const units = tex => tex.replace(/\\text\{([^{}]*)\}/g, (_, t) => `\\text{${t.replace(/µ/g, '$\\mu$').replace(/²/g, '$^2$')}}`).replace(/µ/g, '\\mu ').replace(/²/g, '^2');
async function rich(text) {
  await reader();
  const page = DOMPurify.sanitize(marked.parse(String(text)), { RETURN_DOM_FRAGMENT: true, FORBID_ATTR: ['style'], FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'img', 'svg', 'math'] });
  for (const el of page.querySelectorAll('[data-tex]')) katex.render(units(el.dataset.tex), el, { displayMode: el.className === 'math', throwOnError: false });
  for (const a of page.querySelectorAll('a')) {
    const to = a.getAttribute('href') ?? '', other = to.match(/(?:^|\/)(\d\d|B\d\d)_[^/]*\/([^/#]*)/), file = other?.[2] ?? to, id = other?.[1] ?? S.id;
    const tab = /^CONCEPTS\.md/.test(file) ? 'concepts' : /^evaluation\.md/.test(file) ? 'evaluation' : other && /\.md$/.test(file) && !/answers|notes|process/i.test(file) ? 'task' : '';
    if (/^https?:/.test(to)) Object.assign(a, { target: '_blank', rel: 'noopener' });
    else if (tab && stop(id)?.docs.includes(tab)) { a.href = '#home'; a.dataset.go = `${id}/${tab}`; }
    else a.replaceWith(...a.childNodes);
  }
  for (const t of page.querySelectorAll('table')) {
    const names = [...t.querySelectorAll('th')].map(h => h.textContent);
    if (names.length > 2) t.className = 'stack';
    for (const r of t.tBodies[0]?.rows ?? []) [...r.cells].forEach((c, i) => c.dataset.l = names[i] ?? '');
    const box = document.createElement('div');
    box.className = 'scroll';
    t.replaceWith(box); box.append(t);
  }
  return page;
}
const MISSING = {
  concepts: p => `There is no concept document for ${p.id} yet. B01 is the pilot. The others follow once you’ve said what to change there.`,
  task: p => `The brief for ${p.id} isn’t written yet. Briefs come one phase ahead, so they fit what you know by then.`,
  evaluation: p => `${p.id} hasn’t been evaluated. When its milestones are done, say “evaluate project ${p.id}” in Claude Code. It starts with a 30 to 45 minute test without help.`,
};
async function docPanel(p, name, run) {
  const box = $('#panel');
  if (!p.docs.includes(name)) { box.innerHTML = `<p class="mut">${esc(MISSING[name](p))}</p>`; return; }
  box.innerHTML = '<p class="mut">Opening the document…</p>';
  try {
    const answer = await fetch(`docs/${p.id}-${name}.md`);
    if (!answer.ok) throw answer.status;
    const page = await rich(await answer.text());
    if (run !== shown) return;
    const doc = document.createElement('article'), nav = document.createElement('div');
    doc.className = 'doc'; doc.append(page);
    nav.className = 'toc'; nav.setAttribute('role', 'group'); nav.setAttribute('aria-label', 'Sections');
    for (const h of doc.querySelectorAll('h2')) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = h.textContent.replace(/\s*[—(].*$/, '');
      b.onclick = () => h.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' });
      nav.append(b);
    }
    box.replaceChildren(...(nav.children.length > 2 ? [nav] : []), doc);
    if (S.section) {
      [...doc.querySelectorAll('h2')].find(h => h.textContent.startsWith(`${S.section}.`))?.scrollIntoView();
      S.section = '';
    }
  } catch { if (run === shown) box.innerHTML = '<p>The document couldn’t be opened. Check your connection and choose the tab again.</p>'; }
}

/* ---------- Learning tab: which questions are due (rules in QUESTIONS.md) ---------- */
function progressOf(q) {
  const out = { due: q.due, n: q.n, last: null, waiting: false };
  for (const r of S.reviews.filter(r => r.q === q.id && r.at > Date.parse(D.synced)).sort((a, b) => a.at - b.at)) {
    out.last = r;
    if (r.points == null) { out.waiting = true; continue; }
    out.waiting = false;
    if (r.ok) out.n++;
    out.due = r.ok ? out.n >= 3 ? null : plus(r.day, out.n === 1 ? 30 : 90) : plus(r.day, 3);
  }
  return out;
}
const dueNow = () => D.questions.map(q => ({ q, ...progressOf(q) })).filter(x => x.due && !x.waiting && x.due <= key()).sort((a, b) => a.due.localeCompare(b.due) || a.q.id.localeCompare(b.q.id));
const question = id => D.questions.find(q => q.id === id);
const origin = q => { const [p, m] = q.from.split(/,\s*M?/); return `Project ${p}${m ? `, milestone ${m}` : ''}`; };

/* ---------- Claude ---------- */
const GONE = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'];
const SAY = {
  rate_limited: 'Claude is busy, or your usage limit is reached. Your text is still here, so try again later.',
  session_expired: 'Sign in to Claude again, then try once more. Your text is still here.',
  image_rejected: 'Claude can’t use this photo. Try a new one.',
  refused: 'Claude declined this text. Change it a little and try again.',
  prompt_too_large: 'That is too long for one check. Shorten it.',
  unreadable: 'Claude’s reply couldn’t be read. Try again.',
};
let call = null;
async function claudeSays(prompt, opts = {}) {
  const fn = await ask;
  if (!fn) throw { code: 'not_granted' };
  call = new AbortController();
  try { return (await fn(prompt, { cache: false, signal: call.signal, ...opts })).text; }
  catch (e) { if (GONE.includes(e?.code)) ask = Promise.resolve(null); throw e; }
  finally { call = null; }
}
const fields = (text, names) => Object.fromEntries(names.map(n => [n, (text.match(new RegExp(`^\\W*${n}\\W*:\\**\\s*([\\s\\S]*?)(?=^\\W*(?:${names.join('|')})\\W*:|(?![\\s\\S]))`, 'm'))?.[1] ?? '').trim()]));
const nothing = t => !t || /^(nothing( yet)?|none|-|–|n\/a)[.!]?$/i.test(t);

const LEARNER = 'You check one review answer of a learner who teaches themselves brain-computer interfacing. They are strong in maths and programming and are still building up statistics, signal processing and neuroscience. They answered from memory, without notes.';
const SCALE = `Points: 4 = correct and complete. 3 = correct with a small gap. 2 = the main idea is there, but an important part is missing or wrong. 1 = a relevant start. 0 = wrong, empty or "I don't know".
Grade only what is written, not what they may have meant. Work out the correct answer yourself first and check every calculation. Be strict and honest. No praise.
Write short, simple English. Put formulas in LaTeX between $ signs.`;
const answerText = (text, n) => `${text.trim() || (n ? '(only on the photo)' : "I don't know.")}${n ? `\n(${n === 1 ? 'The attached photo shows' : 'The attached photos show'} their handwritten work. Read it carefully. If you can't read something that matters, say so under MISSING.)` : ''}`;
const firstPrompt = (q, text, n) => `${LEARNER}

Question (${origin(q)}):
${q.q}

Their answer:
${answerText(text, n)}

${SCALE}
Reply in exactly this form, with nothing before or after it:
POINTS: a number from 0 to 4
RIGHT: one or two sentences on what is correct, or "Nothing yet." If the points are below 3, don't give away what is missing here.
MISSING: one to three sentences on what is wrong or missing, or "Nothing."
HINT: if the points are below 3, one question or pointer that leads them to the missing part without stating it. Otherwise "-".`;
const secondPrompt = (q, r, text, n) => `${LEARNER}

Question (${origin(q)}):
${q.q}

Their first answer (${r.points} of 4 points):
${r.answer || "(on a photo, or I don't know)"}
What was missing: ${r.missing}
The hint they got: ${r.hint}

Their second try:
${answerText(text, n)}

${SCALE}
Reply in exactly this form, with nothing before or after it:
POINTS: a number from 0 to 4 for the second try
RIGHT: one or two sentences on what is correct now, or "Nothing yet."
MISSING: one to three sentences on what is still wrong or missing, or "Nothing."
EXPLANATION: the full answer in at most 120 words, step by step, so that they can recall it next time.`;
const LEVELS = ['Question', 'Pointer', 'Structure'];
const LADDER = [
  'Level 1: one guiding question that makes them see the next thought. If they haven’t said what result they expect, ask for that prediction.',
  'Level 2: a pointer. Name the concept, the function or the documentation page to read, and what to look for there. Don’t say how to use it for this milestone.',
  'Level 3: the structure of the solution in 3 to 6 short steps, in words or pseudocode. Nothing that runs, and no formula that finishes the task.',
];
const hintPrompt = (p, m, earlier, text) => `You help a learner who is stuck on one milestone of a self-study project. They have to find the solution themselves. Never give it: no finished code for this step, no final formula, no result, no conclusion.

Project ${p.id}: ${p.t}${p.sub ? ` (${p.sub})` : ''}
Milestone ${m}: ${p.ms[m - 1].t}
${p.ms[m - 1].d}
${earlier.map(h => `\nEarlier attempt: ${h.tried}\nEarlier hint (level ${h.level}): ${h.hint}`).join('\n')}

What they tried now:
${text.trim()}

Give exactly one hint. ${LADDER[earlier.length]}
If their text shows a serious mistake (data leakage, evaluating on training data, no baseline, a conclusion that the numbers don't support), name it first in one sentence, without the fix.
Write short, simple English, at most 80 words. Put formulas in LaTeX between $ signs. Reply with the hint only.`;

/* ---------- Learning tab: review ---------- */
const fill = async (sel, text) => { const el = $(sel); if (!el) return; el.innerHTML = `<p>${inline(text)}</p>`; try { const page = await rich(text); if (el.isConnected) el.replaceChildren(page); } catch {} };
function newRound() { R = { queue: dueNow().slice(0, 4).map(x => x.q.id), i: 0, stage: 'ask', text: '' }; pics = []; }
const field = (label, button, extra) => `<label class="lab" for="answer">${label}</label><textarea id="answer" class="paper" placeholder="Type your answer, or add a photo of your handwritten solution">${esc(R.text)}</textarea><div class="pics" id="pics"></div><input id="file" type="file" accept="image/*" multiple hidden>
  <div class="row"><button class="main" type="button" id="check">${button}</button><button class="line" type="button" id="photo" hidden>Add a photo</button>${extra}</div><p class="err" id="rerr" role="alert"></p>`;
const steps = () => `<div class="steps" aria-hidden="true">${R.queue.map((_, i) => `<i${i <= R.i ? ' class="on"' : ''}></i>`).join('')}</div>`;
const backOn = q => { const x = progressOf(q); return x.due ? `Comes back on ${day(x.due)}.` : 'That was the third correct answer, so this question is done.'; };
function review() {
  const box = $('#review'), q = question(R.queue[R.i]);
  if (!q) {
    const later = D.questions.map(progressOf).filter(x => x.due && !x.waiting).map(x => x.due).sort(), more = dueNow().length, next = later.find(k => k > key());
    box.innerHTML = `<h3>${R.queue.length ? 'Done for today' : more ? 'Ready' : 'Nothing is due today'}</h3><p class="mut">${more ? `${many(more, 'question')} ${more === 1 ? 'is' : 'are'} still due.` : next ? `The next review is on ${day(next)}, with ${many(later.filter(k => k === next).length, 'question')}.` : 'New questions come when you finish a section or a test.'}</p>${more ? '<p><button class="main" type="button" id="again">Next questions</button></p>' : ''}`;
    return;
  }
  const head = `${steps()}<p class="mut">Question ${R.i + 1} of ${R.queue.length}. ${esc(origin(q))}</p><div class="q" id="qtext" tabindex="-1">${inline(q.q)}</div>`;
  if (R.busy) box.innerHTML = `${head}<div class="think" role="status">Claude is checking your answer…</div><p><button class="line" type="button" id="halt">Stop</button></p>`;
  else if (R.stage === 'ask') box.innerHTML = `${head}<p class="mut">From memory: no notes, no Concepts, no other help.</p>${field('Your answer', 'Check my answer', '<button class="link" type="button" id="dunno">I don’t know</button>')}`;
  else if (R.stage === 'saved') box.innerHTML = `${head}<p>Your answer is saved. Claude checks it at the start of your next session.</p><p><button class="main" type="button" id="next">Next question</button></p>`;
  else {
    const a = R.stage === 'end' ? R.second : R.first, good = R.first.ok;
    const verdict = R.stage === 'hint' ? 'Not yet. Here is one hint, then try again.' : good ? 'Correct.' : a.skipped ? 'Here is the explanation.' : a.points >= 3 ? 'Correct with the hint.' : 'Still not complete.';
    box.innerHTML = `${head}<div class="score">${a.skipped ? '' : `<b>${a.points} of 4</b>`}<span>${verdict}</span></div>
      ${nothing(a.right) || a.skipped ? '' : '<div class="txt"><b>What’s right</b><div id="t-right"></div></div>'}
      ${R.stage === 'hint' ? '<div class="txt box"><b>Hint</b><div id="t-hint"></div></div>' : nothing(a.missing) ? '' : '<div class="txt"><b>What’s missing</b><div id="t-missing"></div></div>'}
      ${a.explanation ? '<div class="txt box"><b>The full answer</b><div id="t-full"></div></div>' : ''}
      ${R.stage === 'hint' ? `${field('Second try', 'Check again', '<button class="link" type="button" id="dunno">Show the explanation</button>')}<p class="mut">It counts as wrong either way and comes back on ${day(plus(key(), 3))}. The second try is for learning.</p>`
        : `${good ? `<ol class="when" aria-label="Correct answers so far">${['30 days', '90 days', 'Done'].map((t, i) => `<li${i < progressOf(q).n ? ' class="on"' : ''}>${t}</li>`).join('')}</ol>` : ''}<p>${esc(backOn(q))}</p><p><button class="main" type="button" id="next">${R.i + 1 < R.queue.length ? 'Next question' : 'Finish'}</button></p>`}`;
    fill('#t-right', a.right); fill('#t-hint', a.hint); fill('#t-missing', a.missing); fill('#t-full', a.explanation);
  }
  thumbs();
  if ($('#photo')) Promise.resolve(ask).then(fn => fn?.limits()).then(l => { if ($('#photo')) $('#photo').hidden = !l?.images; R && (R.max = Math.min(4, l?.images?.maxCount ?? 0)); }).catch(() => {});
}
async function check(text, skipped) {
  const q = question(R.queue[R.i]), second = R.stage === 'hint', photos = skipped ? [] : pics.map(p => p.blob);
  if (!text.trim() && !photos.length && !skipped) { $('#rerr').textContent = 'Write something or add a photo first. If you have no idea, tap the button on the right.'; return; }
  if (!S.ready) { $('#rerr').textContent = 'Your saved data is still loading. Try again in a moment.'; return; }
  R.text = text; R.busy = true;
  review();
  try {
    const reply = await claudeSays(second ? secondPrompt(q, R.first, skipped ? '(They asked for the explanation without a second try.)' : text, photos.length) : firstPrompt(q, skipped ? '' : text, photos.length),
      { modelTier: 'complex', ...(photos.length && { images: photos }) });
    const f = fields(reply, ['POINTS', 'RIGHT', 'MISSING', 'HINT', 'EXPLANATION']), points = parseFloat(f.POINTS);
    if (!(points >= 0 && points <= 4)) throw { code: 'unreadable' };
    const answer = { points, right: f.RIGHT, missing: f.MISSING, hint: f.HINT, explanation: f.EXPLANATION, answer: text.trim().slice(0, 3000) };
    if (second) R.second = { ...answer, skipped };
    else {
      const at = Date.now();
      R.first = { ...answer, ok: points >= 3, at, day: key(), id: `${q.id}-${at}` };
    }
    const a = R.first, body = { q: q.id, at: a.at, day: a.day, points: a.points, ok: a.ok, answer: a.answer, right: a.right, missing: a.missing, ...(R.second && !skipped && { second: R.second.points }) };
    S.reviews = [...S.reviews.filter(r => r.id !== a.id), { id: a.id, ...body }];
    put(`reviews/${a.id}`, () => body).catch(notSaved);
    R.stage = second ? 'end' : a.ok ? 'good' : 'hint';
    R.text = ''; pics = []; R.busy = false;
    review(); lists(); clockwork();
    $('#qtext')?.focus({ preventScroll: true });
  } catch (e) {
    R.busy = false;
    if (GONE.includes(e?.code)) { review(); offline(second); return; }
    if (e?.code === 'images_unavailable') pics = [];
    review();
    if (e?.code !== 'cancelled') $('#rerr').textContent = SAY[e?.code] ?? 'Claude didn’t answer. Your text is still here, so try again in a moment.';
  }
}
/* Without Claude the answer isn't lost: it waits for the next session. */
function offline(second) {
  $('#check').hidden = true; $('#photo').hidden = true;
  if (second) { $('#rerr').textContent = 'Claude isn’t available in the app right now. Your first answer is saved.'; $('#dunno').id = 'next'; $('#next').textContent = 'Next question'; return; }
  $('#dunno').hidden = true;
  $('#rerr').textContent = 'Claude isn’t available in the app right now. You can save your answer, and it is checked in your next session.';
  $('#rerr').insertAdjacentHTML('beforebegin', '<p><button class="main" type="button" id="later-check">Save my answer</button></p>');
}
function saveForLater() {
  const q = question(R.queue[R.i]), text = $('#answer').value.trim(), at = Date.now(), id = `${q.id}-${at}`;
  if (!text) { $('#rerr').textContent = 'Write your answer first. Photos can’t be saved here.'; return; }
  const body = { q: q.id, at, day: key(), points: null, ok: null, answer: text.slice(0, 3000) };
  put(`reviews/${id}`, () => body).then(() => { S.reviews = [...S.reviews.filter(r => r.id !== id), { id, ...body }]; R.stage = 'saved'; R.text = ''; review(); clockwork(); }, notSaved);
}
function nextQuestion() { R = { ...R, i: R.i + 1, stage: 'ask', text: '', first: null, second: null }; pics = []; review(); mistakes(); scrollTo({ top: 0, behavior: 'instant' }); $('#qtext')?.focus({ preventScroll: true }); }

async function shrink(file) {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .86));
  return { blob, url: URL.createObjectURL(blob) };
}
async function addPhotos(files) {
  for (const file of files) {
    if (pics.length >= (R.max ?? 4)) { $('#rerr').textContent = `At most ${many(R.max ?? 4, 'photo')} per answer.`; break; }
    try { pics.push(await shrink(file)); $('#rerr').textContent = ''; } catch { $('#rerr').textContent = 'This photo can’t be read here. Try a JPEG or a screenshot of it.'; }
  }
  thumbs();
}
function thumbs() {
  if ($('#pics')) $('#pics').innerHTML = pics.map((p, i) => `<button type="button" data-pic="${i}" aria-label="Remove photo ${i + 1}"><img src="${p.url}" alt=""><span aria-hidden="true">×</span></button>`).join('');
}

/* ---------- Learning tab: hints and mistakes ---------- */
const hintsFor = (p, m) => S.hints.filter(h => h.p === p && +h.m === +m).sort((a, b) => a.level - b.level).slice(0, 3);
function stuck() {
  const c = current(), open = D.projects.filter(p => p.ms.length && share(p) < 1 && (share(p) > 0 || p === c || p.id === S.id)).sort((a, b) => (b === c) - (a === c));
  const options = open.flatMap(p => p.ms.map((m, i) => ({ v: `${p.id}/${i + 1}`, t: `${p.id}, milestone ${i + 1}: ${m.t}`, s: state(p, i + 1) })).filter(o => o.s !== 'done'));
  H.shown = [H.pick, `${c.id}/${openMilestone(c)}`, options[0]?.v].find(v => options.some(o => o.v === v));
  if (!H.shown) { $('#stuck').innerHTML = ''; return; }
  const [p, m] = H.shown.split('/'), had = hintsFor(p, m), n = had.length;
  $('#stuck').innerHTML = `<h3>Stuck on a milestone?</h3><p class="mut">Three steps: a question, a pointer, the structure. Never the solution.</p>
    <label class="sr" for="pick">Milestone</label><select class="pick paper" id="pick"${H.busy ? ' disabled' : ''}>${options.map(o => `<option value="${o.v}"${o.v === H.shown ? ' selected' : ''}>${esc(o.t)}</option>`).join('')}</select>
    ${had.map((h, i) => `<div class="txt box"><b>${LEVELS[h.level - 1]}</b><div id="h-${i}"></div></div>`).join('')}
    ${H.busy ? '<div class="think" role="status">Claude is thinking…</div><p><button class="line" type="button" id="halt">Stop</button></p>'
      : n < 3 ? `<label class="lab" for="tried">${n ? 'What did you try with this hint?' : 'What have you tried, and what do you expect?'}</label><textarea id="tried" class="paper">${esc(H.text)}</textarea><div class="row"><button class="line" type="button" id="hint">${['Give me a question', 'Give me a pointer', 'Show the structure'][n]}</button></div><p class="err" id="herr" role="alert"></p>`
        : '<p class="mut">That was the last step. Try it with this structure, and bring your attempt to Claude Code if it still doesn’t work.</p>'}`;
  had.forEach((h, i) => fill(`#h-${i}`, h.hint));
}
async function hint() {
  const text = $('#tried').value, [id, m] = H.shown.split('/'), p = stop(id), had = hintsFor(id, m);
  H.text = text;
  if (text.trim().length < 25) { $('#herr').textContent = 'Describe your attempt in a sentence or two first. The hint gets better, and often you see it yourself.'; return; }
  H.busy = true;
  stuck();
  try {
    const reply = (await claudeSays(hintPrompt(p, +m, had, text), { modelTier: 'default' })).trim(), at = Date.now(), docId = `${id}-${m}-${at}`;
    const body = { p: id, m: +m, level: had.length + 1, at, day: key(), tried: text.trim().slice(0, 2000), hint: reply.slice(0, 3000) };
    S.hints = [...S.hints, { id: docId, ...body }];
    put(`hints/${docId}`, () => body).catch(notSaved);
    H = { text: '', pick: H.shown };
    stuck();
  } catch (e) {
    H.busy = false;
    stuck();
    if (e?.code !== 'cancelled') $('#herr').textContent = GONE.includes(e?.code) ? 'Claude isn’t available in the app right now. Ask for a hint in Claude Code instead.' : SAY[e?.code] ?? 'Claude didn’t answer. Your text is still here, so try again in a moment.';
  }
}
function mistakes() {
  const list = D.questions.map(q => {
    const x = progressOf(q), old = parseFloat(q.last), points = x.last?.points ?? (/^[\d.]+\/4/.test(q.last) ? old : null);
    const newest = S.reviews.filter(r => r.q === q.id && r.points != null).sort((a, b) => b.at - a.at)[0];
    const same = newest && (newest === x.last || !x.last && q.last.endsWith(noon(newest.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })));   // QUESTIONS.md may hold a later answer from a session
    return { q, ...x, points, when: x.last ? day(x.last.day) : '', missing: same ? newest.missing : '' };
  }).filter(x => x.points != null && x.points < 3 && x.due);
  const open = x => x.missing && x.due > key() && !(R?.stage === 'hint' && R.queue[R.i] === x.q.id);   // never before the next attempt
  $('#mistakes').innerHTML = `<h3>Mistakes</h3>${list.length ? `<ul class="miss">${list.map(x => `<li><span>${inline(x.q.q)}</span><span class="mut">${x.points} of 4${x.when ? ` on ${esc(x.when)}` : `, ${esc(x.q.last.replace(/^[\d.]+\/4,?\s*/, ''))}`}. ${x.waiting ? 'A new answer waits for its check.' : x.due <= key() ? 'Due now.' : `Comes back on ${day(x.due)}.`}</span>${open(x) ? `<details><summary class="link">What was missing</summary><div class="txt" id="miss-${x.q.id}"></div></details>` : ''}</li>`).join('')}</ul>` : '<p class="mut">Wrong answers are collected here, with the day they come back.</p>'}`;
  for (const x of list) if (open(x)) fill(`#miss-${x.q.id}`, x.missing);
}
function lists() { if (location.hash === '#learning') { if (!$('#stuck').contains(document.activeElement)) stuck(); mistakes(); } }

/* ---------- Two screens ---------- */
function route() {
  const learn = location.hash === '#learning', page = $('#learning');
  if (learn && lastRoute !== 'learn') {
    const c = $('#learn b').getBoundingClientRect();
    page.style.setProperty('--x', `${c.x + c.width / 2}px`); page.style.setProperty('--y', `${c.y + c.height / 2}px`);
    page.classList.toggle('open', lastRoute === 'home');
  }
  $('#home').hidden = learn; page.hidden = !learn;
  if (learn) {
    H.text = $('#tried')?.value ?? H.text;
    if (!R || !R.queue[R.i]) newRound();
    review(); stuck(); mistakes();
    reader().catch(() => {});
    if (lastRoute === 'home') $('#lh').focus({ preventScroll: true });
  } else {
    if (R && !R.busy && $('#answer')) R.text = $('#answer').value;
    centre(false); paint();
    if (lastRoute === 'learn') $('#learn').focus({ preventScroll: true });
  }
  if (lastRoute) scrollTo({ top: 0, behavior: 'instant' });
  lastRoute = learn ? 'learn' : 'home';
}

/* ---------- Drawing ---------- */
function clockwork() {
  const n = dueNow().length;
  $('#due').textContent = S.ready || S.off ? n : '…';
  $('#learn').classList.toggle('due', n > 0);
  $('#learn').setAttribute('aria-label', `Learning tab, ${many(n, 'question')} due`);
}
function paint() { clock(); clockwork(); card(); marks(); patch(); plot(); moveOrb(); }

/* ---------- Saved data ---------- */
const answered = new Set();
function arrived(name, sure) {
  if (sure) answered.add(name);
  if (!S.ready && answered.size === 5) { S.ready = true; S.off = ''; }
  paint();
  if (name === 'weeks' && $('#entries').open && !$('#log').contains(document.activeElement)) entries();
  if (name === 'reviews' && location.hash === '#learning' && !R.busy && R.stage === 'ask' && !R.i && !R.text && !$('#answer')?.value && !pics.length) { newRound(); review(); }
  if (name === 'reviews' || name === 'hints' || name === 'progress') lists();
}
async function connect() {
  const slow = setTimeout(() => { if (!S.ready) { S.off = 'Your saved hours haven’t loaded yet'; paint(); } }, 10000);
  const lost = () => { clearTimeout(slow); S.ready = false; S.off = 'Saving isn’t available. Reload the page'; paint(); };
  const bridge = window.claude;
  if (!bridge?.use) { ask = Promise.resolve(null); return lost(); }
  ask = bridge.use('sample').catch(() => null);
  db = await bridge.use('db').catch(() => null);
  if (!db) return lost();
  const listen = (name, take, only = q => q) => only(db.collection(name)).onSnapshot(snap => { take(snap.docs.map(d => ({ id: d.id, ...d.data() }))); arrived(name, !snap.metadata.fromCache); }, lost);
  listen('weeks', l => S.sessions = l.flatMap(({ id, ...week }) => Object.entries(week).filter(([, s]) => s?.sec).map(([id, s]) => ({ id, ...s }))));
  listen('reviews', l => S.reviews = l, q => q.where('at', '>', Date.parse(D.synced) - 60 * 864e5));   // older ones only for “What was missing”
  listen('hints', l => S.hints = l);
  listen('progress', l => S.progress = Object.fromEntries(l.map(({ id, ...rest }) => [id, rest])));
  db.doc('timer/now').onSnapshot(snap => { if (!busy) S.timer = snap.exists && snap.data().start ? { ...snap.data() } : null; arrived('timer', !snap.metadata.fromCache); }, lost);
}

/* ---------- Events ---------- */
function bind() {
  $('#orb').onclick = toggle;
  $('#clock').onclick = () => { S.open = !S.open; $('#hours').hidden = !S.open; $('#clock').setAttribute('aria-expanded', S.open); placed = false; clock(); plot(); };
  $('#edit').onclick = openEntries;
  $('#eclose').onclick = () => $('#entries').close();
  $('#entries').addEventListener('close', () => document.body.append($('#toast')));
  $('#a-go').onclick = () => {
    const min = Math.round(+$('#a-m').value), k = $('#a-d').value;
    if (!S.ready) return notSaved();
    if (!(min >= 1 && min <= 1440) || !k || k > key()) { toast('Give a day up to today and 1 to 1440 minutes.'); return; }
    const s = { id: `h${Date.now()}`, p: $('#a-p').value, day: k, start: noon(k).getTime(), sec: min * 60, by: 'hand' }, before = S.sessions;
    setSessions([...before, s]); $('#a-m').value = '';
    hours(s).catch(e => { setSessions(before); notSaved(e); });
  };
  $('#log').onchange = e => {
    const id = e.target.closest('li').dataset.id, min = Math.round(+e.target.value), before = S.sessions, old = before.find(s => s.id === id);
    if (!(min >= 1 && min <= 1440)) { e.target.value = Math.round(old.sec / 60); toast('Between 1 and 1440 minutes.'); return; }
    const s = { ...old, sec: min * 60 };
    S.sessions = before.map(x => x.id === id ? s : x); paint();
    hours(s).catch(e => { setSessions(before); notSaved(e); });
  };
  $('#log').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const id = b.closest('li').dataset.id, before = S.sessions, s = before.find(x => x.id === id);
    setSessions(before.filter(x => x.id !== id));
    hours(s, true).then(() => toast(`${span(s.sec)} for ${s.p} deleted.`, 'Undo', () => { setSessions([...S.sessions.filter(x => x.id !== id), s]); hours(s).catch(notSaved); }), e => { setSessions(before); notSaved(e); });
  };

  $('#stops').onclick = e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); };
  $('#stops').onkeydown = e => {
    const n = { ArrowLeft: -1, ArrowRight: 1, Home: -999, End: 999 }[e.key];
    if (n) { e.preventDefault(); step(n, true); }
  };
  $('#earlier').onclick = () => step(-3);
  $('#later').onclick = () => step(3);
  let settle;
  $('#stops').addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      const box = $('#stops');
      if ($('#home').hidden || !box.clientWidth) return;
      const mid = box.scrollLeft + box.clientWidth / 2;
      const near = [...box.children].reduce((a, b) => Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) ? b : a);
      select(near.dataset.id, { scroll: false });
    }, 140);
  }, { passive: true });
  let width = 0;
  const watcher = new ResizeObserver(() => { const w = $('#stops').clientWidth; if (w && w !== width) { width = w; centre(false); trace(); plot(); } });
  watcher.observe($('#stops'));

  $('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) { S.tab = b.id.slice(2); panel(); } };
  $('.tabs').onkeydown = e => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!n) return;
    const all = [...document.querySelectorAll('.tabs button')], b = all[(all.indexOf(document.activeElement) + n + all.length) % all.length];
    b.focus(); b.click();
  };
  $('#panel').onchange = e => {
    const li = e.target.closest('li[data-m]');
    if (li) setProgress(S.id, 'ms', li.dataset.m, e.target.value);
    else if (e.target.dataset.fix) setProgress(S.id, 'fixes', fixKey(stop(S.id), e.target.dataset.fix), e.target.checked);
  };

  document.addEventListener('click', e => {
    const go = e.target.closest('[data-go]'), b = e.target.closest('button');
    if (go) {
      e.preventDefault();
      const [id, tab] = go.dataset.go.split('/');
      select(id, { tab });
      $('.sheet').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' });
    } else if (!b) return;
    else if (b.dataset.section != null) { S.section = b.dataset.section; S.tab = 'concepts'; panel(); }
    else if (b.dataset.pic) { pics.splice(+b.dataset.pic, 1); thumbs(); }
    else ({
      more: () => { allMessages = true; card(); }, check: () => check($('#answer').value), dunno: () => check($('#answer').value, true),
      photo: () => $('#file').click(), next: nextQuestion, again: () => { newRound(); review(); }, 'later-check': saveForLater, halt: () => call?.abort(), hint,
    })[b.id]?.();
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'file') { addPhotos([...e.target.files]); e.target.value = ''; }
    if (e.target.id === 'pick') { H = { text: $('#tried')?.value ?? '', pick: e.target.value }; stuck(); $('#pick').focus(); }
  });
  addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => { moveOrb(); if (!document.hidden) paint(); });
  calm.addEventListener('change', moveOrb);
  let today = key();
  setInterval(() => {
    if (key() !== today) { today = key(); paint(); }
    else if (S.timer) { clock(); if (Math.floor(Date.now() / 1000) % 30 === 0) { card(); patch(); plot(); } if (!frame) drawOrb(); }
  }, 1000);
}

/* ---------- Start ---------- */
async function start(old) {
  try {
    const answer = await fetch('data.json');
    if (!answer.ok) throw answer.status;
    D = await answer.json();
  } catch { $('#panel').innerHTML = '<p>The learning plan couldn’t be loaded. Reload the page.</p>'; return; }
  let remembered;
  try { remembered = localStorage.getItem('stop'); } catch {}
  S.id = [old.id, remembered].find(id => id && stop(id)) ?? current().id;
  S.tab = old.tab ?? 'progress';
  if (old.R?.queue?.every(question)) R = old.R;
  if (old.H) H = old.H;
  window.claude?.hot?.snapshot?.(() => ({ id: S.id, tab: S.tab, R: R && { ...R, busy: false, text: $('#answer')?.value ?? R.text }, H: { pick: H.pick, text: $('#tried')?.value ?? H.text } }));
  strip(); drawDial(); bind(); marks(); panel(); route();
  connect();
}
const hot = window.claude?.hot;
hot?.ready ? hot.ready(d => start(d ?? {})) : start(hot?.data ?? {});
}
