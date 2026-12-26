// Home page motion. Without this file, or with reduced motion, the page shows every end state.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

// The same workout, once by hand and once in the app
const sets = [['Back squat', '4 x 8', '95', '100 kg'], ['Romanian deadlift', '3 x 10', '', '80 kg'], ['Leg press', '3 x 12', '150', '160 kg'], ['Calf raise', '3 x 15', '', '45 kg']];
$('.paper ol').innerHTML = sets.map(([n, r, old, w]) => `<li><span>${n}</span><span>${r}</span><span>${old && `<s>${old}</s>`}${w}</span></li>`).join('');
$('.app ol').innerHTML = sets.map(([n, r, , w]) => `<li><span>${n}</span><span>${r}</span><span>${w}</span></li>`).join('');

// Feature strip: a second copy makes the loop seamless
$('.ticker ul').innerHTML += $('.ticker ul').innerHTML;

// Generators: a small working example of each
const choose = (box, names, on, pick) => { box.innerHTML = names.map((n, i) => `<button type="button" aria-pressed="${i === on}">${n}</button>`).join(''); const b = $$('button', box); b.forEach((e, i) => e.onclick = () => { b.forEach(x => x.setAttribute('aria-pressed', x === e)); pick(i); }); pick(on); };
const weeks = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] }, plans = { 3: 'Full body', 4: 'Upper and lower', 5: 'Upper, lower, then push, pull, legs', 6: 'Push, pull, legs, twice' };
const week = $('.week'); week.innerHTML = '<li></li>'.repeat(7);
choose($('#days'), ['3', '4', '5', '6'], 1, i => { const n = i + 3; let d = 0; [...week.children].forEach((e, k) => { const on = weeks[n].includes(k); e.className = on ? '' : 'rest'; e.textContent = on ? `D${++d}` : 'Rest'; }); $('.sum').textContent = `${n} days a week, 60 minutes each: ${plans[n].toLowerCase()}`; });
const goals = [['Build muscle', 2650, 180, 300, 81], ['Lose fat', 1950, 180, 170, 61], ['Stay fit', 2300, 150, 262, 72]], bars = $$('.macros div');
choose($('#goal'), goals.map(g => g[0]), 0, i => { const g = goals[i]; $('.kcal').textContent = `${g[1].toLocaleString('en')} kcal`; bars.forEach((b, k) => { $('i', b).style.setProperty('--p', g[k + 2] / [220, 340, 100][k]); $('i', b).style.setProperty('--c', ['#dcb44b', '#ef6f86', '#58c4f0'][k]); $('em', b).textContent = `${g[k + 2]} g`; }); });

// The Collection: real program names and counts from the app
const kinds = { h: ['Hypertrophy', 16, 'Build muscle size', '#d2506e'], s: ['Strength', 12, 'Big lifts, heavier', '#dcb44b'], c: ['Calisthenics', 8, 'Bodyweight control', '#5b95ea'], p: ['Specialization', 6, 'Bring up one area', '#ee7354'], m: ['Home', 5, 'Little or no equipment', '#64c98a'], a: ['Athletic', 3, 'Speed and conditioning', '#4fc0d8'] };
$('.fams').innerHTML = Object.values(kinds).map(([n, k, t, c]) => `<li style="--c:${c}"><b>${k}</b><span>${n}</span>${t}</li>`).join('');
$('.rows').innerHTML = [['hPush Pull Legs', 'sBeginner 5×5', 'cStreetlifting', 'pV-Taper', 'mDumbbell Full Body', 'hUpper / Lower', 'aStrength + Running', 'cCalisthenics PPL', 'hTorso / Limbs', 'sBeginner 3×5'], ['cWeighted Calisthenics', 'hFull Body A/B', 'aAthletic Strength & Power', 'sDaily Undulating Periodization', 'pGlute-Focused Upper/Lower', 'hRotating PPL', 'mNo-Equipment Full Body', 'sBlock-periodized Powerlifting', 'hClassic Bro Split', 'cGym × Calisthenics'], ['mDumbbell Upper/Lower', 'pArms & Shoulders', 'hPPL × Upper/Lower', 'cBeginner Calisthenics', 'aStrength + Conditioning', 'pLower Body', 'hHigh-Frequency Full Body', 'mSuperset Express', 'pChest & Back', 'cCalisthenics Upper/Lower'], ['hUpper / Lower / Full Body', 'mMinimum Effective Dose', 'cSkill-Focused Calisthenics', 'hFull Body A/B/C', 'pGlute-Focused Full Body', 'sBeginner 5×5', 'hUpper / Lower A/B/C', 'cStreetlifting', 'aStrength + Running', 'hPush Pull Legs']]
  .map((r, i) => `<ul${i === 3 ? ' aria-hidden="true"' : ''}>${r.map(n => `<li style="--c:${kinds[n[0]][3]}">${n.slice(1)}<small>${kinds[n[0]][0]}</small></li>`).join('')}</ul>`).join('');

