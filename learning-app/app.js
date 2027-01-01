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
const set = (sel, text) => { const el = $(sel); if (el.textContent !== String(text)) el.textContent = text; };
const and = list => list.replace(/, ([^,]*)$/, ' and $1');
const upper = t => t.charAt(0).toUpperCase() + t.slice(1);

/* ---------- State ---------- */
let D, db = null, ask;                                          // data.json, saved data, Claude
const S = { id: null, timer: null, sessions: [], progress: {}, reviews: [], hints: [], ready: false, off: '', free: false };
let R = null, H = { text: '' }, pics = [], page = '';           // review in progress, hint form, photos, open page

const FREE = 'free', name = id => id === FREE ? 'No project' : id;   // time that belongs to no project
const target = () => S.timer?.p ?? (S.free ? FREE : S.id);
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
const since = (from, p) => total(past().filter(s => s.day >= from && (!p || s.p === p)).map(s => s.sec)) + (S.timer && (!p || S.timer.p === p) && key(new Date(S.timer.start)) >= from ? running() : 0);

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

/* ---------- Timer ---------- */
let busy = false;
async function toggle() {
  if (!S.ready || busy) return;
  busy = true;
  const t = S.timer;
  try {
    if (!t) {
      S.timer = { p: target(), start: Date.now() };
      paint();
      await put('timer/now', () => ({ p: S.timer.p, start: S.timer.start }));
    } else {
      const sec = running(), s = { id: `s${t.start}`, p: t.p, day: key(new Date(t.start)), start: t.start, sec, by: 'timer' };
      if (sec >= 60) await hours(s);
      await drop('timer/now');
      S.timer = null; S.free = t.p === FREE;
      if (sec >= 60) S.sessions = [...S.sessions.filter(x => x.id !== s.id), s];
      if (sec < 60) toast('Under a minute, so it isn’t saved.');
      else if (sec > 4 * 3600) toast(`${span(sec)} saved ${t.p === FREE ? 'without a project' : `for ${t.p}`}. Is that right?`, 'Change it', openHours);
      else toast(`${span(sec)} saved ${t.p === FREE ? 'without a project' : `for ${t.p}`}.`);
    }
  } catch (e) { S.timer = t; notSaved(e); }
  busy = false;
  paint();
}
/* The choice next to the time. While the timer runs, it moves the running session. */
async function choose(p) {
  if (!S.ready || busy || p === target()) return;
  const t = S.timer, free = S.free;
  S.free = p === FREE;
  if (t) {
    busy = true;
    S.timer = { p, start: t.start };
    paint();
    try { await put('timer/now', () => ({ p, start: t.start })); } catch (e) { S.timer = t; S.free = free; notSaved(e); }
    busy = false;
  }
  paint();
}
function clock() {
  const week = since(monday(key())), t = S.timer, now = t && (running() < 60 ? 'just started' : span(running()));
  set('#time', `${Math.floor(week / 3600)}:${pad(Math.floor(week / 60) % 60)}`);
  set('#cap', S.off || (S.ready ? `of ${D.goal} h this week` : 'Loading your hours…'));
  $('#clock').setAttribute('aria-label', `${S.off ? `${S.off}. ` : ''}${span(week)} of ${D.goal} hours this week. Open your hours`);
  $('#now').hidden = !t;
  if (t) { $('#now').href = t.p === FREE ? '#today' : `#today/${t.p}`; set('#now-p', name(t.p)); set('#now-t', now); }
  $('#play').disabled = !S.ready;
  $('#play').setAttribute('aria-label', t ? `Pause, ${name(t.p)}, ${now}` : S.free ? 'Start the timer without a project' : `Start the timer for ${S.id}`);
  const own = t && t.p !== FREE ? t.p : S.id;
  set('#for-p', own);
  for (const [sel, p] of [['#for-p', own], ['#for-free', FREE]]) { $(sel).disabled = !S.ready; $(sel).setAttribute('aria-pressed', target() === p); }
  $('#play path').setAttribute('d', t ? 'M6 4h4.200v16H6zM13.800 4H18v16h-4.200z' : 'M7.500 3.800v16.400L21 12z');
  seat();
}

/* The line is the week, from 0 h on the left to the goal on the right, and the button sits where you are.
   It is flat until you study. Then it moves like a brain signal that starts at the button. */
