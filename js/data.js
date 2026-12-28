window.DD_DATA = (() => {
  const blocks = [
    ...(window.DD_BLOCKS_1_2 || []),
    ...(window.DD_BLOCKS_3 || []),
    ...(window.DD_BLOCKS_4_5 || []),
    ...(window.DD_BLOCKS_6 || [])
  ];

  const allSteps = [];
  blocks.forEach((b) => {
    b.steps.forEach((s) => {
      allSteps.push({ ...s, blockId: b.id, blockNum: b.num, blockTitle: b.title, blockShort: b.short, blockCo: b.co, blockMarks: b.marks });
    });
  });

  const stepIndex = Object.fromEntries(allSteps.map((s, i) => [s.id, i]));

  const winMessages = [
    'BOOM! Real exam marks locked in!',
    'Clean win — that concept just clicked!',
    'Smooth! Keep that momentum rolling!',
    'You just smoked an exam question!',
    'Locked and loaded — huge step forward!',
    'Sharp! Your speed is picking up fast!',
    'Easy marks secured for Dec 22!',
    'Nailed it! One closer to owning this paper!'
  ];

  const externalResources = [
    { name: '94sgpa.vercel.app', desc: '1st-year PYQ, tutorial & links hub (Module 06: Digital Design)', url: 'https://94sgpa.vercel.app/', tag: 'HUB' },
    { name: 'Neso Academy Playlist', desc: 'Complete Digital Electronics playlist (200+ short EN videos)', url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm', tag: 'EN' },
    { name: 'Gate Smashers Playlist', desc: 'Digital Electronics Hinglish playlist (Lec 1–17+)', url: 'https://www.youtube.com/playlist?list=PLxCzCOWd7aiFOet6KEEqDff1aXEGLdUzn', tag: 'Hinglish' },
    { name: 'GeeksforGeeks Digital Logic', desc: 'Quick reference tutorials from 94sgpa & BTLAP', url: 'https://www.geeksforgeeks.org/digital-logic/digital-electronics-logic-design-tutorials/', tag: 'NOTES' },
    { name: 'Dr. Prity Rani (Gate Rankers)', desc: 'Free Digital Design course playlist (PYQ playlist is paid)', url: 'https://www.youtube.com/channel/UCaRnVZILi0q_N6WoJgN9rDw', tag: 'FACULTY' },
    { name: 'NPTEL Digital Circuits (IIT KGP)', desc: 'Official BTLAP reference course', url: 'https://nptel.ac.in/courses/108105113', tag: 'BTLAP' }
  ];

  const schedule = [
    { when: 'NOW · Sun Night (~1 hr)', title: 'Steps 1.1 → 1.2', desc: 'Conversions + 1\'s/2\'s complement subtraction, then sleep on time!', active: true },
    { when: 'Mon Afternoon (~3 hrs)', title: 'Steps 1.3 → 2.6', desc: 'BCD, Excess-3, Gray, Hamming + Gates, Laws, SOP/POS & K-Maps (20/40m!)' },
    { when: 'Mon Evening (~3.5 hrs)', title: 'Steps 3.1 → 5.3', desc: 'Adders, Comparator, MUX/DEMUX/Decoder + FFs, Registers, Counters + Verilog (40/40m!)' },
    { when: 'Tue AM (9:30–11:15 AM)', title: 'Block 6 Clincher', desc: 'May 2026 Mock + 2-Page Cheat Sheet PDF + Quiz Blind → leave 11:25 AM for P-LH-102 - 34!' }
  ];

  // Crisp inline SVG diagrams mirroring exact PYQ circuits & waveforms
  const diagrams = {
    may2026_q1f: `
      <svg viewBox="0 0 540 185" width="520" height="178" role="img" aria-label="May 2026 Q1f logic circuit: NOT(A) and B into NOR giving R1; B and C into XOR giving R2; R1 and R2 into NAND giving X">
        <g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text)">
          <!-- Inputs -->
          <text x="16" y="40" fill="currentColor" stroke="none" font-family="var(--mono)" font-size="14" font-weight="700">A</text>
          <text x="16" y="88" fill="currentColor" stroke="none" font-family="var(--mono)" font-size="14" font-weight="700">B</text>
          <text x="16" y="150" fill="currentColor" stroke="none" font-family="var(--mono)" font-size="14" font-weight="700">C</text>

          <!-- Wire A to NOT -->
          <line x1="36" y1="36" x2="78" y2="36"/>
          <!-- NOT gate -->
          <polygon points="78,20 78,52 110,36" fill="var(--bg-card)"/>
          <circle cx="115" cy="36" r="5" fill="var(--bg-card)"/>
          <!-- NOT output to NOR top -->
          <line x1="120" y1="36" x2="188" y2="36"/>

          <!-- Wire B split to NOR bottom and XOR top -->
          <line x1="36" y1="84" x2="140" y2="84"/>
          <circle cx="140" cy="84" r="3" fill="currentColor"/>
          <line x1="140" y1="84" x2="140" y2="62"/>
          <line x1="140" y1="62" x2="188" y2="62"/>
          <line x1="140" y1="84" x2="140" y2="128"/>
          <line x1="140" y1="128" x2="184" y2="128"/>

          <!-- Wire C to XOR bottom -->
          <line x1="36" y1="146" x2="184" y2="146"/>

          <!-- NOR gate (R1) -->
          <path d="M182,22 Q204,49 182,76 Q226,76 254,49 Q226,22 182,22 Z" fill="var(--bg-card)"/>
          <circle cx="260" cy="49" r="5" fill="var(--bg-card)"/>
          <text x="200" y="54" fill="var(--sky)" stroke="none" font-family="var(--mono)" font-size="11" font-weight="700">NOR</text>
          <text x="266" y="38" fill="var(--amber)" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">R1</text>

          <!-- XOR gate (R2) -->
          <path d="M174,114 Q196,137 174,160" />
          <path d="M184,114 Q206,137 184,160 Q228,160 256,137 Q228,114 184,114 Z" fill="var(--bg-card)"/>
          <text x="202" y="142" fill="var(--sky)" stroke="none" font-family="var(--mono)" font-size="11" font-weight="700">XOR</text>
          <text x="266" y="156" fill="var(--amber)" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">R2</text>

          <!-- R1 and R2 to NAND -->
          <polyline points="265,49 322,49 322,78 350,78"/>
          <polyline points="256,137 322,137 322,108 350,108"/>

          <!-- NAND gate (X) -->
          <path d="M350,65 L388,65 A28,28 0 0,1 388,121 L350,121 Z" fill="var(--bg-card)"/>
          <circle cx="422" cy="93" r="5.5" fill="var(--bg-card)"/>
          <text x="359" y="97" fill="var(--emerald)" stroke="none" font-family="var(--mono)" font-size="11" font-weight="700">NAND</text>

          <!-- Output X -->
          <line x1="428" y1="93" x2="482" y2="93"/>
          <text x="492" y="98" fill="var(--emerald)" stroke="none" font-family="var(--mono)" font-size="15" font-weight="800">X</text>

          <!-- Subtle annotation -->
          <text x="16" y="176" fill="var(--text-muted)" stroke="none" font-family="var(--mono)" font-size="10">R1 = (A' + B)'   ·   R2 = B ⊕ C   ·   X = (R1 · R2)'</text>
        </g>
      </svg>`,

    may2025_q2b: `
      <svg viewBox="0 0 520 185" width="500" height="178" role="img" aria-label="May 2025 Q2B Figure 1: Top XOR(A,B) gives Difference; Bottom XOR(A,Control) feeds AND with B giving Borrow">
        <g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text)">
          <text x="16" y="38" fill="currentColor" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">A</text>
          <text x="16" y="64" fill="currentColor" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">B</text>
          <text x="8" y="128" fill="var(--amber)" stroke="none" font-family="var(--mono)" font-size="11" font-weight="700">Control: 0/1</text>

          <!-- A and B to top XOR -->
          <line x1="34" y1="34" x2="184" y2="34"/>
          <circle cx="132" cy="34" r="3" fill="currentColor"/>
          <polyline points="132,34 132,102 184,102"/>

          <line x1="34" y1="60" x2="184" y2="60"/>
          <circle cx="110" cy="60" r="3" fill="currentColor"/>
          <polyline points="110,60 110,152 308,152"/>

          <!-- Control to bottom XOR -->
          <line x1="90" y1="124" x2="184" y2="124"/>

          <!-- Top XOR -->
          <path d="M174,20 Q196,47 174,74"/>
          <path d="M184,20 Q206,47 184,74 Q228,74 256,47 Q228,20 184,20 Z" fill="var(--bg-card)"/>
          <line x1="256" y1="47" x2="400" y2="47"/>
          <text x="410" y="52" fill="var(--emerald)" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">DIFF</text>

          <!-- Bottom XOR -->
          <path d="M174,90 Q196,113 174,136"/>
          <path d="M184,90 Q206,113 184,136 Q228,136 256,113 Q228,90 184,90 Z" fill="var(--bg-card)"/>
          <polyline points="256,113 284,113 284,126 308,126"/>

          <!-- AND gate -->
          <path d="M308,112 L346,112 A27,27 0 0,1 346,166 L308,166 Z" fill="var(--bg-card)"/>
          <line x1="373" y1="139" x2="406" y2="139"/>
          <text x="414" y="144" fill="var(--sky)" stroke="none" font-family="var(--mono)" font-size="13" font-weight="700">BORROW</text>
          <text x="16" y="176" fill="var(--text-muted)" stroke="none" font-family="var(--mono)" font-size="10">May 2025 CSET105 · Figure 1</text>
        </g>
      </svg>`,

    xor_waveform: `
      <svg viewBox="0 0 540 190" width="520" height="184" role="img" aria-label="2-input XOR Verilog simulation waveform from 0 to 40 nanoseconds">
        <g font-family="var(--mono)" font-size="11">
          <!-- Vertical grid ticks -->
          <g stroke="var(--border-strong)" stroke-dasharray="4 4" stroke-width="1">
            <line x1="90" y1="18" x2="90" y2="156"/>
            <line x1="190" y1="18" x2="190" y2="156"/>
            <line x1="290" y1="18" x2="290" y2="156"/>
            <line x1="390" y1="18" x2="390" y2="156"/>
            <line x1="490" y1="18" x2="490" y2="156"/>
          </g>
          <!-- Time labels -->
          <g fill="var(--text-muted)" text-anchor="middle">
            <text x="90" y="174">0 ns</text><text x="190" y="174">10 ns</text><text x="290" y="174">20 ns</text><text x="390" y="174">30 ns</text><text x="490" y="174">40 ns</text>
          </g>
          <!-- Signal names -->
          <text x="20" y="48" fill="var(--sky)" font-weight="700" font-size="13">a</text>
          <text x="20" y="96" fill="var(--amber)" font-weight="700" font-size="13">b</text>
          <text x="20" y="144" fill="var(--emerald)" font-weight="700" font-size="13">y=a^b</text>
          <!-- Trace a: 0, 0, 1, 1 -->
          <polyline fill="none" stroke="var(--sky)" stroke-width="2.6" points="90,54 290,54 290,26 490,26"/>
          <!-- Trace b: 0, 1, 0, 1 -->
          <polyline fill="none" stroke="var(--amber)" stroke-width="2.6" points="90,102 190,102 190,74 290,74 290,102 390,102 390,74 490,74"/>
          <!-- Trace y: 0, 1, 1, 0 -->
          <polyline fill="none" stroke="var(--emerald)" stroke-width="3" points="90,150 190,150 190,122 390,122 390,150 490,150"/>
          <!-- Value labels -->
          <g fill="var(--text-soft)" text-anchor="middle" font-size="10">
            <text x="140" y="144">0</text><text x="240" y="138" fill="var(--emerald)" font-weight="700">1</text><text x="340" y="138" fill="var(--emerald)" font-weight="700">1</text><text x="440" y="144">0</text>
          </g>
        </g>
      </svg>`
  };

  // Full timed mock papers mirroring the real Bennett PDFs
  const mockPapers = [
    {
      id: 'may2026',
      title: 'May 2026 End-Term (2025CSET154)',
      subtitle: 'EXACT same pattern as your Tue Dec 22 exam!',
      durationMin: 120,
      maxMarks: 40,
      sections: [
        {
          name: 'PART A — Attempt ANY 6 of 8 (6 × 2m = 12 Marks)',
          items: [
            { id: 'm26-a', label: 'Q1(a)', marks: 2, prompt: 'Convert <code>(101101)₂</code> into Octal and Hexadecimal.', sol: 'Octal: <code>101|101</code> = <strong>(55)₈</strong> · Hex: <code>0010|1101</code> = <strong>(2D)₁₆</strong>.' },
            { id: 'm26-b', label: 'Q1(b)', marks: 2, prompt: 'Given <code>X=11011</code> and <code>Y=11001</code>: (i) <code>X−Y</code> using 1\'s comp, (ii) <code>Y−X</code> using 2\'s comp.', sol: '(i) <code>11011+00110=1 00001</code> (+end-around 1) = <strong>+00010₂</strong>. (ii) <code>11001+00101=11110</code> (no carry → neg 2\'s comp) = <strong>−00010₂</strong>.' },
            { id: 'm26-c', label: 'Q1(c)', marks: 2, prompt: 'Write canonical SOP for <code>F(A,B,C) = A + BC</code>.', sol: '<code>A\'BC + AB\'C\' + AB\'C + ABC\' + ABC</code> = <strong>Σm(3,4,5,6,7)</strong>.' },
            { id: 'm26-d', label: 'Q1(d)', marks: 2, prompt: 'Define race-around condition occurrence in the JK flip-flop.', sol: 'Occurs in a level-triggered JK FF when <code>J=K=1</code> and clock pulse width <code>t_p &gt; t_pd</code>, causing repeated toggling during one pulse. Fixed by Master-Slave or edge triggering.' },
            { id: 'm26-e', label: 'Q1(e)', marks: 2, prompt: 'State De Morgan\'s & Associative laws.', sol: 'De Morgan: <code>(A+B)\'=A\'B\'</code>, <code>(AB)\'=A\'+B\'</code>. Associative: <code>(A+B)+C=A+(B+C)</code>, <code>(AB)C=A(BC)</code>.' },
            { id: 'm26-f', label: 'Q1(f)', marks: 2, diagram: 'may2026_q1f', prompt: 'Find the truth table showing intermediate outputs <code>R1</code> & <code>R2</code> and final output <code>X</code>.', sol: '<code>R1=(A\'+B)\'=AB\'</code>, <code>R2=B⊕C</code>, <code>X=(R1·R2)\'</code>. Only <code>ABC=101</code> gives <code>X=0</code>; all other 7 rows give <code>X=1</code>.' },
            { id: 'm26-g', label: 'Q1(g)', marks: 2, prompt: 'Design a Full Adder using two 4×1 Multiplexers.', sol: 'Selects <code>A,B</code>. Sum MUX inputs: <code>(Cin, Cin\', Cin\', Cin)</code>. Carry MUX inputs: <code>(0, Cin, Cin, 1)</code>.' },
            { id: 'm26-h', label: 'Q1(h)', marks: 2, diagram: 'xor_waveform', prompt: 'Write Verilog design code for a 2-input XOR gate, truth table, and waveform.', sol: '<code>module xor_gate(input a,b, output y); assign y = a ^ b; endmodule</code> · TT: 00→0, 01→1, 10→1, 11→0 · High from 10–30 ns.' }
          ]
        },
        {
          name: 'PART B — Attempt ANY 2 of 3 (2 × 6m = 12 Marks)',
          items: [
            { id: 'm26-q2', label: 'Q2', marks: 6, prompt: '(a) Implement EX-OR gate using NAND gates only. (b) Convert <code>F = (A+B)(A\'+C)</code> into SOP form.', sol: '(a) 4 NAND gates: <code>N1=(AB)\'</code>, <code>N2=(AN1)\'</code>, <code>N3=(BN1)\'</code>, <code>Y=(N2N3)\'</code>. (b) <code>AC + A\'B + BC = AC + A\'B</code> (consensus drops BC).' },
            { id: 'm26-q3', label: 'Q3', marks: 6, prompt: '(a) Differentiate between combinational & sequential circuits. (b) Implement Full Adder using Decoder.', sol: '(a) Memory, feedback, clock, examples. (b) 3×8 Decoder with <code>Sum = OR(m1,m2,m4,m7)</code>, <code>Cout = OR(m3,m5,m6,m7)</code>.' },
            { id: 'm26-q4', label: 'Q4', marks: 6, prompt: '(a) Explain SR flip-flop with truth table. (b) Differentiate between Demultiplexer & Decoder.', sol: '(a) 00 Hold, 01 Reset, 10 Set, 11 Forbidden. (b) DEMUX = 1 data + n select lines (reverse of MUX); Decoder = n inputs to 1-hot minterms (reverse of Encoder).' }
          ]
        },
        {
          name: 'PART C — Internal Choice (2 × 8m = 16 Marks)',
          items: [
            { id: 'm26-q5', label: 'Q5 (Choice)', marks: 8, prompt: '(a) Minimize <code>Σ(1,3,7,11,15) + d(0,2,5)</code> via K-Map & NAND-only. (b) OR & AND gates via 2:1 MUX.<br><strong>OR</strong> (a) 8:1 MUX via three 4:1 MUXes. (b) 2-bit Magnitude Comparator TT & equations.', sol: 'Choice 1: <code>F = CD + A\'D</code> (or <code>CD + A\'B\'</code>), NAND-only 4 gates; 2:1 AND(<code>S=A, I0=0, I1=B</code>), OR(<code>S=A, I0=B, I1=1</code>).<br>Choice 2: Two 4:1 + 3rd 4:1 on <code>S2</code>; 2-bit comp <code>A=B: x1x0</code>, <code>A&gt;B: A1B1\'+x1A0B0\'</code>, <code>A&lt;B: A1\'B1+x1A0\'B0</code>.' },
            { id: 'm26-q6', label: 'Q6 (Choice)', marks: 8, prompt: '(a) JK Flip-Flop & how it fixes SR limitation. (b) MOD-10 Ripple Counter (connections, # FFs, sequence).<br><strong>OR</strong> (a) T FF derived from JK FF. (b) 4-bit Johnson Counter starting at <code>0000</code> (sequence & # unique states).', sol: 'Choice 1: Feedback Q\'/Q makes (1,1) Toggle; MOD-10 uses <strong>4 FFs</strong>, counts 0–9, NAND(Q3,Q1) drives CLR\'.<br>Choice 2: Tie <code>J=K=T</code>; Johnson has <strong>2n = 8 states</strong>: <code>0000→1000→1100→1110→1111→0111→0011→0001→0000</code>.' }
          ]
        }
      ]
    },
    {
      id: 'may2025',
      title: 'May 2025 End-Term (CSET105)',
      subtitle: '5×3 + 3×5 + 1×10 = 40 Marks',
      durationMin: 120,
      maxMarks: 40,
      sections: [
        {
          name: 'SECTION A — Attempt A or B (5 × 3m = 15 Marks)',
          items: [
            { id: 'm25-1', label: 'Q1 (A/B)', marks: 3, prompt: '1A: <code>(2513)₈</code> → Bin & Hex. <strong>OR</strong> 1B: <code>5,137</code> → BCD, Excess-3, 8421.', sol: '1A: <code>10101001011₂</code>, <code>(54B)₁₆</code>. 1B: BCD/8421 <code>0101 0001 0011 0111</code>; XS-3 <code>1000 0100 0110 1010</code>.' },
            { id: 'm25-2', label: 'Q2 (A/B)', marks: 3, diagram: 'may2025_q2b', prompt: '2A: TT & SOP for <code>(xy+z)(y+xz)</code>. <strong>OR</strong> 2B: Fig 1 DIFF & BORROW.', sol: '2A: <code>Σm(3,5,6,7)</code>. 2B: <code>DIFF = A⊕B</code>, <code>BORROW = (A⊕Control)·B</code> (<code>A\'B</code> when Control=1).' },
            { id: 'm25-3', label: 'Q3 (A/B)', marks: 3, prompt: '3A: <code>Σm(3,4,5,7,9,13,14,15)</code>. <strong>OR</strong> 3B: <code>ABCD+AB\'C\'D+AB\'C+AB</code>.', sol: '3A: <code>A\'BC\' + A\'CD + AC\'D + ABC</code>. 3B: <code>AB + AC + AD</code>.' },
            { id: 'm25-4', label: 'Q4 (A/B)', marks: 3, prompt: '4A: Largest 10-bit binary → Dec & Hex. <strong>OR</strong> 4B: Comb vs Seq.', sol: '4A: <code>1111111111₂ = 1023₁₀ = 3FF₁₆</code>. 4B: Memory/feedback/clock table + block diagram.' },
            { id: 'm25-5', label: 'Q5 (A/B)', marks: 3, prompt: '5A: 4-bit PISO register (D FFs). <strong>OR</strong> 5B: Sync UP counter (JK FFs).', sol: '5A: 4 D-FFs + Shift/Load\' mux gates. 5B: Common CLK; <code>J0=K0=1, J1=K1=Q0, J2=K2=Q1Q0</code>.' }
          ]
        },
        {
          name: 'SECTION B — Attempt A or B (3 × 5m = 15 Marks)',
          items: [
            { id: 'm25-6', label: 'Q6 (A/B)', marks: 5, prompt: '6A: 8:1 MUX using 4:1 & 2:1. <strong>OR</strong> 6B: <code>Σ(0,1,3,4,7,8,9,11,14,15)</code> on 4×1 MUX (sel A,B).', sol: '6A: Two 4:1 MUXes on (S1,S0) into 2:1 on S2. 6B: <code>I0=C\'+D, I1=C⊙D, I2=C\'+D, I3=C</code>.' },
            { id: 'm25-7', label: 'Q7 (A/B)', marks: 5, prompt: '7A: JK & D FF characteristic equations. <strong>OR</strong> 7B: NAND SR FF + limitations.', sol: '7A: <code>JQ\'+K\'Q</code> and <code>D</code>. 7B: 00 Hold, 01 Reset, 10 Set, 11 Forbidden; invalid state & race-around.' },
            { id: 'm25-8', label: 'Q8 (A/B)', marks: 5, prompt: '8A: 4-bit Universal Shift Register. <strong>OR</strong> 8B: Convert SR FF → D FF.', sol: '8A: 4 D-FFs + 4×4:1 MUXes (00 Hold, 01 R, 10 L, 11 Load). 8B: <code>S = D, R = D\'</code>.' }
          ]
        },
        {
          name: 'SECTION C — Compulsory (1 × 10m = 10 Marks)',
          items: [
            { id: 'm25-9', label: 'Q9', marks: 10, prompt: '3-bit asynchronous DOWN counter: (i) # states, (ii) 2 possible JK FF circuits, (iii) working.', sol: '(i) 8 states (7→0→7). (ii) Neg-edge FFs clocked by Q\', OR pos-edge FFs clocked by Q. (iii) Explain rippling toggle & cumulative delay.' }
          ]
        }
      ]
    },
    {
      id: 'mar2025',
      title: 'March 2025 Mid-Term (CSET105)',
      subtitle: '1 Hour · 20 Marks (Module I + Adder)',
      durationMin: 60,
      maxMarks: 20,
      sections: [
        {
          name: 'SECTION A (3 × 4m = 12 Marks)',
          items: [
            { id: 'mr25-1', label: 'A1', marks: 4, prompt: 'a) <code>(231.3)₄=(?)₇</code> · b) <code>(1011.11)₂=(?)₁₀</code> · c) <code>(937)₁₀=(?)BCD</code> · d) <code>(101011)₂=(?)Gray</code>', sol: 'a) <strong>(63.5151…)₇</strong> · b) <strong>11.75</strong> · c) <strong>1001 0011 0111</strong> · d) <strong>111110</strong>.' },
            { id: 'mr25-2', label: 'A2', marks: 4, prompt: '<code>X=1010100, Y=1000011</code>. Perform <code>Y−X</code> via 2\'s complement.', sol: '<code>2\'s(X)=0101100</code>. Sum=<code>1101111</code> (no carry→neg). Answer: <strong>−0010001₂ (−17)</strong>.' },
            { id: 'mr25-3', label: 'A3', marks: 4, prompt: 'Prove <code>AB + (AC)\' + AB\'C(AB + C) = 1</code>.', sol: 'Expand to <code>AB + A\' + C\' + AB\'C</code> → reduce with <code>A+A\'B=A+B</code> to <code>A\'+A+B+C\' = 1</code>.' }
          ]
        },
        {
          name: 'SECTION B (2 × 4m = 8 Marks)',
          items: [
            { id: 'mr25-b1', label: 'B1', marks: 4, prompt: 'K-Map + EPIs for <code>Σ(1,3,5,7,9) + d(6,12,13)</code>.', sol: 'Minimal SOP: <strong>A\'D + C\'D</strong>. EPIs: <strong>A\'D, C\'D</strong>.' },
            { id: 'mr25-b2', label: 'B2', marks: 4, prompt: 'Design Full Adder: diagram, truth table, simplified equations.', sol: '<code>S = A⊕B⊕Cin</code>, <code>Cout = AB + BCin + ACin</code> (2 HA + 1 OR).' }
          ]
        }
      ]
    }
  ];

  // Ultra-high-yield Blind Quiz flashcards
  const blindCards = [
    { id: 'bc1', block: 'B1', q: 'Quick rule for Binary ↔ Octal and Binary ↔ Hex?', a: 'Group outward from the radix point: <strong>3 bits (4-2-1)</strong> for Octal, <strong>4 bits (8-4-2-1)</strong> for Hex (10–15 = A–F).' },
    { id: 'bc2', block: 'B1', q: "End-around carry rule: 1's complement vs 2's complement subtraction?", a: "<strong>1's comp:</strong> Carry=1 → <em>add 1 to LSB</em> (+). No carry → 1's comp & put −.<br><strong>2's comp:</strong> Carry=1 → <em>discard carry</em> (+). No carry → 2's comp & put −." },
    { id: 'bc3', block: 'B1', q: "n-bit range of Unsigned, Signed-Mag, 1's comp, and 2's comp?", a: "Unsigned: <code>0..2ⁿ−1</code> · SM/1's: <code>±(2ⁿ⁻¹−1)</code> · 2's: <code>−2ⁿ⁻¹ .. +(2ⁿ⁻¹−1)</code> (unique zero!)." },
    { id: 'bc4', block: 'B1', q: 'When do you add +6 (0110) during BCD addition?', a: 'Whenever a 4-bit nibble sum is <strong>&gt; 9</strong> OR produces a <strong>carry-out = 1</strong>.' },
    { id: 'bc5', block: 'B1', q: 'Formulas: Binary → Gray vs Gray → Binary?', a: 'Keep MSB. <strong>B→G:</strong> <code>Gᵢ = Bᵢ₊₁ ⊕ Bᵢ</code> (adjacent binary). <strong>G→B:</strong> <code>Bᵢ = Bᵢ₊₁ ⊕ Gᵢ</code> (diagonal with previous binary bit).' },
    { id: 'bc6', block: 'B1', q: 'Hamming (7,4): which bit positions are parity bits, and what do P1, P2, P4 cover?', a: 'Parity at powers of 2 (<strong>1, 2, 4</strong>). <code>P1: 1,3,5,7</code> · <code>P2: 2,3,6,7</code> · <code>P4: 4,5,6,7</code>. Syndrome <code>(C4 C2 C1)₂</code> = exact error bit!' },
    { id: 'bc7', block: 'B2', q: 'Min number of 2-input NAND gates for NOT, AND, OR, NOR, XOR?', a: 'NOT: <strong>1</strong> · AND: <strong>2</strong> · OR: <strong>3</strong> · NOR: <strong>4</strong> · XOR: <strong>4</strong>! (NOR-only flips AND/OR and XOR/XNOR!)' },
    { id: 'bc8', block: 'B2', q: "State De Morgan's Laws, Absorption, and Consensus Theorem.", a: "De Morgan: <code>(A+B)'=A'B'</code>, <code>(AB)'=A'+B'</code> · Absorption: <code>A+AB=A</code>, <code>A+A'B=A+B</code> · Consensus: <code>AB+A'C+BC = AB+A'C</code>." },
    { id: 'bc9', block: 'B2', q: 'Duality Principle: what gets swapped, and what stays the same?', a: 'Swap <code>+ ↔ ·</code> and <code>0 ↔ 1</code>. Keep variables and complements unchanged!' },
    { id: 'bc10', block: 'B2', q: 'K-Map header order & POS vs SOP literal rule?', a: 'Always Gray code <strong>00, 01, 11, 10</strong>! SOP groups <strong>1s</strong> (0→A\', 1→A). POS groups <strong>0s</strong> (0→A, 1→A\'). Never group only Xs!' },
    { id: 'bc11', block: 'B2', q: 'What is an Essential Prime Implicant (EPI)?', a: 'A Prime Implicant that covers <strong>at least one 1-cell</strong> (minterm) not covered by any other Prime Implicant.' },
    { id: 'bc12', block: 'B3', q: 'Full Adder Sum & Cout equations + HA count?', a: '<code>S = A ⊕ B ⊕ Cin</code> (Σm 1,2,4,7) · <code>Cout = AB + BCin + ACin</code> (Σm 3,5,6,7). Needs <strong>2 Half Adders + 1 OR</strong>.' },
    { id: 'bc13', block: 'B3', q: 'How does the 4-bit Adder-Subtractor switch between + and −?', a: 'Mode bit <code>M</code> feeds <code>C₀</code> and XORs with every <code>Bᵢ</code>. <code>M=0 → A+B</code>; <code>M=1 → A+B\'+1 = A−B</code>.' },
    { id: 'bc14', block: 'B3', q: '2-bit × 2-bit multiplier hardware count?', a: '<strong>4 AND gates</strong> (partial products) + <strong>2 Half Adders</strong>.' },
    { id: 'bc15', block: 'B3', q: '2-bit Magnitude Comparator equations (A=B, A>B, A<B)?', a: 'Let <code>xᵢ = Aᵢ ⊙ Bᵢ</code>. <code>A=B: x1x0</code> · <code>A&gt;B: A1B1\' + x1A0B0\'</code> · <code>A&lt;B: A1\'B1 + x1A0\'B0</code>.' },
    { id: 'bc16', block: 'B3', q: 'How many 2:1 MUXes / 4:1 MUXes make a 16:1 MUX?', a: '2:1 → <code>8+4+2+1</code> = <strong>15</strong> (always N−1). 4:1 → <code>4+1</code> = <strong>5</strong>.' },
    { id: 'bc17', block: 'B3', q: 'AND, OR, XOR using a single 2:1 MUX (S=A)?', a: 'AND: <code>I0=0, I1=B</code> · OR: <code>I0=B, I1=1</code> · XOR: <code>I0=B, I1=B\'</code> · NOT: <code>I0=1, I1=0</code>.' },
    { id: 'bc18', block: 'B3', q: 'DEMUX vs Decoder — 1-line difference?', a: 'DEMUX has <strong>1 data input + n selects</strong> (reverse of MUX). Decoder has <strong>n inputs only</strong> (reverse of Encoder). Tie DEMUX Din=1 → becomes Decoder!' },
    { id: 'bc19', block: 'B3', q: '4-to-2 Priority Encoder equations (D3 highest)?', a: '<code>Y1 = D3 + D2</code> · <code>Y0 = D3 + D2\'D1</code> · <code>V = D0+D1+D2+D3</code>.' },
    { id: 'bc20', block: 'B4', q: 'Characteristic equations of SR, D, JK, T Flip-Flops?', a: 'SR: <code>S+R\'Q</code> · D: <code>D</code> · JK: <code>JQ\'+K\'Q</code> · T: <code>T⊕Q</code>.' },
    { id: 'bc21', block: 'B4', q: 'JK Excitation table for 0→0, 0→1, 1→0, 1→1?', a: '<code>0→0: 0X</code> · <code>0→1: 1X</code> · <code>1→0: X1</code> · <code>1→1: X0</code>!' },
    { id: 'bc22', block: 'B4', q: 'Exact Race-Around Condition & 3 fixes?', a: 'Level-triggered JK FF with <strong>J=K=1</strong> and <strong>t_p &gt; t_pd</strong> toggles uncontrollably. Fixes: <strong>Master-Slave JK</strong>, edge-triggering, or <code>t_p &lt; t_pd</code>.' },
    { id: 'bc23', block: 'B4', q: '4-bit Universal Shift Register modes (S1 S0)?', a: '<code>00 Hold</code> · <code>01 Shift Right</code> · <code>10 Shift Left</code> · <code>11 Parallel Load</code> (4 D-FFs + 4×4:1 MUXes).' },
    { id: 'bc24', block: 'B4', q: 'Ripple UP vs DOWN counter clock wiring (JK, J=K=1)?', a: 'Neg-edge FFs: <strong>Q→CLK</strong> = UP, <strong>Q\'→CLK</strong> = DOWN. (Reverse for pos-edge FFs!)' },
    { id: 'bc25', block: 'B4', q: 'MOD-10 reset gate + Ring vs Johnson unique states?', a: 'MOD-10 (4 FFs): NAND(<code>Q3, Q1</code>) → <code>CLR\'</code> at <code>1010</code>. Ring: <strong>n</strong> states (4→4). Johnson: <strong>2n</strong> states (4→8).' },
    { id: 'bc26', block: 'B5', q: '3 iVerilog commands & testbench wire vs reg rule?', a: 'Inputs = <strong><code>reg</code></strong>, outputs = <strong><code>wire</code></strong>.<br><code>iverilog -o sim.vvp d.v tb.v</code> → <code>vvp sim.vvp</code> → <code>gtkwave x.vcd</code>.' }
  ];

  // Ultra-condensed 2-Page Printable Cheat Sheet
  const cheatSheetHtml = `
    <div class="sheet-page">
      <div class="sheet-page-head">
        <h2>Digital Design · Page 1/2 — Number Systems, Codes, Gates & K-Maps</h2>
        <span class="mono small muted">2026CSAE101 · Tue Dec 22, 12:00 PM · P-LH-102 - 34</span>
      </div>
      <div class="sheet-cols">
        <div class="sheet-section">
          <h3>1. Number Systems & Conversions</h3>
          <ul>
            <li><strong>Bin ↔ Oct (3s):</strong> <code>4-2-1</code> outward from <code>.</code> · <strong>Bin ↔ Hex (4s):</strong> <code>8-4-2-1</code> (<code>10–15 = A–F</code>).</li>
            <li><strong>Oct ↔ Hex:</strong> always bridge through Binary!</li>
            <li><strong>Dec → Base r:</strong> integer ÷r (bottom→top); fraction ×r (top→bottom).</li>
            <li><strong>Max n-bit unsigned:</strong> <code>2ⁿ − 1</code> (10-bit = <code>1023 = 3FF₁₆</code>).</li>
            <li><strong>Find base x:</strong> expand both sides to base-10, solve quadratic (<code>x &gt; max digit</code>).</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>2. Complements & Signed Ranges</h3>
          <ul>
            <li><strong>1's comp:</strong> flip bits. <code>A−B = A + 1's(B)</code>. Carry 1 → <strong>add 1 to LSB</strong> (+); no carry → flip & −.</li>
            <li><strong>2's comp:</strong> <code>1's + 1</code>. <code>A−B = A + 2's(B)</code>. Carry 1 → <strong>discard</strong> (+); no carry → 2's comp & −.</li>
            <li><strong>n-bit Ranges:</strong> Unsigned <code>0..2ⁿ−1</code> · SM/1's <code>±(2ⁿ⁻¹−1)</code> · <strong>2's:</strong> <code>−2ⁿ⁻¹ .. +(2ⁿ⁻¹−1)</code> (1 zero!).</li>
            <li><strong>8-bit 2's:</strong> <code>−128</code> to <code>+127</code>.</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>3. Codes, Parity & Hamming (7,4)</h3>
          <ul>
            <li><strong>BCD (8421):</strong> 4 bits/decimal digit (0–9). Addition: if nibble <strong>&gt; 9 or carry=1</strong>, add <strong><code>0110 (+6)</code></strong>!</li>
            <li><strong>Excess-3:</strong> BCD + 3 (self-complementing).</li>
            <li><strong>Gray Code:</strong> 1-bit change/step (shaft encoders!). Keep MSB: <code>Gᵢ = Bᵢ₊₁⊕Bᵢ</code> · <code>Bᵢ = Bᵢ₊₁⊕Gᵢ</code>.</li>
            <li><strong>Hamming:</strong> <code>2ʳ ≥ m+r+1</code>. Pos <code>7→1: D4 D3 D2 P4 D1 P2 P1</code>. <code>P1:(1,3,5,7)</code> <code>P2:(2,3,6,7)</code> <code>P4:(4,5,6,7)</code>. Syndrome <code>(C4C2C1)₂</code> = bad bit pos!</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>4. Universal Gate Counts (2-input)</h3>
          <table class="dd-table">
            <thead><tr><th>Gate</th><th>NAND-only</th><th>NOR-only</th></tr></thead>
            <tbody>
              <tr><td>NOT / AND / OR</td><td class="mono-cell">1 / 2 / 3</td><td class="mono-cell">1 / 3 / 2</td></tr>
              <tr><td>NAND / NOR</td><td class="mono-cell">1 / 4</td><td class="mono-cell">4 / 1</td></tr>
              <tr><td><strong>XOR / XNOR</strong></td><td class="mono-cell"><strong>4 / 5</strong></td><td class="mono-cell"><strong>5 / 4</strong></td></tr>
            </tbody>
          </table>
          <p style="margin:5px 0 0"><strong>XOR via 4 NANDs:</strong> <code>N1=(AB)'</code>, <code>N2=(AN1)'</code>, <code>N3=(BN1)'</code>, <code>Y=(N2N3)'</code>.</p>
        </div>
        <div class="sheet-section">
          <h3>5. Boolean Laws & Canonical Forms</h3>
          <ul>
            <li><strong>De Morgan:</strong> <code>(A+B)' = A'B'</code> · <code>(AB)' = A' + B'</code></li>
            <li><strong>Associative:</strong> <code>(A+B)+C=A+(B+C)</code> · <code>(AB)C=A(BC)</code></li>
            <li><strong>Absorption:</strong> <code>A+AB=A</code> · <code>A(A+B)=A</code> · <code>A+A'B=A+B</code></li>
            <li><strong>Consensus:</strong> <code>AB+A'C+BC = AB+A'C</code></li>
            <li><strong>Duality:</strong> swap <code>+ ↔ ·</code> & <code>0 ↔ 1</code> (literals stay!).</li>
            <li><strong>SOP (Σm):</strong> 1→A, 0→A' · <strong>POS (ΠM):</strong> 0→A, 1→A'.</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>6. K-Map Rules (4-Variable Index Map)</h3>
          <table class="dd-table" style="text-align:center">
            <thead><tr><th>AB\CD</th><th>00</th><th>01</th><th>11</th><th>10</th></tr></thead>
            <tbody>
              <tr><td><strong>00</strong></td><td class="mono-cell">0</td><td class="mono-cell">1</td><td class="mono-cell">3</td><td class="mono-cell">2</td></tr>
              <tr><td><strong>01</strong></td><td class="mono-cell">4</td><td class="mono-cell">5</td><td class="mono-cell">7</td><td class="mono-cell">6</td></tr>
              <tr><td><strong>11</strong></td><td class="mono-cell">12</td><td class="mono-cell">13</td><td class="mono-cell">15</td><td class="mono-cell">14</td></tr>
              <tr><td><strong>10</strong></td><td class="mono-cell">8</td><td class="mono-cell">9</td><td class="mono-cell">11</td><td class="mono-cell">10</td></tr>
            </tbody>
          </table>
          <p style="margin:5px 0 0">Groups: <code>1,2,4,8,16</code>, wrap corners/edges. Never group only <code>X</code>s! <strong>EPI</strong> = covers a <code>1</code> uniquely. SOP→NAND-NAND, POS→NOR-NOR.</p>
        </div>
      </div>
    </div>

    <div class="sheet-page">
      <div class="sheet-page-head">
        <h2>Digital Design · Page 2/2 — Comb, Sequential, Counters & Verilog</h2>
        <span class="mono small muted">Pattern: Sec A 6/8×2 (12m) · Sec B 2×6 (12m) · Sec C 2×8 (16m)</span>
      </div>
      <div class="sheet-cols">
        <div class="sheet-section">
          <h3>7. Arithmetic & Comparators</h3>
          <ul>
            <li><strong>HA:</strong> <code>S=A⊕B</code>, <code>C=AB</code> · <strong>HS:</strong> <code>D=A⊕B</code>, <code>B=A'B</code>.</li>
            <li><strong>FA (2 HA + OR):</strong> <code>S=A⊕B⊕Cin</code> (1,2,4,7), <code>Cout=AB+BCin+ACin</code> (3,5,6,7).</li>
            <li><strong>FS:</strong> <code>D=A⊕B⊕Bin</code> (1,2,4,7), <code>Bout=A'B+A'Bin+BBin</code> (1,2,3,7).</li>
            <li><strong>4-bit Add-Sub:</strong> XORs w/ mode <code>M</code> & <code>C0=M</code> (<code>0:+</code>, <code>1:−</code>).</li>
            <li><strong>CLA:</strong> <code>Pᵢ=Aᵢ⊕Bᵢ</code>, <code>Gᵢ=AᵢBᵢ</code>, <code>Cᵢ₊₁=Gᵢ+PᵢCᵢ</code>.</li>
            <li><strong>2-bit Mult:</strong> 4 AND + 2 HA.</li>
            <li><strong>2-bit Comp (<code>xᵢ=Aᵢ⊙Bᵢ</code>):</strong> <code>A=B: x1x0</code> · <code>A&gt;B: A1B1'+x1A0B0'</code> · <code>A&lt;B: A1'B1+x1A0'B0</code>.</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>8. MUX, DEMUX, Encoders & Decoders</h3>
          <ul>
            <li><strong>2:1 MUX (<code>S=A</code>):</strong> AND(0,B) · OR(B,1) · XOR(B,B') · NOT(1,0).</li>
            <li><strong>MUX Tree:</strong> 16:1 = <code>15</code>×(2:1) or <code>5</code>×(4:1). 8:1 = two 4:1 + 2:1 (or 3rd 4:1).</li>
            <li><strong>FA via two 4:1 MUX (sel A,B):</strong> S=<code>(Cin,Cin',Cin',Cin)</code> · C=<code>(0,Cin,Cin,1)</code>.</li>
            <li><strong>DEMUX vs Decoder:</strong> DEMUX = 1 data + n sel (Din=1 → Decoder).</li>
            <li><strong>4:2 Priority Enc (D3 high):</strong> <code>Y1=D3+D2</code>, <code>Y0=D3+D2'D1</code>, <code>V=ΣD</code>.</li>
            <li><strong>FA via 3×8 Dec:</strong> <code>S=OR(m1,2,4,7)</code>, <code>C=OR(m3,5,6,7)</code>.</li>
          </ul>
        </div>
        <div class="sheet-section full">
          <h3>9. All 4 Flip-Flops — Characteristic & Excitation Tables</h3>
          <table class="dd-table">
            <thead><tr><th>FF</th><th>Characteristic Eq Q(t+1)</th><th>0 → 0</th><th>0 → 1</th><th>1 → 0</th><th>1 → 1</th><th>Key Note</th></tr></thead>
            <tbody>
              <tr><td><strong>SR</strong></td><td class="mono-cell">S + R'Q (SR=0)</td><td class="mono-cell">0 X</td><td class="mono-cell">1 0</td><td class="mono-cell">0 1</td><td class="mono-cell">X 0</td><td>S=R=1 Invalid/Forbidden!</td></tr>
              <tr><td><strong>JK</strong></td><td class="mono-cell">JQ' + K'Q</td><td class="mono-cell">0 X</td><td class="mono-cell">1 X</td><td class="mono-cell">X 1</td><td class="mono-cell">X 0</td><td>J=K=1 Toggle (Race if t_p &gt; t_pd!)</td></tr>
              <tr><td><strong>D</strong></td><td class="mono-cell">D</td><td class="mono-cell">0</td><td class="mono-cell">1</td><td class="mono-cell">0</td><td class="mono-cell">1</td><td>SR→D: <code>S=D, R=D'</code></td></tr>
              <tr><td><strong>T</strong></td><td class="mono-cell">T ⊕ Q</td><td class="mono-cell">0</td><td class="mono-cell">1</td><td class="mono-cell">1</td><td class="mono-cell">0</td><td>JK→T: tie <code>J=K=T</code></td></tr>
            </tbody>
          </table>
          <p style="margin:5px 0 0"><strong>Race-Around:</strong> level-triggered JK, <code>J=K=1</code>, <code>t_p &gt; t_pd</code> → toggles uncontrollably. Fix: <strong>Master-Slave JK</strong> (CLK / CLK'), edge-triggering, or <code>t_p &lt; t_pd</code>.</p>
        </div>
        <div class="sheet-section">
          <h3>10. Registers & Counters</h3>
          <ul>
            <li><strong>Universal Shift Reg (4 D-FF + 4×4:1 MUX):</strong> <code>00 Hold</code> · <code>01 Shift R</code> · <code>10 Shift L</code> · <code>11 Load</code>.</li>
            <li><strong>MOD-N needs:</strong> <code>n = ⌈log₂ N⌉</code> FFs (MOD-10 → <strong>4</strong>, MOD-25 → <strong>5</strong>).</li>
            <li><strong>Ripple (JK=1, neg-edge):</strong> UP = <code>Q→CLK</code> · DOWN = <code>Q'→CLK</code> (swap for pos-edge).</li>
            <li><strong>MOD-10 Reset:</strong> <code>NAND(Q3, Q1) → CLR'</code> at <code>1010</code>.</li>
            <li><strong>3-bit Sync UP:</strong> common CLK; <code>J0=K0=1, J1=K1=Q0, J2=K2=Q1Q0</code>.</li>
            <li><strong>Ring (Q→D0):</strong> <strong>n</strong> states (4→4). <strong>Johnson (Q'→D0):</strong> <strong>2n</strong> states (4→8: <code>0000→1000→1100→1110→1111→0111→0011→0001</code>).</li>
          </ul>
        </div>
        <div class="sheet-section">
          <h3>11. Verilog Skeleton + CLI (Guaranteed 2–5m!)</h3>
          <pre>module xor_gate(input a, b, output y);
  assign y = a ^ b;   // wire: assign | reg: initial/always
endmodule
module tb;
  reg a, b; wire y;
  xor_gate uut(a, b, y);
  initial begin
    $dumpfile("x.vcd"); $dumpvars(0, tb);
    a=0; b=0; #10; a=0; b=1; #10;
    a=1; b=0; #10; a=1; b=1; #10; $finish;
  end
endmodule
// iverilog -o s.vvp d.v tb.v && vvp s.vvp && gtkwave x.vcd</pre>
        </div>
        <div class="sheet-section full">
          <h3>12. Exam Hall Strategy (Tue Dec 22, 12:00–2:00 PM · P-LH-102 - 34)</h3>
          <p style="margin:0">Leave <strong>11:25 AM</strong>, seated by <strong>11:45 AM</strong>. Carry Admit Card + ID + blue/black pen (no phones/smartwatches). <strong>Pass rule: 40% agg + ESE &gt; 0.</strong> Time split: Sec A (<code>20 min</code> — lock 12/12!) · Sec B (<code>35 min</code>) · Sec C (<code>50 min</code>) · Check carry/sign/Gray-code headers/time ticks (<code>15 min</code>).</p>
        </div>
      </div>
    </div>`;

  return {
    blocks,
    allSteps,
    stepIndex,
    winMessages,
    externalResources,
    schedule,
    diagrams,
    mockPapers,
    blindCards,
    cheatSheetHtml
  };
})();