// Analytics: sets per muscle over four weeks, the same sample as the phone screens
const sets4 = [['Lats', 64, '#c48a14', ['lats']], ['Chest', 56, '#dcb44b', ['chest']], ['Quads', 48, '#8d1836', ['quadriceps']], ['Shoulders', 44, '#edcb86', ['deltAnterior', 'deltLateral']], ['Glutes', 42, '#d2506e', ['glutes']], ['Triceps', 38, '#fff0c0', ['triceps']], ['Biceps', 32, '#a4532b', ['biceps']], ['Core', 24, '#77706c', ['upperAbs', 'lowerAbs', 'obliques']], ['Hamstrings', 16, '#4b4643', ['hamstrings']]];
$('.split').innerHTML = `<div>${sets4.map(([, n, c], i) => `<i style="--n:${n};--c:${c};--i:${i}"></i>`).join('')}</div>` + sets4.map(([n, k, c]) => `<span style="--c:${c}">${n} ${k}</span>`).join('');
const tell = (name, n) => { $('.read b').textContent = name; $('.read span').textContent = n ? `${n} sets in the last 4 weeks` : 'Not trained in the last 4 weeks'; };
tell('Chest', 56);
let litUp = () => {};
fetch($('.hero .phone img').src.replace(/app-analytics.*/, 'body.svg')).then(r => r.text()).then(t => {
  const src = new DOMParser().parseFromString(t, 'image/svg+xml').documentElement;
  const rest = { adductors: 'Adductors', forearms: 'Forearms', traps: 'Traps', calves: 'Calves' };
  $$('.body').forEach(box => {
    const svg = document.importNode(src, true); $('metadata', svg)?.remove();
    svg.querySelectorAll('#muscles > g').forEach(g => { if (g.children.length) g.dataset.m = g.id; });
    svg.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); svg.setAttribute('aria-hidden', 'true'); box.append(svg);
    const big = box.closest('.holo'), day = ['chest', 'deltAnterior', 'deltLateral', 'triceps'];
    if (!big) { day.forEach(m => { const g = $(`[data-m=${m}]`, box); if (g) { g.classList.add('lit'); g.style.setProperty('--v', m === 'chest' ? 100 : 55); } }); return; }
    const all = $$('[data-m]', box).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    const of = g => sets4.find(s => s[3].includes(g.dataset.m));
    const select = g => { all.forEach(x => x.classList.toggle('sel', x === g || !!of(x) && of(x) === of(g))); tell(of(g)?.[0] ?? rest[g.dataset.m] ?? 'Other', of(g)?.[1]); };
    all.forEach(g => { g.style.setProperty('--v', of(g) ? 30 + of(g)[1] * 1.1 : 0); g.addEventListener('click', () => select(g)); });
    litUp = () => all.forEach((g, i) => of(g) && setTimeout(() => g.classList.add('lit'), calm ? 0 : 160 * i));
    if (big.classList.contains('go')) litUp();
  });
}).catch(() => {});

// Appear once when scrolled to
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('go'); if (e.target.matches('.holo')) litUp(); seen.unobserve(e.target); } }), { threshold: .25 });
$$('.lede, .anatext h2, .trio p, .gyms h2, .bundle h2, .share, .join h2, .steps > h2').forEach(e => e.classList.add('up'));
$$('.up, .ring, .fan, .split, .holo').forEach(e => seen.observe(e));
for (const set of ['.seat', '.pro']) $$(set).forEach((e, i) => e.style.setProperty('--i', i));

// Athletes: the step nearest the middle picks the screen
const steps = $$('.step'), shots = $$('.deck img');
const middle = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const n = steps.indexOf(e.target); steps.forEach((s, i) => s.classList.toggle('on', i === n)); shots.forEach((s, i) => s.classList.toggle('on', i === n)); }), { rootMargin: '-49% 0px -49% 0px' });
steps.forEach(s => middle.observe(s));