let at = 0, energy = 0, drift = 3, frame = 0, lastFrame = 0;
function seat() {
  const room = $('#work').getBoundingClientRect(), d = $('#play').offsetWidth;
  if (!room.width) return;
  at = room.left + d / 2 + Math.min(1, since(monday(key())) / 3600 / D.goal) * (room.width - d);
  $('#play').style.translate = `${(at - d / 2).toFixed(1)}px`;
  if (!frame) line();
}
function line() {
  const box = $('#week'), w = box.clientWidth, mid = box.clientHeight / 2, high = Math.min(40, mid * .7) * energy;
  const y = (u, reach, low, s) => mid - high * (1 - Math.exp(-((u / 80) ** 2))) * (low + (1 - low) * Math.exp(-u / reach)) * (.6 + .4 * Math.sin(u / 71 - drift * .8 + s))
    * (.5 * Math.sin(u / 9.4 - drift * 5 + s) + .28 * Math.sin(u / 5.6 - drift * 7.4 + 1) + .4 * Math.sin(u / 27 - drift * 2 + 2 * s));
  const run = (to, reach, low, s) => {
    let d = `M${at.toFixed(1)} ${mid}`;
    if (!high) return `${d}H${to}`;
    for (let u = 2, far = Math.abs(to - at) + 2; u < far; u += 2) d += `L${(at + Math.sign(to - at) * u).toFixed(1)} ${y(u, reach, low, s).toFixed(1)}`;
    return d;
  };
  $('#week .rec').setAttribute('d', run(0, 560, .28, 1));
  $('#week .rest').setAttribute('d', run(w, 150, 0, 4));
}
function animate(now) {
  if (now - lastFrame < 30) { frame = requestAnimationFrame(animate); return; }   // 30 pictures a second are enough and save the battery
  const dt = Math.min(.05, (now - lastFrame) / 1000 || 0), goal = S.timer ? 1 : 0;
  lastFrame = now;
  drift += dt;
  energy += (goal - energy) * Math.min(1, dt * 3);
  if (!goal && energy < .01) energy = 0;
  line();
  frame = goal || energy ? requestAnimationFrame(animate) : 0;
}
function move() {
  if (calm.matches || document.hidden || page !== 'today') { cancelAnimationFrame(frame); frame = 0; energy = S.timer ? 1 : 0; if (page === 'today') line(); }
  else if (!frame && (S.timer || energy)) { lastFrame = 0; frame = requestAnimationFrame(animate); }
}

/* ---------- Hours ---------- */
let allWeeks = false;
function weeks() {
  const sums = {}, now = monday(key()), list = [];
  for (const s of past()) sums[monday(s.day)] = (sums[monday(s.day)] ?? 0) + s.sec / 3600;
  if (S.timer) { const k = monday(key(new Date(S.timer.start))); sums[k] = (sums[k] ?? 0) + running() / 3600; }
  for (let k = now, first = Object.keys(sums).sort()[0] ?? now; k >= first; k = plus(k, -7)) list.push([k, sums[k] ?? 0]);
  const some = allWeeks ? list : list.slice(0, 8), top = Math.max(D.goal, ...some.map(x => x[1]));
  $('#weeks').style.setProperty('--goal', `${(D.goal / top * 100).toFixed(1)}%`);
  $('#weeks').innerHTML = some.map(([k, h]) => `<li><span${k === now ? '' : ' class="mut"'}>${k === now ? 'This week' : esc(day(k))}</span><span class="track"><i style="width:${(h / top * 100).toFixed(1)}%"></i></span><b>${h.toFixed(1)} h</b></li>`).join('');
  $('#all-weeks').hidden = list.length === some.length;
  set('#all-weeks', `All ${list.length} weeks`);
  set('#goal', `The mark on each line is your goal of ${D.goal} h.`);
  set('#forecast', forecast());
}
function openHours() { $('#edit').open = true; location.hash = '#hours'; }
function form() {
  $('#a-p').innerHTML = `<option value="${FREE}"${S.free ? ' selected' : ''}>${name(FREE)}</option>` + D.projects.map(p => `<option${p.id === S.id && !S.free ? ' selected' : ''}>${esc(p.id)}</option>`).join('');
  $('#a-d').value = $('#a-d').max = key();
  $('#a-m').value = '';
  entries();
}
function entries() {
  const list = [...S.sessions].sort((a, b) => b.day.localeCompare(a.day) || b.start - a.start).slice(0, 40), long = list.find(s => s.sec > 4 * 3600);
  $('#long').hidden = !long;
  if (long) $('#long').textContent = `${name(long.p)} on ${day(long.day)} has ${span(long.sec)} in one go. If the timer kept running, correct the minutes.`;
  $('#log').innerHTML = list.map(s => `<li data-id="${esc(s.id)}"><span>${esc(name(s.p))}, ${esc(day(s.day))}</span><input id="m-${esc(s.id)}" type="number" inputmode="numeric" min="1" max="1440" value="${Math.max(1, Math.round(s.sec / 60))}" aria-label="Minutes for ${esc(name(s.p))} on ${esc(day(s.day))}"><span class="mut">min</span><button type="button" aria-label="Delete ${esc(name(s.p))} on ${esc(day(s.day))}">×</button></li>`).join('')
    || '<li class="mut">No hours yet. Start the timer or add time above.</li>';
}
function setSessions(list) { S.sessions = list; paint(); entries(); }

