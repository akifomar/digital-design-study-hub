window.DD_STORAGE = (() => {
  const KEY = 'dd_study_hub_v1';
  const defaultState = () => ({
    version: 1,
    theme: 'dark',
    activeView: 'roadmap',
    activeStepId: '1.1',
    activeQIdx: 0,
    watchedVideos: {},     // { videoId: true }
    conceptDone: {},       // { stepId: true }
    stepDoneManual: {},    // { stepId: true }
    qStatus: {},           // { qId: 'solved' | 'retry' }
    qNotes: {},            // { qId: string }
    mockChecks: {},        // { itemId: true }
    blindStatus: {},       // { cardId: 'got' | 'missed' }
    streak: 0,
    bestStreak: 0,
    xp: 0,
    updatedAt: Date.now()
  });

  let state = loadLocal();
  let serverOnline = false;
  let saveTimer = null;

  function mergeWithDefault(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      ...base,
      ...raw,
      watchedVideos: { ...base.watchedVideos, ...(raw.watchedVideos || {}) },
      conceptDone: { ...base.conceptDone, ...(raw.conceptDone || {}) },
      stepDoneManual: { ...base.stepDoneManual, ...(raw.stepDoneManual || {}) },
      qStatus: { ...base.qStatus, ...(raw.qStatus || {}) },
      qNotes: { ...base.qNotes, ...(raw.qNotes || {}) },
      mockChecks: { ...base.mockChecks, ...(raw.mockChecks || {}) },
      blindStatus: { ...base.blindStatus, ...(raw.blindStatus || {}) }
    };
  }

  function loadLocal() {
    try {
      const s = localStorage.getItem(KEY);
      if (s) return mergeWithDefault(JSON.parse(s));
    } catch (_) {}
    return defaultState();
  }

  function persistLocal() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
  }

  function syncToServer() {
    if (!serverOnline) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
      }).catch(() => {});
    }, 250);
  }

  async function initSync() {
    if (!location.protocol.startsWith('http')) return false;
    try {
      const res = await fetch('/api/progress', { cache: 'no-store' });
      if (!res.ok) return false;
      serverOnline = true;
      const data = await res.json();
      if (data && data.progress && (data.progress.updatedAt || 0) > (state.updatedAt || 0)) {
        state = mergeWithDefault(data.progress);
        persistLocal();
        return 'updated';
      }
      if (state.xp > 0 || Object.keys(state.qStatus).length > 0 || Object.keys(state.watchedVideos).length > 0) {
        syncToServer();
      }
      return true;
    } catch (_) {
      serverOnline = false;
      return false;
    }
  }

  function save() {
    persistLocal();
    syncToServer();
  }

  function get() { return state; }
  function isServerOnline() { return serverOnline; }

  function replace(next) {
    state = mergeWithDefault(next);
    save();
  }

  function reset() {
    const theme = state.theme;
    state = defaultState();
    state.theme = theme;
    save();
  }

  return { get, save, initSync, isServerOnline, replace, reset };
})();