// Gyms: skins change by themselves until someone picks one
const skins = [['GRITTY', '#dcb44b', '#5a0820', 'New week, new plan', 'Your next session is ready.'], ['Iron House', '#7cc4ff', '#0b3f78', 'Iron House', 'Friday hours: open 2 pm to 11 pm.'], ['Palm Club', '#ffb08a', '#8a2f12', 'Palm Club', 'New class: mobility, Monday 7 pm.'], ['North Barbell', '#d9f26b', '#3b4a0a', 'North Barbell', 'Bring a friend free this weekend.']];
const gyms = $('.gyms'), toast = $('.toast'); let skin = 0, picked = calm, wait;
$('.skins').innerHTML = skins.map(([n, a, d], i) => `<button type="button" aria-pressed="${!i}" style="--a:${a};--d:${d}">${n}</button>`).join('');
function wear(i) {
  skin = i; const [n, a, d, title, text] = skins[i];
  gyms.style.setProperty('--acc', a); gyms.style.setProperty('--deep', d);
  $('.uihead em').textContent = n; $$('.skins button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  toast.classList.remove('on'); clearTimeout(wait);
  wait = setTimeout(() => { $('b', toast).textContent = title; $('span', toast).textContent = text; toast.classList.add('on'); wait = setTimeout(() => toast.classList.remove('on'), 2600); }, 420);
}
$('.uihead em').textContent = skins[0][0];
$$('.skins button').forEach((b, i) => b.onclick = () => { picked = true; wear(i); });
let gymSeen = false; new IntersectionObserver(([e]) => gymSeen = e.isIntersecting, { threshold: .4 }).observe(gyms);
setInterval(() => { if (gymSeen && !picked && !document.hidden) wear((skin + 1) % skins.length); }, 4200);

// Waitlist: the same list as the early access page. The key is public and can only add a sign-up.
const join = $('#join'), role = () => join.role.value;
const fit = () => {
  $$('.for', join).forEach(g => { g.hidden = g.dataset.role !== role(); $$('input, select', g).forEach(e => e.disabled = g.hidden); });
  $('[for=name]', join).textContent = role() === 'gym' ? 'Contact person' : 'Full name';
};
join.addEventListener('change', e => { if (e.target.name === 'role') fit(); }); fit();
join.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
join.onsubmit = async e => {
  e.preventDefault(); const msg = $('.msg', join), btn = $('.btn', join);
  const digits = join.phone.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s().-]/g, '');
  const stop = (field, text) => { msg.textContent = text; field.setAttribute('aria-invalid', 'true'); field.focus(); };
  for (const f of $$('.fields input, .fields select, #consent', join).filter(f => !f.disabled)) {
    const label = f.labels[0].textContent;
    if (f.id === 'consent') { if (!f.checked) return stop(f, 'Please tick the box so we may contact you.'); continue; }
    if (f.required && !f.value.trim()) return stop(f, `Please fill in: ${label}.`);
    if (f === join.phone && !/^\+?\d{8,15}$/.test(digits)) return stop(f, 'Please check the phone number.');
    if (!f.checkValidity()) return stop(f, `Please check: ${label}.`);
  }
  const { role: r, email, website, ...details } = Object.fromEntries(new FormData(join));
  details.phone = digits;
  if (r === 'gym') { details.person = details.name; delete details.name; }
  const q = new URLSearchParams(location.search), utm = {}, known = ['instagram', 'tiktok', 'friend'];
  for (const k of ['source', 'medium', 'campaign', 'term', 'content']) if (q.get('utm_' + k)) utm[k] = q.get('utm_' + k).slice(0, 100);
  const from = document.referrer && new URL(document.referrer).hostname;
  const source = known.find(k => k === utm.source) || known.find(k => from && from.endsWith(k + '.com')) || (from && from !== location.hostname ? 'other' : 'direct');
  btn.disabled = true; msg.textContent = 'Sending...';
  try {
    const res = await fetch('https://lnpraurmeprnfzfervgj.supabase.co/rest/v1/rpc/wl_join', {
      method: 'POST', headers: { apikey: 'sb_publishable_6wiGQ4uLwXwLxPpITMpasA_xBifuvVy', 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ p: { role: r, email, website, details, utm, source, language: 'en', consent: true, measure: navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl } }),
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message);
    join.hidden = true; $('.done').hidden = false; $('.done').focus();
  } catch (err) {
    msg.textContent = { waitlist_busy: 'Too many attempts. Try again in ten minutes.', waitlist_phone: 'Please check the phone number.', waitlist_invalid: 'Please check your details.' }[err.message] || "We couldn't save that. Check your connection and try again.";
  } finally { btn.disabled = false; }
};
$('.done .btn').onclick = async () => {
  const url = 'https://trygritty.com/?utm_source=friend';
  try { if (navigator.share) await navigator.share({ title: 'GRITTY', url }); else { await navigator.clipboard.writeText(url); $('.done .msg').textContent = 'Link copied.'; } }
  catch (err) { if (err.name !== 'AbortError') $('.done .msg').textContent = url; }
};

