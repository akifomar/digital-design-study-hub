window.DD_BLOCKS_4_5 = [
  {
    id: 'b4',
    num: 4,
    title: 'Sequential Circuits (Latches, FFs, Race-Around, Registers, Counters)',
    short: 'Sequential Circuits',
    co: 'CO4',
    marks: 10,
    priority: 'HIGH (Sec C 8m guaranteed!)',
    est: '~2.5 hrs',
    schedule: 'Mon Evening',
    steps: [
      {
        id: '4.1',
        title: 'Combinational vs Sequential Circuits & Timing',
        est: '~12 min',
        yield: '3m (May 2026 Q3a & May 2025 Q4B!)',
        priority: 'HIGH',
        videos: [
          { title: 'Combinational vs Sequential', channel: 'Neso Academy', lang: 'EN', id: 'SzV4l0_1MCQ', speed: '1.5x' },
          { title: 'Intro to Sequential Circuits', channel: 'Neso Academy', lang: 'EN', id: 'AaN72s5WfOM', speed: '1.5x' },
          { title: 'Triggering Methods in FFs', channel: 'Neso Academy', lang: 'EN', id: 'Pi_MHyMoenA', speed: '1.5x' }
        ],
        readings: [
          { label: 'FullAdderUsingDecoder_SequentialC.pptx', rel: '02_Module_2_Combinational_Circuits/FullAdderUsingDecoder_SequentialC.pptx' }
        ],
        conceptHtml: `
          <div class="dd-table-wrap"><table class="dd-table">
            <thead><tr><th>Feature</th><th>Combinational</th><th>Sequential</th></tr></thead>
            <tbody>
              <tr><td>Output depends on</td><td>Present inputs <strong>only</strong></td><td>Present inputs <strong>+ past state</strong></td></tr>
              <tr><td>Memory element</td><td>No</td><td>Yes (Latches / Flip-Flops)</td></tr>
              <tr><td>Feedback path</td><td>No</td><td>Yes</td></tr>
              <tr><td>Clock required</td><td>No</td><td>Usually Yes (synchronous)</td></tr>
              <tr><td>Examples</td><td>Adder, MUX, Decoder</td><td>FF, Registers, Counters</td></tr>
            </tbody>
          </table></div>
          <p class="small"><strong>Setup time (t<sub>su</sub>):</strong> data must be stable <em>before</em> clock edge. <strong>Hold time (t<sub>h</sub>):</strong> data must stay stable <em>after</em> clock edge.</p>`,
        questions: [
          {
            id: '4.1-q1', source: 'May 2026 Q3(a) & May 2025 Q4B', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Differentiate between <strong>combinational</strong> and <strong>sequential</strong> logic circuits (5 clean points + block diagram description).',
            hint: 'Include memory, feedback, clock, speed, and 2 examples of each!',
            solutionHtml: 'Present inputs only vs present + past state; no memory vs flip-flops; no feedback vs feedback loop; no clock vs clock-driven; faster vs slightly slower. Examples: <code>Adder/MUX/Decoder</code> vs <code>Registers/Counters/FSMs</code>.'
          },
          {
            id: '4.1-q2', source: 'Mod III Tut Q138, Q139, Q166', tag: 'TUT', marks: 2, type: 'mcq',
            prompt: 'Which device responds to input changes <strong>only at the rising or falling transition</strong> of the clock?',
            options: ['Level-triggered Latch', 'Edge-triggered Flip-Flop', 'Combinational MUX', 'Unclocked SR NOR Latch'],
            answerIndex: 1,
            hint: 'Triangle symbol (>) on CLK input marks edge triggering!',
            solutionHtml: '<strong>Edge-triggered Flip-Flop</strong> samples inputs strictly at the active clock edge (↑ positive or ↓ negative), unlike level-triggered latches which are transparent while EN=1.'
          }
        ]
      },
      {
        id: '4.2',
        title: 'SR Latch & D Latch (NOR / NAND / Gated)',
        est: '~15 min',
        yield: '3–5m (May 2026 Q4a & May 2025 Q7B!)',
        priority: 'HIGH',
        videos: [
          { title: 'SR Latch (NOR & NAND)', channel: 'Neso Academy', lang: 'EN', id: 'kt8d3CYWGH4', speed: '1.5x' },
          { title: 'SR Latch Explained (Verified)', channel: 'ALL ABOUT ELECTRONICS', lang: 'EN', id: 'xONsaRVYQmA', speed: '1.5x' },
          { title: 'SR Flip-Flop Intro', channel: 'Neso Academy', lang: 'EN', id: 'HZg7fNu-l24', speed: '1.5x' }
        ],
        readings: [
          { label: '18_Latches.pptx (59s)', rel: '03_Module_3_Sequential_Circuits/18_Latches.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Active-HIGH NOR SR Latch:</strong> <code>0,0 = Hold</code> · <code>0,1 = Reset (Q=0)</code> · <code>1,0 = Set (Q=1)</code> · <strong><code>1,1 = Invalid (Q=Q'=0)</code></strong>!</li>
            <li><strong>Active-LOW NAND S'R' Latch:</strong> <code>1,1 = Hold</code> · <code>0,1 = Set</code> · <code>1,0 = Reset</code> · <code>0,0 = Invalid (Q=Q'=1)</code>. (Add two input NANDs with CLK → becomes regular active-HIGH clocked SR FF!)</li>
            <li><strong>Gated D Latch:</strong> connects <code>S = D, R = D'</code> → completely eliminates the invalid <code>S=R=1</code> state!</li>
          </ul>`,
        questions: [
          {
            id: '4.2-q1', source: 'May 2026 Q4(a) & May 2025 Q7B', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Explain the working of a clocked <strong>SR Flip-Flop</strong> (using NAND gates) with its complete truth table and explain its main limitation.',
            hint: 'Cover all 4 combinations (00 Hold, 01 Reset, 10 Set, 11 Forbidden/Indeterminate) + why Q=Q\'=1 breaks complementary outputs!',
            solutionHtml: `<div class="dd-table-wrap"><table class="dd-table"><thead><tr><th>CLK</th><th>S</th><th>R</th><th>Q(t+1)</th><th>State</th></tr></thead><tbody>
              <tr><td>0</td><td>X</td><td>X</td><td>Q(t)</td><td>Hold</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td>Q(t)</td><td>No Change (Hold)</td></tr>
              <tr><td>1</td><td>0</td><td>1</td><td>0</td><td>Reset</td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td>1</td><td>Set</td></tr>
              <tr><td>1</td><td>1</td><td>1</td><td><strong>?</strong></td><td><strong>Invalid / Forbidden!</strong></td></tr></tbody></table></div><p>Limitation: <code>S=R=1</code> forces both outputs equal (violating <code>Q = Q̅</code>) and leads to an unpredictable race when inputs return to <code>0,0</code>.</p>`
          },
          {
            id: '4.2-q2', source: 'Mod III Tut Q143 & Q173', tag: 'TUT', marks: 2, type: 'mcq',
            prompt: 'What is the main advantage of a <strong>D Latch / Flip-Flop</strong> over an SR Latch?',
            options: ['It toggles when D=1', 'It removes the invalid S=R=1 state by wiring R=D\'', 'It uses half the transistors', 'It needs no clock'],
            answerIndex: 1,
            hint: 'Only one data input D, inverted internally to R!',
            solutionHtml: 'Because <code>R = D\'</code>, <code>S</code> and <code>R</code> can never both be <code>1</code> simultaneously — so the forbidden state disappears!'
          }
        ]
      },
      {
        id: '4.3',
        title: 'SR, D, JK & T Flip-Flops (Char. & Excitation Tables)',
        est: '~22 min',
        yield: '5m (May 2025 Q7A + Counter design!)',
        priority: 'HIGH',
        videos: [
          { title: 'SR FF Char. & Excitation Table', channel: 'Neso Academy', lang: 'EN', id: 'uiKKRPZbuXA', speed: '1.5x' },
          { title: 'JK Flip-Flop Intro', channel: 'Neso Academy', lang: 'EN', id: 'j6krFp511HA', speed: '1.5x' },
          { title: 'JK FF Char. & Excitation Table', channel: 'Neso Academy', lang: 'EN', id: 'lnQD2_M9uDI', speed: '1.5x' },
          { title: 'T FF Char. & Excitation Table', channel: 'Neso Academy', lang: 'EN', id: '9mh-2QwxmF4', speed: '1.5x' }
        ],
        readings: [
          { label: '19_Flip_Flops.pptx (52s)', rel: '03_Module_3_Sequential_Circuits/19_Flip_Flops.pptx' },
          { label: '21_JK_T_Flipflop_updated.pptx', rel: '03_Module_3_Sequential_Circuits/21_JK_T_Flipflop_updated.pptx' }
        ],
        conceptHtml: `
          <div class="dd-table-wrap"><table class="dd-table">
            <thead><tr><th>FF</th><th>Characteristic Eq Q(t+1)</th><th>0→0</th><th>0→1</th><th>1→0</th><th>1→1</th></tr></thead>
            <tbody>
              <tr><td><strong>SR</strong></td><td class="mono-cell">S + R'Q (SR=0)</td><td class="mono-cell">0 X</td><td class="mono-cell">1 0</td><td class="mono-cell">0 1</td><td class="mono-cell">X 0</td></tr>
              <tr><td><strong>JK</strong></td><td class="mono-cell">JQ' + K'Q</td><td class="mono-cell">0 X</td><td class="mono-cell">1 X</td><td class="mono-cell">X 1</td><td class="mono-cell">X 0</td></tr>
              <tr><td><strong>D</strong></td><td class="mono-cell">D</td><td class="mono-cell">0</td><td class="mono-cell">1</td><td class="mono-cell">0</td><td class="mono-cell">1</td></tr>
              <tr><td><strong>T</strong></td><td class="mono-cell">T ⊕ Q = TQ' + T'Q</td><td class="mono-cell">0</td><td class="mono-cell">1</td><td class="mono-cell">1</td><td class="mono-cell">0</td></tr>
            </tbody>
          </table></div>`,
        questions: [
          {
            id: '4.3-q1', source: 'May 2025 · CSET105 Q7A', tag: 'PYQ', marks: 5, type: 'multi-input',
            prompt: 'Write the <strong>characteristic equations</strong> for <strong>JK</strong> and <strong>D</strong> Flip-Flops (use <code>Q\'</code> for complement).',
            fields: [
              { label: 'JK: Q(t+1) =', answers: ["JQ'+K'Q", "K'Q+JQ'"], placeholder: "e.g. JQ' + K'Q" },
              { label: 'D: Q(t+1) =', answers: ['D'], placeholder: 'e.g. D' }
            ],
            hint: 'JK sets when Q=0,J=1; stays 1 when Q=1,K=0!',
            solutionHtml: '<ul><li><strong>JK FF:</strong> <code>Q(t+1) = J·Q\' + K\'·Q</code> (00 hold, 01 reset, 10 set, 11 <strong>toggle</strong>!)</li><li><strong>D FF:</strong> <code>Q(t+1) = D</code> (transparent data delay FF — next state copies D!)</li></ul>'
          },
          {
            id: '4.3-q2', source: 'Mod III Tut Q144 & Q182', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'From the <strong>JK Excitation Table</strong>, what are <code>J K</code> for transition <code>0 → 1</code> and <code>1 → 0</code>? (Use <code>X</code> for don\'t care.)',
            fields: [
              { label: '0 → 1 (J K)', answers: ['1X', '1,X'], placeholder: 'e.g. 1X' },
              { label: '1 → 0 (J K)', answers: ['X1', 'X,1'], placeholder: 'e.g. X1' }
            ],
            hint: 'To go 0→1 you can Set (10) OR Toggle (11) → 1 X!',
            solutionHtml: '<code>0 → 1</code>: <strong>1 X</strong> · <code>1 → 0</code>: <strong>X 1</strong> (and <code>0→0: 0 X</code>, <code>1→1: X 0</code>).'
          }
        ]
      },
      {
        id: '4.4',
        title: 'Race-Around Condition & Master-Slave JK Flip-Flop',
        est: '~15 min',
        yield: '2–6m (May 2026 Q1d + Q6a!)',
        priority: 'HIGH',
        videos: [
          { title: 'Race-Around Condition in JK FF', channel: 'Neso Academy', lang: 'EN', id: 'trPGhO7MPnw', speed: '1.5x' },
          { title: 'Master-Slave JK Flip-Flop', channel: 'Neso Academy', lang: 'EN', id: 't2LZtaNck_g', speed: '1.5x' },
          { title: 'Master-Slave + Waveform (BTLAP)', channel: 'Techno Tutorials', lang: 'EN', id: 'eNssl4tUmHM', speed: '1.5x' }
        ],
        readings: [
          { label: '21_JK_T_Flipflop_updated.pptx', rel: '03_Module_3_Sequential_Circuits/21_JK_T_Flipflop_updated.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Race-Around Condition (memorize this exact line!):</strong> in a <strong>level-triggered JK FF</strong> when <strong><code>J = 1, K = 1</code></strong> and clock pulse width <strong><code>t_p &gt; t_pd</code></strong> (propagation delay of FF), the output <strong>toggles repeatedly</strong> within a single clock pulse, leaving the final state unpredictable!</li>
            <li><strong>3 Ways to Eliminate It:</strong>
              <ol>
                <li><strong>Master-Slave JK Flip-Flop</strong> (Master active on <code>CLK=1</code>, Slave active on inverted <code>CLK'=1</code> — never both open at once!).</li>
                <li><strong>Edge-triggered Flip-Flop</strong> (samples only at instant edge).</li>
                <li>Keep clock pulse width <strong><code>t_p &lt; t_pd</code></strong> (hard in practice).</li>
              </ol>
            </li>
          </ul>`,
        questions: [
          {
            id: '4.4-q1', source: 'May 2026 · 2025CSET154 Q1(d)', tag: 'PYQ', marks: 2, type: 'self',
            prompt: 'Define the <strong>race-around condition</strong> in a JK flip-flop (include the exact condition on <code>J, K, t_p, t_pd</code>!).',
            hint: '3 ingredients: level-triggered, J=K=1, and t_p > t_pd!',
            solutionHtml: 'When <strong><code>J = 1, K = 1</code></strong> in a <strong>level-triggered JK FF</strong> and the clock pulse duration exceeds the propagation delay (<strong><code>t_p &gt; t_pd</code></strong>), the output toggles back and forth multiple times during one clock pulse, making the final state indeterminate.'
          },
          {
            id: '4.4-q2', source: 'May 2026 Q6(a) & Mod III Tut Q132, Q184', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Explain how a JK FF overcomes SR\'s invalid state, AND how a <strong>Master-Slave JK FF</strong> eliminates the race-around condition.',
            hint: 'SR invalid state is turned into Toggle by feeding Q\' back to J-AND and Q back to K-AND! Master-Slave isolates input and output on opposite clock halves.',
            solutionHtml: '<ul><li><strong>SR→JK fix:</strong> feedback from <code>Q\'</code> and <code>Q</code> disables simultaneous Set/Reset, turning <code>(1,1)</code> into clean <strong>Toggle</strong> (<code>Q(t+1) = Q\'</code>).</li><li><strong>Master-Slave fix:</strong> two cascaded FFs clocked by <code>CLK</code> and <code>CLK\'</code>. While <code>CLK=1</code>, Master responds while Slave is locked (output doesn\'t change). When <code>CLK=0</code>, Master freezes and Slave copies Master\'s state — output changes <strong>at most once per clock cycle</strong>!</li></ul>'
          }
        ]
      },
      {
        id: '4.5',
        title: 'Flip-Flop Conversions (JK→T, SR→D, JK→SR)',
        est: '~15 min',
        yield: '4–5m (May 2026 Q6a-OR & May 2025 Q8B!)',
        priority: 'HIGH',
        videos: [
          { title: '5 Steps for FF Conversions (JK→D)', channel: 'Neso Academy', lang: 'EN', id: 'ApJ972OYyXQ', speed: '1.5x' },
          { title: 'SR to JK Flip-Flop Conversion', channel: 'Neso Academy', lang: 'EN', id: 'NytpDrESCV8', speed: '1.5x' },
          { title: 'SR to T Flip-Flop Conversion', channel: 'Neso Academy', lang: 'EN', id: 'B9eUdgCKEkg', speed: '1.5x' }
        ],
        readings: [
          { label: '21_JK_T_Flipflop_updated.pptx', rel: '03_Module_3_Sequential_Circuits/21_JK_T_Flipflop_updated.pptx' }
        ],
        conceptHtml: `
          <p><strong>Universal 5-Step Recipe (Convert A → B):</strong></p>
          <ol>
            <li>Write truth table of <strong>desired FF (B)</strong>: <code>inputs, Q(t) → Q(t+1)</code>.</li>
            <li>Add columns for <strong>available FF (A)\'s excitation inputs</strong> using A\'s excitation table.</li>
            <li>Simplify each input of A using a K-Map in terms of <code>B\'s inputs</code> and <code>Q(t)</code>.</li>
            <li>Draw combinational logic feeding into A!</li>
          </ol>`,
        questions: [
          {
            id: '4.5-q1', source: 'May 2026 · 2025CSET154 Q6(a)-OR', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Discuss the <strong>T Flip-Flop</strong> and derive it from a <strong>JK Flip-Flop</strong>.',
            hint: 'Just tie J and K together! J = K = T!',
            solutionHtml: 'Tie <strong><code>J = K = T</code></strong>! When <code>T = 0 → J=K=0</code> (Hold: <code>Q(t+1)=Q</code>). When <code>T = 1 → J=K=1</code> (Toggle: <code>Q(t+1)=Q\'</code>). Characteristic eq: <code>Q(t+1) = TQ\' + T\'Q = T ⊕ Q</code>!'
          },
          {
            id: '4.5-q2', source: 'May 2025 · CSET105 Q8B', tag: 'PYQ', marks: 5, type: 'multi-input',
            prompt: 'Convert an <strong>SR Flip-Flop</strong> into a <strong>D Flip-Flop</strong>. Give the logic equations for <code>S</code> and <code>R</code> in terms of <code>D</code>.',
            fields: [
              { label: 'S =', answers: ['D'], placeholder: 'e.g. D' },
              { label: 'R =', answers: ["D'"], placeholder: "e.g. D'" }
            ],
            hint: 'Using SR excitation table for D=0 (0→0: 0X, 1→0: 01) and D=1 (0→1: 10, 1→1: X0)!',
            solutionHtml: 'K-Map yields <strong><code>S = D</code></strong> and <strong><code>R = D\'</code></strong> (just place an inverter between D and R!).'
          }
        ]
      },
      {
        id: '4.6',
        title: 'Shift Registers (SISO, SIPO, PISO, PIPO & Universal)',
        est: '~20 min',
        yield: '3–5m (May 2025 Q5A & Q8A!)',
        priority: 'HIGH',
        videos: [
          { title: 'Introduction to Registers', channel: 'Neso Academy', lang: 'EN', id: '-paFaxtTCkI', speed: '1.5x' },
          { title: 'Shift Register (SISO)', channel: 'Neso Academy', lang: 'EN', id: 'unorn9n-UpE', speed: '1.5x' },
          { title: 'Shift Register (PISO)', channel: 'Neso Academy', lang: 'EN', id: '7LmBcGiiYwk', speed: '1.5x' },
          { title: 'Universal Shift Register', channel: 'Neso Academy', lang: 'EN', id: 'AEGzpMlOsvc', speed: '1.5x' },
          { title: 'NPTEL: Registers (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: 'KcRjGlasDBk', speed: '1.5x' }
        ],
        readings: [
          { label: '22_Registers.pptx (27s)', rel: '03_Module_3_Sequential_Circuits/22_Registers.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>4 Basic Types (n-bit = n D Flip-Flops):</strong>
              <ul>
                <li><strong>SISO:</strong> <code>n</code> clks to load, <code>n−1</code> to read out.</li>
                <li><strong>SIPO:</strong> <code>n</code> clks to load, <code>0</code> extra to read (parallel!).</li>
                <li><strong>PISO:</strong> <code>1</code> clk to load (<code>Shift/Load'=0</code>), <code>n−1</code> to shift out.</li>
                <li><strong>PIPO:</strong> <code>1</code> clk to load, parallel read immediately (fastest!).</li>
              </ul>
            </li>
            <li><strong>4-Bit Universal Shift Register (4 D-FFs + 4 × 4:1 MUXes, selects S1 S0):</strong>
              <code>00 = Hold</code> · <code>01 = Shift Right</code> · <code>10 = Shift Left</code> · <code>11 = Parallel Load</code>!</li>
          </ul>`,
        questions: [
          {
            id: '4.6-q1', source: 'May 2025 Q8A & Mod III Tut Q133', tag: 'PYQ', marks: 5, type: 'self',
            prompt: 'Explain the circuit diagram and all <strong>4 operating modes</strong> of a <strong>4-bit Universal Shift Register</strong>.',
            hint: 'Four D-FFs, each fed by a 4:1 MUX controlled by shared (S1, S0)!',
            solutionHtml: `<div class="dd-table-wrap"><table class="dd-table"><thead><tr><th>S1</th><th>S0</th><th>Operation</th><th>MUX Input Selected for FF i</th></tr></thead><tbody>
              <tr><td>0</td><td>0</td><td><strong>Hold (No change)</strong></td><td>I0 = Qᵢ (own output)</td></tr>
              <tr><td>0</td><td>1</td><td><strong>Shift Right</strong></td><td>I1 = Qᵢ₊₁ (Serial-R into MSB)</td></tr>
              <tr><td>1</td><td>0</td><td><strong>Shift Left</strong></td><td>I2 = Qᵢ₋₁ (Serial-L into LSB)</td></tr>
              <tr><td>1</td><td>1</td><td><strong>Parallel Load</strong></td><td>I3 = Dᵢ (parallel data input)</td></tr></tbody></table></div>`
          },
          {
            id: '4.6-q2', source: 'May 2025 Q5A & Mod III Tut Q171, Q189', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Describe how a <strong>4-bit PISO (Parallel-In Serial-Out)</strong> register switches between Load and Shift using a single <code>Shift/Load\'</code> control line.',
            hint: 'Between each D-FF pair, insert (2 AND + 1 OR) gate acting like a 2:1 MUX!',
            solutionHtml: 'When <strong><code>Load = 0</code> (Shift/Load\'=0)</strong>, parallel inputs <code>B0..B3</code> enter all 4 D-FFs simultaneously on one clock. When <strong><code>Shift = 1</code></strong>, parallel gates disable and each <code>Qᵢ</code> feeds into <code>Dᵢ₊₁</code> to shift bits out serially one per clock!'
          }
        ]
      },
      {
        id: '4.7',
        title: 'Asynchronous (Ripple) Counters & MOD-N Design',
        est: '~20 min',
        yield: '4–10m (May 2026 Q6b & May 2025 Q9!)',
        priority: 'HIGH',
        videos: [
          { title: 'Ripple vs Synchronous Counters', channel: 'Neso Academy', lang: 'EN', id: 'yqg1sqhZG3M', speed: '1.5x' },
          { title: '3-Bit Async Up Counter', channel: 'Neso Academy', lang: 'EN', id: 's1DSZEaCX_g', speed: '1.5x' },
          { title: '3 & 4-Bit Async Down Counter', channel: 'Neso Academy', lang: 'EN', id: 'noUcCs2zNaI', speed: '1.5x' },
          { title: 'Decade (BCD / MOD-10) Ripple Counter', channel: 'Neso Academy', lang: 'EN', id: 'fKVZpupyP_o', speed: '1.5x' }
        ],
        readings: [
          { label: '23_Counters.pptx (98s)', rel: '03_Module_3_Sequential_Circuits/23_Counters.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong># of Flip-Flops needed for MOD-N:</strong> smallest <code>n</code> such that <strong><code>2ⁿ ≥ N</code></strong> (<code>n = ⌈log₂ N⌉</code>).</li>
            <li><strong>Ripple (Async) Up vs Down using JK (all <code>J=K=1</code> Toggle!):</strong>
              <ul>
                <li><strong>UP Counter:</strong> <code>Q → CLK</code> of next FF (neg-edge triggered) <em>OR</em> <code>Q' → CLK</code> (pos-edge triggered).</li>
                <li><strong>DOWN Counter:</strong> <code>Q' → CLK</code> of next FF (neg-edge triggered) <em>OR</em> <code>Q → CLK</code> (pos-edge triggered)!</li>
              </ul>
            </li>
            <li><strong>MOD-10 (Decade / BCD) Reset Logic:</strong> counts <code>0..9</code> (<code>0000..1001</code>). On invalid state <strong><code>1010 (10)</code></strong>, feed <code>Q3 & Q1</code> into a <strong>NAND gate</strong> wired to all active-LOW <code>CLR'</code> pins → resets instantly to <code>0000</code>!</li>
          </ul>`,
        questions: [
          {
            id: '4.7-q1', source: 'May 2026 Q6(b) & Mod III Tut Q136, Q141', tag: 'PYQ', marks: 4, type: 'multi-input',
            prompt: 'How many JK Flip-Flops (minimum) are required for: <strong>(a) MOD-10</strong> ripple counter, and <strong>(b) MOD-25</strong> counter?',
            fields: [
              { label: '(a) MOD-10 FFs', answers: ['4'], placeholder: '⌈log2(10)⌉' },
              { label: '(b) MOD-25 FFs', answers: ['5'], placeholder: '⌈log2(25)⌉' }
            ],
            hint: 'Check powers of 2: 2³=8, 2⁴=16, 2⁵=32.',
            solutionHtml: '<ul><li><strong>MOD-10:</strong> <code>2³=8 &lt; 10 ≤ 16=2⁴</code> → <strong>4 FFs</strong> (states <code>0–9</code>; reset via NAND of <code>Q3, Q1</code> at state <code>1010</code>!).</li><li><strong>MOD-25:</strong> <code>2⁴=16 &lt; 25 ≤ 32=2⁵</code> → <strong>5 FFs</strong>.</li></ul>'
          },
          {
            id: '4.7-q2', source: 'May 2025 · CSET105 Q9 (Section C!)', tag: 'PYQ', marks: 10, type: 'self',
            prompt: 'Consider a <strong>3-bit asynchronous (ripple) DOWN counter</strong>: (i) # of states, (ii) <strong>two possible circuits</strong> using JK FFs, (iii) working!',
            hint: '2³ = 8 states (7→6→5→4→3→2→1→0→7). Circuit 1: neg-edge FF clocked by Q\'; Circuit 2: pos-edge FF clocked by Q!',
            solutionHtml: '<ul><li><strong>(i) States:</strong> <code>2³</code> = <strong>8 states</strong> (<code>111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111</code>).</li><li><strong>(ii) Two JK circuits (all J=K=1):</strong> (1) <strong>Negative-edge FFs</strong> with <code>Q\'</code> driving next <code>CLK</code>; (2) <strong>Positive-edge FFs</strong> with <code>Q</code> driving next <code>CLK</code>.</li><li><strong>(iii) Working:</strong> External clock feeds only FF0 (<code>Q0</code> toggles every pulse). Next FF toggles on the previous transition, rippling downward through all 8 states with cumulative propagation delay <code>n · t_pd</code>!</li></ul>'
          }
        ]
      },
      {
        id: '4.8',
        title: 'Synchronous, Ring & Johnson Counters',
        est: '~20 min',
        yield: '4–6m (May 2026 Q6b-OR & May 2025 Q5B!)',
        priority: 'HIGH',
        videos: [
          { title: '3-Bit Synchronous Up Counter', channel: 'Neso Academy', lang: 'EN', id: '6e8oV2blkGs', speed: '1.5x' },
          { title: 'Ring Counter', channel: 'Neso Academy', lang: 'EN', id: 'yOW-JsJL1Ks', speed: '1.5x' },
          { title: "Johnson's Counter (Twisted Ring)", channel: 'Neso Academy', lang: 'EN', id: 'X4mx7J1ckyU', speed: '1.5x' },
          { title: 'NPTEL: Counters (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: 'WbNaLYJmBuk', speed: '1.5x' }
        ],
        readings: [
          { label: '23_Counters.pptx (98s)', rel: '03_Module_3_Sequential_Circuits/23_Counters.pptx' },
          { label: 'GfG Ring Counter (BTLAP)', url: 'https://www.geeksforgeeks.org/digital-logic/ring-counter-in-digital-logic/' }
        ],
        conceptHtml: `
          <div class="dd-table-wrap"><table class="dd-table">
            <thead><tr><th>Counter (n FFs)</th><th>Feedback</th><th>Unique States</th><th>Unused States</th></tr></thead>
            <tbody>
              <tr><td><strong>Ring Counter</strong></td><td class="mono-cell">Qₙ₋₁ → D₀</td><td><strong>n</strong> (4-bit → 4)</td><td><code>2ⁿ − n</code> (12)</td></tr>
              <tr><td><strong>Johnson (Twisted Ring)</strong></td><td class="mono-cell">Q'ₙ₋₁ → D₀</td><td><strong>2n</strong> (4-bit → 8)</td><td><code>2ⁿ − 2n</code> (8)</td></tr>
            </tbody>
          </table></div>
          <p class="small"><strong>Synchronous 3-bit UP Counter (JK):</strong> <em>all FFs share one common clock!</em> <code>J0=K0=1</code>, <code>J1=K1=Q0</code>, <code>J2=K2=Q1·Q0</code>. Zero ripple delay → much faster!</p>`,
        questions: [
          {
            id: '4.8-q1', source: 'May 2026 Q6(b)-OR & Mod III Tut Q167', tag: 'PYQ', marks: 4, type: 'multi-input',
            prompt: 'A <strong>4-bit Johnson Counter</strong> starts at <code>0000</code>. How many <strong>unique states</strong> does it generate, and what is the <strong>state right after <code>1110</code></strong>?',
            fields: [
              { label: 'Unique states (2n)', answers: ['8', '8 states'], placeholder: '2 × 4' },
              { label: 'Next state after 1110', answers: ['1111'], placeholder: '4 bits' }
            ],
            hint: 'Feedback is Q\'₀ (complement of rightmost bit) shifted into leftmost bit!',
            solutionHtml: '<strong>8 unique states</strong> (<code>2 × 4 = 8</code>):<br><code>0000 → 1000 → 1100 → 1110 → </code><strong>1111</strong><code> → 0111 → 0011 → 0001 → 0000</code>!'
          },
          {
            id: '4.8-q2', source: 'May 2025 Q5B & Mod III Tut Q134, Q175', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Describe the <strong>3-bit Synchronous UP Counter</strong> using JK flip-flops and compare Synchronous vs Asynchronous counters.',
            hint: 'All CLKs tied together! J0=K0=1, J1=K1=Q0, J2=K2=Q1Q0. Compare speed, hardware, decoding glitches!',
            solutionHtml: '<ul><li><strong>Inputs:</strong> Common CLK; <code>J0=K0=1</code>, <code>J1=K1=Q0</code>, <code>J2=K2=Q1·Q0</code>.</li><li><strong>Sync vs Async:</strong> Sync = fast (delay 1 FF + 1 gate), more logic, no glitches. Async = simple hardware, slower (cumulative delay <code>n·t_pd</code>), prone to transient glitches.</li></ul>'
          },
          {
            id: '4.8-q3', source: 'Mod III Tut Q135 & Q162', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'How many unique states does a <strong>4-bit Ring Counter</strong> (starting at <code>1000</code>) have?',
            answers: ['4', '4 states'],
            placeholder: 'e.g. 4',
            hint: 'Ring = n states (1000 → 0100 → 0010 → 0001 → 1000).',
            solutionHtml: '<strong>4 states</strong> (half as many as a 4-bit Johnson counter\'s 8 states, but needs only 1-hot decoding with zero extra gates!).'
          }
        ]
      }
    ]
  },
  {
    id: 'b5',
    num: 5,
    title: 'Verilog HDL Basics, Testbench & Waveforms',
    short: 'Verilog HDL & Labs',
    co: 'CO5',
    marks: 5,
    priority: 'HIGH (Easy 2–5m!)',
    est: '~1.0 hr',
    schedule: 'Mon Evening',
    steps: [
      {
        id: '5.1',
        title: 'Verilog Basics (Modules, Ports, wire/reg & Operators)',
        est: '~15 min',
        yield: '2m (guaranteed per Dr. Shallu & Dr. Prity!)',
        priority: 'HIGH',
        videos: [
          { title: 'FREE Icarus Verilog Setup (BTLAP)', channel: 'Anish Saha', lang: 'EN', id: 'aBDtnciaG80', speed: '1.5x' },
          { title: 'iVerilog + GTKWave (BTLAP)', channel: 'Karthik Vippala', lang: 'EN', id: '5Kync4z5VOw', speed: '1.5x' }
        ],
        readings: [
          { label: 'PART2_Verilog_Basics.pptx (11s)', rel: '04_Verilog_and_Labs/PART2_Verilog_Basics.pptx' },
          { label: 'Part2_iverilog_installation.pptx', rel: '04_Verilog_and_Labs/Part2_iverilog_installation.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Case-sensitive</strong>, every statement ends with <code>;</code>, comments use <code>//</code> or <code>/* */</code>.</li>
            <li><strong>4 logic values:</strong> <code>0</code>, <code>1</code>, <code>x</code> (unknown), <code>z</code> (high-impedance).</li>
            <li><strong>Two data types:</strong> <code>wire</code> (physical connection, driven by <code>assign</code> or gate output) vs <code>reg</code> (stores value inside <code>always</code> or <code>initial</code> blocks — used in testbench inputs!).</li>
            <li><strong>3 Modelling styles:</strong> Gate-level (<code>and g1(y,a,b);</code>), Dataflow (<code>assign y = a ^ b;</code>), Behavioral (<code>always @(*) begin ... end</code>).</li>
            <li><strong>Bitwise operators:</strong> <code>~</code> NOT, <code>&</code> AND, <code>|</code> OR, <code>^</code> XOR, <code>~^</code> XNOR.</li>
          </ul>`,
        questions: [
          {
            id: '5.1-q1', source: 'PART2_Verilog_Basics.pptx · S6–S7', tag: 'LAB', marks: 2, type: 'mcq',
            prompt: 'In a Verilog <strong>testbench</strong>, which data type is used for the <strong>driven inputs</strong> updated inside <code>initial begin ... end</code>?',
            options: ['wire', 'reg', 'module', 'assign'],
            answerIndex: 1,
            hint: 'Procedural blocks (`initial` / `always`) must assign to a variable that stores its value!',
            solutionHtml: '<strong><code>reg</code></strong> stores values updated inside <code>initial</code> / <code>always</code> blocks. The DUT\'s output in the testbench is declared as <strong><code>wire</code></strong>!'
          }
        ]
      },
      {
        id: '5.2',
        title: 'Writing Modules + Testbench Syntax (XOR, FA, Gates)',
        est: '~20 min',
        yield: '2–5m (May 2026 Q1h!)',
        priority: 'HIGH',
        videos: [
          { title: 'Icarus Verilog Usage (BTLAP)', channel: 'Anish Saha', lang: 'EN', id: 'aBDtnciaG80', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lab 3 PDF (De Morgan + XOR)', rel: '04_Verilog_and_Labs/CSAE101-Lab-3-Thursday.pdf' },
          { label: 'Lab 5 DOCX (K-Map + Verilog)', rel: '04_Verilog_and_Labs/CSAE101-Lab5-Thursday.docx' }
        ],
        conceptHtml: `
          <p><strong>Memorize this 12-line exam skeleton — works for ANY gate/circuit!</strong></p>
          <pre>module xor_gate(input a, input b, output y);
    assign y = a ^ b;      // Dataflow (or: xor g1(y, a, b);)
endmodule

module tb_xor;
    reg a, b; wire y;
    xor_gate uut(a, b, y);
    initial begin
        $dumpfile("xor.vcd"); $dumpvars(0, tb_xor);
        $monitor("t=%0t a=%b b=%b y=%b", $time, a, b, y);
        a=0; b=0; #10;
        a=0; b=1; #10;
        a=1; b=0; #10;
        a=1; b=1; #10;
        $finish;
    end
endmodule</pre>`,
        questions: [
          {
            id: '5.2-q1', source: 'May 2026 Q1(h) & Lab 3 Q3', tag: 'PYQ', marks: 2, type: 'self',
            prompt: 'Write the <strong>Verilog design code</strong> for a <strong>2-input XOR gate</strong> (dataflow OR gate-level) plus its truth table and testbench.',
            hint: 'Don\'t forget `module ... endmodule`, `assign y = a ^ b;`, `reg a, b; wire y;`, and `#10;` delays!',
            solutionHtml: `<pre>module xor_gate(input a, input b, output y);
    assign y = a ^ b;
endmodule</pre>Truth table: <code>00→0, 01→1, 10→1, 11→0</code>. Testbench applies all 4 pairs spaced by <code>#10;</code> and prints via <code>$monitor</code>.`
          },
          {
            id: '5.2-q2', source: 'Lab 3 Q1 & Q4', tag: 'LAB', marks: 2, type: 'self',
            prompt: 'Write a 2-line Verilog dataflow module for: (a) <strong>Full Adder</strong> (<code>s, cout</code>), and (b) checking <strong>De Morgan\'s Law</strong> <code>(a|b)\' = a\'&b\'</code>.',
            hint: 'Use `assign s = a ^ b ^ cin;` and `assign cout = (a&b)|(b&cin)|(a&cin);`.',
            solutionHtml: `<pre>module full_adder(input a, b, cin, output s, cout);
    assign s    = a ^ b ^ cin;
    assign cout = (a & b) | (b & cin) | (a & cin);
endmodule
// De Morgan check:
assign lhs = ~(a | b);
assign rhs = (~a) & (~b);</pre>`
          }
        ]
      },
      {
        id: '5.3',
        title: 'Reading Simulation Waveforms & iverilog Commands',
        est: '~12 min',
        yield: '2m (May 2026 Q1h waveform!)',
        priority: 'HIGH',
        videos: [
          { title: 'iVerilog + GTKWave Flow (BTLAP)', channel: 'Karthik Vippala', lang: 'EN', id: '5Kync4z5VOw', speed: '1.5x' }
        ],
        readings: [
          { label: 'Part2_iverilog_installation.pptx', rel: '04_Verilog_and_Labs/Part2_iverilog_installation.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>3 exact CLI commands:</strong>
              <ol>
                <li><code>iverilog -o sim.vvp design.v tb.v</code> (compile)</li>
                <li><code>vvp sim.vvp</code> (simulate & generate <code>.vcd</code>)</li>
                <li><code>gtkwave xor.vcd</code> (open timing waveform!)</li>
              </ol>
            </li>
            <li><strong>Drawing waveforms in the exam:</strong> line up vertical dashed time ticks (<code>0, 10, 20, 30, 40 ns</code>), draw crisp square waves for inputs, and compute output level <strong>in each interval</strong>!</li>
          </ul>`,
        questions: [
          {
            id: '5.3-q1', source: 'May 2026 · 2025CSET154 Q1(h)', tag: 'PYQ', marks: 2, type: 'self',
            diagram: 'xor_waveform',
            prompt: 'Study the <strong>XOR gate timing waveform</strong> below (0 → 40 ns). Verify the <code>y = a ^ b</code> trace matches every 10 ns interval of the truth table!',
            hint: '0–10ns (0,0→0), 10–20ns (0,1→1), 20–30ns (1,0→1), 30–40ns (1,1→0).',
            solutionHtml: 'During <code>0–10ns</code>: <code>0^0=0</code>. During <code>10–20ns</code>: <code>0^1=1</code>. During <code>20–30ns</code>: <code>1^0=1</code>. During <code>30–40ns</code>: <code>1^1=0</code>. High pulse lasts from <strong>10 ns to 30 ns</strong>! Always draw labeled time ticks in the exam!'
          }
        ]
      }
    ]
  }
];
