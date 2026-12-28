window.DD_TOOLS = (() => {
  // 1. Live Number System & Complement Lab
  function renderConverter(container) {
    container.innerHTML = `
      <div class="tool-card">
        <h4>Live Number & Complement Checker <span class="badge badge-sky">Interactive Lab</span></h4>
        <div class="input-grid" style="grid-template-columns: 160px 1fr 110px;">
          <label class="field-label">Input Base
            <select id="tc-base">
              <option value="2">Binary (2)</option>
              <option value="10" selected>Decimal (10)</option>
              <option value="8">Octal (8)</option>
              <option value="16">Hex (16)</option>
            </select>
          </label>
          <label class="field-label">Value (try 45, 101101, 2513, 2D)
            <input type="text" id="tc-val" value="45" placeholder="Enter value" />
          </label>
          <label class="field-label">Min Bits
            <select id="tc-bits">
              <option value="4">4-bit</option>
              <option value="6" selected>6-bit</option>
              <option value="8">8-bit</option>
              <option value="10">10-bit</option>
            </select>
          </label>
        </div>
        <div id="tc-out" class="conv-grid"></div>
      </div>`;

    const baseEl = container.querySelector('#tc-base');
    const valEl = container.querySelector('#tc-val');
    const bitsEl = container.querySelector('#tc-bits');
    const outEl = container.querySelector('#tc-out');

    function binToGray(b) {
      let g = b[0] || '';
      for (let i = 1; i < b.length; i++) g += (b[i - 1] === b[i] ? '0' : '1');
      return g;
    }
    function toBCD(n) {
      if (n < 0) return 'N/A (negative)';
      return String(n).split('').map((d) => Number(d).toString(2).padStart(4, '0')).join(' ');
    }
    function toXS3(n) {
      if (n < 0) return 'N/A (negative)';
      return String(n).split('').map((d) => (Number(d) + 3).toString(2).padStart(4, '0')).join(' ');
    }

    function update() {
      const base = Number(baseEl.value);
      const raw = valEl.value.trim().toUpperCase().replace(/\s+/g, '');
      const bits = Number(bitsEl.value);
      const validRe = base === 2 ? /^[01]+$/ : base === 8 ? /^[0-7]+$/ : base === 10 ? /^\d+$/ : /^[0-9A-F]+$/;
      if (!raw || !validRe.test(raw)) {
        outEl.innerHTML = `<div class="conv-out" style="grid-column:1/-1"><span>Status</span><strong style="color:var(--rose)">Enter a valid base-${base} integer</strong></div>`;
        return;
      }
      const n = parseInt(raw, base);
      const binRaw = n.toString(2);
      const w = Math.max(bits, binRaw.length);
      const bin = binRaw.padStart(w, '0');
      const ones = bin.split('').map((c) => (c === '0' ? '1' : '0')).join('');
      const twos = ((parseInt(ones, 2) + 1) % (1 << w)).toString(2).padStart(w, '0');

      outEl.innerHTML = `
        <div class="conv-out"><span>Binary (${w}-bit)</span><strong>${bin}</strong></div>
        <div class="conv-out"><span>Decimal</span><strong>${n}</strong></div>
        <div class="conv-out"><span>Octal</span><strong>${n.toString(8)}</strong></div>
        <div class="conv-out"><span>Hexadecimal</span><strong>${n.toString(16).toUpperCase()}</strong></div>
        <div class="conv-out"><span>1's Complement</span><strong>${ones}</strong></div>
        <div class="conv-out"><span>2's Complement</span><strong>${twos}</strong></div>
        <div class="conv-out"><span>Gray Code</span><strong>${binToGray(bin)}</strong></div>
        <div class="conv-out"><span>BCD / XS-3</span><strong>${toBCD(n)}<br><small style="color:var(--text-muted)">XS3: ${toXS3(n)}</small></strong></div>`;
    }

    baseEl.addEventListener('change', update);
    valEl.addEventListener('input', update);
    bitsEl.addEventListener('change', update);
    update();
  }

  // 2. Interactive 4-Variable K-Map Plotter
  function renderKMap(container) {
    const rowGray = ['00', '01', '11', '10'];
    const colGray = ['00', '01', '11', '10'];
    const cellState = Array(16).fill(0); // 0, 1, 2 (X)

    const presets = {
      may26: { label: 'May 2026 Q5a', m: [1, 3, 7, 11, 15], d: [0, 2, 5] },
      mar25: { label: 'Mar 2025 B1', m: [1, 3, 5, 7, 9], d: [6, 12, 13] },
      may25a: { label: 'May 2025 Q3A', m: [3, 4, 5, 7, 9, 13, 14, 15], d: [] },
      tut51: { label: 'Tut Q51', m: [0, 2, 3, 6, 7], d: [8, 10, 11, 15] },
      clear: { label: 'Clear', m: [], d: [] }
    };

    container.innerHTML = `
      <div class="tool-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <h4 style="margin:0;">Interactive 4-Variable K-Map <span class="badge badge-violet">Click cells: 0 → 1 → X</span></h4>
          <div class="btn-row">
            ${Object.entries(presets).map(([k, p]) => `<button class="btn btn-sm btn-ghost" data-kpreset="${k}">${p.label}</button>`).join('')}
          </div>
        </div>
        <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;">
          <div class="kmap-grid" id="kmap-grid"></div>
          <div class="stack" style="flex:1;min-width:220px;">
            <div class="conv-out"><span>SOP Form (1s + X)</span><strong id="kmap-sop" style="color:var(--emerald)">Σm()</strong></div>
            <div class="conv-out"><span>POS Form (0s + X)</span><strong id="kmap-pos" style="color:var(--sky)">ΠM()</strong></div>
            <p class="small muted" style="margin:0">Remember Gray-code order <code>00 01 11 10</code>! Check 4 corners and wrapped top↔bottom / left↔right edges.</p>
          </div>
        </div>
      </div>`;

    const gridEl = container.querySelector('#kmap-grid');
    const sopEl = container.querySelector('#kmap-sop');
    const posEl = container.querySelector('#kmap-pos');

    function draw() {
      let html = `<div class="kmap-hdr">AB\\CD</div>`;
      colGray.forEach((c) => { html += `<div class="kmap-hdr">${c}</div>`; });
      rowGray.forEach((r) => {
        html += `<div class="kmap-hdr">${r}</div>`;
        colGray.forEach((c) => {
          const idx = parseInt(r + c, 2);
          const v = cellState[idx];
          const cls = v === 1 ? 'v1' : v === 2 ? 'vx' : '';
          const txt = v === 1 ? '1' : v === 2 ? 'X' : '0';
          html += `<button type="button" class="kmap-cell ${cls}" data-m="${idx}" title="m${idx} (${r}${c})"><span class="midx">${idx}</span>${txt}</button>`;
        });
      });
      gridEl.innerHTML = html;

      const ones = [], zeros = [], dcs = [];
      for (let i = 0; i < 16; i++) {
        if (cellState[i] === 1) ones.push(i);
        else if (cellState[i] === 2) dcs.push(i);
        else zeros.push(i);
      }
      sopEl.textContent = `Σm(${ones.join(', ')})` + (dcs.length ? ` + d(${dcs.join(', ')})` : '');
      posEl.textContent = `ΠM(${zeros.join(', ')})` + (dcs.length ? ` + d(${dcs.join(', ')})` : '');

      gridEl.querySelectorAll('.kmap-cell').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.m);
          cellState[idx] = (cellState[idx] + 1) % 3;
          draw();
        });
      });
    }

    function applyPreset(key) {
      const p = presets[key];
      cellState.fill(0);
      p.m.forEach((i) => { cellState[i] = 1; });
      p.d.forEach((i) => { cellState[i] = 2; });
      draw();
    }

    container.querySelectorAll('[data-kpreset]').forEach((b) => {
      b.addEventListener('click', () => applyPreset(b.dataset.kpreset));
    });

    applyPreset('may26');
  }

  // 3. Interactive Hamming (7,4) Encoder & Syndrome Error Locator
  function renderHamming(container) {
    let flippedPos = 0; // 0 = no flip, 1..7 = flipped bit (1-indexed from right)
    container.innerHTML = `
      <div class="tool-card">
        <h4>Interactive Hamming (7,4) Encoder & Error Detector <span class="badge badge-emerald">Even Parity</span></h4>
        <div class="input-grid" style="grid-template-columns: 200px 1fr;">
          <label class="field-label">4-Bit Data (D4 D3 D2 D1)
            <input type="text" id="hm-data" value="1011" maxlength="4" placeholder="e.g. 1011" />
          </label>
          <div class="conv-out"><span>Encoded Codeword (pos 7→1)</span><strong id="hm-code" style="color:var(--emerald)">1010101</strong></div>
        </div>
        <div id="hm-bits" style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;"></div>
        <div class="conv-out"><span>Receiver Syndrome (C4 C2 C1) — Click any bit above to inject a flip!</span><strong id="hm-syn">000 → No error</strong></div>
      </div>`;

    const dataEl = container.querySelector('#hm-data');
    const codeEl = container.querySelector('#hm-code');
    const bitsEl = container.querySelector('#hm-bits');
    const synEl = container.querySelector('#hm-syn');

    function update() {
      const d = dataEl.value.trim();
      if (!/^[01]{4}$/.test(d)) {
        bitsEl.innerHTML = `<span class="small" style="color:var(--rose)">Enter exactly 4 binary digits (0/1), e.g. 1011.</span>`;
        return;
      }
      const d4 = +d[0], d3 = +d[1], d2 = +d[2], d1 = +d[3];
      const p1 = d1 ^ d2 ^ d4;
      const p2 = d1 ^ d3 ^ d4;
      const p4 = d2 ^ d3 ^ d4;
      const pos = { 7: d4, 6: d3, 5: d2, 4: p4, 3: d1, 2: p2, 1: p1 };
      const names = { 7: 'D4', 6: 'D3', 5: 'D2', 4: 'P4', 3: 'D1', 2: 'P2', 1: 'P1' };
      const order = [7, 6, 5, 4, 3, 2, 1];
      codeEl.textContent = order.map((k) => pos[k]).join('');

      const rx = { ...pos };
      if (flippedPos >= 1 && flippedPos <= 7) rx[flippedPos] ^= 1;

      const c1 = rx[1] ^ rx[3] ^ rx[5] ^ rx[7];
      const c2 = rx[2] ^ rx[3] ^ rx[6] ^ rx[7];
      const c4 = rx[4] ^ rx[5] ^ rx[6] ^ rx[7];
      const syn = (c4 << 2) | (c2 << 1) | c1;

      bitsEl.innerHTML = order.map((k) => {
        const isFlip = flippedPos === k;
        const isParity = k === 1 || k === 2 || k === 4;
        return `<button type="button" class="btn btn-sm ${isFlip ? 'btn-danger' : isParity ? 'btn-amber' : 'btn-secondary'}" data-pos="${k}" style="flex-direction:column;padding:6px 12px;min-width:54px;">
          <span style="font-size:0.65rem;opacity:0.75">${names[k]} (${k})</span>
          <span class="mono" style="font-size:1rem;">${rx[k]}</span>
        </button>`;
      }).join('') + (flippedPos ? `<button type="button" class="btn btn-sm btn-ghost" id="hm-clear">Fix flip</button>` : '');

      synEl.innerHTML = syn === 0
        ? `<span style="color:var(--emerald)">000 → No error detected ✓</span>`
        : `<span style="color:var(--rose)">${c4}${c2}${c1}₂ = <strong>${syn}</strong> → Error at position <strong>${syn} (${names[syn]})</strong>! Flip it back!</span>`;

      bitsEl.querySelectorAll('[data-pos]').forEach((b) => {
        b.addEventListener('click', () => {
          const p = Number(b.dataset.pos);
          flippedPos = flippedPos === p ? 0 : p;
          update();
        });
      });
      const clr = bitsEl.querySelector('#hm-clear');
      if (clr) clr.addEventListener('click', () => { flippedPos = 0; update(); });
    }

    dataEl.addEventListener('input', () => { flippedPos = 0; update(); });
    update();
  }

  function mount(kind, container) {
    if (!container) return;
    if (kind === 'converter') renderConverter(container);
    else if (kind === 'kmap') renderKMap(container);
    else if (kind === 'hamming') renderHamming(container);
  }

  return { mount };
})();