// Scroll-linked motion: each value eases toward the scroll position, so a wheel click never jumps
if (!calm) {
  const left = $('.stage .left'), right = $('.stage .right'), mid = $('.mid'), cat = $('.cat'), sun = $('.sun'), deck = $('.deck'), pin = $('.pin'), swap = $('.swap'), app = $('.app'), edge = $('.edge'), sp = $('.skinphone .phone'), king = $('.hero-cat'), rows = $$('.rows ul'), wall = $('.wall'), peeks = $$('.peek .phone'), holo = $('.holo .body'), two = $$('.two .phone');
  const now = { fan: 0, hero: 0, wipe: 0, gym: 0, king: 0, wall: 0, peek: 0, holo: 0, mx: 0, my: 0, tilt: 0 }, to = { ...now, fan: 1 };
  const near = e => { const b = e.getBoundingClientRect(); return clamp((innerHeight - b.top) / (innerHeight + b.height)); };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { to.mx = e.clientX / innerWidth - .5; to.my = e.clientY / innerHeight - .5; } }, { passive: true });
  let last = performance.now();
  const frame = t => {
    const k = 1 - Math.exp(-(t - last) / 130); last = t; const h = innerHeight, small = innerWidth <= 860;
    to.hero = clamp(scrollY / h, 0, 1.4);
    const b = swap.getBoundingClientRect(); to.wipe = clamp((h * .72 - b.top) / (h * .55));
    to.gym = near(sp); to.king = near(king); to.wall = near(wall); to.peek = near($('.pair')); to.holo = near(holo);
    const a = pin.getBoundingClientRect(); to.tilt = Math.sin(steps.reduce((s, e) => s + clamp((h / 2 - e.getBoundingClientRect().top) / e.offsetHeight), 0) * Math.PI);
    for (const n in to) now[n] += (to[n] - now[n]) * (n === 'fan' ? k * .55 : k);
    if (scrollY < h * 1.6) {
      const f = now.fan, s = now.hero, out = small ? 34 : 100;
      const side = d => `translate3d(${d * f * (out + s * 16)}%, ${22 - f * 10 - s * 14 + (1 - f) * 20}%, ${-160 + s * 60}px) rotateY(${d * f * (-26 + s * 16) + now.mx * 8}deg) rotateZ(${d * f * (5 - s * 4)}deg)`;
      left.style.transform = side(-1); right.style.transform = side(1);
      mid.style.transform = `translate3d(0, ${(1 - f) * 26 - s * 12}%, 0) rotateY(${now.mx * 10}deg) rotateX(${-now.my * 6}deg)`;
      cat.style.transform = `translate3d(${now.mx * 14}px, ${(1 - clamp(f * 1.6 - .6)) * 95 + Math.sin(t / 900) * 1.5}%, 0) rotate(${now.mx * 8}deg)`;
      sun.style.transform = `translate3d(0, ${(1 - f) * 8 + s * 9}%, 0)`;
    }
    if (a.top < h && a.bottom > 0) deck.style.transform = `rotateY(${now.tilt * 14 + now.mx * 8}deg) rotateX(${-now.my * 5}deg) translateY(${Math.sin(t / 1400) * 5}px)`;
    if (b.top < h && b.bottom > 0) { app.style.clipPath = `inset(-1px ${100 - now.wipe * 100}% -1px -1px round 26px)`; edge.style.transform = `translateX(${now.wipe * 100}%)`; edge.style.opacity = now.wipe > .985 || now.wipe < .015 ? 0 : 1; }
    rows.forEach((r, i) => r.style.transform = `translate3d(${(now.wall - .5) * (i % 2 ? 1 : -1) * 620}px, 0, 0)`);
    $('.phone', wall).style.transform = `scale(${.9 + Math.sin(clamp(now.wall) * Math.PI) * .1})`;
    peeks.forEach((p, i) => p.style.transform = `translateY(${(1 - clamp(now.peek * (small ? 3 - i : 2.1) - (small ? i * .2 : i * .12))) * 44}%)`);
    holo.style.transform = `rotateY(${(now.holo - .5) * 50 + now.mx * 22}deg)`;
    two.forEach((p, i) => p.style.transform = `translateY(${(.5 - now.holo) * (i ? 230 : 70)}px) rotate(${i ? 4 : -4}deg)`);
    sp.style.transform = `translateY(${(.5 - now.gym) * 70}px) rotateY(${-16 + now.gym * 22 + now.mx * 8}deg) rotateZ(${3 - now.gym * 5}deg)`;
    king.style.transform = `translateY(${(1 - clamp(now.king * 2.2)) * 45}%) rotate(${Math.sin(t / 1100) * 1.4}deg)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
} else { $$('.ring, .fan, .up, .split').forEach(e => e.classList.add('go')); }
}
