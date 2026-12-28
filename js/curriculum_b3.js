window.DD_BLOCKS_3 = [
  {
    id: 'b3',
    num: 3,
    title: 'Combinational Circuits (Adders, Comparator, MUX, DEMUX, Decoders)',
    short: 'Combinational Circuits',
    co: 'CO3',
    marks: 5,
    priority: 'MED-HIGH (Sec B/C choice!)',
    est: '~2.5 hrs',
    schedule: 'Mon Evening',
    steps: [
      {
        id: '3.1',
        title: 'Half Adder, Full Adder & Carry Look-Ahead (CLA)',
        est: '~18 min',
        yield: '4m (Mar 2025 B2)',
        priority: 'HIGH',
        videos: [
          { title: 'Half Adder', channel: 'Neso Academy', lang: 'EN', id: 'aLUY-s7LSns', speed: '1.5x' },
          { title: 'Full Adder', channel: 'Neso Academy', lang: 'EN', id: 'RK3P9L2ZXk4', speed: '1.5x' },
          { title: 'Full Adder using Half Adder', channel: 'Neso Academy', lang: 'EN', id: 'Z_DYRgtAXfw', speed: '1.5x' },
          { title: 'Carry Lookahead Adder (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: '6Z1WikEWxH0', speed: '1.5x' },
          { title: 'HA & FA (BTLAP)', channel: 'ALL ABOUT ELECTRONICS', lang: 'EN', id: '5XbRIVWFRIw', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec17_19_Combinational_Circuits.pptx', rel: '02_Module_2_Combinational_Circuits/Lec17_19_Combinational_Circuits.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Half Adder:</strong> <code>S = A ⊕ B</code>, <code>C = AB</code>.</li>
            <li><strong>Full Adder:</strong> <code>S = A ⊕ B ⊕ Cᵢₙ</code>, <code>Cₒᵤₜ = AB + BCᵢₙ + ACᵢₙ = AB + Cᵢₙ(A ⊕ B)</code>. Built from <strong>2 Half Adders + 1 OR gate</strong>.</li>
            <li><strong>Carry Look-Ahead (CLA):</strong> <code>Pᵢ = Aᵢ ⊕ Bᵢ</code> (propagate), <code>Gᵢ = Aᵢ·Bᵢ</code> (generate), <code>Cᵢ₊₁ = Gᵢ + Pᵢ·Cᵢ</code> → eliminates ripple delay!</li>
          </ul>`,
        questions: [
          {
            id: '3.1-q1', source: 'Mar 2025 Mid · B2', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Design a <strong>Full Adder</strong>: construct its 8-row truth table, simplify Sum & Carry-out expressions, and draw the circuit diagram using <strong>2 Half Adders + 1 OR gate</strong>.',
            hint: 'Sum = Σm(1,2,4,7) = A⊕B⊕Cin. Cout = Σm(3,5,6,7) = AB + Cin(A⊕B).',
            solutionHtml: '<ul><li><strong>Sum:</strong> <code>A ⊕ B ⊕ Cᵢₙ</code> (minterms <code>1,2,4,7</code>)</li><li><strong>Carry-out:</strong> <code>AB + BCᵢₙ + ACᵢₙ</code> (minterms <code>3,5,6,7</code>) = <code>AB + Cᵢₙ(A⊕B)</code></li><li><strong>HA+HA+OR:</strong> HA1 takes <code>(A,B) → S1, C1</code>. HA2 takes <code>(S1, Cᵢₙ) → Sum, C2</code>. OR gate combines <code>C1 + C2 → Cₒᵤₜ</code>.</li></ul>'
          },
          {
            id: '3.1-q2', source: 'Mod II Tutorial · Q74, Q83, Q100', tag: 'TUT', marks: 3, type: 'self',
            prompt: 'Explain <strong>propagation delay</strong> in a ripple-carry adder and how a <strong>4-bit Carry Look-Ahead Adder (CLA)</strong> solves it.',
            hint: 'In RCA, Cᵢ waits for Cᵢ₋₁ (linear O(n) delay). In CLA, compute C1–C4 in parallel via Gᵢ & Pᵢ!',
            solutionHtml: `<pre>P_i = A_i ^ B_i    (carry propagate)
G_i = A_i & B_i    (carry generate)
C1 = G0 + P0·C0
C2 = G1 + P1·G0 + P1·P0·C0
C3 = G2 + P2·G1 + P2·P1·G0 + P2·P1·P0·C0
C4 = G3 + P3·G2 + P3·P2·G1 + P3·P2·P1·G0 + P3·P2·P1·P0·C0</pre><p>All carries compute simultaneously in constant ~2 gate levels instead of waiting stage-by-stage!</p>`
          }
        ]
      },
      {
        id: '3.2',
        title: 'Half/Full Subtractor & 4-bit Adder-Subtractor',
        est: '~15 min',
        yield: '3m (May 2025 Q2B!)',
        priority: 'MED-HIGH',
        videos: [
          { title: 'Half Subtractor', channel: 'Neso Academy', lang: 'EN', id: 'SV4VTYWxKV4', speed: '1.5x' },
          { title: 'Full Subtractor', channel: 'Neso Academy', lang: 'EN', id: 'dBXGGWbtt6U', speed: '1.5x' },
          { title: '4-Bit Parallel Adder', channel: 'Neso Academy', lang: 'EN', id: 'NO7Gt8IDSGA', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lecture_20_4bit_Adder_Subtractor.pptx', rel: '02_Module_2_Combinational_Circuits/Lecture_20_4bit_Adder_Subtractor.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Half Subtractor (A − B):</strong> <code>Diff = A ⊕ B</code>, <code>Borrow = A'·B</code>.</li>
            <li><strong>Full Subtractor (A − B − Bᵢₙ):</strong> <code>Diff = A ⊕ B ⊕ Bᵢₙ</code>, <code>Bₒᵤₜ = A'B + A'Bᵢₙ + BBᵢₙ</code>.</li>
            <li><strong>4-Bit Adder-Subtractor:</strong> feed each <code>Bᵢ</code> through an <strong>XOR controlled inverter</strong> with mode <code>M</code> and tie <code>C₀ = M</code>!
              <ul><li><code>M = 0</code> → <code>Bᵢ ⊕ 0 = Bᵢ</code>, <code>C₀ = 0</code> → <strong>A + B</strong></li><li><code>M = 1</code> → <code>Bᵢ ⊕ 1 = Bᵢ'</code>, <code>C₀ = 1</code> → <strong>A + B' + 1 = A − B</strong>!</li></ul>
            </li>
          </ul>`,
        questions: [
          {
            id: '3.2-q1', source: 'May 2025 · CSET105 Q2B (Fig. 1)', tag: 'PYQ', marks: 3, type: 'self',
            diagram: 'may2025_q2b',
            prompt: 'Inspect the exact May 2025 <code>Figure 1</code> diagram below. Derive the Boolean expressions for <strong>DIFFERENCE</strong> and <strong>BORROW</strong> for both <code>Control = 0</code> and <code>Control = 1</code>.',
            hint: 'Top XOR takes A & B. Bottom XOR takes A & Control. AND gate combines (A ⊕ Control) and B!',
            solutionHtml: '<ul><li><strong>DIFFERENCE</strong> = <code>A ⊕ B</code></li><li><strong>BORROW</strong> = <code>(A ⊕ Control) · B</code></li><li>When <code>Control = 1</code> (subtractor mode): <code>A ⊕ 1 = A\'</code> → <strong>BORROW = A\'·B</strong> (exact Half Subtractor!). When <code>Control = 0</code>: <strong>A·B</strong> (Half Adder Carry!).</li></ul>'
          },
          {
            id: '3.2-q2', source: 'Mod II Tut Q73, Q91, Q104', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Explain how the XOR gate acts as a <strong>controlled inverter</strong> in a 4-bit Binary Adder-Subtractor circuit.',
            hint: 'Show both M=0 and M=1 cases, plus why C₀ connects to M.',
            solutionHtml: '4 Full Adders chained together with <code>M</code> connected to <code>C₀</code> and one input of 4 XOR gates (<code>B₀..B₃</code> on the other input). <code>M=0</code> adds <code>A+B</code>; <code>M=1</code> forms 1\'s comp <code>B\'</code> and adds <code>C₀=1</code> → 2\'s comp <strong>A − B</strong>.'
          }
        ]
      },
      {
        id: '3.3',
        title: 'Binary Multiplier (2-Bit / Partial Products)',
        est: '~10 min',
        yield: '2m (light)',
        priority: 'LOW-MED',
        videos: [
          { title: '2-Bit Multiplier using Half Adders', channel: 'Neso Academy', lang: 'EN', id: '7Bz9IgFNhDo', speed: '1.5x' },
          { title: 'NPTEL: Binary Multiplication (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: 'qydXofLef6g', speed: '1.5x' }
        ],
        readings: [
          { label: 'L-23-24_Binary_Multiplier_Magnitude_Comparator.pptx', rel: '02_Module_2_Combinational_Circuits/L-23-24_Binary_Multiplier_Magnitude_Comparator.pptx' }
        ],
        conceptHtml: `<p><strong>2-bit × 2-bit Multiplier (<code>A1 A0 × B1 B0</code>):</strong> needs <strong>4 AND gates + 2 Half Adders</strong>!</p>
          <ul><li><code>P0 = A0·B0</code></li><li><code>HA1(A1·B0, A0·B1) → P1, c1</code></li><li><code>HA2(A1·B1, c1) → P2, P3</code></li></ul>`,
        questions: [
          {
            id: '3.3-q1', source: 'Mod II Tut Q86 & BTLAP', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'How many <strong>AND gates</strong> and <strong>Half Adders</strong> are needed to build a <strong>2-bit × 2-bit binary multiplier</strong>?',
            fields: [
              { label: '# AND gates', answers: ['4'], placeholder: 'e.g. 4' },
              { label: '# Half Adders', answers: ['2'], placeholder: 'e.g. 2' }
            ],
            hint: 'Four partial products (A0B0, A1B0, A0B1, A1B1) summed in 2 columns.',
            solutionHtml: '<strong>4 AND gates</strong> (partial products) + <strong>2 Half Adders</strong> (produces 4-bit product <code>P3 P2 P1 P0</code>).'
          }
        ]
      },
      {
        id: '3.4',
        title: 'Magnitude Comparator (1-Bit, 2-Bit & Cascading)',
        est: '~18 min',
        yield: '4m (May 2026 Q5b-OR!)',
        priority: 'HIGH',
        videos: [
          { title: '2-Bit Comparator', channel: 'Neso Academy', lang: 'EN', id: 'BhUUmbz76P0', speed: '1.5x' },
          { title: 'NPTEL: Magnitude Comparator (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: '6zBHQoXhozQ', speed: '1.5x' }
        ],
        readings: [
          { label: 'L-23-24_Binary_Multiplier_Magnitude_Comparator.pptx', rel: '02_Module_2_Combinational_Circuits/L-23-24_Binary_Multiplier_Magnitude_Comparator.pptx' }
        ],
        conceptHtml: `
          <p>Compare from <strong>MSB → LSB</strong>! For <strong>2-bit numbers <code>A = A1 A0</code> and <code>B = B1 B0</code></strong>:</p>
          <ul>
            <li><code>A = B</code>: <code>(A1 ⊙ B1) · (A0 ⊙ B0)</code> (both bits match via XNOR!)</li>
            <li><code>A &gt; B</code>: <code>A1·B1' + (A1 ⊙ B1)·A0·B0'</code></li>
            <li><code>A &lt; B</code>: <code>A1'·B1 + (A1 ⊙ B1)·A0'·B0</code></li>
          </ul>`,
        questions: [
          {
            id: '3.4-q1', source: 'May 2026 · 2025CSET154 Q5(b)-OR', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Construct the truth table concept of a <strong>2-bit magnitude comparator</strong> and derive simplified Boolean expressions for <code>A &gt; B</code>, <code>A = B</code>, and <code>A &lt; B</code>.',
            hint: 'First compare MSBs (A1, B1). Only if A1 == B1 (XNOR = 1), fall back to comparing LSBs (A0, B0)!',
            solutionHtml: `<pre>x1 = A1 ⊙ B1   (A1 == B1)
x0 = A0 ⊙ B0   (A0 == B0)
(A = B) = x1 · x0
(A > B) = A1·B1' + x1 · A0·B0'
(A < B) = A1'·B1 + x1 · A0'·B0</pre><p>16-row truth table: 4 rows where <code>A=B</code> (00=00, 01=01, 10=10, 11=11), 6 rows where <code>A&gt;B</code>, 6 rows where <code>A&lt;B</code>!</p>`
          },
          {
            id: '3.4-q2', source: 'Mod II Tut Q95 & Q114', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'In a <strong>2-bit comparator</strong> (16 rows total), how many rows have <strong>A = B</strong>?',
            answers: ['4'],
            placeholder: 'e.g. 4',
            hint: '00=00, 01=01, 10=10, 11=11.',
            solutionHtml: '<strong>4 rows</strong> have <code>A = B</code>, 6 rows have <code>A &gt; B</code>, and 6 rows have <code>A &lt; B</code> (<code>4+6+6=16</code>).'
          }
        ]
      },
      {
        id: '3.5',
        title: 'Multiplexers & MUX Trees (2:1 → 4:1 → 8:1 → 16:1)',
        est: '~18 min',
        yield: '4–5m (May 2026 Q5a-OR, May 2025 Q6A)',
        priority: 'HIGH',
        videos: [
          { title: 'Introduction to Multiplexers', channel: 'Neso Academy', lang: 'EN', id: 'FKvnmxte98A', speed: '1.5x' },
          { title: '4×1 & 8×1 MUX', channel: 'Neso Academy', lang: 'EN', id: 'g1Lfz1XgrH8', speed: '1.5x' },
          { title: '8×1 MUX using 4×1 MUX', channel: 'Neso Academy', lang: 'EN', id: 'neXhD9qyQmo', speed: '1.5x' },
          { title: '4×1 using 2×1 (MUX Tree)', channel: 'Neso Academy', lang: 'EN', id: '_nd77x1ooGQ', speed: '1.5x' }
        ],
        readings: [
          { label: 'L-25-26_Multiplexer_Boolean_Function_using_MUX.pptx', rel: '02_Module_2_Combinational_Circuits/L-25-26_Multiplexer_Boolean_Function_using_MUX.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>2ⁿ : 1 MUX</strong> has <code>2ⁿ</code> data inputs, <code>n</code> select lines, <code>1</code> output ("data selector").</li>
            <li><strong>MUX Tree count formula (building N:1 from k:1):</strong> divide repeatedly by <code>k</code> and sum! (e.g. <code>16:1</code> from <code>4:1</code>: <code>16/4=4</code>, <code>4/4=1</code> → <strong>5</strong>! <code>16:1</code> from <code>2:1</code>: <code>8+4+2+1 = 15</code> = <code>N − 1</code>!)</li>
            <li><strong>8:1 from 4:1 + 2:1:</strong> two <code>4:1</code> MUXes share <code>S1, S0</code> (inputs <code>I0–I3</code> and <code>I4–I7</code>); final <code>2:1</code> MUX selects between them with <code>S2</code>! (Or use a 3rd <code>4:1</code> with <code>S2,0</code> wired to <code>D0, D1</code>!)</li>
          </ul>`,
        questions: [
          {
            id: '3.5-q1', source: 'Mod II Tut Q72 & Q101', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'How many: (a) <strong>2×1 MUXes</strong> to build a 16×1 MUX? (b) <strong>4×1 MUXes</strong> to build a 16×1 MUX?',
            fields: [
              { label: '(a) # of 2×1 MUXes', answers: ['15'], placeholder: 'e.g. 15' },
              { label: '(b) # of 4×1 MUXes', answers: ['5'], placeholder: 'e.g. 5' }
            ],
            hint: 'Keep dividing by MUX size until you reach 1, then add the quotients!',
            solutionHtml: '<ul><li><strong>(a)</strong> <code>16/2 + 8/2 + 4/2 + 2/2 = 8+4+2+1</code> = <strong>15</strong> (always <code>N−1</code> for 2:1!)</li><li><strong>(b)</strong> <code>16/4 + 4/4 = 4+1</code> = <strong>5</strong></li></ul>'
          },
          {
            id: '3.5-q2', source: 'May 2026 Q5(a)-OR & May 2025 Q6A', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Design an <strong>8:1 MUX</strong> using: (a) <strong>two 4:1 + one 2:1</strong> (May 2025), and (b) <strong>three 4:1 MUXes</strong> (May 2026!).',
            hint: 'Stage 1: two 4:1 MUXes take I0–I3 and I4–I7 with shared select lines (S1, S0). Stage 2 uses S2!',
            solutionHtml: '<ul><li><strong>May 2025 (two 4:1 + one 2:1):</strong> MUX1 gets <code>I0–I3</code>, MUX2 gets <code>I4–I7</code>, both driven by <code>(S1,S0)</code>. Outputs feed <code>2:1</code> MUX controlled by <code>S2</code>.</li><li><strong>May 2026 (three 4:1):</strong> Same Stage 1, and Stage 2 is a 3rd <code>4:1</code> MUX with <code>D0=Y1</code>, <code>D1=Y2</code> (D2,D3=0), selects <code>(0, S2)</code> — OR use active-high Enable pins!</li></ul>'
          }
        ]
      },
      {
        id: '3.6',
        title: 'Boolean Functions & Full Adder via MUX',
        est: '~22 min',
        yield: '4–6m (May 2026 Q1g, Q5b, May 2025 Q6B!)',
        priority: 'HIGH',
        videos: [
          { title: 'Boolean Function using MUX', channel: 'Neso Academy', lang: 'EN', id: 'vOFeSu6Zr94', speed: '1.5x' },
          { title: '1-Bit Full Adder using MUX', channel: 'Neso Academy', lang: 'EN', id: 'ai8FpkD5gGo', speed: '1.5x' }
        ],
        readings: [
          { label: 'L-25-26_Multiplexer_Boolean_Function_using_MUX.pptx', rel: '02_Module_2_Combinational_Circuits/L-25-26_Multiplexer_Boolean_Function_using_MUX.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>2:1 MUX as universal gate (<code>Y = S'·I₀ + S·I₁</code>):</strong>
              <ul>
                <li><strong>AND (<code>AB</code>):</strong> <code>S=A, I₀=0, I₁=B</code></li>
                <li><strong>OR (<code>A+B</code>):</strong> <code>S=A, I₀=B, I₁=1</code></li>
                <li><strong>XOR (<code>A⊕B</code>):</strong> <code>S=A, I₀=B, I₁=B'</code></li>
                <li><strong>NOT (<code>A'</code>):</strong> <code>S=A, I₀=1, I₁=0</code></li>
              </ul>
            </li>
            <li><strong>Implementation Table Method (n-var fn on 2ⁿ⁻¹:1 MUX):</strong> put select vars on columns, remaining var (<code>D</code> and <code>D'</code>) on the 2 rows. Circle given minterms! Per column: <em>none → 0, both → 1, top only → D', bottom only → D</em>.</li>
          </ul>`,
        questions: [
          {
            id: '3.6-q1', source: 'May 2026 · 2025CSET154 Q5(b)', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Implement an <strong>OR gate</strong> and an <strong>AND gate</strong> using a <strong>2-to-1 Multiplexer</strong> (<code>Y = S\'I₀ + SI₁</code>).',
            hint: 'Set select line S = A, then plug in 0, 1, or B into I₀ and I₁!',
            solutionHtml: '<ul><li><strong>AND (A·B):</strong> <code>S = A</code>, <code>I₀ = 0</code>, <code>I₁ = B</code> → <code>A\'·0 + A·B = AB</code></li><li><strong>OR (A+B):</strong> <code>S = A</code>, <code>I₀ = B</code>, <code>I₁ = 1</code> → <code>A\'·B + A·1 = A + B</code></li></ul>'
          },
          {
            id: '3.6-q2', source: 'May 2026 Q1(g) & Mod II Tut Q66', tag: 'PYQ', marks: 2, type: 'self',
            prompt: 'Design a <strong>Full Adder</strong> using <strong>two 4×1 Multiplexers</strong> (select lines <code>A, B</code>, input variable <code>Cᵢₙ</code>).',
            hint: 'Sum = Σm(1,2,4,7). Cout = Σm(3,5,6,7). Map each (A,B) pair to 0, 1, Cᵢₙ, or Cᵢₙ\'!',
            solutionHtml: `<div class="dd-table-wrap"><table class="dd-table"><thead><tr><th>MUX Input (AB)</th><th>Minterms (Cin=0 / 1)</th><th>Sum MUX</th><th>Carry MUX</th></tr></thead><tbody>
              <tr><td>I0 (00)</td><td>0 / 1</td><td><strong>Cᵢₙ</strong></td><td><strong>0</strong></td></tr>
              <tr><td>I1 (01)</td><td>2 / 3</td><td><strong>Cᵢₙ'</strong></td><td><strong>Cᵢₙ</strong></td></tr>
              <tr><td>I2 (10)</td><td>4 / 5</td><td><strong>Cᵢₙ'</strong></td><td><strong>Cᵢₙ</strong></td></tr>
              <tr><td>I3 (11)</td><td>6 / 7</td><td><strong>Cᵢₙ</strong></td><td><strong>1</strong></td></tr></tbody></table></div>`
          },
          {
            id: '3.6-q3', source: 'May 2025 · CSET105 Q6B', tag: 'PYQ', marks: 5, type: 'self',
            prompt: 'Implement <code>F(A,B,C,D) = Σm(0,1,3,4,7,8,9,11,14,15)</code> using a <strong>4×1 MUX</strong> with <strong>A and B</strong> as select lines.',
            hint: 'Each input Iᵢ covers 4 minterms (C,D = 00..11)! Simplify each 4-minterm slice in terms of C & D!',
            solutionHtml: '<ul><li><code>I0 (AB=00)</code>: minterms <code>0,1,3</code> → <code>C\' + D</code></li><li><code>I1 (AB=01)</code>: minterms <code>4,7</code> → <code>C\'D\' + CD = C ⊙ D</code></li><li><code>I2 (AB=10)</code>: minterms <code>8,9,11</code> → <code>C\' + D</code></li><li><code>I3 (AB=11)</code>: minterms <code>14,15</code> → <code>C</code></li></ul>'
          },
          {
            id: '3.6-q4', source: 'Mod II Tut Q92 & Q116', tag: 'TUT', marks: 3, type: 'self',
            prompt: 'Using a <strong>4×1 MUX</strong> (selects <code>A, B</code>; data <code>C</code>), list inputs <code>I0..I3</code> for: (a) <code>Σm(0,1,4,6,7)</code> and (b) <code>Σm(0,3,4,7)</code>.',
            hint: 'Pairs: I0=(0,1), I1=(2,3), I2=(4,5), I3=(6,7). Top=C\', Bottom=C.',
            solutionHtml: '<ul><li><strong>Q92 Σ(0,1,4,6,7):</strong> <code>I0=1, I1=0, I2=C\', I3=1</code></li><li><strong>Q116 Σ(0,3,4,7):</strong> <code>I0=C\', I1=C, I2=C\', I3=C</code></li></ul>'
          }
        ]
      },
      {
        id: '3.7',
        title: 'Demultiplexers & Full Subtractor via DEMUX',
        est: '~14 min',
        yield: '3m (May 2026 Q4b!)',
        priority: 'MED-HIGH',
        videos: [
          { title: 'Introduction to DEMUX (1:2)', channel: 'Neso Academy', lang: 'EN', id: 't3Ed13z9uz8', speed: '1.5x' },
          { title: '1:4 Demultiplexer', channel: 'Neso Academy', lang: 'EN', id: '4kgPMT9k3bg', speed: '1.5x' },
          { title: 'Full Subtractor using 1:8 DEMUX', channel: 'Neso Academy', lang: 'EN', id: '-9s3xBlcBVM', speed: '1.5x' }
        ],
        readings: [
          { label: 'DeMultiplexer.pptx', rel: '02_Module_2_Combinational_Circuits/DeMultiplexer.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>DEMUX (1 : 2ⁿ):</strong> <code>1</code> data input routed to <code>1 of 2ⁿ</code> outputs selected by <code>n</code> select lines (data distributor).</li>
            <li><strong>DEMUX vs Decoder (May 2026 Q4b!):</strong>
              <ul>
                <li>DEMUX has <strong>1 data input + n select lines</strong> (routes data). Decoder has <strong>no separate data input</strong> (only <code>n</code> inputs + optional Enable; activates one minterm line).</li>
                <li>With data input tied to <code>1</code> (acting as Enable), a <code>1:2ⁿ</code> DEMUX works <em>as an</em> <code>n:2ⁿ</code> Decoder!</li>
              </ul>
            </li>
            <li><strong>Full Subtractor via 1:8 DEMUX (Din=1, selects=A,B,Bin):</strong> <code>Diff = OR(m1,m2,m4,m7)</code>, <code>Bout = OR(m1,m2,m3,m7)</code>.</li>
          </ul>`,
        questions: [
          {
            id: '3.7-q1', source: 'May 2026 Q4(b) & Mod II Tut Q69', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Differentiate between a <strong>Demultiplexer</strong> and a <strong>Decoder</strong> (give at least 4 crisp comparison points for full 3/3 marks!).',
            hint: 'Compare: data input, role, output count, reverse device, conversion between them.',
            solutionHtml: `<div class="dd-table-wrap"><table class="dd-table"><thead><tr><th>Feature</th><th>Demultiplexer (1:2ⁿ)</th><th>Decoder (n:2ⁿ)</th></tr></thead><tbody>
              <tr><td>Inputs</td><td>1 data input + n select lines</td><td>n binary inputs (+ optional Enable)</td></tr>
              <tr><td>Function</td><td>Routes 1 input to 1 of 2ⁿ outputs</td><td>Converts binary code to 1-hot minterm</td></tr>
              <tr><td>Reverse of</td><td>Multiplexer (MUX)</td><td>Encoder</td></tr>
              <tr><td>Relation</td><td colspan="2">DEMUX with <code>Din = 1</code> acts as a Decoder; Decoder with Enable used as Din acts as a DEMUX!</td></tr></tbody></table></div>`
          },
          {
            id: '3.7-q2', source: 'BTLAP & Mod II Tut Q70', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'For a <strong>Full Subtractor</strong> built using a 1:8 DEMUX (<code>Din=1</code>), which 4 minterm outputs are OR\'d for <strong>Borrow-out</strong>?',
            answers: ['1,2,3,7', 'm1,m2,m3,m7'],
            placeholder: 'e.g. 1,2,3,7',
            hint: 'When is A − B − Bin negative? Check 001, 010, 011, 111!',
            solutionHtml: '<code>Diff = OR(m1, m2, m4, m7)</code> · <code>Borrow-out = OR(</code><strong>1, 2, 3, 7</strong><code>)</code>.'
          }
        ]
      },
      {
        id: '3.8',
        title: 'Encoders (4×2, Octal→Bin, Decimal→BCD & Priority)',
        est: '~14 min',
        yield: '2m (Mod II Tutorial)',
        priority: 'MED',
        videos: [
          { title: 'Intro to Encoders & Decoders', channel: 'Neso Academy', lang: 'EN', id: 'feBvhLFQEDk', speed: '1.5x' },
          { title: 'Priority Encoder', channel: 'Neso Academy', lang: 'EN', id: 'kEj-m3YuGa4', speed: '1.5x' },
          { title: 'Octal to Binary Encoder', channel: 'Neso Academy', lang: 'EN', id: 'IgaTy_Tm2_M', speed: '1.5x' }
        ],
        readings: [
          { label: 'Encoders.pptx', rel: '02_Module_2_Combinational_Circuits/Encoders.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Standard 2ⁿ → n Encoder:</strong> assumes <em>only one input is 1</em> at a time. (Problem: all-0s gives same output as <code>I0=1</code>, and multiple 1s corrupt output!)</li>
            <li><strong>4-to-2 Priority Encoder (D3 highest priority):</strong>
              <ul><li><code>Y1 = D3 + D2</code></li><li><code>Y0 = D3 + D2'·D1</code></li><li><code>Valid (V) = D0 + D1 + D2 + D3</code></li></ul>
            </li>
          </ul>`,
        questions: [
          {
            id: '3.8-q1', source: 'Mod II Tut Q71 & Q115', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'For a <strong>4-to-2 Priority Encoder</strong> (<code>D3</code> highest priority), write the equations for <code>Y1</code> and <code>Y0</code>.',
            fields: [
              { label: 'Y1', answers: ['D3+D2', 'D2+D3'], placeholder: 'e.g. D3 + D2' },
              { label: 'Y0', answers: ["D3+D2'D1", "D3+D1D2'"], placeholder: "e.g. D3 + D2'D1" }
            ],
            hint: 'D3 overrides everything! D2 gives Y1=1, Y0=0; D1 only wins when D3=0 and D2=0.',
            solutionHtml: '<code>Y1 = D3 + D2</code>, <code>Y0 = D3 + D2\'D1</code>, <code>V = D0 + D1 + D2 + D3</code>.'
          },
          {
            id: '3.8-q2', source: 'Mod II Tut Q85 & Q102', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'What problem does a <strong>standard Octal-to-Binary encoder</strong> have that a <strong>Priority Encoder</strong> fixes?',
            hint: 'Two things: simultaneous active inputs + distinguishing all-0s from I0=1.',
            solutionHtml: 'If two inputs are high simultaneously, the standard encoder outputs their bitwise OR (garbage!), and <code>I0=1</code> looks identical to all inputs 0. Priority Encoder solves both via priority + a <strong>Valid (V)</strong> output bit.'
          }
        ]
      },
      {
        id: '3.9',
        title: 'Decoders (2×4, 3×8, Full Adder & BCD-to-7-Segment)',
        est: '~18 min',
        yield: '3m (May 2026 Q3b!)',
        priority: 'HIGH',
        videos: [
          { title: 'Full Adder using Decoder (BTLAP)', channel: 'Neso Academy', lang: 'EN', id: 'u863cwgdlnA', speed: '1.5x' },
          { title: '7-Segment Display Decoder (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: 'smeUN1Bxj3M', speed: '1.5x' },
          { title: 'NPTEL: Encoder & Decoder (BTLAP)', channel: 'NPTEL IIT Guwahati', lang: 'EN', id: '9KzOApr5gKw', speed: '1.5x' }
        ],
        readings: [
          { label: 'Decoders.pptx', rel: '02_Module_2_Combinational_Circuits/Decoders.pptx' },
          { label: 'FullAdderUsingDecoder.pptx', rel: '02_Module_2_Combinational_Circuits/FullAdderUsingDecoder_SequentialC.pptx' },
          { label: 'BCD_to_7Segment_Decoder.pptx', rel: '02_Module_2_Combinational_Circuits/BCD_to_7Segment_Decoder.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Active-high n:2ⁿ Decoder</strong> outputs <em>every minterm</em> <code>m0..m(2ⁿ−1)</code>! Just OR the minterms you want!</li>
            <li><strong>Full Adder via 3×8 Decoder:</strong> <code>Sum = OR(m1, m2, m4, m7)</code> · <code>Cout = OR(m3, m5, m6, m7)</code>!</li>
            <li><strong>Enable pin:</strong> turns decoder ON/OFF; lets you cascade two <code>2×4</code> decoders into a <code>3×8</code> decoder (MSB drives <code>E</code> and <code>E'</code>!).</li>
            <li><strong>BCD-to-7-Segment:</strong> 4 BCD inputs → 7 segment outputs <code>a–g</code> (common cathode = active-HIGH, common anode = active-LOW; 10–15 are don't-cares!).</li>
          </ul>`,
        questions: [
          {
            id: '3.9-q1', source: 'May 2026 · 2025CSET154 Q3(b)', tag: 'PYQ', marks: 3, type: 'multi-input',
            prompt: 'Implement a <strong>Full Adder</strong> using a <strong>3×8 Decoder</strong>. List the decoder output minterms OR\'d for <strong>Sum</strong> and <strong>Carry-out</strong>.',
            fields: [
              { label: 'Sum minterms', answers: ['1,2,4,7', 'm1,m2,m4,m7'], placeholder: 'e.g. 1,2,4,7' },
              { label: 'Cout minterms', answers: ['3,5,6,7', 'm3,m5,m6,m7'], placeholder: 'e.g. 3,5,6,7' }
            ],
            hint: 'Sum is 1 when odd # of inputs are 1. Carry-out is 1 when ≥ 2 inputs are 1.',
            solutionHtml: '<code>Sum = OR(D1, D2, D4, D7)</code> = <strong>Σm(1,2,4,7)</strong> · <code>Cout = OR(D3, D5, D6, D7)</code> = <strong>Σm(3,5,6,7)</strong>. Draw a 3×8 decoder box labeled <code>A, B, Cᵢₙ</code> with two 4-input OR gates!'
          },
          {
            id: '3.9-q2', source: 'Mod II Tut Q68, Q77, Q103, Q117', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'State the role of the <strong>Enable pin</strong> in decoders and show how to implement <code>F(X,Y,Z) = Σm(1,2,6,7)</code> with a 3×8 Decoder.',
            hint: 'Active-HIGH enable lets decoder operate (0 forces all outputs 0). It enables cascading smaller decoders!',
            solutionHtml: 'Enable gates the decoder ON/OFF and enables <strong>cascading</strong> (e.g., two 2×4 decoders with complementary Enable lines form one 3×8 decoder). <code>F(X,Y,Z) = OR(m1, m2, m6, m7)</code>.'
          }
        ]
      }
    ]
  }
];
