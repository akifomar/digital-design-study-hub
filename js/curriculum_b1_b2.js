window.DD_BLOCKS_1_2 = [
  {
    id: 'b1',
    num: 1,
    title: 'Number Systems, Complements, Codes & Hamming',
    short: 'Number Systems & Codes',
    co: 'CO1 (+ Mod II Codes)',
    marks: 10,
    priority: 'HIGH',
    est: '~2.5 hrs',
    schedule: 'Sun Night + Mon Afternoon',
    steps: [
      {
        id: '1.1',
        title: 'Number System Conversions (Bin ↔ Oct ↔ Hex ↔ Dec)',
        est: '~15 min',
        yield: '2–6m every paper',
        priority: 'HIGH',
        miniTool: 'converter',
        videos: [
          { title: 'Octal ↔ Binary Conversion', channel: 'Organic Chem Tutor', lang: 'EN', id: 'WkScocdUtbE', speed: '1.5x' },
          { title: 'Binary ↔ Hexadecimal Conversion', channel: 'Organic Chem Tutor', lang: 'EN', id: 'tSLKOKGQq0Y', speed: '1.5x' },
          { title: 'Octal ↔ Hexadecimal (Easy Way)', channel: 'Organic Chem Tutor', lang: 'EN', id: 'KXRyIH90shg', speed: '1.5x' },
          { title: 'Decimal to Binary Conversion', channel: 'Neso Academy', lang: 'EN', id: '2U9b76JRz7s', speed: '1.5x' },
          { title: 'Lec-4: Bin/Oct/Hex Conversion', channel: 'Gate Smashers', lang: 'Hinglish', id: 'tmKifgc-X7g', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec02.pptx (50s)', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec02.pptx' },
          { label: 'May 2026 PYQ PDF', rel: '05_94SGPA_PYQs_and_Tutorials/PYQs/2025CSET154 Digital Design.pdf' },
          { label: 'GeeksforGeeks (94sgpa)', url: 'https://www.geeksforgeeks.org/digital-logic/digital-electronics-logic-design-tutorials/' }
        ],
        conceptHtml: `
          <p>Think of <strong>Binary as the universal bridge</strong> — just 3 tiny rules lock in free Section A marks:</p>
          <ul>
            <li><strong>Binary ↔ Octal (groups of 3):</strong> weights <code>4-2-1</code>. Group <em>outward from the radix point</em> (pad with 0s if short).</li>
            <li><strong>Binary ↔ Hex (groups of 4):</strong> weights <code>8-4-2-1</code>, where <code>10=A, 11=B, 12=C, 13=D, 14=E, 15=F</code>.</li>
            <li><strong>Any base → Decimal:</strong> multiply digits by base powers (<code>r², r¹, r⁰ . r⁻¹, r⁻²</code>) and add. <strong>Decimal → Base r:</strong> divide integer by <code>r</code> (read remainders bottom→top); multiply fraction by <code>r</code> (read carries top→bottom).</li>
            <li><strong>Unknown base x:</strong> expand both sides to Decimal, solve the quadratic for positive integer <code>x &gt; max digit</code>.</li>
          </ul>
          <div class="worked-grid">
            <div class="worked-item"><strong>(101101)₂ → Oct & Hex</strong>Oct (3s): <code>101|101</code> = <strong>(55)₈</strong><br>Hex (4s): <code>0010|1101</code> = <strong>(2D)₁₆</strong></div>
            <div class="worked-item"><strong>(AF9.B)₁₆ → Octal</strong>Bits: <code>1010 1111 1001 . 1011</code><br>3s: <code>101|011|111|001 . 101|100</code> = <strong>(5371.54)₈</strong></div>
            <div class="worked-item"><strong>(93)₁₀ → Bin & Oct</strong>64+16+8+4+1 = <code>1011101₂</code><br>3s: <code>001|011|101</code> = <strong>(135)₈</strong></div>
          </div>`,
        questions: [
          {
            id: '1.1-q1', source: 'May 2026 · 2025CSET154 Q1(a)', tag: 'PYQ', marks: 2, type: 'multi-input',
            prompt: 'Convert <code>(101101)₂</code> into <strong>Octal</strong> and <strong>Hexadecimal</strong>.',
            fields: [
              { label: '(a) Octal (base 8)', answers: ['55', '(55)8', '55_8', '558'], placeholder: 'e.g. 55' },
              { label: '(b) Hexadecimal (base 16)', answers: ['2D', '(2D)16', '2D_16', '0x2D'], placeholder: 'e.g. 2D' }
            ],
            hint: 'Group bits right → left: in 3s (4-2-1) for Octal, and in 4s (8-4-2-1, pad left with 00) for Hex.',
            solutionHtml: '<ul><li><strong>Octal (3s):</strong> <code>101 | 101</code> → <code>5 | 5</code> = <strong>(55)₈</strong></li><li><strong>Hex (4s):</strong> pad left → <code>0010 | 1101</code> → <code>2 | 13(D)</code> = <strong>(2D)₁₆</strong></li></ul>'
          },
          {
            id: '1.1-q2', source: 'May 2025 · CSET105 Q1A', tag: 'PYQ', marks: 3, type: 'multi-input',
            prompt: 'The 7\'s complement of <code>(2513)₈</code> is <code>5264</code>. Determine the <strong>binary</strong> and <strong>hexadecimal</strong> equivalents of <code>(2513)₈</code>.',
            fields: [
              { label: 'Binary (base 2)', answers: ['10101001011', '010101001011', '010 101 001 011'], placeholder: 'e.g. 10101001011' },
              { label: 'Hexadecimal (base 16)', answers: ['54B', '(54B)16', '0x54B'], placeholder: 'e.g. 54B' }
            ],
            hint: 'Ignore the 7\'s complement distractor! Expand each octal digit to 3 bits, then regroup right→left into 4-bit hex nibbles.',
            solutionHtml: '<ul><li>Expand each digit to 3 bits: <code>2=010</code>, <code>5=101</code>, <code>1=001</code>, <code>3=011</code> → <strong>010101001011₂</strong> (or <code>10101001011₂</code>)</li><li>Regroup in 4s: <code>0101 | 0100 | 1011</code> → <code>5 | 4 | 11(B)</code> = <strong>(54B)₁₆</strong></li></ul>'
          },
          {
            id: '1.1-q3', source: 'May 2025 · CSET105 Q4A', tag: 'PYQ', marks: 3, type: 'multi-input',
            prompt: 'Find the <strong>largest 10-bit unsigned binary number</strong>, then convert it to <strong>Decimal</strong> and <strong>Hexadecimal</strong>.',
            fields: [
              { label: 'Largest 10-bit Binary', answers: ['1111111111'], placeholder: 'ten 1s' },
              { label: 'Decimal (base 10)', answers: ['1023', '(1023)10'], placeholder: '2¹⁰ - 1' },
              { label: 'Hexadecimal (base 16)', answers: ['3FF', '(3FF)16'], placeholder: 'e.g. 3FF' }
            ],
            hint: 'All 1s for 10 bits gives 2¹⁰ − 1 = 1024 − 1. Group ten 1s right→left in 4s: 0011 | 1111 | 1111.',
            solutionHtml: '<ul><li>Binary: <strong>1111111111₂</strong> (ten 1s)</li><li>Decimal: <code>2¹⁰ − 1 = 1024 − 1</code> = <strong>1023₁₀</strong></li><li>Hex: <code>0011 | 1111 | 1111</code> → <code>3 | F | F</code> = <strong>(3FF)₁₆</strong></li></ul>'
          },
          {
            id: '1.1-q4', source: 'Mar 2025 Mid · A1(a)', tag: 'PYQ', marks: 1, type: 'input',
            prompt: 'Convert <code>(231.3)₄ = (?)₇</code> (give at least 2 digits after the radix point).',
            answers: ['63.51', '63.52', '63.515', '63.5151', '63.5151...'],
            placeholder: 'e.g. 63.515',
            hint: 'Step 1: Base-4 → Decimal (`2×16 + 3×4 + 1 + 3/4`). Step 2: Integer ÷7, Fraction ×7.',
            solutionHtml: '<ul><li>Decimal: <code>32 + 12 + 1 + 0.75 = 45.75₁₀</code></li><li>Integer: <code>45 ÷ 7 = 6 R3</code>, <code>6 ÷ 7 = 0 R6</code> → <strong>63</strong></li><li>Fraction: <code>0.75×7 = 5.25</code> (5), <code>0.25×7 = 1.75</code> (1), <code>0.75×7 = 5.25</code> (5)…</li><li>Answer: <strong>(63.5151…)₇</strong> (repeating <code>51</code>)</li></ul>'
          },
          {
            id: '1.1-q5', source: 'Mar 2025 Mid · A1(b)', tag: 'PYQ', marks: 1, type: 'input',
            prompt: 'Convert <code>(1011.11)₂ = (?)₁₀</code>.',
            answers: ['11.75', '(11.75)10'],
            placeholder: 'e.g. 11.75',
            hint: 'Whole: 8+0+2+1. Fraction: 2⁻¹ + 2⁻² = 0.5 + 0.25.',
            solutionHtml: '<code>1×8 + 0×4 + 1×2 + 1×1 + 1×0.5 + 1×0.25 = 11 + 0.75</code> = <strong>(11.75)₁₀</strong>'
          },
          {
            id: '1.1-q6', source: 'Mod I Tutorial · Q7', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'If <code>(211)ₓ = (152)₈</code>, calculate the value of base <code>x</code>.',
            answers: ['7', 'x=7'],
            placeholder: 'integer base x',
            hint: 'Convert (152)₈ to decimal first (64 + 40 + 2 = 106), then solve 2x² + x + 1 = 106.',
            solutionHtml: '<ul><li><code>(152)₈ = 1×64 + 5×8 + 2 = 106₁₀</code></li><li><code>2x² + x + 1 = 106 → 2x² + x − 105 = 0</code></li><li><code>(2x + 15)(x − 7) = 0</code> → positive integer base <strong>x = 7</strong></li></ul>'
          },
          {
            id: '1.1-q7', source: 'Mod I Tutorial · Q17', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Convert <code>(AF9.B)₁₆</code> to <strong>Octal</strong>.',
            answers: ['5371.54', '(5371.54)8'],
            placeholder: 'e.g. 5371.54',
            hint: 'Hex → 4-bit binary outward from `.`. Regroup in 3s; pad right fraction with 00.',
            solutionHtml: '<code>1010 1111 1001 . 1011</code> → regroup in 3s: <code>101|011|111|001 . 101|100</code> = <strong>(5371.54)₈</strong>'
          },
          {
            id: '1.1-q8', source: 'Mod I Tutorial · Q26', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Convert <code>(101101)₂</code> into Hexadecimal and <strong>verify</strong> using the grouping method vs decimal bridge.',
            hint: 'Convert via decimal (45 ÷ 16 = 2 R13 → 2D) and match against 0010 | 1101.',
            solutionHtml: '<ul><li><strong>Grouping:</strong> <code>0010 | 1101</code> = <code>2 | D</code> = <strong>(2D)₁₆</strong></li><li><strong>Decimal check:</strong> <code>32+8+4+1 = 45₁₀</code> → <code>45 = 2×16 + 13(D)</code> = <strong>(2D)₁₆</strong> ✓</li></ul>'
          },
          {
            id: '1.1-q9', source: 'Mod I Tutorial · Q31', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'A temperature sensor outputs <code>93</code> (decimal). Convert it to <strong>Binary</strong> and <strong>Octal</strong>.',
            fields: [
              { label: 'Binary', answers: ['1011101'], placeholder: 'e.g. 1011101' },
              { label: 'Octal', answers: ['135', '(135)8'], placeholder: 'e.g. 135' }
            ],
            hint: '93 = 64 + 16 + 8 + 4 + 1. Then group binary in 3s from right.',
            solutionHtml: '<ul><li>Divide by 2 bottom→top: <strong>1011101₂</strong></li><li>Group in 3s: <code>001 | 011 | 101</code> = <strong>(135)₈</strong></li></ul>'
          },
          {
            id: '1.1-q10', source: 'Mod I Tutorial · Q39', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'Convert <code>(725)₈</code> to <strong>Binary</strong> and <strong>Hexadecimal</strong>.',
            fields: [
              { label: 'Binary', answers: ['111010101'], placeholder: '9 bits' },
              { label: 'Hexadecimal', answers: ['1D5', '(1D5)16'], placeholder: 'e.g. 1D5' }
            ],
            hint: '7=111, 2=010, 5=101 → regroup in 4s from right (pad left with 000).',
            solutionHtml: '<ul><li>Binary: <strong>111010101₂</strong></li><li>Hex (4s): <code>0001 | 1101 | 0101</code> = <strong>(1D5)₁₆</strong></li></ul>'
          },
          {
            id: '1.1-q11', source: 'Mod I Tutorial · Q41', tag: 'TUT', marks: 1, type: 'input',
            prompt: 'Convert <code>(110.11)₂</code> to <strong>Decimal</strong>.',
            answers: ['6.75', '(6.75)10'],
            placeholder: 'e.g. 6.75',
            hint: '4 + 2 + 0 + 0.5 + 0.25.',
            solutionHtml: '<code>4 + 2 + 0 + 0.5 + 0.25</code> = <strong>(6.75)₁₀</strong>'
          }
        ]
      },
      {
        id: '1.2',
        title: "Binary Arithmetic & 1's / 2's Complement Subtraction",
        est: '~20 min',
        yield: '2–4m every paper',
        priority: 'HIGH',
        miniTool: 'converter',
        videos: [
          { title: "1's and 2's Complement", channel: 'Neso Academy', lang: 'EN', id: 'S_fPMrrIA30', speed: '1.5x' },
          { title: "Subtraction using 1's Complement", channel: 'Neso Academy', lang: 'EN', id: 'kx8DFNf6pQU', speed: '1.5x' },
          { title: "Subtraction using 2's Complement", channel: 'Neso Academy', lang: 'EN', id: 'L_m7jBvtzpQ', speed: '1.5x' },
          { title: "Lec-11: 1's & 2's Comp Trick", channel: 'Gate Smashers', lang: 'Hinglish', id: 'pXIfEklKsOQ', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec03_Signed_Numbers.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec03_Signed_Numbers.pptx' },
          { label: 'electronics-tutorials (BTLAP)', url: 'https://www.electronics-tutorials.ws/binary/bin_1.html' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>1's Complement of B:</strong> flip every bit (<code>0↔1</code>).</li>
            <li><strong>2's Complement of B:</strong> <code>1's comp + 1</code> (shortcut: copy from right up to & including the first <code>1</code>, flip the rest!).</li>
            <li><strong>To compute A − B (equal bit-width — pad with leading 0s!):</strong>
              <ul>
                <li><strong>1's Comp:</strong> compute <code>A + (1's comp of B)</code>. End-around carry <code>1</code> → <em>add 1 to LSB</em> (positive result). No carry → take 1's comp & put <strong>−</strong> sign.</li>
                <li><strong>2's Comp:</strong> compute <code>A + (2's comp of B)</code>. Carry <code>1</code> → <em>discard carry</em> (positive result). No carry → take 2's comp & put <strong>−</strong> sign.</li>
              </ul>
            </li>
          </ul>`,
        questions: [
          {
            id: '1.2-q1', source: 'May 2026 · 2025CSET154 Q1(b)', tag: 'PYQ', marks: 2, type: 'multi-input',
            prompt: 'Given <code>X = 11011</code> and <code>Y = 11001</code>, perform: <strong>(i) X − Y</strong> using 1\'s complement, and <strong>(ii) Y − X</strong> using 2\'s complement.',
            fields: [
              { label: '(i) X − Y (1\'s comp, binary)', answers: ['00010', '10', '+00010', '+10'], placeholder: 'e.g. 00010' },
              { label: '(ii) Y − X (2\'s comp, signed)', answers: ['-00010', '-10', '-2'], placeholder: 'e.g. -00010' }
            ],
            hint: 'X=27, Y=25. For (i) add 1\'s comp of Y (00110) and fold end-around carry! For (ii) no carry → take 2\'s comp of sum with a minus sign.',
            solutionHtml: '<ul><li><strong>(i) X − Y (1\'s comp):</strong> <code>1\'s(Y)=00110</code>. <code>11011 + 00110 = 1 00001</code>. End-around carry <code>+1</code> → <strong>+00010₂ (+2)</strong>.</li><li><strong>(ii) Y − X (2\'s comp):</strong> <code>2\'s(X)=00100+1=00101</code>. <code>11001 + 00101 = 11110</code> (no carry → negative!). <code>−(2\'s comp of 11110)</code> = <strong>−00010₂ (−2)</strong>.</li></ul>'
          },
          {
            id: '1.2-q2', source: 'Mar 2025 Mid · A2', tag: 'PYQ', marks: 4, type: 'input',
            prompt: 'Given <code>X = 1010100</code> and <code>Y = 1000011</code>, perform <strong>Y − X</strong> using <strong>2\'s complement</strong> (write signed binary magnitude, e.g. <code>-0010001</code>).',
            answers: ['-0010001', '-10001', '-17'],
            placeholder: 'e.g. -0010001',
            hint: 'Check decimal sanity: X=84, Y=67, so Y−X = −17. Find 2\'s comp of X = 0101100, add to Y.',
            solutionHtml: '<ul><li><code>2\'s(X) = 0101011 + 1 = 0101100</code></li><li><code>Y + 2\'s(X) = 1000011 + 0101100 = 1101111</code> (no carry → negative!)</li><li><code>2\'s(1101111) = 0010000 + 1 = 0010001</code> → <strong>−0010001₂ (−17)</strong></li></ul>'
          },
          {
            id: '1.2-q3', source: 'Mod I Tutorial · Q5', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Perform <code>11011 − 1010</code> using <strong>2\'s complement</strong> (pad the second number to 5 bits first!).',
            answers: ['10001', '+10001', '17'],
            placeholder: 'e.g. 10001',
            hint: 'Pad 1010 → 01010. 2\'s comp is 10110. Add to 11011 and discard the carry bit.',
            solutionHtml: '<code>11011 + 10110 = 1 10001</code> → discard carry → <strong>10001₂ (+17)</strong> (check: 27 − 10 = 17)'
          },
          {
            id: '1.2-q4', source: 'Mod I Tutorial · Q6', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Perform <code>1010100 − 1000011</code> using <strong>2\'s complement</strong>.',
            answers: ['0010001', '10001', '+0010001', '17'],
            placeholder: 'e.g. 0010001',
            hint: '2\'s comp of 1000011 is 0111101. Carry=1 → discard carry.',
            solutionHtml: '<code>1010100 + 0111101 = 1 0010001</code> → discard carry → <strong>0010001₂ (+17)</strong>'
          },
          {
            id: '1.2-q5', source: 'Mod I Tutorial · Q28', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'Find the <strong>1\'s</strong> and <strong>2\'s complement</strong> of <code>(101011)₂</code>.',
            fields: [
              { label: '1\'s complement', answers: ['010100'], placeholder: '6 bits' },
              { label: '2\'s complement', answers: ['010101'], placeholder: '6 bits' }
            ],
            hint: 'Flip every bit for 1\'s complement, then add 1.',
            solutionHtml: '1\'s complement: <strong>010100</strong> · 2\'s complement: <code>010100 + 1</code> = <strong>010101</strong>'
          },
          {
            id: '1.2-q6', source: 'Mod I Tutorial · Q54', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Notice! Tutorial Q54 is literally <strong>word-for-word identical</strong> to May 2026 Q1(b): Given <code>X = 11011, Y = 11001</code>, do (i) <code>X−Y</code> via 1\'s comp and (ii) <code>Y−X</code> via 2\'s comp. Write out every step cleanly including the carry rule!',
            hint: 'Always state explicitly: "Carry=1 → end-around carry added" (1\'s comp) vs "No carry → negative, take 2\'s comp" (2\'s comp).',
            solutionHtml: 'That\'s why practicing the Tutorial Bank pays off big! Result: (i) <strong>+00010₂</strong> (end-around carry), (ii) <strong>−00010₂</strong> (no carry, take 2\'s comp of 11110).'
          }
        ]
      },
      {
        id: '1.3',
        title: 'Analog vs Digital, Signed Ranges & Floating Point',
        est: '~12 min',
        yield: '2m short theory',
        priority: 'MED',
        videos: [
          { title: 'Need of Digital Signals', channel: 'Neso Academy', lang: 'EN', id: 'izBaDRyqnBk', speed: '1.5x' },
          { title: 'Ranges of Sign Mag, 1\'s & 2\'s Comp', channel: 'Gate Smashers', lang: 'Hinglish', id: '2t2mQMcUNGo', speed: '1.5x' },
          { title: 'Floating Point Representation', channel: 'Gate Smashers', lang: 'Hinglish', id: '4gNs7B4ZTjc', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec01.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec01.pptx' },
          { label: 'Lec03_Signed_Numbers.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec03_Signed_Numbers.pptx' }
        ],
        conceptHtml: `
          <div class="dd-table-wrap"><table class="dd-table">
            <thead><tr><th>n-bit Representation</th><th>Minimum</th><th>Maximum</th><th>Zeroes</th></tr></thead>
            <tbody>
              <tr><td>Unsigned</td><td class="mono-cell">0</td><td class="mono-cell">2ⁿ − 1</td><td>1</td></tr>
              <tr><td>Signed Magnitude</td><td class="mono-cell">−(2ⁿ⁻¹ − 1)</td><td class="mono-cell">+(2ⁿ⁻¹ − 1)</td><td>2 (+0, −0)</td></tr>
              <tr><td>1's Complement</td><td class="mono-cell">−(2ⁿ⁻¹ − 1)</td><td class="mono-cell">+(2ⁿ⁻¹ − 1)</td><td>2 (+0, −0)</td></tr>
              <tr><td>2's Complement</td><td class="mono-cell">−2ⁿ⁻¹</td><td class="mono-cell">+(2ⁿ⁻¹ − 1)</td><td><strong>1 (unique!)</strong></td></tr>
            </tbody>
          </table></div>
          <p class="small"><strong>IEEE 754 (light):</strong> 32-bit float = <code>1 sign + 8 exponent (bias 127) + 23 mantissa</code>.</p>`,
        questions: [
          {
            id: '1.3-q1', source: 'Mod I Tutorial · Q2', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'For an <strong>8-bit</strong> system using <strong>2\'s complement</strong>, give the minimum and maximum representable decimal values.',
            fields: [
              { label: 'Minimum', answers: ['-128'], placeholder: '-2⁷' },
              { label: 'Maximum', answers: ['127', '+127'], placeholder: '2⁷-1' }
            ],
            hint: 'n = 8 → −2^(n−1) to +(2^(n−1) − 1).',
            solutionHtml: 'Minimum = <code>−2⁷</code> = <strong>−128</strong>; Maximum = <code>2⁷ − 1</code> = <strong>+127</strong>. Unsigned 8-bit is 0 to 255; Signed-Mag & 1\'s comp are −127 to +127.'
          },
          {
            id: '1.3-q2', source: 'Mod I Tutorial · Q32', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Justify why <strong>digital systems</strong> are preferred over analog systems in noisy environments (write 3 exam-ready bullet points).',
            hint: 'Think: noise margin/regeneration, discrete 0/1 thresholds, error detection/correction, easy storage & encryption.',
            solutionHtml: '<ul><li><strong>Noise immunity:</strong> Only two voltage bands (0/1) — small spikes don\'t corrupt the bit, and repeaters cleanly regenerate signals.</li><li><strong>Error detection/correction:</strong> Parity & Hamming codes can catch/fix bit flips.</li><li><strong>Reliability & storage:</strong> Less drift with temperature/aging, easy compression, encryption, and lossless copying.</li></ul>'
          },
          {
            id: '1.3-q3', source: 'Concept Check · BTLAP', tag: 'CONCEPT', marks: 1, type: 'mcq',
            prompt: 'Which signed binary representation has a <strong>unique zero</strong> (no −0)?',
            options: ['Signed Magnitude', "1's Complement", "2's Complement", 'All three have two zeroes'],
            answerIndex: 2,
            hint: 'That\'s also why 2\'s complement gets one extra negative value (−2ⁿ⁻¹).',
            solutionHtml: '<strong>2\'s Complement</strong> has only one zero (<code>0000...0</code>), which simplifies hardware comparison and gives range <code>−2ⁿ⁻¹</code> to <code>2ⁿ⁻¹ − 1</code>.'
          }
        ]
      },
      {
        id: '1.4',
        title: 'Weighted Codes, BCD & BCD Addition',
        est: '~15 min',
        yield: '1–3m (May 2025 & Mar 2025)',
        priority: 'HIGH',
        videos: [
          { title: 'Binary Coded Decimal (BCD) Code', channel: 'Neso Academy', lang: 'EN', id: '0rLiYpy2CqQ', speed: '1.5x' },
          { title: 'BCD Addition', channel: 'Neso Academy', lang: 'EN', id: 'yPu57aSj9kA', speed: '1.5x' },
          { title: 'Lec-8: BCD & Excess-3 Code', channel: 'Gate Smashers', lang: 'Hinglish', id: 'UgU5Og9Umak', speed: '1.5x' },
          { title: 'Lec-13: BCD Addition', channel: 'Gate Smashers', lang: 'Hinglish', id: 'L6a1ldUOCN0', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec04-05_Weighted_Codes_BCD.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec04-05_Weighted_Codes_BCD.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>BCD (8421):</strong> replace <em>each decimal digit (0–9)</em> independently with its 4-bit binary (valid: <code>0000–1001</code>; invalid: <code>1010–1111</code>).</li>
            <li><strong>BCD Addition Rule:</strong> add nibble-by-nibble. If a 4-bit sum is <strong>&gt; 9</strong> OR generates a <strong>carry out = 1</strong>, add <strong><code>0110 (+6)</code></strong> to fix it and propagate the carry!</li>
            <li><strong>Weighted codes:</strong> each bit position has a fixed weight (e.g., <code>8421</code>, <code>2421</code>, <code>5211</code>). Non-weighted: Gray, Excess-3.</li>
          </ul>`,
        questions: [
          {
            id: '1.4-q1', source: 'May 2025 · CSET105 Q1B', tag: 'PYQ', marks: 3, type: 'multi-input',
            prompt: 'Represent the decimal number <code>5,137</code> in <strong>(a) BCD</strong> and <strong>(b) Excess-3</strong> code (4 bits per digit, spaces optional).',
            fields: [
              { label: '(a) BCD / 8421', answers: ['0101000100110111'], placeholder: '0101 0001 0011 0111' },
              { label: '(b) Excess-3 (digit + 3)', answers: ['1000010001101010'], placeholder: '1000 0100 0110 1010' }
            ],
            hint: '5=0101, 1=0001, 3=0011, 7=0111. For Excess-3 add 3 to each digit: 8, 4, 6, 10.',
            solutionHtml: '<ul><li><strong>BCD / 8421:</strong> <code>0101 0001 0011 0111</code> (note 8421 <em>is</em> standard BCD!)</li><li><strong>Excess-3:</strong> (5+3=8, 1+3=4, 3+3=6, 7+3=10) → <code>1000 0100 0110 1010</code></li></ul>'
          },
          {
            id: '1.4-q2', source: 'Mar 2025 Mid · A1(c)', tag: 'PYQ', marks: 1, type: 'input',
            prompt: 'Convert <code>(937)₁₀ = (?)BCD</code>.',
            answers: ['100100110111'],
            placeholder: '1001 0011 0111',
            hint: '9→1001, 3→0011, 7→0111.',
            solutionHtml: '<code>9 → 1001</code>, <code>3 → 0011</code>, <code>7 → 0111</code> → <strong>1001 0011 0111</strong>'
          },
          {
            id: '1.4-q3', source: 'Mod I Tutorial · Q1', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Perform <strong>BCD addition</strong> of <code>(184)₁₀ + (576)₁₀</code> (give the final 12-bit BCD result).',
            answers: ['011101100000'],
            placeholder: '0111 0110 0000',
            hint: 'Add nibble-by-nibble. Whenever sum > 9, add +6 (0110) and carry 1 left!',
            solutionHtml: '<ul><li>Units: <code>4+6=10 (1010 &gt; 9)</code> → <code>+0110 = 1 0000</code> (digit <strong>0</strong>, carry 1)</li><li>Tens: <code>8+7+1=16</code> → <code>+0110</code> → digit <strong>6</strong> (<code>0110</code>), carry 1</li><li>Hundreds: <code>1+5+1=7</code> (<code>0111</code>)</li><li>Answer: <strong>0111 0110 0000</strong> (= 760)</li></ul>'
          },
          {
            id: '1.4-q4', source: 'Mod I Tutorial · Q55', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Analyze weighted codes vs BCD. Give <strong>one advantage</strong> and <strong>one limitation</strong> of BCD.',
            hint: 'Easy decimal I/O & no rounding error vs wastes 6/16 states & slower adder (+6 correction).',
            solutionHtml: '<ul><li><strong>Advantage:</strong> Instant decimal conversion (calculators, 7-seg displays) and exact decimal arithmetic without binary fraction rounding error.</li><li><strong>Limitation:</strong> Less storage-efficient (6 unused codes <code>1010–1111</code> per nibble) and needs extra <code>+6</code> correction hardware for addition.</li></ul>'
          }
        ]
      },
      {
        id: '1.5',
        title: 'Excess-3 & Gray Code Conversions',
        est: '~15 min',
        yield: '1–3m + Lab 4',
        priority: 'HIGH',
        videos: [
          { title: 'Excess-3 Code (XS-3)', channel: 'Neso Academy', lang: 'EN', id: 'LHw8TVk9iOY', speed: '1.5x' },
          { title: 'Binary to Gray Code Conversion', channel: 'Neso Academy', lang: 'EN', id: 'cF-Q5j7RUEw', speed: '1.5x' },
          { title: 'Gray Code to Binary Conversion', channel: 'Neso Academy', lang: 'EN', id: '-qMm9hhvp9Y', speed: '1.5x' },
          { title: 'Lec-9: Binary ↔ Gray (Hinglish)', channel: 'Gate Smashers', lang: 'Hinglish', id: 'R7uuIACpdGQ', speed: '1.5x' },
          { title: 'NPTEL: Unweighted Code (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: 'NnzGBD36H1E', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lecture_21_Excess3_Gray_Code.pptx', rel: '02_Module_2_Combinational_Circuits/Lecture_21_Excess3_Gray_Code.pptx' },
          { label: 'GfG Gray Code (BTLAP)', url: 'https://www.geeksforgeeks.org/digital-logic/what-is-gray-code/' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Binary → Gray:</strong> keep MSB (<code>G₃ = B₃</code>), then XOR adjacent bits: <code>Gᵢ = Bᵢ₊₁ ⊕ Bᵢ</code>.</li>
            <li><strong>Gray → Binary:</strong> keep MSB (<code>B₃ = G₃</code>), then XOR diagonally with <em>previous binary bit</em>: <code>Bᵢ = Bᵢ₊₁ ⊕ Gᵢ</code>.</li>
            <li><strong>Why Gray Code?</strong> Only <strong>1 bit changes</strong> between consecutive values → eliminates glitch/ambiguous readings in rotary shaft encoders!</li>
            <li><strong>Excess-3:</strong> BCD + 3 (<code>0011</code>). Self-complementing (9's comp = bitwise 1's comp!).</li>
          </ul>`,
        questions: [
          {
            id: '1.5-q1', source: 'Mar 2025 Mid · A1(d)', tag: 'PYQ', marks: 1, type: 'input',
            prompt: 'Convert <code>(101011)₂ = (?)Gray Code</code>.',
            answers: ['111110'],
            placeholder: '6 bits',
            hint: 'MSB stays 1. Then 1⊕0, 0⊕1, 1⊕0, 0⊕1, 1⊕1.',
            solutionHtml: '<code>G = [1] [1⊕0] [0⊕1] [1⊕0] [0⊕1] [1⊕1]</code> = <strong>111110</strong>'
          },
          {
            id: '1.5-q2', source: 'Mod I Tutorial · Q10', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Convert Gray code <code>11011</code> to its equivalent <strong>Binary</strong>.',
            answers: ['10010'],
            placeholder: '5 bits',
            hint: 'B₄=1; B₃=B₄⊕G₃=1⊕1=0; B₂=B₃⊕G₂; B₁=B₂⊕G₁; B₀=B₁⊕G₀.',
            solutionHtml: '<code>B₄=1, B₃=1⊕1=0, B₂=0⊕0=0, B₁=0⊕1=1, B₀=1⊕1=0</code> → <strong>10010₂</strong>'
          },
          {
            id: '1.5-q3', source: 'Mod I Tutorial · Q11', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Convert Binary <code>(101101)₂</code> to <strong>Gray code</strong>.',
            answers: ['111011'],
            placeholder: '6 bits',
            hint: '1, 1⊕0, 0⊕1, 1⊕1, 1⊕0, 0⊕1.',
            solutionHtml: '<code>[1][1⊕0][0⊕1][1⊕1][1⊕0][0⊕1]</code> = <strong>111011</strong>'
          },
          {
            id: '1.5-q4', source: 'Mod I Tutorial · Q19', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'Convert decimal <code>49</code> to <strong>BCD</strong> and <strong>Excess-3</strong>.',
            fields: [
              { label: 'BCD', answers: ['01001001'], placeholder: '0100 1001' },
              { label: 'Excess-3', answers: ['01111100'], placeholder: '0111 1100' }
            ],
            hint: '4+3=7 (0111), 9+3=12 (1100).',
            solutionHtml: 'BCD: <strong>0100 1001</strong> · Excess-3: <strong>0111 1100</strong>'
          },
          {
            id: '1.5-q5', source: 'Mod I Tut Q36, Q44 & Mod II Q112', tag: 'TUT', marks: 3, type: 'self',
            prompt: 'Briefly explain: (a) Weighted vs non-weighted codes, (b) why Gray code is used in shaft encoders, and (c) how <strong>don\'t-cares</strong> help in a BCD→Excess-3 converter K-Map.',
            hint: 'Unused BCD inputs 10–15 (1010–1111) become don\'t-cares d(10,11,12,13,14,15)!',
            solutionHtml: '<ul><li><strong>(a)</strong> Weighted codes (BCD 8421, 2421) assign fixed positional weights; non-weighted (Gray, Excess-3) do not.</li><li><strong>(b)</strong> Only 1 bit changes per step, preventing spurious transition codes when a shaft sits on a sensor boundary.</li><li><strong>(c)</strong> Valid BCD only uses <code>0–9</code>, so <code>m(10–15)</code> are treated as don\'t-cares <code>X</code>, producing larger K-Map groups and far fewer gates!</li></ul>'
          }
        ]
      },
      {
        id: '1.6',
        title: 'Error Detection: Parity & Hamming (7,4) Code',
        est: '~20 min',
        yield: '2–6m (Mod II Tutorial)',
        priority: 'HIGH',
        miniTool: 'hamming',
        videos: [
          { title: 'What is Parity?', channel: 'Neso Academy', lang: 'EN', id: 'DdMcAUlxh1M', speed: '1.5x' },
          { title: 'Hamming Code | Error Detection', channel: 'Neso Academy', lang: 'EN', id: '1A_NcXxdoCc', speed: '1.5x' },
          { title: 'Hamming Code | Error Correction', channel: 'Neso Academy', lang: 'EN', id: 'wbH2VxzmoZk', speed: '1.5x' },
          { title: 'NPTEL: Error Detection/Correction', channel: 'NPTEL IIT KGP', lang: 'EN', id: 'dLJL4rts5FQ', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lecture_22_Error_Detection_Correction.pptx', rel: '02_Module_2_Combinational_Circuits/Lecture_22_Error_Detection_Correction.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Parity bit:</strong> Even parity → total <code>1</code>s (data + parity) is <strong>even</strong>. Odd parity → total <code>1</code>s is <strong>odd</strong>. Detects any odd number of bit flips (cannot correct!).</li>
            <li><strong>Hamming Code sizing rule:</strong> <code>2ʳ ≥ m + r + 1</code> (for <code>m = 4</code> data bits → <code>r = 3</code> parity bits → <strong>(7,4)</strong> code!).</li>
            <li><strong>Positions (1-indexed from right LSB):</strong> <code>P1</code>(1), <code>P2</code>(2), <code>D1</code>(3), <code>P4</code>(4), <code>D2</code>(5), <code>D3</code>(6), <code>D4</code>(7):
              <ul>
                <li><code>P1</code> covers <code>1,3,5,7</code> · <code>P2</code> covers <code>2,3,6,7</code> · <code>P4</code> covers <code>4,5,6,7</code></li>
                <li>Receiver syndrome <code>S = (C4 C2 C1)₂</code> gives the <strong>exact 1-based bit position to flip!</strong> (<code>000</code> = no error.)</li>
              </ul>
            </li>
          </ul>`,
        questions: [
          {
            id: '1.6-q1', source: 'Mod II Tutorial · Q110', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'Dataword <code>1011001</code> is sent with <strong>even parity</strong> (appended at LSB right). Find the parity bit and whether received <code>10110011</code> has an error (<code>yes</code>/<code>no</code>).',
            fields: [
              { label: 'Even parity bit', answers: ['0'], placeholder: '0 or 1' },
              { label: 'Error in 10110011?', answers: ['yes', 'error'], placeholder: 'yes or no' }
            ],
            hint: 'Count the 1s in 1011001 (four 1s = already even!). Count 1s in 10110011 (five 1s = odd!).',
            solutionHtml: '<code>1011001</code> has 4 ones (even) → parity bit = <strong>0</strong>, codeword = <code>10110010</code>. Received <code>10110011</code> has 5 ones (odd!) → <strong>YES, error occurred!</strong>'
          },
          {
            id: '1.6-q2', source: 'Mod II Tutorial · Q122', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'Dataword <code>1010110</code> uses <strong>even parity</strong>. Find the parity bit and whether received <code>10100100</code> has an error (<code>yes</code>/<code>no</code>).',
            fields: [
              { label: 'Even parity bit', answers: ['0'], placeholder: '0 or 1' },
              { label: 'Error in 10100100?', answers: ['yes', 'error'], placeholder: 'yes or no' }
            ],
            hint: '1010110 has four 1s; 10100100 has three 1s.',
            solutionHtml: 'Parity bit = <strong>0</strong> → sent <code>10101100</code>. Received <code>10100100</code> has 3 ones (odd) → <strong>YES, error occurred</strong> (bit flipped!).'
          },
          {
            id: '1.6-q3', source: 'Mod II Tutorial · Q79 & Q123', tag: 'TUT', marks: 4, type: 'multi-input',
            prompt: 'Encode data <code>1011</code> (<code>D4 D3 D2 D1</code>) as even-parity <strong>Hamming (7,4)</strong> in order <code>D4 D3 D2 P4 D1 P2 P1</code>. Then find the error bit position (1–7) in received <code>1000101</code>.',
            fields: [
              { label: '7-bit codeword (pos 7→1)', answers: ['1010101'], placeholder: 'e.g. 1010101' },
              { label: 'Error position in 1000101', answers: ['5', 'bit 5', 'p5'], placeholder: '1 to 7' }
            ],
            hint: 'Positions 7→1: D4=1, D3=0, D2=1, P4=?, D1=1, P2=?, P1=?. Compute P1(1,3,5,7), P2(2,3,6,7), P4(4,5,6,7) for even parity.',
            solutionHtml: '<ul><li><code>P1 = D1⊕D2⊕D4 = 1⊕1⊕1 = 1</code></li><li><code>P2 = D1⊕D3⊕D4 = 1⊕0⊕1 = 0</code></li><li><code>P4 = D2⊕D3⊕D4 = 1⊕0⊕1 = 0</code></li><li>Codeword (pos 7→1): <strong>1010101</strong></li><li>Syndrome for <code>1000101</code>: <code>C1=1⊕1⊕0⊕1=1</code>, <code>C2=0⊕1⊕0⊕1=0</code>, <code>C4=0⊕0⊕0⊕1=1</code> → <code>(101)₂</code> = <strong>position 5!</strong> Flip pos 5 → <code>1010101</code> ✓</li></ul>'
          },
          {
            id: '1.6-q4', source: 'Mod II Tutorial · Q78, Q94, Q107', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Explain how to build an <strong>even parity generator</strong> and <strong>odd parity checker</strong> using XOR gates.',
            hint: 'Even parity generator: P = A ⊕ B ⊕ C ⊕ D... Odd parity checker outputs Error = 1 when total XOR is 0 (even).',
            solutionHtml: '<ul><li><strong>Even parity generator:</strong> cascade XOR gates across all data bits (<code>P = D₀ ⊕ D₁ ⊕ … ⊕ Dₙ₋₁</code>). Outputs 1 when data has odd # of 1s.</li><li><strong>Odd parity checker:</strong> XOR all received bits including parity bit, then invert (XNOR) — outputs <strong>1 (error)</strong> if total 1s is even.</li></ul>'
          }
        ]
      }
    ]
  },
  {
    id: 'b2',
    num: 2,
    title: 'Logic Gates, Boolean Algebra, SOP/POS & K-Maps',
    short: 'Gates, Boolean & K-Maps',
    co: 'CO2',
    marks: 10,
    priority: 'HIGH',
    est: '~2.5 hrs',
    schedule: 'Mon Afternoon',
    steps: [
      {
        id: '2.1',
        title: 'Basic Logic Gates & Truth Tables from Circuits',
        est: '~15 min',
        yield: '2m (May 2026 Q1f!)',
        priority: 'HIGH',
        videos: [
          { title: 'Logic Gates (Part 1)', channel: 'Neso Academy', lang: 'EN', id: 'xDARFvArIpc', speed: '1.5x' },
          { title: 'Logic Gates (Part 2)', channel: 'Neso Academy', lang: 'EN', id: 'iogRGu7nbJw', speed: '1.5x' },
          { title: 'XOR / XNOR Gates (Part 5)', channel: 'Neso Academy', lang: 'EN', id: '9VKHu3V4wEE', speed: '1.5x' },
          { title: 'NPTEL: Logic Gates (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: '9kBog5wYVKM', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec06-07_Logic_Gates.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec06-07_Logic_Gates.pptx' },
          { label: 'Lab 3 PDF', rel: '04_Verilog_and_Labs/CSAE101-Lab-3-Thursday.pdf' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>AND (·):</strong> 1 only if all 1. <strong>OR (+):</strong> 0 only if all 0. <strong>NOT ('):</strong> flip bit.</li>
            <li><strong>NAND:</strong> 0 only if all 1. <strong>NOR:</strong> 1 only if all 0.</li>
            <li><strong>XOR (⊕):</strong> 1 when odd # of 1s (<code>A'B + AB'</code>). <strong>XNOR (⊙):</strong> 1 when even # of 1s (<code>(A⊕B)' = AB + A'B'</code>).</li>
            <li><strong>Circuit → Truth Table hack:</strong> write <em>every intermediate wire</em> (like <code>R1, R2</code>) as its own column before computing final output <code>X</code>!</li>
          </ul>`,
        questions: [
          {
            id: '2.1-q1', source: 'May 2026 · 2025CSET154 Q1(f)', tag: 'PYQ', marks: 2, type: 'input',
            diagram: 'may2026_q1f',
            prompt: 'For the exact May 2026 circuit below (<code>R1 = (A\' + B)\'</code>, <code>R2 = B ⊕ C</code>, <code>X = (R1 · R2)\'</code>), which single 3-bit input <code>ABC</code> makes output <strong>X = 0</strong>?',
            answers: ['101'],
            placeholder: '3-bit ABC e.g. 101',
            hint: 'For NAND output X=0, BOTH R1=1 AND R2=1. When is NOR(A\',B)=1? Only when A\'=0 and B=0!',
            solutionHtml: `<p><code>R1 = (A' + B)' = A·B'</code>, <code>R2 = B ⊕ C</code>, <code>X = (R1·R2)'</code>. Only <strong>ABC = 101</strong> gives <code>R1=1, R2=1 → X=0</code>!</p>
              <div class="dd-table-wrap"><table class="dd-table"><thead><tr><th>A</th><th>B</th><th>C</th><th>R1</th><th>R2</th><th>X</th></tr></thead><tbody>
              <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
              <tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
              <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td><strong>1</strong></td><td><strong>0</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>0</strong></td></tr>
              <tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div>`
          },
          {
            id: '2.1-q2', source: 'Mod I Tutorial · Q42', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'For a <strong>3-input NAND gate</strong>, how many rows of its 8-row truth table output <strong>1</strong>?',
            answers: ['7'],
            placeholder: 'count of 1s',
            hint: '3-input AND is 1 only for 111; NAND flips every output.',
            solutionHtml: 'Only <code>(1,1,1)</code> outputs <code>0</code>; the other <strong>7 rows</strong> output <code>1</code>.'
          },
          {
            id: '2.1-q3', source: 'Mod I Tutorial · Q59', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Prove <code>A ⊙ B = (A ⊕ B)\'</code> (XNOR = complement of XOR) using a truth table.',
            hint: 'List all 4 rows for A, B, A⊕B, (A⊕B)\', and AB+A\'B\'.',
            solutionHtml: '<code>00 → 1</code>, <code>01 → 0</code>, <code>10 → 0</code>, <code>11 → 1</code>. Both columns match identically; algebraically <code>(A\'B+AB\')\' = (A+B\')(A\'+B) = AB + A\'B\' = A⊙B</code>.'
          },
          {
            id: '2.1-q4', source: 'Lab 3 · Q2 & Q3', tag: 'LAB', marks: 2, type: 'self',
            prompt: 'Write the 8-row truth table for <code>F(A,B,C) = A\'B + BC + AC\'</code> (notice the consensus term!).',
            hint: 'Which minterms are covered? Check A\'B (2,3), BC (3,7), AC\' (4,5).',
            solutionHtml: 'Output <code>F = 1</code> for minterms <strong>Σm(2, 3, 4, 5, 7)</strong> and <code>0</code> for <code>0, 1, 6</code>. (And notice <code>BC</code> is actually covered only at 7 — check: <code>2,3</code> from A\'B, <code>4,5</code> from AC\', <code>7</code> from BC → none drops!)'
          }
        ]
      },
      {
        id: '2.2',
        title: 'Universal Gates: NAND-Only & NOR-Only Realizations',
        est: '~18 min',
        yield: '3–4m (May 2026 Q2a & Q5a!)',
        priority: 'HIGH',
        videos: [
          { title: 'NAND Gate as Universal Gate (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: 'ChtmE09BSy0', speed: '1.5x' },
          { title: 'NAND Gate as Universal Gate (Pt 2)', channel: 'Neso Academy', lang: 'EN', id: 'MZ_Pd40F4MU', speed: '1.5x' },
          { title: 'NOR Gate as Universal Gate', channel: 'Neso Academy', lang: 'EN', id: 'Z6Nds10n7rs', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec06-07_Logic_Gates.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec06-07_Logic_Gates.pptx' },
          { label: 'Lab 3 PDF (Q1 NAND)', rel: '04_Verilog_and_Labs/CSAE101-Lab-3-Thursday.pdf' }
        ],
        conceptHtml: `
          <div class="dd-table-wrap"><table class="dd-table">
            <thead><tr><th>Gate</th><th>Min NAND Gates</th><th>Min NOR Gates</th></tr></thead>
            <tbody>
              <tr><td>NOT</td><td>1</td><td>1</td></tr>
              <tr><td>AND</td><td>2</td><td>3</td></tr>
              <tr><td>OR</td><td>3</td><td>2</td></tr>
              <tr><td>NOR</td><td>4</td><td>1</td></tr>
              <tr><td>NAND</td><td>1</td><td>4</td></tr>
              <tr><td><strong>XOR</strong></td><td><strong>4</strong></td><td>5</td></tr>
              <tr><td><strong>XNOR</strong></td><td>5</td><td><strong>4</strong></td></tr>
            </tbody>
          </table></div>
          <p class="small"><strong>Golden Trick:</strong> SOP (AND-OR) → replace every gate with <strong>NAND</strong>! POS (OR-AND) → replace every gate with <strong>NOR</strong>! (Double-bubble cancellation!)</p>`,
        questions: [
          {
            id: '2.2-q1', source: 'May 2026 · 2025CSET154 Q2(a)', tag: 'PYQ', marks: 3, type: 'input',
            prompt: 'What is the <strong>minimum number of 2-input NAND gates</strong> needed to implement an <strong>EX-OR (XOR)</strong> gate?',
            answers: ['4', '4 gates'],
            placeholder: 'e.g. 4',
            hint: 'First gate: N1 = (AB)\'. Then N2=(A·N1)\', N3=(B·N1)\', final N4=(N2·N3)\'!',
            solutionHtml: '<strong>4 NAND gates!</strong><pre>N1 = (A · B)\'\nN2 = (A · N1)\'   // = A\' + AB = A\' + B\nN3 = (B · N1)\'   // = B\' + AB = B\' + A\nY  = (N2 · N3)\'  // = A\'B + AB\' = A ⊕ B</pre>This trick is a guaranteed exam favorite!'
          },
          {
            id: '2.2-q2', source: 'Mod I Tutorial · Q15 & Q16', tag: 'TUT', marks: 2, type: 'multi-input',
            prompt: 'How many 2-input gates minimum: (a) <strong>OR using NAND only</strong>, (b) <strong>AND using NOR only</strong>?',
            fields: [
              { label: '(a) # NAND for OR', answers: ['3'], placeholder: 'number' },
              { label: '(b) # NOR for AND', answers: ['3'], placeholder: 'number' }
            ],
            hint: 'By De Morgan: A + B = (A\'·B\')\' and A·B = (A\'+B\')\'.',
            solutionHtml: 'Both take <strong>3 gates</strong>: two tied-input inverters plus one final NAND/NOR.'
          },
          {
            id: '2.2-q3', source: 'Mod I Tutorial · Q33', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Simplify <code>F = A + AB + ABC</code> — how many <strong>NAND gates</strong> are required to implement the simplified expression?',
            answers: ['0', 'none', '0 gates'],
            placeholder: 'number of gates',
            hint: 'Absorption law! A + AB = A.',
            solutionHtml: '<code>F = A(1 + B + BC) = A</code> → just a direct wire! <strong>0 NAND gates</strong> required!'
          },
          {
            id: '2.2-q4', source: 'Mod I Tut Q37 & Lab 3 Q1', tag: 'TUT', marks: 3, type: 'self',
            prompt: 'Draw/describe: (a) <code>F = (A + B)C</code> using <strong>NOR gates only</strong>, and (b) <code>F = A + BC</code> using <strong>NAND gates only</strong> (Lab 3 Q1).',
            hint: 'Double-complement! For NOR: F = ((A+B)\' + C\')\'. For NAND: F = (A\' · (BC)\')\'.',
            solutionHtml: '<ul><li><strong>(a) NOR-only:</strong> <code>G1 = (A+B)\'</code>, <code>G2 = C\'</code>, <code>F = (G1 + G2)\' = (A+B)C</code> (3 NOR gates!).</li><li><strong>(b) NAND-only:</strong> <code>G1 = A\'</code>, <code>G2 = (B·C)\'</code>, <code>F = (G1·G2)\' = A + BC</code> (3 NAND gates!).</li></ul>'
          }
        ]
      },
      {
        id: '2.3',
        title: 'Boolean Laws, Proofs & Duality Principle',
        est: '~18 min',
        yield: '2–4m (May 2026 Q1e, Mar 2025 A3)',
        priority: 'HIGH',
        videos: [
          { title: 'Introduction to Boolean Algebra (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: 'WW-NPtIzHwk', speed: '1.5x' },
          { title: 'Boolean Algebra Examples (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: 'k04ksfLBuak', speed: '1.5x' },
          { title: 'Redundancy / Consensus Trick', channel: 'Neso Academy', lang: 'EN', id: '3pbH9IhxwOg', speed: '1.5x' },
          { title: 'Dual Form', channel: 'Neso Academy', lang: 'EN', id: 'ZEOeN8rGlXU', speed: '1.5x' },
          { title: 'NPTEL: Boolean Algebra (BTLAP)', channel: 'NPTEL IIT KGP', lang: 'EN', id: '5ZSFv0gNWgM', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec08-10_Boolean_Algebra.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec08-10_Boolean_Algebra.pptx' },
          { label: 'GfG Boolean Algebra (BTLAP)', url: 'https://www.geeksforgeeks.org/boolean-algebra/' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>De Morgan's Laws:</strong> <code>(A + B)' = A'·B'</code> and <code>(A·B)' = A' + B'</code> ("break the bar, flip the sign!").</li>
            <li><strong>Associative:</strong> <code>(A+B)+C = A+(B+C)</code> and <code>(AB)C = A(BC)</code>.</li>
            <li><strong>Absorption:</strong> <code>A + AB = A</code>, <code>A(A+B) = A</code>, and <strong><code>A + A'B = A + B</code></strong>.</li>
            <li><strong>Consensus (Redundancy):</strong> <code>AB + A'C + BC = AB + A'C</code> (drop the pair missing the toggled variable <code>A/A'</code>!).</li>
            <li><strong>Duality:</strong> swap <code>+ ↔ ·</code> and <code>0 ↔ 1</code> (keep literals unchanged!).</li>
          </ul>`,
        questions: [
          {
            id: '2.3-q1', source: 'May 2026 · 2025CSET154 Q1(e)', tag: 'PYQ', marks: 2, type: 'self',
            prompt: 'State <strong>De Morgan\'s Laws</strong> and <strong>Associative Laws</strong> cleanly (worth an easy 2 marks!).',
            hint: 'Write both the AND and OR forms for each law.',
            solutionHtml: '<ul><li><strong>De Morgan\'s Laws:</strong> <code>(A+B)\' = A\'·B\'</code> and <code>(A·B)\' = A\' + B\'</code>.</li><li><strong>Associative Laws:</strong> <code>(A+B)+C = A+(B+C)</code> and <code>(A·B)·C = A·(B·C)</code>.</li></ul>'
          },
          {
            id: '2.3-q2', source: 'Mar 2025 Mid · A3', tag: 'PYQ', marks: 4, type: 'self',
            prompt: 'Prove using Boolean laws: <code>AB + (AC)\' + AB\'C(AB + C) = 1</code>.',
            hint: 'Expand (AC)\' = A\' + C\' and expand AB\'C(AB + C) using B\'B=0 and C·C=C!',
            solutionHtml: `<pre>LHS = AB + A' + C' + (AB'C)(AB) + (AB'C)(C)
    = AB + A' + C' + 0 + AB'C         (since B'B=0, C·C=C)
    = A' + AB + C' + AB'C
    = (A' + B) + (C' + AB')           (since A'+AB = A'+B, C'+C(AB') = C'+AB')
    = A' + C' + B + AB'
    = A' + C' + (B + A)               (since B + AB' = B + A)
    = (A' + A) + B + C' = 1 + B + C' = 1 ✓</pre>`
          },
          {
            id: '2.3-q3', source: 'Mod I Tutorial · Q14', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Simplify <code>F = AB + A(B + C) + B(B + C)</code> using Boolean algebra.',
            answers: ['B+AC', 'AC+B'],
            placeholder: 'e.g. B + AC',
            hint: 'Expand: AB + AB + AC + B + BC. Factor B out of every term containing B!',
            solutionHtml: '<code>AB + AC + B + BC = B(1 + A + C) + AC</code> = <strong>B + AC</strong>!'
          },
          {
            id: '2.3-q4', source: 'Mod I Tutorial · Q57', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'Find the <strong>dual</strong> of <code>A + B\'C = (A + B\')(A + C)</code>.',
            answers: ["A(B'+C)=AB'+AC", "A(B'+C)=AB'+AC"],
            placeholder: "A(B'+C) = AB' + AC",
            hint: 'Swap `+` ↔ `·` and leave variables/complements untouched.',
            solutionHtml: 'Dual: <strong>A(B\' + C) = AB\' + AC</strong>'
          },
          {
            id: '2.3-q5', source: 'Mod I Tutorial · Q12, Q27, Q34, Q53', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Quick-fire proof check: algebraically prove (a) <code>(A+B)(A+C) = A + BC</code>, (b) <code>A + A\'B = A + B</code>, and (c) Consensus Theorem <code>AB + A\'C + BC = AB + A\'C</code>.',
            hint: 'For Consensus, multiply BC by (A + A\') and absorb into AB and A\'C!',
            solutionHtml: '<ul><li><strong>(a)</strong> <code>AA+AC+AB+BC = A(1+C+B)+BC = A+BC</code></li><li><strong>(b)</strong> <code>A+A\'B = (A+A\')(A+B) = 1·(A+B) = A+B</code></li><li><strong>(c)</strong> <code>AB+A\'C+BC(A+A\') = AB(1+C)+A\'C(1+B) = AB+A\'C</code></li></ul>'
          }
        ]
      },
      {
        id: '2.4',
        title: 'Canonical SOP / POS, Minterms & Maxterms',
        est: '~15 min',
        yield: '2–5m (May 2026 Q1c & Q2b!)',
        priority: 'HIGH',
        videos: [
          { title: 'SOP & POS, Minterms & Maxterms', channel: 'ALL ABOUT ELECTRONICS', lang: 'EN', id: 'YmKmS9bpMqM', speed: '1.5x' },
          { title: 'Minimal to Canonical Form (Pt 1)', channel: 'Neso Academy', lang: 'EN', id: 'Km5pTz67uGc', speed: '1.5x' },
          { title: 'Minimal to Canonical Form (Pt 2)', channel: 'Neso Academy', lang: 'EN', id: 'f0trF1LtYZ4', speed: '1.5x' }
        ],
        readings: [
          { label: 'Lec11-13_SOP_POS.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/Lec11-13_SOP_POS.pptx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Minterm (mᵢ, SOP):</strong> product containing <em>every</em> variable; <code>1 → var</code>, <code>0 → var'</code>. Sum of rows where <code>F = 1</code> (<code>Σm</code>).</li>
            <li><strong>Maxterm (Mᵢ, POS):</strong> sum containing <em>every</em> variable; <code>0 → var</code>, <code>1 → var'</code>. Product of rows where <code>F = 0</code> (<code>ΠM</code>).</li>
            <li><strong>Expand to canonical:</strong> multiply missing var by <code>(x + x')</code> for SOP, or add <code>(x·x')</code> for POS.</li>
          </ul>`,
        questions: [
          {
            id: '2.4-q1', source: 'May 2026 · 2025CSET154 Q1(c)', tag: 'PYQ', marks: 2, type: 'input',
            prompt: 'Write the <strong>canonical SOP</strong> minterm list for <code>F(A, B, C) = A + BC</code> (comma-separated indices, e.g. <code>3,4,5,6,7</code>).',
            answers: ['3,4,5,6,7', 'Σm(3,4,5,6,7)', 'm(3,4,5,6,7)'],
            placeholder: 'e.g. 3,4,5,6,7',
            hint: 'A = 1 covers 100,101,110,111 (4,5,6,7). BC = 1 covers 011,111 (3,7). Combine without duplicates!',
            solutionHtml: '<code>A(B+B\')(C+C\') + (A+A\')BC</code> = <code>A\'BC + AB\'C\' + AB\'C + ABC\' + ABC</code> = <strong>Σm(3, 4, 5, 6, 7)</strong>!'
          },
          {
            id: '2.4-q2', source: 'May 2026 · 2025CSET154 Q2(b)', tag: 'PYQ', marks: 3, type: 'input',
            prompt: 'Convert <code>F = (A + B)(A\' + C)</code> into minimal <strong>SOP</strong> form (also check minterms!).',
            answers: ["AC+A'B", "A'B+AC"],
            placeholder: "e.g. AC + A'B",
            hint: 'FOIL out AA\' + AC + A\'B + BC. Spot the consensus term BC!',
            solutionHtml: '<code>AA\' + AC + A\'B + BC = 0 + AC + A\'B + BC</code>. By Consensus Theorem, <code>BC</code> is redundant → <strong>AC + A\'B</strong> (canonical: <code>Σm(2, 3, 5, 7)</code>).'
          },
          {
            id: '2.4-q3', source: 'May 2025 · CSET105 Q2A', tag: 'PYQ', marks: 3, type: 'input',
            prompt: 'Obtain the truth table of <code>(xy + z)(y + xz)</code> and express it as <strong>Σm(…)</strong> minterm indices.',
            answers: ['3,5,6,7', 'Σm(3,5,6,7)'],
            placeholder: 'e.g. 3,5,6,7',
            hint: 'Majority function! When are at least 2 of x, y, z equal to 1?',
            solutionHtml: 'Algebra check: <code>xy + xyz + yz + xz = xy + yz + xz</code> → 1 for <code>011, 101, 110, 111</code> = <strong>Σm(3, 5, 6, 7)</strong> (<code>x\'yz + xy\'z + xyz\' + xyz</code>).'
          },
          {
            id: '2.4-q4', source: 'Mod I Tut Q13, Q29, Q30, Q35', tag: 'TUT', marks: 2, type: 'self',
            prompt: 'Write canonical POS for <code>F(A,B,C) = AB + A\'C</code> (Tut Q30) and canonical SOP for <code>F(A,B) = A + B</code> (Tut Q13).',
            hint: 'For POS, find rows where F = 0, then list their maxterms!',
            solutionHtml: '<ul><li><strong>Q30:</strong> <code>F=1</code> at <code>m(1,3,6,7)</code> → <code>F=0</code> at <code>0,2,4,5</code> → <strong>ΠM(0,2,4,5)</strong> = <code>(A+B+C)(A+B\'+C)(A\'+B+C)(A\'+B+C\')</code>.</li><li><strong>Q13:</strong> <code>A + B = A\'B + AB\' + AB</code> = <strong>Σm(1, 2, 3)</strong>.</li></ul>'
          }
        ]
      },
      {
        id: '2.5',
        title: '2-, 3- & 4-Variable K-Maps (SOP & POS)',
        est: '~25 min',
        yield: '3–6m (May 2025 Q3A & Q3B)',
        priority: 'HIGH',
        miniTool: 'kmap',
        videos: [
          { title: "K-Map Basics (Part 1)", channel: 'Neso Academy', lang: 'EN', id: 'FPrcIhqNPVo', speed: '1.5x' },
          { title: "4-Variable K-Map (Part 1)", channel: 'Neso Academy', lang: 'EN', id: 'k_gavfON5uA', speed: '1.5x' },
          { title: "K-Map using Maxterms / POS (Pt 1)", channel: 'Neso Academy', lang: 'EN', id: 'iBSMoDLhxB4', speed: '1.5x' },
          { title: 'NPTEL: K-Maps (BTLAP)', channel: 'NPTEL-NOC IITM', lang: 'EN', id: 'i7dBF366ESk', speed: '1.5x' }
        ],
        readings: [
          { label: 'KMAPS.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/KMAPS.pptx' },
          { label: 'LearnAbout-Electronics (BTLAP)', url: 'https://learnabout-electronics.org/Digital/dig24.php' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Gray-code order ALWAYS:</strong> <code>00, 01, 11, 10</code>! Never <code>00, 01, 10, 11</code>.</li>
            <li><strong>Groups:</strong> sizes <code>1, 2, 4, 8, 16</code> (powers of 2), rectangular only, <strong>wrap-around allowed</strong> (edges & 4 corners!).</li>
            <li><strong>SOP:</strong> group <strong>1s</strong>; variable <code>0→A'</code>, <code>1→A</code>. <strong>POS:</strong> group <strong>0s</strong>; variable <code>0→A</code>, <code>1→A'</code>!</li>
            <li>Use the <strong>Interactive 4-Var K-Map</strong> right below to plot minterms before solving!</li>
          </ul>`,
        questions: [
          {
            id: '2.5-q1', source: 'May 2025 · Q3A & Mod I Tut Q3', tag: 'PYQ', marks: 3, type: 'self',
            prompt: 'Simplify <code>Y(A,B,C,D) = Σm(3, 4, 5, 7, 9, 13, 14, 15)</code> into minimal <strong>SOP</strong> using a 4-variable K-Map.',
            hint: 'Check the 4 essential pairs: (4,5), (3,7), (9,13), (14,15). Does any quad cover an uncovered minterm? No!',
            solutionHtml: '<ul><li>Pair <code>(4,5)</code> = <code>A\'BC\'</code></li><li>Pair <code>(3,7)</code> = <code>A\'CD</code></li><li>Pair <code>(9,13)</code> = <code>AC\'D</code></li><li>Pair <code>(14,15)</code> = <code>ABC</code></li></ul><p><strong>Y = A\'BC\' + A\'CD + AC\'D + ABC</strong> (matches Tutorial Q3 word-for-word!).</p>'
          },
          {
            id: '2.5-q2', source: 'May 2025 · Q3B & Mod I Tut Q8', tag: 'PYQ', marks: 3, type: 'input',
            prompt: 'Plot <code>F(A,B,C,D) = ABCD + AB\'C\'D + AB\'C + AB</code> on a 4-var K-Map and enter the minimal SOP.',
            answers: ['AB+AC+AD', 'A(B+C+D)'],
            placeholder: 'e.g. AB + AC + AD',
            hint: 'Minterms are 9, 10, 11, 12, 13, 14, 15 (all have A=1!). Find three 4-cell quads.',
            solutionHtml: '<code>AB</code> (12,13,14,15) + <code>AC</code> (10,11,14,15) + <code>AD</code> (9,11,13,15) = <strong>AB + AC + AD</strong> (or <code>A(B+C+D)</code>).'
          },
          {
            id: '2.5-q3', source: 'Mod I Tutorial · Q4', tag: 'TUT', marks: 2, type: 'input',
            prompt: 'POS Optimization: Simplify <code>F(A,B,C,D) = ΠM(0, 2, 5, 7, 8, 10, 13, 15)</code> into minimal <strong>POS</strong> form.',
            answers: ["(B+D)(B'+D')", "(B'+D')(B+D)"],
            placeholder: "e.g. (B+D)(B'+D')",
            hint: 'Corner quad of 0s: (0,2,8,10) has B=0, D=0 → (B+D). Middle quad of 0s: (5,7,13,15) has B=1, D=1 → (B\'+D\')!',
            solutionHtml: 'Four corners <code>(0,2,8,10) → (B+D)</code> · Center quad <code>(5,7,13,15) → (B\'+D\')</code> → <strong>(B + D)(B\' + D\')</strong> (= <code>B ⊕ D</code>!).'
          },
          {
            id: '2.5-q4', source: 'Mod I Tutorial · Q56', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Simplify <code>F(W,X,Y,Z) = Σm(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14)</code> using a 4-var K-Map.',
            hint: 'Huge octet: (0,1,4,5,8,9,12,13) = Y\'! Then wrap-around quads for 2,6,14!',
            solutionHtml: '<ul><li>Octet <code>(0,1,4,5,8,9,12,13)</code> = <strong>Y\'</strong></li><li>Quad <code>(0,2,4,6)</code> = <strong>W\'Z\'</strong></li><li>Quad <code>(4,6,12,14)</code> = <strong>XZ\'</strong></li></ul><p>Minimal SOP: <strong>F = Y\' + W\'Z\' + XZ\'</strong></p>'
          }
        ]
      },
      {
        id: '2.6',
        title: "K-Maps with Don't Cares, PI/EPI & NAND/NOR Impl",
        est: '~25 min',
        yield: '4–8m (May 2026 Q5a!)',
        priority: 'HIGH',
        miniTool: 'kmap',
        videos: [
          { title: "K-Map and Implicants (PI/EPI)", channel: 'Neso Academy', lang: 'EN', id: 'J_t_7npo0CE', speed: '1.5x' },
          { title: "Don't Care in K-Map", channel: 'Neso Academy', lang: 'EN', id: '_F9nAb6m4U4', speed: '1.5x' },
          { title: "Don't Care Doubt Clarified", channel: 'Neso Academy', lang: 'EN', id: 'WUEmPO13iAI', speed: '1.5x' }
        ],
        readings: [
          { label: 'KMAPS.pptx', rel: '01_Module_1_Number_Systems_Boolean_KMaps/KMAPS.pptx' },
          { label: 'Lab 5 (K-Maps + Verilog)', rel: '04_Verilog_and_Labs/CSAE101-Lab5-Thursday.docx' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Don't-care (X / d):</strong> may be treated as <code>1</code> (SOP) or <code>0</code> (POS) <em>only if it enlarges a group</em>. Never make a group of <strong>only Xs</strong>!</li>
            <li><strong>Prime Implicant (PI):</strong> largest valid group of 1s (+Xs). <strong>Essential PI (EPI):</strong> a PI that covers at least one <code>1</code> covered by <em>no other</em> PI.</li>
            <li><strong>To implement minimal SOP in NAND-only:</strong> double-bar <code>F = ((t₁·t₂)')'</code> → 1st level NANDs for products, 2nd level single NAND combines them!</li>
          </ul>`,
        questions: [
          {
            id: '2.6-q1', source: 'May 2026 · 2025CSET154 Q5(a)', tag: 'PYQ', marks: 5, type: 'self',
            prompt: 'Minimize <code>F(A,B,C,D) = Σ(1, 3, 7, 11, 15) + d(0, 2, 5)</code> using a 4-var K-Map, then implement the reduced expression using <strong>NAND gates only</strong>.',
            hint: 'Plot 1s at 1,3,7,11,15 and Xs at 0,2,5. Look for the CD column quad (3,7,11,15) and another quad covering 1!',
            solutionHtml: '<ul><li>Quad <code>(3,7,11,15)</code> = <strong>CD</strong> (essential for 11, 15)</li><li>Quad <code>(1,3,5,7)</code> = <strong>A\'D</strong> (essential for 1 — OR quad <code>(0,1,2,3) = A\'B\'</code>!)</li><li>Minimal SOP: <strong>F = CD + A\'D</strong> (equally valid: <code>CD + A\'B\'</code>)</li><li><strong>NAND-only:</strong> <code>F = ((C·D)\' · (A\'·D)\')\'</code> — 1 inverter (NAND for A\'), 2 first-level NANDs, 1 output NAND (4 NANDs total!).</li></ul>'
          },
          {
            id: '2.6-q2', source: 'Mar 2025 Mid · B1', tag: 'PYQ', marks: 4, type: 'multi-input',
            prompt: 'Using a K-Map on <code>F(A,B,C,D) = Σ(1, 3, 5, 7, 9) + d(6, 12, 13)</code>, find the minimal SOP and both <strong>Essential Prime Implicants (EPIs)</strong>.',
            fields: [
              { label: 'Minimal SOP', answers: ["A'D+C'D", "C'D+A'D", "D(A'+C')"], placeholder: "e.g. A'D + C'D" },
              { label: 'EPIs (comma-sep)', answers: ["A'D,C'D", "C'D,A'D"], placeholder: "e.g. A'D, C'D" }
            ],
            hint: 'Check quad (1,3,5,7) and quad (1,5,9,13)! Both are essential (3 and 9 have only one home).',
            solutionHtml: '<ul><li>Quad <code>(1,3,5,7)</code> = <strong>A\'D</strong> (EPI — only covers <code>m3</code>)</li><li>Quad <code>(1,5,9,13)</code> = <strong>C\'D</strong> (EPI — only covers <code>m9</code>)</li><li>Minimal SOP: <strong>A\'D + C\'D</strong> (= <code>D(A\'+C\')</code>). Don\'t-care <code>13</code> unlocked the second quad!</li></ul>'
          },
          {
            id: '2.6-q3', source: 'Mod I Tutorial · Q51', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Simplify <code>F(A,B,C,D) = Σ(0,2,3,6,7) + d(8,10,11,15)</code> in <strong>both SOP and POS</strong> forms.',
            hint: 'SOP: look at wrap-around quad (0,2,8,10) and quad (2,3,6,7) or (3,7,11,15). POS: group the 0s!',
            solutionHtml: '<ul><li><strong>SOP:</strong> Quad <code>(0,2,8,10) = B\'D\'</code> + Quad <code>(2,3,6,7) = A\'C</code> → <strong>F = B\'D\' + A\'C</strong> (check: covers 0,2,3,6,7!)</li><li><strong>POS (group 0s at 1,4,5,9,12,13,14):</strong> Quad <code>(4,5,12,13) = B\'+C</code>? No, <code>0</code>s at <code>1,5,9,13</code> = <code>C+D\'</code> → <code>(C+D\')</code>! Quad <code>(4,5,12,13)</code> → <code>(B\'+C)</code>! Pair <code>(12,14)</code> → <code>(A\'+B\'+D)</code>. Check with SOP: <code>(C+D\')(B\'+C) = C+B\'D\'</code> — wait <code>m14=1110</code> IS 0, so include <code>(A\'+D)</code> via <code>(8..15)</code>? Yes: <code>(A\'+B\'+D)</code> covers 12,14 → <strong>F = (C + D\')(B\' + C)(A\' + B\' + D)</strong>.</li></ul>'
          },
          {
            id: '2.6-q4', source: 'Mod I Tutorial · Q52 & Q58', tag: 'TUT', marks: 4, type: 'self',
            prompt: 'Q52: Simplify <code>Σm(0,2,4,6,8,10,12,14)</code> & build in <strong>NOR-only</strong>. Q58: Simplify <code>Σm(0,1,2,5,8,9,10)</code> & build in <strong>NAND-only</strong>.',
            hint: 'Q52 is all even numbers (D=0)! Q58 has corner quad (0,2,8,10) = B\'D\'!',
            solutionHtml: '<ul><li><strong>Q52:</strong> Huge octet of all even minterms → <strong>F = D\'</strong> (literally <strong>1 NOR gate</strong> with D tied to both inputs!).</li><li><strong>Q58:</strong> <code>B\'D\'</code> (0,2,8,10) + <code>B\'C\'</code> (0,1,8,9) + <code>A\'C\'D</code> (1,5) = <strong>B\'D\' + B\'C\' + A\'C\'D</strong> → 2-level NAND-NAND!</li></ul>'
          },
          {
            id: '2.6-q5', source: 'Lab 5 · Q5', tag: 'LAB', marks: 3, type: 'input',
            prompt: 'A 4-input system <code>F(A,B,C,D) = 1</code> whenever the binary input (0–15) is a <strong>multiple of 3</strong>. List the minterms (comma-separated, include 0!).',
            answers: ['0,3,6,9,12,15', 'Σm(0,3,6,9,12,15)'],
            placeholder: 'e.g. 0,3,6,9,12,15',
            hint: 'Multiples of 3 from 0 to 15: 0, 3, 6, 9, 12, 15.',
            solutionHtml: '<strong>Σm(0, 3, 6, 9, 12, 15)</strong> → on a 4-var K-Map none are adjacent, so minimal SOP has all 6 minterms directly!'
          }
        ]
      }
    ]
  }
];