/* ---------- Message and forecast ---------- */
function messages() {
  if (!S.ready) return S.off ? [{ text: 'Your saved progress isn’t here right now. This is the state of your last session with Claude.' }] : [];
  const out = [], today = key(), here = place(current().id);
  if (running() > 4 * 3600) out.push({ text: `The timer has been running for ${span(running())}. If you forgot it, pause it and correct the minutes.` });
  for (const d of D.dates) {
    const near = d.before && place(d.before) - here <= 2;
    if (d.fixes) {
      const open = openFixes(stop(d.fixes));
      if (near && open.length) out.push({ text: `${many(open.length, 'fix').replace('fixs', 'fixes')} ${open.length === 1 ? 'is' : 'are'} open in project ${d.fixes}, about ${total(open.map(f => f.min))} minutes. ${d.text}`, go: d.fixes, label: `Open ${d.fixes}` });
    } else if (d.before ? near && here < place(d.before) : today >= d.show && today <= d.until) out.push({ text: d.text });
  }
  return out.filter(m => m.go !== S.id);
}
function forecast() {
  const known = D.projects.filter(p => p.ph > 0 && share(p) === 1 && logged(p.id) > 0);
  if (!S.ready) return 'It needs your saved hours.';
  if (known.length < 2) return `No forecast yet. It needs the logged hours of two finished projects${known.length ? '. One is done' : ', so B01 and B02 will do'}.`;
  const factor = total(known.map(p => logged(p.id) / 3600)) / total(known.map(p => p.h)), today = key();
  const mine = S.sessions.filter(s => s.p !== FREE);   // time without a project doesn't bring the portfolio closer
  const first = mine.map(s => s.day).sort()[0], from = plus(today, -41) > first ? plus(today, -41) : first;
  const pace = (since(from) - since(from, FREE)) / 3600 / Math.max(1, (gap(from, today) + 1) / 7);
  const left = to => total(D.projects.filter(p => p.ph > 0 && p.ph <= to && !finished(p)).map(p => p.h * factor * (1 - share(p))));
  if (pace < .5) return 'No forecast: you logged almost no project hours in the last six weeks.';
  const ready = plus(today, Math.ceil(left(3) / pace * 7)), goal = '2027-12-31', month = k => noon(k).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const late = ready > goal, need = left(3) / Math.max(1, gap(today, goal) / 7);
  return `At ${pace.toFixed(1)} h a week, the portfolio is ready in ${month(ready)}. ${late ? `The goal is December 2027, which needs ${need.toFixed(1)} h a week.` : 'That is in time for December 2027.'} You need ${factor.toFixed(1)} times the planned hours.`;
}
let allMessages = false;
function note() {
  const list = messages(), more = list.length - 1;
  const html = (allMessages ? list : list.slice(0, 1)).map(m => `<p>${esc(m.text)}${m.go ? ` <a class="go" href="#today/${esc(m.go)}">${esc(m.label)}</a>` : ''}</p>`).join('') + (more > 0 && !allMessages ? `<p><button class="link" type="button" id="more">${more} more</button></p>` : '');
  if ($('#note').dataset.t !== html) { $('#note').dataset.t = html; $('#note').innerHTML = html; }
}

/* ---------- Path ---------- */
function path() {
  const here = current(), all = total(D.projects.map(p => finished(p) ? 1 : share(p))) / D.projects.length * 100;
  const old = [...document.querySelectorAll('#phases details')], open = old.length ? old.filter(d => d.open).map(d => +d.dataset.n) : [here.ph];
  $('#far').style.width = `${all.toFixed(1)}%`;
  set('#pct', `${Math.round(all)} % done`);
  $('#phases').innerHTML = [{ n: 0, name: 'First projects' }, ...D.phases].map(g => `<details class="phase" data-n="${g.n}"${open.includes(g.n) ? ' open' : ''}><summary><h3>${esc(g.name)}</h3><span class="mut">${esc(g.when ?? '')}</span></summary>
    ${g.goal ? `<p>${esc(g.goal)}.</p>` : ''}<ul>${D.projects.filter(p => p.ph === g.n).map(p => `<li><a href="#today/${p.id}"${p === here ? ' class="here"' : ''}><span class="n">${p.id}</span><span>${esc(p.t)}</span><span class="mut">${p.eval ? `grade ${esc(p.eval.grade)}` : share(p) ? `${doneCount(p)} of ${p.ms.length}` : ''}</span></a></li>`).join('')}</ul></details>`).join('');
}

