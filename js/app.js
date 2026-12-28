(() => {
  const { blocks, allSteps, stepIndex, winMessages, externalResources, schedule, diagrams, mockPapers, blindCards, cheatSheetHtml } = window.DD_DATA;
  const store = window.DD_STORAGE;
  const root = document.getElementById('app-root');

  let activeMockId = 'may2026';
  let timerSec = 120 * 60;
  let timerHandle = null;
  let timerRunning = false;
  let mockRevealed = {};

  let blindFilter = 'all';
  let blindOrder = blindCards.map((c) => c.id);
  let blindPos = 0;
  let blindRevealed = false;

  let cachedFiles = null;
  let fileQuery = '';
  let currentModalVideoId = null;

  // ---------- Helpers ----------
  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function normAnswer(s) {
    return String(s ?? '')
      .trim()
      .toUpperCase()
      .replace(/[−–—]/g, '-')
      .replace(/[\s,_()]+/g, (m) => (m.includes(',') ? ',' : ''))
      .replace(/^ΣM|^M/g, '')
      .replace(/['’′`]/g, "'")
      .replace(/^[\(]|[\)]$/g, (x) => x)
      .replace(/\s+/g, '');
  }

  function normExpr(s) {
    return String(s ?? '')
      .trim()
      .toUpperCase()
      .replace(/[−–—]/g, '-')
      .replace(/['’′`]/g, "'")
      .replace(/·|⋅|\*/g, '')
      .replace(/\s+/g, '')
      .replace(/^\+/, '');
  }

  function answersMatch(userRaw, acceptedList) {
    const u1 = normExpr(userRaw).replace(/[,_]/g, '');
    const u2 = normExpr(userRaw);
    const uNoParens = u1.replace(/[()]/g, '');
    if (!u1) return false;
    return acceptedList.some((acc) => {
      const a1 = normExpr(acc).replace(/[,_]/g, '');
      const a2 = normExpr(acc);
      if (u2 === a2 || u1 === a1) return true;
      if (a2.startsWith('(') && a2.endsWith(')') && !a2.slice(1, -1).includes('(')) {
        if (uNoParens === a1.replace(/[()]/g, '')) return true;
      }
      // Handle leading zeros for binary answers carefully only if explicitly listed
      return false;
    });
  }

  function getStep(stepId) {
    return allSteps[stepIndex[stepId] ?? 0];
  }

  function stepStats(step) {
    const st = store.get();
    const total = step.questions.length;
    const solved = step.questions.filter((q) => st.qStatus[q.id] === 'solved').length;
    const anyWatched = step.videos.length === 0 || step.videos.some((v) => st.watchedVideos[v.id || v.url]);
    const conceptOk = !!st.conceptDone[step.id];
    const done = !!st.stepDoneManual[step.id] || (total > 0 && solved === total);
    const pct = done ? 100 : total === 0 ? 0 : Math.round((solved / total) * 100);
    return { total, solved, anyWatched, conceptOk, done, pct };
  }

  function blockStats(block) {
    const total = block.steps.length;
    let done = 0, solvedQ = 0, totalQ = 0;
    block.steps.forEach((s) => {
      const ss = stepStats(s);
      if (ss.done) done++;
      solvedQ += ss.solved;
      totalQ += ss.total;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    const qPct = totalQ ? Math.round((solvedQ / totalQ) * 100) : 0;
    const effPct = Math.max(pct, qPct);
    const marksUnlocked = block.id === 'b6' ? 0 : (totalQ ? (solvedQ / totalQ) * block.marks : 0);
    return { total, done, solvedQ, totalQ, pct, qPct, effPct, marksUnlocked };
  }

  function globalStats() {
    let stepsDone = 0, solvedQ = 0, totalQ = 0, marksRaw = 0;
    blocks.forEach((b) => {
      const bs = blockStats(b);
      stepsDone += bs.done;
      solvedQ += bs.solvedQ;
      totalQ += bs.totalQ;
      if (b.id !== 'b6') marksRaw += bs.marksUnlocked;
    });
    const stepsLeft = allSteps.length - stepsDone;
    const overallPct = Math.round((stepsDone / allSteps.length) * 100);
    const qPct = totalQ ? Math.round((solvedQ / totalQ) * 100) : 0;
    const marks = Math.min(40, Math.round(marksRaw * 10) / 10);
    return { stepsDone, totalSteps: allSteps.length, stepsLeft, solvedQ, totalQ, overallPct, qPct, marks };
  }

  function pickNextIncompleteStepId() {
    for (const s of allSteps) {
      if (!stepStats(s).done) return s.id;
    }
    return allSteps[0].id;
  }

  function toast(msg, kind = 'emerald') {
    const c = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${kind === 'amber' ? 'amber' : ''}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 3200);
  }

  function fireConfetti(count = 26) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = document.getElementById('confetti-layer');
    const colors = ['#6c8cff', '#2fd08d', '#f5b342', '#45b7ff', '#ff6b7d', '#a78bfa'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = `${Math.random() * 0.28}s`;
      p.style.animationDuration = `${1.05 + Math.random() * 0.6}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 1900);
    }
  }

  function updateHeader() {
    const g = globalStats();
    const st = store.get();
    document.getElementById('hdr-steps').textContent = `${g.stepsDone}/${g.totalSteps}`;
    document.getElementById('hdr-marks').textContent = `${g.marks % 1 === 0 ? g.marks : g.marks.toFixed(1)}/40m`;
    document.getElementById('hdr-streak').textContent = String(st.streak || 0);
    document.getElementById('global-progress-fill').style.width = `${Math.max(g.overallPct, g.qPct)}%`;

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === st.activeView);
    });
  }

  function updateCountdown() {
    const target = new Date('2026-12-22T12:00:00+05:30').getTime();
    const diff = target - Date.now();
    const el = document.getElementById('countdown-text');
    if (!el) return;
    if (diff <= 0) {
      el.textContent = 'Exam window · Practice Mode';
      return;
    }
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    el.textContent = `Exam in ${hrs}h ${String(mins).padStart(2, '0')}m · Tue 12 PM`;
  }

  function fileUrl(rel) {
    return '/files/' + rel.split('/').map(encodeURIComponent).join('/');
  }

  async function openLocalFile(rel) {
    if (!store.isServerOnline()) {
      toast('Start via server.py to open local college files directly.', 'amber');
      return;
    }
    try {
      const res = await fetch('/api/open', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rel })
      });
      const data = await res.json();
      if (data.ok) toast(`Opening ${data.opened} on your Mac…`);
      else toast(data.error || 'Could not open file.', 'amber');
    } catch (_) {
      toast('Server offline — launch start.command.', 'amber');
    }
  }

  function setView(view, opts = {}) {
    const st = store.get();
    st.activeView = view;
    if (opts.stepId) {
      st.activeStepId = opts.stepId;
      const s = getStep(opts.stepId);
      const firstUnsolved = s.questions.findIndex((q) => st.qStatus[q.id] !== 'solved');
      st.activeQIdx = opts.qIdx ?? (firstUnsolved >= 0 ? firstUnsolved : 0);
    }
    if (opts.mockId) {
      activeMockId = opts.mockId;
      const paper = mockPapers.find((p) => p.id === activeMockId);
      if (paper && !timerRunning) timerSec = paper.durationMin * 60;
    }
    store.save();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---------- Modals ----------
  function openVideoModal(video) {
    const modal = document.getElementById('video-modal');
    const frame = document.getElementById('video-iframe');
    const ext = document.getElementById('video-modal-ext');
    const title = document.getElementById('video-modal-title');
    const ch = document.getElementById('video-modal-channel');
    const markBtn = document.getElementById('video-modal-mark-watched');

    if (!video.id) {
      window.open(video.url, '_blank', 'noopener,noreferrer');
      return;
    }
    currentModalVideoId = video.id;
    title.textContent = video.title;
    ch.textContent = `${video.channel} · ${video.lang} · Watch at ${video.speed || '1.5x'}`;
    ext.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0&autoplay=1`;
    markBtn.textContent = store.get().watchedVideos[video.id] ? '✓ Already watched' : '✓ Done watching — mark watched';
    modal.classList.remove('hidden');
  }

  function closeVideoModal() {
    document.getElementById('video-modal').classList.add('hidden');
    document.getElementById('video-iframe').src = '';
    currentModalVideoId = null;
  }

  // ---------- Render: Roadmap View ----------
  function renderRoadmap() {
    const g = globalStats();
    const st = store.get();
    const nextStepId = pickNextIncompleteStepId();
    const nextStep = getStep(nextStepId);

    root.innerHTML = `
      <div class="hero-grid">
        <section class="hero-card">
          <span class="eyebrow">2026CSAE101-R26 · Bennett University · Do This → Then This</span>
          <h1>Digital Design Study Hub</h1>
          <p class="hero-sub">Every single step pairs verified <strong>Neso Academy &amp; Gate Smashers</strong> video links right at the top with your <strong>Bennett LMS decks</strong>, <strong>all 3 real PYQs</strong> (May 2026, May 2025, Mar 2025), and <strong>Module I–III Tutorial Banks</strong> — one question at a time with instant feedback.</p>
          <div class="btn-row">
            <button class="btn btn-primary btn-lg" id="btn-continue-step">
              ${g.stepsDone === 0 ? `Start Step ${nextStep.id}: ${esc(nextStep.title.split('(')[0].trim())} →` : `Continue Step ${nextStep.id} →`}
            </button>
            <button class="btn btn-secondary btn-lg" data-nav="mock">May 2026 Mock</button>
            <button class="btn btn-ghost" data-nav="cheatsheet">2-Page Cheat Sheet</button>
          </div>
          <div class="hero-metrics">
            <div class="metric-box"><div class="num" style="color:var(--accent)">${g.overallPct}%</div><div class="lbl">${g.stepsDone}/${g.totalSteps} steps done</div></div>
            <div class="metric-box"><div class="num" style="color:var(--emerald)">${g.solvedQ}/${g.totalQ}</div><div class="lbl">PYQ &amp; tut Qs cleared</div></div>
            <div class="metric-box"><div class="num" style="color:var(--sky)">${g.marks % 1 === 0 ? g.marks : g.marks.toFixed(1)}/40</div><div class="lbl">marks unlocked</div></div>
            <div class="metric-box"><div class="num" style="color:var(--amber)">${g.stepsLeft}</div><div class="lbl">steps left to go</div></div>
          </div>
          <div class="flow-strip">
            <span class="flow-node">① Watch Video (1.5x)</span><span class="flow-arrow">→</span>
            <span class="flow-node">② Quick Concept</span><span class="flow-arrow">→</span>
            <span class="flow-node">③ Solve PYQs 1-by-1</span><span class="flow-arrow">→</span>
            <span class="flow-node" style="color:var(--emerald)">④ Step Done &amp; Progress ↑</span>
          </div>
        </section>

        <aside class="card exam-meta-card">
          <div>
            <span class="eyebrow">Exam Snapshot</span>
            <h3 style="margin:4px 0 12px;">Tuesday, Dec 22, 2026</h3>
            <div class="meta-list">
              <div class="meta-row"><span>Time &amp; Seat</span><strong>12:00–2:00 PM · <span class="mono">P-LH-102 - 34</span></strong></div>
              <div class="meta-row"><span>Reporting</span><strong>Seated by 11:45 AM (leave 11:25)</strong></div>
              <div class="meta-row"><span>Paper Pattern</span><strong class="mono">Sec A 6/8×2 · B 2×6 · C 2×8</strong></div>
              <div class="meta-row"><span>Total Marks</span><strong>40 Marks (CA:ESE = 60:40)</strong></div>
              <div class="meta-row"><span>Pass Cutoff</span><strong style="color:var(--amber)">40% agg + ESE &gt; 0</strong></div>
              <div class="meta-row"><span>Best Streak</span><strong class="mono" style="color:var(--emerald)">${st.bestStreak || 0} wins · ${st.xp || 0} XP</strong></div>
            </div>
          </div>
          <div class="btn-row" style="justify-content:space-between;">
            <span class="small muted">Auto-saved locally${store.isServerOnline() ? ' + progress.json ✓' : ''}</span>
            <button class="btn btn-sm btn-ghost" id="btn-open-settings">Backup / Reset</button>
          </div>
        </aside>
      </div>

      <div class="section-head">
        <h2>Game Plan Timeline</h2>
        <span class="small muted">~13 hrs total across Blocks 1–6 · Stop on time &amp; sleep!</span>
      </div>
      <div class="schedule-strip">
        ${schedule.map((sc) => `
          <div class="sched-card ${sc.active ? 'now' : ''}">
            <div class="when">${esc(sc.when)}</div>
            <h4>${esc(sc.title)}</h4>
            <p>${esc(sc.desc)}</p>
          </div>`).join('')}
      </div>

      <div class="section-head">
        <h2>Full 35-Step Syllabus Roadmap</h2>
        <span class="small muted">Click any step to open its videos, notes, and PYQ drill</span>
      </div>
      <div class="blocks-grid">
        ${blocks.map((b) => {
          const bs = blockStats(b);
          const allDone = bs.done === bs.total;
          return `
            <article class="block-card">
              <div class="block-head">
                <div class="block-title-wrap">
                  <div class="block-num ${allDone ? 'done' : ''}">${allDone ? '✓' : b.num}</div>
                  <div>
                    <h3>Block ${b.num}: ${esc(b.title)}</h3>
                    <small>${esc(b.co)} · <strong>${b.marks}m</strong> · ${esc(b.est)} · ${esc(b.priority)}</small>
                  </div>
                </div>
                <div class="block-prog">
                  <div class="progress-bar" style="flex:1"><div class="progress-fill ${allDone ? 'done' : ''}" style="width:${bs.effPct}%"></div></div>
                  <span class="pct">${bs.effPct}%</span>
                  <span class="badge ${allDone ? 'badge-emerald' : 'badge-accent'}">${bs.done}/${bs.total}</span>
                </div>
              </div>
              <div class="step-grid">
                ${b.steps.map((s) => {
                  const ss = stepStats(s);
                  const isCurrent = s.id === nextStepId && !ss.done;
                  return `
                    <button class="step-tile ${ss.done ? 'done' : ''} ${isCurrent ? 'current' : ''}" data-open-step="${s.id}">
                      <div class="step-tile-top">
                        <span class="step-id">Step ${s.id}</span>
                        <span class="badge ${ss.done ? 'badge-emerald' : isCurrent ? 'badge-accent' : s.priority === 'HIGH' ? 'badge-amber' : ''}">
                          ${ss.done ? '✓ DONE' : isCurrent ? 'UP NEXT' : esc(s.yield)}
                        </span>
                      </div>
                      <h4>${esc(s.title)}</h4>
                      <div class="progress-bar sm"><div class="progress-fill ${ss.done ? 'done' : ''}" style="width:${ss.pct}%"></div></div>
                      <div class="step-tile-meta">
                        <span>${s.videos.length} video${s.videos.length === 1 ? '' : 's'} · ${s.est}</span>
                        <span class="mono">${ss.solved}/${ss.total} Qs</span>
                      </div>
                    </button>`;
                }).join('')}
              </div>
            </article>`;
        }).join('')}
      </div>

      <div class="section-head">
        <h2>All Connected Sources &amp; Hubs</h2>
        <span class="small muted">Pulled from 94sgpa.vercel.app, Bennett LMS, BTLAP &amp; faculty emails</span>
      </div>
      <div class="video-grid">
        ${externalResources.map((r) => `
          <a class="video-card" href="${r.url}" target="_blank" rel="noopener noreferrer" style="color:inherit;">
            <div class="video-card-top">
              <strong style="font-size:0.88rem">${esc(r.name)}</strong>
              <span class="badge badge-sky">${esc(r.tag)}</span>
            </div>
            <span class="small muted">${esc(r.desc)}</span>
          </a>`).join('')}
      </div>`;

    root.querySelector('#btn-continue-step').addEventListener('click', () => setView('study', { stepId: nextStepId }));
    root.querySelector('#btn-open-settings').addEventListener('click', openSettingsModal);
    root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.nav)));
    root.querySelectorAll('[data-open-step]').forEach((b) => b.addEventListener('click', () => setView('study', { stepId: b.dataset.openStep })));
  }

  // ---------- Render: Study Workspace View ----------
  function renderStudy() {
    const st = store.get();
    const step = getStep(st.activeStepId);
    const idx = stepIndex[step.id];
    const prevStep = idx > 0 ? allSteps[idx - 1] : null;
    const nextStep = idx < allSteps.length - 1 ? allSteps[idx + 1] : null;
    const ss = stepStats(step);
    const g = globalStats();

    if (st.activeQIdx < 0 || st.activeQIdx >= step.questions.length) st.activeQIdx = 0;
    const q = step.questions[st.activeQIdx];
    const qState = st.qStatus[q.id];

    const do1Done = ss.anyWatched;
    const do2Done = ss.conceptOk || ss.solved > 0;
    const do3Done = ss.solved === ss.total && ss.total > 0;
    const do4Done = ss.done;

    const railHtml = blocks.map((b) => {
      const bs = blockStats(b);
      return `
        <div class="rail-block">
          <div class="rail-block-head"><span>B${b.num} · ${esc(b.short)}</span><span>${bs.done}/${bs.total}</span></div>
          ${b.steps.map((s) => {
            const sx = stepStats(s);
            return `
              <button class="rail-step ${s.id === step.id ? 'active' : ''} ${sx.done ? 'done' : ''}" data-rail-step="${s.id}">
                <span class="rail-dot">${sx.done ? '✓' : s.id.split('.')[1]}</span>
                <span class="rail-step-lbl">${esc(s.id)} ${esc(s.title)}</span>
                <span class="rail-step-cnt">${sx.solved}/${sx.total}</span>
              </button>`;
          }).join('')}
        </div>`;
    }).join('');

    const resourcePackHtml = `
      <section class="resource-pack">
        <div class="resource-pack-head">
          <h3>Watch First &amp; Notes <span class="badge badge-sky">Always pinned at top</span></h3>
          <span class="small muted">Watch at <strong>1.5x</strong> speed → mark watched → crush Q1–Q${step.questions.length}!</span>
        </div>
        <div class="video-grid">
          ${step.videos.map((v) => {
            const vk = v.id || v.url;
            const watched = !!st.watchedVideos[vk];
            return `
              <div class="video-card ${watched ? 'watched' : ''}">
                <div class="video-card-top">
                  <span class="badge ${v.lang === 'Hinglish' ? 'badge-violet' : 'badge-sky'}">${esc(v.lang)} · ${esc(v.speed || '1.5x')}</span>
                  <span class="small muted">${esc(v.channel)}</span>
                </div>
                <div class="video-title">${esc(v.title)}</div>
                <div class="video-actions">
                  ${v.id ? `<button class="btn btn-sm btn-primary" data-play-vid="${esc(v.id)}">▶ Watch here</button>` : ''}
                  <a class="btn btn-sm btn-ghost" href="${v.id ? `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}` : esc(v.url)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                  <button class="btn btn-sm ${watched ? 'btn-emerald' : 'btn-secondary'}" data-toggle-watch="${esc(vk)}">${watched ? '✓ Watched' : 'Mark'}</button>
                </div>
              </div>`;
          }).join('')}
        </div>
        <div class="reading-row">
          <strong class="small" style="color:var(--text-soft)">Backup Notes / Slides:</strong>
          ${(step.readings || []).map((r) => {
            if (r.url) {
              return `<a class="file-chip" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">🌐 ${esc(r.label)} ↗</a>`;
            }
            const isPdf = r.rel.toLowerCase().endsWith('.pdf');
            if (isPdf) {
              return `<a class="file-chip" href="${fileUrl(r.rel)}" target="_blank" rel="noopener noreferrer">📄 ${esc(r.label)}</a>`;
            }
            return `<button class="file-chip" data-open-local="${esc(r.rel)}">📎 ${esc(r.label)} (Open)</button>`;
          }).join('')}
          ${step.launchView ? `<button class="btn btn-sm btn-amber" id="btn-step-launch">Open ${step.launchView === 'mock' ? 'Mock Exam' : step.launchView === 'cheatsheet' ? 'Cheat Sheet' : 'Quiz Blind'} →</button>` : ''}
        </div>
      </section>`;

    const qInputHtml = (() => {
      if (q.type === 'input') {
        return `
          <form id="q-form" class="stack">
            <label class="field-label">Your Answer
              <input type="text" id="q-single-input" autocomplete="off" placeholder="${esc(q.placeholder || 'Type your answer')}" value="${esc(st.qNotes[q.id] || '')}" />
            </label>
            <div class="btn-row">
              <button type="submit" class="btn btn-primary">Check Answer ✓</button>
              <button type="button" class="btn btn-amber" id="btn-hint">Hint</button>
              <button type="button" class="btn btn-ghost" id="btn-reveal">Reveal Solution</button>
            </div>
          </form>`;
      }
      if (q.type === 'multi-input') {
        const saved = (() => { try { return JSON.parse(st.qNotes[q.id] || '[]'); } catch { return []; } })();
        return `
          <form id="q-form" class="stack">
            <div class="input-grid">
              ${q.fields.map((f, fi) => `
                <label class="field-label">${esc(f.label)}
                  <input type="text" data-field-idx="${fi}" autocomplete="off" placeholder="${esc(f.placeholder || '')}" value="${esc(saved[fi] || '')}" />
                </label>`).join('')}
            </div>
            <div class="btn-row">
              <button type="submit" class="btn btn-primary">Check Answer ✓</button>
              <button type="button" class="btn btn-amber" id="btn-hint">Hint</button>
              <button type="button" class="btn btn-ghost" id="btn-reveal">Reveal Solution</button>
            </div>
          </form>`;
      }
      if (q.type === 'mcq') {
        return `
          <div class="mcq-options">
            ${q.options.map((opt, oi) => `<button type="button" class="mcq-opt" data-mcq="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}</button>`).join('')}
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-amber" id="btn-hint">Hint</button>
            <button type="button" class="btn btn-ghost" id="btn-reveal">Reveal Solution</button>
          </div>`;
      }
      // Self-check / derivation / diagram / Verilog
      return `
        <div class="stack">
          <label class="field-label">Scratchpad / Your Attempt (optional — write steps, Boolean algebra, or Verilog!)
            <textarea id="q-scratch" placeholder="Write your rough answer here, then reveal the model solution to grade yourself…">${esc(st.qNotes[q.id] || '')}</textarea>
          </label>
          <div class="btn-row">
            <button type="button" class="btn btn-primary" id="btn-reveal">Reveal Model Answer</button>
            <button type="button" class="btn btn-amber" id="btn-hint">Hint</button>
            <button type="button" class="btn btn-emerald" id="btn-self-win">✓ I nailed it!</button>
            <button type="button" class="btn btn-ghost" id="btn-self-retry">Need retry</button>
          </div>
        </div>`;
    })();

    const completeBannerHtml = ss.done ? `
      <div class="step-complete-banner">
        <div>
          <h3>Step ${step.id} = 100% DONE!</h3>
          <p class="small" style="margin:0;color:var(--text-soft)">Overall progress: <strong>${g.overallPct}% (${g.stepsDone}/${g.totalSteps} steps)</strong> · <strong>${g.stepsLeft}</strong> step${g.stepsLeft === 1 ? '' : 's'} left!</p>
        </div>
        ${nextStep ? `<button class="btn btn-emerald btn-lg" id="btn-banner-next">Jump to Step ${nextStep.id} →</button>` : `<button class="btn btn-emerald btn-lg" data-nav="blind">Final Blind Quiz →</button>`}
      </div>` : '';

    root.innerHTML = `
      <div class="study-layout">
        <aside class="rail" aria-label="Course step roadmap">${railHtml}</aside>
        <div class="study-main">
          ${completeBannerHtml}
          <section class="step-hero">
            <div class="step-hero-top">
              <div>
                <div class="step-hero-badges">
                  <span class="badge badge-accent">Block ${step.blockNum} · Step ${step.id}</span>
                  <span class="badge badge-sky">${esc(step.blockCo)}</span>
                  <span class="badge badge-amber">${esc(step.yield)}</span>
                  <span class="badge">${esc(step.est)}</span>
                </div>
                <h1>${esc(step.title)}</h1>
                <p class="small muted" style="margin:0">Overall: <strong>${g.overallPct}%</strong> (${g.stepsDone}/${g.totalSteps} steps) · Marks locked: <strong>${g.marks % 1 === 0 ? g.marks : g.marks.toFixed(1)}/40m</strong> · Steps left after this: <strong>${Math.max(0, g.stepsLeft - (ss.done ? 0 : 1))}</strong></p>
              </div>
              <div class="btn-row">
                ${prevStep ? `<button class="btn btn-sm btn-ghost" id="btn-prev-step">← ${prevStep.id}</button>` : ''}
                <button class="btn btn-sm ${ss.done ? 'btn-emerald' : 'btn-secondary'}" id="btn-toggle-step-done">${ss.done ? '✓ Step Done' : 'Mark Step Done'}</button>
                ${nextStep ? `<button class="btn btn-sm btn-primary" id="btn-next-step">Step ${nextStep.id} →</button>` : ''}
              </div>
            </div>

            <div class="do-strip">
              <div class="do-item ${do1Done ? 'done' : 'active'}" id="do-1">
                <div class="do-num">${do1Done ? '✓' : '1'}</div>
                <div class="do-text"><strong>Do 1 · Watch Video</strong><span>1.5x speed · links right below</span></div>
              </div>
              <div class="do-item ${do2Done ? 'done' : do1Done ? 'active' : ''}" id="do-2">
                <div class="do-num">${do2Done ? '✓' : '2'}</div>
                <div class="do-text"><strong>Do 2 · Skim Concept</strong><span>30-sec rules &amp; examples</span></div>
              </div>
              <div class="do-item ${do3Done ? 'done' : do2Done ? 'active' : ''}" id="do-3">
                <div class="do-num">${do3Done ? '✓' : '3'}</div>
                <div class="do-text"><strong>Do 3 · Solve Q1→Q${step.questions.length}</strong><span>${ss.solved}/${ss.total} cleared · 1 at a time</span></div>
              </div>
              <div class="do-item ${do4Done ? 'done' : ''}" id="do-4">
                <div class="do-num">${do4Done ? '✓' : '4'}</div>
                <div class="do-text"><strong>Do 4 · Step Done!</strong><span>${nextStep ? `Unlock Step ${nextStep.id}` : 'Exam Ready!'}</span></div>
              </div>
            </div>
          </section>

          ${resourcePackHtml}

          <section class="card concept-box">
            <details id="concept-details" ${ss.solved === 0 ? 'open' : ''}>
              <summary>
                <span>Quick Concept &amp; Worked Examples <span class="badge badge-accent">30-sec cheat sheet</span></span>
                <span class="small muted">${ss.conceptOk ? '✓ Skimmed' : 'Click to toggle'}</span>
              </summary>
              <div class="concept-content">
                ${step.conceptHtml}
                <div class="btn-row" style="margin-top:10px;">
                  <button class="btn btn-sm ${ss.conceptOk ? 'btn-emerald' : 'btn-secondary'}" id="btn-concept-done">
                    ${ss.conceptOk ? '✓ Concept skimmed — ready for questions!' : 'Got the gist → jump to questions'}
                  </button>
                </div>
              </div>
            </details>
          </section>

          <section class="drill-card" id="drill-anchor">
            <div class="drill-head">
              <div>
                <span class="eyebrow">One Question at a Time · Step ${step.id}</span>
                <h3 style="margin:2px 0 0;">Question ${st.activeQIdx + 1} of ${step.questions.length}</h3>
              </div>
              <div style="display:flex;align-items:center;gap:10px;min-width:170px;">
                <div class="progress-bar" style="flex:1"><div class="progress-fill ${ss.pct === 100 ? 'done' : ''}" style="width:${ss.pct}%"></div></div>
                <span class="mono small" style="font-weight:700">${ss.pct}%</span>
              </div>
            </div>

            <div class="q-pills">
              ${step.questions.map((qx, qi) => {
                const s = st.qStatus[qx.id];
                return `<button class="q-pill ${qi === st.activeQIdx ? 'active' : ''} ${s === 'solved' ? 'solved' : s === 'retry' ? 'retry' : ''}" data-q-idx="${qi}">Q${qi + 1}${s === 'solved' ? ' ✓' : ''}</button>`;
              }).join('')}
            </div>

            <div class="q-source-bar">
              <span class="badge ${q.tag === 'PYQ' ? 'badge-rose' : q.tag === 'LAB' ? 'badge-violet' : q.tag === 'MOCK' ? 'badge-amber' : 'badge-sky'}">${esc(q.tag)}</span>
              <span class="badge">${esc(q.source)}</span>
              <span class="badge badge-emerald">${q.marks} Mark${q.marks === 1 ? '' : 's'}</span>
              ${qState === 'solved' ? `<span class="badge badge-emerald">✓ Cleared</span>` : ''}
            </div>

            <div class="q-prompt">${q.prompt}</div>
            ${q.diagram && diagrams[q.diagram] ? `<div class="q-diagram">${diagrams[q.diagram]}</div>` : ''}
            ${qInputHtml}

            <div id="q-hint-slot"></div>
            <div id="q-feedback-slot"></div>
            <div id="q-solution-slot"></div>

            <div class="btn-row" style="justify-content:space-between;margin-top:16px;padding-top:12px;border-top:1px dashed var(--border);">
              <button class="btn btn-sm btn-ghost" id="btn-prev-q" ${st.activeQIdx === 0 ? 'disabled' : ''}>← Prev Q</button>
              <span class="small muted">Streak: <strong style="color:var(--amber)">${st.streak}</strong> · XP: <strong>${st.xp}</strong></span>
              ${st.activeQIdx < step.questions.length - 1
                ? `<button class="btn btn-sm btn-secondary" id="btn-next-q">Next Q${st.activeQIdx + 2} →</button>`
                : nextStep
                  ? `<button class="btn btn-sm btn-primary" id="btn-finish-next-step">Step ${nextStep.id} →</button>`
                  : `<button class="btn btn-sm btn-emerald" data-nav="blind">Quiz Blind →</button>`}
            </div>
          </section>

          <div id="mini-tool-slot"></div>
        </div>
      </div>`;

    // Mount interactive lab if this step has one
    if (step.miniTool) {
      window.DD_TOOLS.mount(step.miniTool, root.querySelector('#mini-tool-slot'));
    }

    // Wire events
    root.querySelectorAll('[data-rail-step]').forEach((b) => b.addEventListener('click', () => setView('study', { stepId: b.dataset.railStep })));
    if (prevStep) root.querySelector('#btn-prev-step').addEventListener('click', () => setView('study', { stepId: prevStep.id }));
    if (nextStep) {
      root.querySelector('#btn-next-step').addEventListener('click', () => setView('study', { stepId: nextStep.id }));
      const bn = root.querySelector('#btn-banner-next');
      if (bn) bn.addEventListener('click', () => setView('study', { stepId: nextStep.id }));
      const fn = root.querySelector('#btn-finish-next-step');
      if (fn) fn.addEventListener('click', () => setView('study', { stepId: nextStep.id }));
    }
    root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.nav)));

    root.querySelector('#btn-toggle-step-done').addEventListener('click', () => {
      st.stepDoneManual[step.id] = !ss.done;
      if (st.stepDoneManual[step.id]) {
        st.xp += 25;
        fireConfetti(28);
        toast(`Step ${step.id} marked DONE! +25 XP`);
      }
      store.save();
      render();
    });

    root.querySelector('#do-1').addEventListener('click', () => {
      const firstVid = step.videos[0];
      if (firstVid) openVideoModal(firstVid);
    });
    root.querySelector('#do-2').addEventListener('click', () => {
      const det = root.querySelector('#concept-details');
      det.open = true;
      det.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    root.querySelector('#do-3').addEventListener('click', () => {
      root.querySelector('#drill-anchor').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    root.querySelectorAll('[data-play-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = step.videos.find((v) => v.id === btn.dataset.playVid);
        if (vid) openVideoModal(vid);
      });
    });
    root.querySelectorAll('[data-toggle-watch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleWatch;
        st.watchedVideos[id] = !st.watchedVideos[id];
        if (st.watchedVideos[id]) { st.xp += 10; toast('Video watched! +10 XP — now hit the concept & Q1!'); }
        store.save();
        render();
      });
    });
    root.querySelectorAll('[data-open-local]').forEach((btn) => {
      btn.addEventListener('click', () => openLocalFile(btn.dataset.openLocal));
    });
    const launchBtn = root.querySelector('#btn-step-launch');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => setView(step.launchView, { mockId: step.launchParam }));
    }

    root.querySelector('#btn-concept-done').addEventListener('click', () => {
      st.conceptDone[step.id] = true;
      st.xp += 5;
      store.save();
      toast('Concept locked! Time to smoke Q1 →');
      root.querySelector('#drill-anchor').scrollIntoView({ behavior: 'smooth', block: 'start' });
      updateHeader();
    });

    root.querySelectorAll('[data-q-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        st.activeQIdx = Number(b.dataset.qIdx);
        store.save();
        renderStudy();
      });
    });
    const pq = root.querySelector('#btn-prev-q');
    if (pq) pq.addEventListener('click', () => { st.activeQIdx--; store.save(); renderStudy(); });
    const nq = root.querySelector('#btn-next-q');
    if (nq) nq.addEventListener('click', () => { st.activeQIdx++; store.save(); renderStudy(); });

    const hintSlot = root.querySelector('#q-hint-slot');
    const fbSlot = root.querySelector('#q-feedback-slot');
    const solSlot = root.querySelector('#q-solution-slot');

    function showHint() {
      hintSlot.innerHTML = `<div class="hint-box"><strong>Hint:</strong> ${esc(q.hint || 'Break the problem into tiny steps!')}</div>`;
    }
    function showSolution() {
      solSlot.innerHTML = `<div class="solution-box"><h4>Worked Solution · ${esc(q.source)}</h4><div>${q.solutionHtml}</div></div>`;
    }

    function recordWin(extraNote = '') {
      const wasSolved = st.qStatus[q.id] === 'solved';
      const prevGlobal = globalStats();
      const prevStep = stepStats(step);

      st.qStatus[q.id] = 'solved';
      if (!wasSolved) {
        st.streak = (st.streak || 0) + 1;
        st.bestStreak = Math.max(st.bestStreak || 0, st.streak);
        st.xp = (st.xp || 0) + (q.marks * 10);
      }
      store.save();
      updateHeader();

      const nowGlobal = globalStats();
      const nowStep = stepStats(step);
      const cheer = winMessages[Math.floor(Math.random() * winMessages.length)];
      const deltaPct = nowGlobal.overallPct - prevGlobal.overallPct;

      if (nowStep.done && !prevStep.done) {
        fireConfetti(42);
        toast(`Step ${step.id} = 100% DONE! ${deltaPct > 0 ? `+${deltaPct}% overall!` : ''}`);
      } else if (!wasSolved && st.streak > 0 && st.streak % 3 === 0) {
        fireConfetti(18);
      }

      const nextAction = st.activeQIdx < step.questions.length - 1
        ? `<button class="btn btn-sm btn-emerald" id="fb-next-btn">Next: Q${st.activeQIdx + 2} of ${step.questions.length} →</button>`
        : nextStep
          ? `<button class="btn btn-sm btn-emerald" id="fb-next-step">Jump to Step ${nextStep.id} →</button>`
          : `<button class="btn btn-sm btn-emerald" id="fb-go-blind">Finish with Quiz Blind →</button>`;

      fbSlot.innerHTML = `
        <div class="feedback-box win">
          <h4>${esc(cheer)} ${!wasSolved ? `<span class="badge badge-emerald">+${q.marks * 10} XP · Streak ${st.streak}</span>` : ''}</h4>
          <p class="small" style="margin:4px 0 10px">
            Step ${step.id}: <strong>${nowStep.solved}/${nowStep.total} (${nowStep.pct}%)</strong>
            · Overall: <strong>${nowGlobal.qPct}% Qs (${nowGlobal.solvedQ}/${nowGlobal.totalQ})</strong>
            · Marks locked: <strong>${nowGlobal.marks % 1 === 0 ? nowGlobal.marks : nowGlobal.marks.toFixed(1)}/40m</strong>
            ${extraNote ? ` · ${esc(extraNote)}` : ''}
          </p>
          ${nextAction}
        </div>`;

      showSolution();

      const fbNext = fbSlot.querySelector('#fb-next-btn');
      if (fbNext) fbNext.addEventListener('click', () => { st.activeQIdx++; store.save(); renderStudy(); });
      const fbStep = fbSlot.querySelector('#fb-next-step');
      if (fbStep) fbStep.addEventListener('click', () => setView('study', { stepId: nextStep.id }));
      const fbBlind = fbSlot.querySelector('#fb-go-blind');
      if (fbBlind) fbBlind.addEventListener('click', () => setView('blind'));

      // Update rail & pill states subtly
      const activePill = root.querySelector(`.q-pill[data-q-idx="${st.activeQIdx}"]`);
      if (activePill) { activePill.classList.add('solved'); activePill.textContent = `Q${st.activeQIdx + 1} ✓`; }
    }

    function recordNudge(msg) {
      st.qStatus[q.id] = st.qStatus[q.id] === 'solved' ? 'solved' : 'retry';
      st.streak = 0;
      store.save();
      updateHeader();
      fbSlot.innerHTML = `
        <div class="feedback-box nudge">
          <h4>Close! Check your work and take another shot</h4>
          <p class="small" style="margin:4px 0 0">${esc(msg)}</p>
        </div>`;
      showHint();
    }

    const hintBtn = root.querySelector('#btn-hint');
    if (hintBtn) hintBtn.addEventListener('click', showHint);
    const revBtn = root.querySelector('#btn-reveal');
    if (revBtn) revBtn.addEventListener('click', showSolution);

    const form = root.querySelector('#q-form');
    if (form && q.type === 'input') {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = root.querySelector('#q-single-input').value;
        st.qNotes[q.id] = val;
        if (!val.trim()) { toast('Type an answer first!', 'amber'); return; }
        if (answersMatch(val, q.answers)) recordWin();
        else recordNudge('Not quite matching yet — read the hint below and try once more (or hit Reveal Solution to see the steps).');
      });
    }
    if (form && q.type === 'multi-input') {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = [...root.querySelectorAll('[data-field-idx]')];
        const vals = inputs.map((el) => el.value);
        st.qNotes[q.id] = JSON.stringify(vals);
        const results = q.fields.map((f, i) => answersMatch(vals[i], f.answers));
        if (results.every(Boolean)) {
          recordWin('All parts correct!');
        } else {
          const right = results.filter(Boolean).length;
          const wrongLabels = q.fields.filter((_, i) => !results[i]).map((f) => f.label).join(', ');
          recordNudge(`${right}/${q.fields.length} parts right — double-check: ${wrongLabels}.`);
        }
      });
    }
    if (q.type === 'mcq') {
      root.querySelectorAll('[data-mcq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = Number(btn.dataset.mcq);
          root.querySelectorAll('.mcq-opt').forEach((o) => o.classList.remove('correct', 'wrong'));
          if (pick === q.answerIndex) {
            btn.classList.add('correct');
            recordWin();
          } else {
            btn.classList.add('wrong');
            recordNudge('Good try — check the hint and pick another option!');
          }
        });
      });
    }
    const scratch = root.querySelector('#q-scratch');
    if (scratch) scratch.addEventListener('input', () => { st.qNotes[q.id] = scratch.value; store.save(); });
    const selfWin = root.querySelector('#btn-self-win');
    if (selfWin) selfWin.addEventListener('click', () => recordWin('Self-verified!'));
    const selfRetry = root.querySelector('#btn-self-retry');
    if (selfRetry) selfRetry.addEventListener('click', () => {
      st.qStatus[q.id] = 'retry';
      store.save();
      showSolution();
      toast('Saved for retry! Read the solution and try again later.', 'amber');
      renderStudy();
    });
  }

  // ---------- Render: Mock Exam View ----------
  function formatClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderMock() {
    const st = store.get();
    const paper = mockPapers.find((p) => p.id === activeMockId) || mockPapers[0];
    const allItems = paper.sections.flatMap((s) => s.items);
    const doneMarks = allItems.filter((it) => st.mockChecks[it.id]).reduce((a, b) => a + b.marks, 0);

    root.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div>
          <span class="eyebrow">Timed Practice Mode</span>
          <h2 style="font-size:1.4rem">Real Bennett PYQ Mock Exams</h2>
        </div>
        <span class="badge badge-amber">Exact 2026 pattern: May 2026 (2025CSET154)</span>
      </div>

      <div class="mock-selector">
        ${mockPapers.map((p) => `
          <button class="mock-paper-card ${p.id === paper.id ? 'active' : ''}" data-mock-id="${p.id}">
            <strong>${esc(p.title)}</strong>
            <span class="small muted">${esc(p.subtitle)}</span>
            <span class="mono small" style="color:var(--accent)">${p.durationMin} min · ${p.maxMarks} Marks</span>
          </button>`).join('')}
      </div>

      <div class="timer-bar">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <span class="timer-clock" id="mock-clock">${formatClock(timerSec)}</span>
          <div class="btn-row">
            <button class="btn btn-sm btn-primary" id="btn-timer-toggle">${timerRunning ? 'Pause' : 'Start Timer'}</button>
            <button class="btn btn-sm btn-ghost" id="btn-timer-reset">Reset</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="small muted">Checked Marks:</span>
          <strong class="mono" style="color:var(--emerald)">${Math.min(paper.maxMarks, doneMarks)} / ${paper.maxMarks}m</strong>
        </div>
      </div>

      ${paper.sections.map((sec) => `
        <div class="section-head"><h2>${esc(sec.name)}</h2></div>
        ${sec.items.map((it) => {
          const checked = !!st.mockChecks[it.id];
          const rev = !!mockRevealed[it.id];
          return `
            <article class="mock-q-card ${checked ? 'done' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <div style="flex:1;min-width:240px;">
                  <div class="q-source-bar">
                    <span class="badge badge-accent">${esc(it.label)}</span>
                    <span class="badge badge-amber">${it.marks}m</span>
                    ${checked ? `<span class="badge badge-emerald">✓ Attempted</span>` : ''}
                  </div>
                  <div style="font-size:0.95rem;font-weight:500;">${it.prompt}</div>
                  ${it.diagram && diagrams[it.diagram] ? `<div class="q-diagram">${diagrams[it.diagram]}</div>` : ''}
                </div>
                <div class="btn-row">
                  <button class="btn btn-sm btn-ghost" data-mock-rev="${it.id}">${rev ? 'Hide Answer' : 'Reveal Answer'}</button>
                  <button class="btn btn-sm ${checked ? 'btn-emerald' : 'btn-secondary'}" data-mock-chk="${it.id}">${checked ? '✓ Done' : 'Mark Done'}</button>
                </div>
              </div>
              ${rev ? `<div class="solution-box"><h4>Model Answer</h4><div>${it.sol}</div></div>` : ''}
            </article>`;
        }).join('')}`).join('')}`;

    root.querySelectorAll('[data-mock-id]').forEach((b) => {
      b.addEventListener('click', () => {
        clearInterval(timerHandle); timerRunning = false;
        activeMockId = b.dataset.mockId;
        const p = mockPapers.find((x) => x.id === activeMockId);
        timerSec = p.durationMin * 60;
        renderMock();
      });
    });
    root.querySelector('#btn-timer-toggle').addEventListener('click', () => {
      if (timerRunning) {
        clearInterval(timerHandle); timerRunning = false;
      } else {
        timerRunning = true;
        timerHandle = setInterval(() => {
          if (timerSec > 0) timerSec--;
          const clk = document.getElementById('mock-clock');
          if (clk) clk.textContent = formatClock(timerSec);
          if (timerSec === 0) { clearInterval(timerHandle); timerRunning = false; toast('Time is up! Grade your paper!', 'amber'); }
        }, 1000);
      }
      renderMock();
    });
    root.querySelector('#btn-timer-reset').addEventListener('click', () => {
      clearInterval(timerHandle); timerRunning = false;
      timerSec = paper.durationMin * 60;
      renderMock();
    });
    root.querySelectorAll('[data-mock-rev]').forEach((b) => {
      b.addEventListener('click', () => { mockRevealed[b.dataset.mockRev] = !mockRevealed[b.dataset.mockRev]; renderMock(); });
    });
    root.querySelectorAll('[data-mock-chk]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.mockChk;
        st.mockChecks[id] = !st.mockChecks[id];
        if (st.mockChecks[id]) st.xp += 15;
        store.save();
        updateHeader();
        renderMock();
      });
    });
  }

  // ---------- Render: Printable 2-Page Cheat Sheet ----------
  function renderCheatSheet() {
    root.innerHTML = `
      <div class="sheet-actions">
        <div>
          <span class="eyebrow">Printable A4 Revision Sheet</span>
          <h2 style="margin:2px 0 0;font-size:1.35rem;">2-Page Digital Design Cheat Sheet</h2>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="btn-print-sheet">Print / Save PDF</button>
          <button class="btn btn-secondary" data-nav="blind">Quiz Me Blind →</button>
        </div>
      </div>
      ${cheatSheetHtml}`;

    root.querySelector('#btn-print-sheet').addEventListener('click', () => window.print());
    root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.nav)));
  }

  // ---------- Render: Quiz Me Blind View ----------
  function renderBlind() {
    const st = store.get();
    const gotCount = blindCards.filter((c) => st.blindStatus[c.id] === 'got').length;
    const missCount = blindCards.filter((c) => st.blindStatus[c.id] === 'missed').length;

    const poolIds = blindOrder.filter((id) => {
      const card = blindCards.find((c) => c.id === id);
      if (!card) return false;
      if (blindFilter === 'missed') return st.blindStatus[id] === 'missed';
      if (blindFilter.startsWith('B')) return card.block === blindFilter;
      return true;
    });

    if (blindPos >= poolIds.length) blindPos = 0;
    const activeCard = poolIds.length ? blindCards.find((c) => c.id === poolIds[blindPos]) : null;

    root.innerHTML = `
      <div class="blind-wrap">
        <div class="section-head" style="margin-top:0">
          <div>
            <span class="eyebrow">Active Recall Mode</span>
            <h2 style="font-size:1.4rem">Quiz Me Blind (${gotCount}/${blindCards.length} nailed)</h2>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm btn-ghost" id="btn-blind-shuffle">Shuffle</button>
            <button class="btn btn-sm btn-ghost" id="btn-blind-clear">Clear marks</button>
          </div>
        </div>

        <div class="q-pills">
          ${[['all', `All (${blindCards.length})`], ['missed', `Missed (${missCount})`], ['B1', 'Block 1'], ['B2', 'Block 2'], ['B3', 'Block 3'], ['B4', 'Block 4'], ['B5', 'Verilog']].map(([k, lbl]) => `
            <button class="q-pill ${blindFilter === k ? 'active' : ''}" data-bf="${k}">${lbl}</button>`).join('')}
        </div>

        <div class="progress-bar" style="margin-bottom:16px;"><div class="progress-fill done" style="width:${Math.round((gotCount / blindCards.length) * 100)}%"></div></div>

        ${activeCard ? `
          <div class="flashcard">
            <div>
              <div class="q-source-bar">
                <span class="badge badge-accent">${activeCard.block}</span>
                <span class="badge">Card ${blindPos + 1} of ${poolIds.length}</span>
                ${st.blindStatus[activeCard.id] === 'got' ? `<span class="badge badge-emerald">✓ Nailed</span>` : st.blindStatus[activeCard.id] === 'missed' ? `<span class="badge badge-amber">🔁 Requeued</span>` : ''}
              </div>
              <div class="flashcard-q">${activeCard.q}</div>
            </div>

            ${blindRevealed ? `<div class="flashcard-a">${activeCard.a}</div>` : ''}

            <div class="btn-row" style="justify-content:space-between;">
              <button class="btn btn-ghost btn-sm" id="btn-blind-prev" ${poolIds.length <= 1 ? 'disabled' : ''}>← Prev</button>
              <div class="btn-row">
                ${!blindRevealed
                  ? `<button class="btn btn-primary" id="btn-blind-reveal">Reveal Answer</button>`
                  : `
                    <button class="btn btn-danger" id="btn-blind-miss">Missed — Requeue</button>
                    <button class="btn btn-emerald" id="btn-blind-got">✓ Nailed It!</button>
                  `}
              </div>
              <button class="btn btn-ghost btn-sm" id="btn-blind-next" ${poolIds.length <= 1 ? 'disabled' : ''}>Next →</button>
            </div>
          </div>` : `
          <div class="card" style="text-align:center;padding:36px;">
            <h3>Zero missed cards in this filter!</h3>
            <p class="muted">You cleared every single card here. Switch back to <strong>All</strong> or shuffle for another quick speed round.</p>
            <button class="btn btn-primary" data-bf="all">Show All Cards</button>
          </div>`}
      </div>`;

    root.querySelectorAll('[data-bf]').forEach((b) => {
      b.addEventListener('click', () => { blindFilter = b.dataset.bf; blindPos = 0; blindRevealed = false; renderBlind(); });
    });
    root.querySelector('#btn-blind-shuffle').addEventListener('click', () => {
      blindOrder = [...blindOrder].sort(() => Math.random() - 0.5);
      blindPos = 0; blindRevealed = false; toast('Shuffled deck!'); renderBlind();
    });
    root.querySelector('#btn-blind-clear').addEventListener('click', () => {
      st.blindStatus = {}; store.save(); blindPos = 0; blindRevealed = false; renderBlind();
    });
    const rev = root.querySelector('#btn-blind-reveal');
    if (rev) rev.addEventListener('click', () => { blindRevealed = true; renderBlind(); });
    const prev = root.querySelector('#btn-blind-prev');
    if (prev) prev.addEventListener('click', () => { blindPos = (blindPos - 1 + poolIds.length) % poolIds.length; blindRevealed = false; renderBlind(); });
    const next = root.querySelector('#btn-blind-next');
    if (next) next.addEventListener('click', () => { blindPos = (blindPos + 1) % poolIds.length; blindRevealed = false; renderBlind(); });
    const got = root.querySelector('#btn-blind-got');
    if (got) got.addEventListener('click', () => {
      st.blindStatus[activeCard.id] = 'got';
      st.xp += 8;
      store.save(); updateHeader();
      blindPos = (blindPos + 1) % poolIds.length;
      blindRevealed = false;
      renderBlind();
    });
    const miss = root.querySelector('#btn-blind-miss');
    if (miss) miss.addEventListener('click', () => {
      st.blindStatus[activeCard.id] = 'missed';
      store.save();
      blindPos = (blindPos + 1) % poolIds.length;
      blindRevealed = false;
      renderBlind();
    });
  }

  // ---------- Render: Local Course Files Browser ----------
  function fmtBytes(b) {
    if (b < 1024) return `${b} B`;
    if (b < 1048576) return `${(b / 1024).toFixed(0)} KB`;
    return `${(b / 1048576).toFixed(1)} MB`;
  }

  async function renderFiles() {
    root.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div>
          <span class="eyebrow">Connected to ~/Documents/College/2026CSAE101_DigitalDesign</span>
          <h2 style="font-size:1.4rem">All Local Slides, PYQs, Tutorials &amp; Labs</h2>
        </div>
        <div style="width:260px;"><input type="text" id="file-search" placeholder="Filter files (e.g. KMAP, PYQ, Lab)…" value="${esc(fileQuery)}" /></div>
      </div>
      <div id="files-list-slot"><p class="muted">Loading local course files…</p></div>`;

    root.querySelector('#file-search').addEventListener('input', (e) => {
      fileQuery = e.target.value;
      paintFiles();
    });

    if (cachedFiles === null) {
      if (!store.isServerOnline()) {
        cachedFiles = { exists: false, files: [] };
      } else {
        try {
          const r = await fetch('/api/files');
          cachedFiles = await r.json();
        } catch (_) {
          cachedFiles = { exists: false, files: [] };
        }
      }
    }
    paintFiles();
  }

  function paintFiles() {
    const slot = document.getElementById('files-list-slot');
    if (!slot) return;
    if (!cachedFiles || !cachedFiles.exists) {
      slot.innerHTML = `<div class="card"><p class="muted" style="margin:0">Run <code>start.command</code> or <code>python3 server.py</code> to browse &amp; open all 38 local course files directly from localhost.</p></div>`;
      return;
    }
    const q = fileQuery.trim().toLowerCase();
    const list = cachedFiles.files.filter((f) => !q || f.name.toLowerCase().includes(q) || f.folder.toLowerCase().includes(q));
    const grouped = {};
    list.forEach((f) => { (grouped[f.folder] ||= []).push(f); });

    slot.innerHTML = Object.entries(grouped).map(([folder, items]) => `
      <div class="section-head"><h3>${esc(folder.replace(/_/g, ' '))} <span class="badge">${items.length}</span></h3></div>
      <div class="files-grid">
        ${items.map((f) => `
          <div class="file-row-card">
            <div style="min-width:0;flex:1;">
              <div class="fname">${esc(f.name)}</div>
              <div class="fmeta">${esc(f.ext.toUpperCase())} · ${fmtBytes(f.size)}</div>
            </div>
            <div class="btn-row">
              ${f.ext === 'pdf'
                ? `<a class="btn btn-sm btn-primary" href="${f.url}" target="_blank" rel="noopener noreferrer">View</a>`
                : `<button class="btn btn-sm btn-primary" data-open-mac="${esc(f.rel)}">Open</button>`}
              <a class="btn btn-sm btn-ghost" href="${f.url}" download>↓</a>
            </div>
          </div>`).join('')}
      </div>`).join('') || `<p class="muted">No files match "${esc(fileQuery)}".</p>`;

    slot.querySelectorAll('[data-open-mac]').forEach((b) => {
      b.addEventListener('click', () => openLocalFile(b.dataset.openMac));
    });
  }

  // ---------- Settings Modal ----------
  function openSettingsModal() {
    document.getElementById('sync-status-line').textContent = store.isServerOnline()
      ? 'Connected to localhost server — progress automatically saves to both browser localStorage and data/progress.json.'
      : 'Running without server sync — progress saves in browser localStorage. Export JSON anytime for backup.';
    document.getElementById('settings-modal').classList.remove('hidden');
  }

  // ---------- Main Render ----------
  function render() {
    updateHeader();
    const view = store.get().activeView;
    if (view === 'study') renderStudy();
    else if (view === 'mock') renderMock();
    else if (view === 'cheatsheet') renderCheatSheet();
    else if (view === 'blind') renderBlind();
    else if (view === 'files') renderFiles();
    else renderRoadmap();
  }

  // ---------- Global Wiring ----------
  function bindGlobal() {
    document.documentElement.setAttribute('data-theme', store.get().theme || 'dark');

    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const st = store.get();
      st.theme = st.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', st.theme);
      store.save();
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeVideoModal));
    document.getElementById('video-modal-mark-watched').addEventListener('click', () => {
      if (!currentModalVideoId) return;
      const st = store.get();
      if (!st.watchedVideos[currentModalVideoId]) {
        st.watchedVideos[currentModalVideoId] = true;
        st.xp += 10;
        store.save();
        toast('Video marked watched! +10 XP — go crush the questions!');
      }
      closeVideoModal();
      render();
    });

    document.querySelectorAll('[data-close-settings]').forEach((el) => el.addEventListener('click', () => {
      document.getElementById('settings-modal').classList.add('hidden');
    }));
    document.getElementById('btn-export-progress').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(store.get(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `digital-design-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    });
    document.getElementById('input-import-progress').addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        store.replace(parsed);
        document.getElementById('settings-modal').classList.add('hidden');
        toast('Progress imported!');
        render();
      } catch (_) {
        toast('Invalid JSON backup file.', 'amber');
      }
    });
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (!confirm('Reset all progress, streaks, watched checks, and notes?')) return;
      store.reset();
      document.getElementById('settings-modal').classList.add('hidden');
      toast('Progress reset — fresh start!', 'amber');
      render();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeVideoModal();
        document.getElementById('settings-modal').classList.add('hidden');
      }
    });
  }

  // Boot
  bindGlobal();
  updateCountdown();
  setInterval(updateCountdown, 30000);
  render();
  store.initSync().then((res) => {
    if (res === 'updated') {
      toast('Synced latest progress from progress.json!');
      render();
    }
  });
})();