/* ---------- The project on the first page ---------- */
const DOCS = { concepts: 'Concepts', task: 'Task', evaluation: 'Evaluation' };
const reading = (p, x) => `First read <a class="go" href="#read/${p.id}/concepts/${x.read.match(/\d+/)?.[0] ?? ''}">${esc(x.read.includes(',') ? `sections ${and(x.read.replaceAll('§', ''))}` : x.read.replaceAll('§', 'section '))}</a>${x.core ? `, then do exercise${x.core.includes(',') ? 's' : ''} ${esc(and(x.core))}` : ''}${x.quick ? `${x.core ? ' and' : ', then'} quickly check ${esc(and(x.quick))}` : ''}.`;
const row = (id, n, title, body, now) => `<details id="${id}"${now ? ' open' : ''}><summary><span class="n">${n}</span><span>${title}</span></summary><div class="in">${body}</div></details>`;
let drawn = '';
function project() {
  const p = stop(S.id), e = p.eval, here = current().id, off = S.ready ? '' : ' disabled', next = openMilestone(p), left = openFixes(p);
  const sig = JSON.stringify([p.id, here, S.ready, S.off, p.ms.map((m, i) => state(p, i + 1) === 'done'), S.progress[p.id]?.fixes]);
  if (sig === drawn) { spent(p); return; }
  const same = drawn.startsWith(`["${p.id}"`), open = same ? [...document.querySelectorAll('#steps details[open]')].map(d => d.id) : [], focus = same && document.activeElement?.id;
  if (same) H.text = $('#tried')?.value ?? H.text;
  drawn = sig;
  $('#project').innerHTML = `<h2><span class="mut">${p.id}</span> ${esc(p.t)}</h2>
    ${p.docs.length ? `<p class="row">${Object.keys(DOCS).filter(d => p.docs.includes(d)).map(d => `<a class="link go" href="#read/${p.id}/${d}">${DOCS[d]}</a>`).join('')}</p>` : ''}
    ${e ? `<p>${e.score} %, grade ${esc(e.grade)}. Weakest: ${[...e.crit].sort((a, b) => a[1] - b[1]).slice(0, 2).map(([t, v]) => `${esc(t.toLowerCase())} (${v} of 4)`).join(' and ')}.</p>` : ''}
    <p class="mut" id="spent"></p>${p.id !== here ? `<p><a class="link go" href="#today/${here}">Back to ${here}</a></p>` : ''}`;
  spent(p);
  if (!S.ready && !S.off) { $('#steps').innerHTML = '<p class="mut">Loading your progress…</p>'; return; }
  const step = (m, i) => {
    const n = i + 1, done = state(p, n) === 'done', now = n === next && !left.length;
    return `<li data-m="${n}"${now ? ' class="now"' : ''}>${row(`m-${n}`, n, esc(m.t), `${n === next && p.prep?.[n] ? `<p>${reading(p, p.prep[n])}</p>` : ''}<p class="mut">${inline(upper(m.d))}</p>
      <div class="row"><button class="line" type="button" id="set-${n}" data-set="${done ? 'todo' : 'done'}"${off}>${done ? 'Not done yet' : 'Mark as done'}</button>${done ? '' : `<button class="link" type="button" id="stuck-${n}" data-stuck="${n}">I’m stuck</button>`}</div>${done ? '' : `<div class="help" data-m="${n}"></div>`}`, now)}</li>`;
  };
  const items = p.ms.map((m, i) => ({ html: step(m, i), done: state(p, i + 1) === 'done' })), ready = items.filter(x => x.done);
  $('#steps').innerHTML = (e ? left.length
      ? `<p class="big" id="fixhead">${left.length} ${left.length === 1 ? 'fix' : 'fixes'} left, about ${total(left.map(f => f.min))} minutes</p>` : `<p class="big" id="fixhead">All fixes are done</p><p>Say “evaluate project ${p.id}” in Claude Code for a new grade.</p>` : '')
    + (e ? `<div class="fix">${e.fixes.map((f, i) => `<label><input type="checkbox" id="fix-${p.id}-${i}" data-fix="${i}"${S.progress[p.id]?.fixes?.[fixKey(p, i)] ? ' checked' : ''}${off}><span>${inline(f.t)}${f.d ? `<small>${inline(upper(f.d))}</small>` : ''}</span><span class="mut">${f.min} min</span></label>`).join('')}</div>` : '')
    + (!p.ms.length ? `<p>The brief for ${p.id} isn’t written yet. Briefs come one phase ahead, so they fit what you know by then.</p>` : '')
    + (p.ms.length && !next && !e ? `<p class="big">All ${p.ms.length} milestones are done</p><p>Say “evaluate project ${p.id}” in Claude Code. It starts with a 30 to 45 minute test without help.</p>` : '')
    + `<ol>${items.filter(x => !x.done).map(x => x.html).join('')}</ol>`
    + (ready.length ? row('done', '', `${ready.length} done`, `<ol>${ready.map(x => x.html).join('')}</ol>`) : '')
    + (!e && next ? row('watch', '', 'Your usual mistakes', D.watch.map(w => `<p>${esc(w.t)}. <span class="mut">${esc(w.d)}</span></p>`).join('')) : '');
  for (const id of open) if ($(`#${id}`) && !$(`#done #${id}`)) $(`#${id}`).open = true;   // what was open stays open
  if (focus) { $(`#${focus}`)?.focus({ preventScroll: true }); if (document.activeElement?.id !== focus) $('#steps summary')?.focus({ preventScroll: true }); }
  help();
}
const spent = p => set('#spent', `${logged(p.id) ? `${span(logged(p.id))} of about` : 'About'} ${Math.round(p.h * 2) / 2} h`);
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
    renderer: {
      checkbox: ({ checked }) => `<span class="tick${checked ? ' on' : ''}"></span>`,
      image: ({ href, text }) => /^img\/[\w-]+\.svg$/.test(href) ? `<span data-img="${esc(href.slice(4))}">${esc(text)}</span>` : esc(text),   // only a project's own pictures
    },
  });
}).catch(e => { tools = null; throw e; });
/* KaTeX has no µ and ² of its own, but µV²/Hz is the unit of every EEG spectrum. */
const units = tex => tex.replace(/\\text\{([^{}]*)\}/g, (_, t) => `\\text{${t.replace(/µ/g, '$\\mu$').replace(/²/g, '$^2$')}}`).replace(/µ/g, '\\mu ').replace(/²/g, '^2');
async function rich(text, from = S.id) {
  await reader();
  const page = DOMPurify.sanitize(marked.parse(String(text)), { RETURN_DOM_FRAGMENT: true, FORBID_ATTR: ['style'], FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'img', 'svg', 'math'] });
  for (const el of page.querySelectorAll('[data-tex]')) katex.render(units(el.dataset.tex), el, { displayMode: el.className === 'math', throwOnError: false });
  for (const el of page.querySelectorAll('[data-img]')) {
    const img = document.createElement('img');
    Object.assign(img, { src: `docs/img/${from}-${el.dataset.img}`, alt: el.textContent });
    el.replaceWith(img);
  }
  for (const a of page.querySelectorAll('a')) {
    const to = a.getAttribute('href') ?? '', other = to.match(/(?:^|\/)(\d\d|B\d\d)_[^/]*\/([^/#]*)/), file = other?.[2] ?? to, id = other?.[1] ?? from;
    const tab = /^CONCEPTS\.md/.test(file) ? 'concepts' : /^evaluation\.md/.test(file) ? 'evaluation' : other && /\.md$/.test(file) && !/answers|notes|process/i.test(file) ? 'task' : '';
    if (/^https?:/.test(to)) Object.assign(a, { target: '_blank', rel: 'noopener' });
    else if (tab && stop(id)?.docs.includes(tab)) { a.href = `#read/${id}/${tab}`; }
    else a.replaceWith(...a.childNodes);
  }
  for (const t of page.querySelectorAll('table')) {
    const names = [...t.querySelectorAll('th')].map(h => { const c = h.cloneNode(true); c.querySelectorAll('.katex-mathml').forEach(m => m.remove()); return c.textContent; });   // a formula contains its text twice
    if (names.length > 2 && [...t.querySelectorAll('td')].some(c => c.textContent.length > 24)) t.className = 'stack';   // tables with sentences turn into lists on a phone
    for (const r of t.tBodies[0]?.rows ?? []) [...r.cells].forEach((c, i) => c.dataset.l = names[i] ?? '');
    const box = document.createElement('div');
    box.className = 'scroll';
    t.replaceWith(box); box.append(t);
  }
  return page;
}
let shown = 0;
async function read(id, tab, section) {
  const run = ++shown, p = stop(id), box = $('#doc');
  $('#back').href = `#today/${id}`;
  set('#back', `Back to ${id}`);
  $('#toc').hidden = true;
  if (!p?.docs.includes(tab)) { box.innerHTML = '<p>This document doesn’t exist yet.</p>'; return; }
  box.innerHTML = '<p class="mut">Opening the document…</p>';
  try {
    const answer = await fetch(`docs/${id}-${tab}.md`);
    if (!answer.ok) throw answer.status;
    const text = await rich(await answer.text(), id);
    if (run !== shown) return;
    box.replaceChildren(text);
    const heads = [...box.querySelectorAll('h2')];
    $('#toc nav').replaceChildren(...heads.map(h => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = h.textContent.replace(/\s*[—(].*$/, '');
      b.onclick = () => h.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' });
      return b;
    }));
    $('#toc').hidden = heads.length < 3;
    $('#toc').open = innerWidth >= 800;
    if (section) heads.find(h => h.textContent.startsWith(`${section}.`))?.scrollIntoView();
  } catch { if (run === shown) box.innerHTML = '<p>The document couldn’t be opened. Check your connection and try again.</p>'; }
}

/* ---------- Questions: which ones are due (rules in QUESTIONS.md) ---------- */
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

/* ---------- Questions: one at a time ---------- */
const fill = async (sel, text) => { const el = $(sel); if (!el) return; el.innerHTML = `<p>${inline(text)}</p>`; try { const page = await rich(text); if (el.isConnected) el.replaceChildren(page); } catch {} };
function newRound() { R = { queue: dueNow().slice(0, 4).map(x => x.q.id), i: 0, stage: 'ask', text: '' }; pics = []; }
const field = (label, button, extra) => `<label class="mut" for="answer">${label}</label><textarea id="answer">${esc(R.text)}</textarea><div class="pics" id="pics"></div><input id="file" type="file" accept="image/*" multiple hidden>
  <div class="row"><button class="main" type="button" id="check">${button}</button><button class="link" type="button" id="photo" hidden>Add a photo</button>${extra}</div><p class="err" id="rerr" role="alert"></p>`;
const backOn = q => { const x = progressOf(q); return x.due ? `Comes back on ${day(x.due)}.` : 'That was the third correct answer, so this question is done.'; };
function review() {
  const box = $('#ask'), q = question(R.queue[R.i]);
  $('#where').innerHTML = q ? `<h2>Question ${R.i + 1} of ${R.queue.length}</h2><p class="mut">${esc(origin(q))}</p>` : '<h2>Questions</h2>';
  if (!q) {
    const later = D.questions.map(progressOf).filter(x => x.due && !x.waiting).map(x => x.due).sort(), more = dueNow().length, next = later.find(k => k > key());
    box.innerHTML = `<p class="big">${R.queue.length ? 'Done for today' : more ? 'Ready' : 'Nothing is due today'}</p><p class="mut">${more ? `${many(more, 'question')} ${more === 1 ? 'is' : 'are'} still due.` : next ? `The next review is on ${day(next)}, with ${many(later.filter(k => k === next).length, 'question')}.` : 'New questions come when you finish a section or a test.'}</p>${more ? '<p><button class="main" type="button" id="again">Next questions</button></p>' : ''}`;
    return;
  }
  const head = `<p class="big" id="qtext" tabindex="-1">${inline(q.q)}</p>`;
  if (R.busy) box.innerHTML = `${head}<div class="think" role="status">Claude is checking your answer…</div><p><button class="link" type="button" id="halt">Stop</button></p>`;
  else if (R.stage === 'ask') box.innerHTML = `${head}${field('Answer from memory, without notes or Concepts.', 'Check my answer', '<button class="link" type="button" id="dunno">I don’t know</button>')}`;
  else if (R.stage === 'saved') box.innerHTML = `${head}<p>Your answer is saved. Claude checks it at the start of your next session.</p><p><button class="main" type="button" id="next">Next question</button></p>`;
  else {
    const a = R.stage === 'end' ? R.second : R.first, good = R.first.ok;
    const verdict = R.stage === 'hint' ? 'Not yet. Here is one hint, then try again.' : good ? 'Correct.' : a.skipped ? 'Here is the explanation.' : a.points >= 3 ? 'Correct with the hint.' : 'Still not complete.';
    box.innerHTML = `${head}<p class="score">${a.skipped ? '' : `<b>${a.points} of 4.</b> `}${verdict}</p>
      ${nothing(a.right) || a.skipped ? '' : '<div class="txt"><b>What’s right</b><div id="t-right"></div></div>'}
      ${R.stage === 'hint' ? '<div class="txt"><b>Hint</b><div id="t-hint"></div></div>' : nothing(a.missing) ? '' : '<div class="txt"><b>What’s missing</b><div id="t-missing"></div></div>'}
      ${a.explanation ? '<div class="txt"><b>The full answer</b><div id="t-full"></div></div>' : ''}
      ${R.stage === 'hint' ? `${field('Second try. It counts as wrong either way and comes back on ' + day(plus(key(), 3)) + '.', 'Check again', '<button class="link" type="button" id="dunno">Show the explanation</button>')}`
        : `<p class="mut">${good && progressOf(q).due ? `Correct answer ${progressOf(q).n} of 3. ` : ''}${esc(backOn(q))}</p><p><button class="main" type="button" id="next">${R.i + 1 < R.queue.length ? 'Next question' : 'Finish'}</button></p>`}`;
    fill('#t-right', a.right); fill('#t-hint', a.hint); fill('#t-missing', a.missing); fill('#t-full', a.explanation);
  }
  thumbs();
  if ($('#photo')) Promise.resolve(ask).then(fn => fn?.limits()).then(l => { if ($('#photo')) $('#photo').hidden = !l?.images; R && (R.max = Math.min(4, l?.images?.maxCount ?? 0)); }).catch(() => {});
}
async function check(text, skipped) {
  const q = question(R.queue[R.i]), second = R.stage === 'hint', photos = skipped ? [] : pics.map(p => p.blob);
  if (!text.trim() && !photos.length && !skipped) { $('#rerr').textContent = 'Write something or add a photo first. If you have no idea, tap “I don’t know”.'; return; }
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
    review(); mistakes(); paint();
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
  put(`reviews/${id}`, () => body).then(() => { S.reviews = [...S.reviews.filter(r => r.id !== id), { id, ...body }]; R.stage = 'saved'; R.text = ''; review(); paint(); }, notSaved);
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
function mistakes() {
  const list = D.questions.map(q => {
    const x = progressOf(q), old = parseFloat(q.last), points = x.last?.points ?? (/^[\d.]+\/4/.test(q.last) ? old : null);
    const newest = S.reviews.filter(r => r.q === q.id && r.points != null).sort((a, b) => b.at - a.at)[0];
    const same = newest && (newest === x.last || !x.last && q.last.endsWith(noon(newest.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })));   // QUESTIONS.md may hold a later answer from a session
    return { q, ...x, points, when: x.last ? day(x.last.day) : '', missing: same ? newest.missing : '' };
  }).filter(x => x.points != null && x.points < 3 && x.due);
  const open = x => x.missing && x.due > key() && !(R?.stage === 'hint' && R.queue[R.i] === x.q.id);   // never before the next attempt
  $('#mistakes').hidden = !list.length;
  set('#mistakes summary span', `Mistakes, ${list.length}`);
  $('#mistakes ul').innerHTML = list.map(x => `<li><span>${inline(x.q.q)}</span><span class="mut">${x.points} of 4${x.when ? ` on ${esc(x.when)}` : `, ${esc(x.q.last.replace(/^[\d.]+\/4,?\s*/, ''))}`}. ${x.waiting ? 'A new answer waits for its check.' : x.due <= key() ? 'Due now.' : `Comes back on ${day(x.due)}.`}</span>${open(x) ? `<details><summary class="link">What was missing</summary><div class="txt" id="miss-${x.q.id}"></div></details>` : ''}</li>`).join('');
  for (const x of list) if (open(x)) fill(`#miss-${x.q.id}`, x.missing);
}

/* ---------- Hints: they belong to a milestone ---------- */
const hintsFor = (p, m) => S.hints.filter(h => h.p === p && +h.m === +m).sort((a, b) => a.level - b.level).slice(0, 3);
function help() {
  for (const box of document.querySelectorAll('#steps .help')) {
    const m = +box.dataset.m, had = hintsFor(S.id, m), n = had.length, on = H.p === S.id && H.m === m;
    box.innerHTML = had.map((h, i) => `<div class="txt"><b>${LEVELS[h.level - 1]}</b><div id="h-${m}-${i}"></div></div>`).join('')
      + (n > 2 ? '<p class="mut">That was the last step. Try it with this structure, and bring your attempt to Claude Code if it still doesn’t work.</p>'
        : !on ? '' : H.busy ? '<div class="think" role="status">Claude is thinking…</div><p><button class="link" type="button" id="halt">Stop</button></p>'
          : `<label class="mut" for="tried">${n ? 'What did you try with this hint?' : 'What have you tried, and what do you expect? You get a question first, then a pointer, then the structure. Never the solution.'}</label><textarea id="tried">${esc(H.text)}</textarea><div class="row"><button class="main" type="button" id="hint">${['Give me a question', 'Give me a pointer', 'Show the structure'][n]}</button></div><p class="err" id="herr" role="alert"></p>`);
    had.forEach((h, i) => fill(`#h-${m}-${i}`, h.hint));
    const b = $(`#stuck-${m}`);
    b.hidden = n > 2 || on && H.busy;
    b.textContent = on ? 'Close' : n ? 'Next hint' : 'I’m stuck';
  }
}
async function hint() {
  const text = $('#tried').value, { p: id, m } = H, p = stop(id), had = hintsFor(id, m);
  H.text = text;
  if (text.trim().length < 25) { $('#herr').textContent = 'Describe your attempt in a sentence or two first. The hint gets better, and often you see it yourself.'; return; }
  H.busy = true;
  help();
  try {
    const reply = (await claudeSays(hintPrompt(p, +m, had, text), { modelTier: 'default' })).trim(), at = Date.now(), docId = `${id}-${m}-${at}`;
    const body = { p: id, m: +m, level: had.length + 1, at, day: key(), tried: text.trim().slice(0, 2000), hint: reply.slice(0, 3000) };
    S.hints = [...S.hints, { id: docId, ...body }];
    put(`hints/${docId}`, () => body).catch(notSaved);
    H = { p: id, m, text: '' };
    help();
  } catch (e) {
    H.busy = false;
    help();
    if (e?.code !== 'cancelled') $('#herr').textContent = GONE.includes(e?.code) ? 'Claude isn’t available in the app right now. Ask for a hint in Claude Code instead.' : SAY[e?.code] ?? 'Claude didn’t answer. Your text is still here, so try again in a moment.';
  }
}

/* ---------- Coming back: within half an hour everything is as it was left, also the page and typed text ---------- */
const left = () => ({
  at: Date.now(), hash: location.hash.split('/').slice(0, 3).join('/'), id: S.id, free: S.free,   // without the section: claude.ai itself restores the scroll position
  R: R && { ...R, busy: false, text: $('#answer')?.value ?? R.text }, H: { ...H, busy: false, text: $('#tried')?.value ?? H.text },
});
const keep = () => { try { localStorage.setItem('left', JSON.stringify(left())); } catch {} };

/* ---------- Pages: #today/<project>, #path, #questions, #hours, #read/<project>/<document>/<section> ---------- */
const PAGES = ['today', 'path', 'questions', 'hours', 'read'], seen = {};
function route() {
  const [name, id, tab, section] = location.hash.slice(1).split('/'), first = !page, old = S.id;
  if (page) seen[page] = scrollY;
  if (page === 'questions' && !R.busy && $('#answer')) R.text = $('#answer').value;
  if (page === 'today') H.text = $('#tried')?.value ?? H.text;
  page = PAGES.includes(name) ? name : 'today';
  if (id && stop(id)) { if (id !== S.id) S.free = false; S.id = id; }
  for (const m of document.querySelectorAll('main')) m.hidden = m.id !== `p-${page}`;
  for (const a of document.querySelectorAll('header a:not(#now)')) a.getAttribute('href') === `#${page}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (page === 'questions') { if (!R || !R.queue[R.i]) newRound(); review(); mistakes(); reader().catch(() => {}); }
  if (page === 'hours') form();
  if (page === 'read') read(S.id, tab, section);
  paint();
  keep();
  if (first) return;
  scrollTo({ top: page === 'path' || page === 'today' && S.id === old ? seen[page] ?? 0 : 0, behavior: 'instant' });
  $(`#p-${page}`).focus({ preventScroll: true });
}
function paint() {
  set('#due', S.ready || S.off ? dueNow().length || '' : '');
  clock();
  if (page === 'today') { note(); project(); }
  if (page === 'path') path();
  if (page === 'hours') weeks();
  move();
}

/* ---------- Saved data ---------- */
const answered = new Set();
function arrived(name, sure) {
  if (sure) answered.add(name);
  if (!S.ready && answered.size === 5) { S.ready = true; S.off = ''; }
  paint();
  if (name === 'weeks' && page === 'hours' && !$('#log').contains(document.activeElement)) entries();
  if (name === 'reviews' && page === 'questions' && !R.busy && R.stage === 'ask' && !R.i && !R.text && !$('#answer')?.value && !pics.length) { newRound(); review(); }
  if (name === 'reviews' && page === 'questions') mistakes();
  if (name === 'hints' && page === 'today' && $('#steps .help') && !$('#steps').contains(document.activeElement)) help();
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
  $('#play').onclick = toggle;
  $('#for-p').onclick = () => choose($('#for-p').textContent);
  $('#for-free').onclick = () => choose(FREE);
  $('#all-weeks').onclick = () => { allWeeks = true; weeks(); };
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
    hours(s, true).then(() => toast(`${span(s.sec)} ${s.p === FREE ? 'without a project' : `for ${s.p}`} deleted.`, 'Undo', () => { setSessions([...S.sessions.filter(x => x.id !== id), s]); hours(s).catch(notSaved); }), e => { setSessions(before); notSaved(e); });
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.set) {
      const id = S.id, m = b.closest('li').dataset.m, to = b.dataset.set;
      setProgress(id, 'ms', m, to);
      if (to === 'done') toast(`Milestone ${m} is done.`, 'Undo', () => setProgress(id, 'ms', m, 'todo'));
    } else if (b.dataset.stuck) {
      const m = +b.dataset.stuck, same = H.p === S.id && H.m === m;
      H = { p: S.id, m: same ? 0 : m, text: same ? $('#tried')?.value ?? H.text : H.p === S.id && H.last === m ? H.text : '', last: m };
      help(); $('#tried')?.focus();
    }
    else if (b.dataset.pic) { pics.splice(+b.dataset.pic, 1); thumbs(); }
    else ({
      more: () => { allMessages = true; note(); }, check: () => check($('#answer').value), dunno: () => check($('#answer').value, true),
      photo: () => $('#file').click(), next: nextQuestion, again: () => { newRound(); review(); }, 'later-check': saveForLater, halt: () => call?.abort(), hint,
    })[b.id]?.();
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'file') { addPhotos([...e.target.files]); e.target.value = ''; }
    if (e.target.dataset.fix) setProgress(S.id, 'fixes', fixKey(stop(S.id), e.target.dataset.fix), e.target.checked);
  });
  const watcher = new ResizeObserver(() => { if (page === 'today') seat(); });
  watcher.observe($('#week'));
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', () => { document.hidden ? (keep(), move()) : paint(); });
  addEventListener('pagehide', keep);
  calm.addEventListener('change', move);
  let today = key(), ticks = 0;
  setInterval(() => {
    if (key() !== today) { today = key(); paint(); }
    else if (S.timer) ++ticks % 30 ? clock() : paint();
  }, 1000);
}

/* ---------- Start ---------- */
async function start(old) {
  try {
    const answer = await fetch('data.json');
    if (!answer.ok) throw answer.status;
    D = await answer.json();
  } catch { $('#steps').innerHTML = '<p>The learning plan couldn’t be loaded. Reload the page.</p>'; return; }
  let last = {};
  try { last = JSON.parse(localStorage.getItem('left')) ?? {}; } catch {}
  if (!old.at && Date.now() - last.at < 18e5) old = last;
  S.id = [old.id, last.id].find(id => id && stop(id)) ?? current().id;
  S.free = Boolean(old.free);
  if (old.R?.queue?.every(question)) R = old.R;
  if (old.H) H = old.H;
  if (old.hash && !location.hash) try { history.replaceState(null, '', old.hash); } catch {}
  window.claude?.hot?.snapshot?.(left);
  bind(); route();
  connect();
}
const hot = window.claude?.hot;
hot?.ready ? hot.ready(d => start(d ?? {})) : start(hot?.data ?? {});
}
