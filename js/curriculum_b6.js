window.DD_BLOCKS_6 = [
  {
    id: 'b6',
    num: 6,
    title: 'Full PYQ Mock Drills, 2-Page Cheat Sheet & Blind Quiz',
    short: 'Mocks & Final Review',
    co: 'All CO1–CO5',
    marks: 40,
    priority: 'EXAM DAY CLINCHER',
    est: '~2.0 hrs',
    schedule: 'Tue Morning (9:30–11:15 AM)',
    steps: [
      {
        id: '6.1',
        title: 'Full Mock 1: May 2026 End-Term (2025CSET154)',
        est: '~45 min',
        yield: 'EXACT 2026 pattern (40m!)',
        priority: 'HIGH',
        launchView: 'mock',
        launchParam: 'may2026',
        videos: [
          { title: 'Dr. Prity Rani — Digital Design Channel', channel: 'Gate Rankers (free playlist)', lang: 'EN/Hinglish', url: 'https://www.youtube.com/channel/UCaRnVZILi0q_N6WoJgN9rDw', speed: '1.5x' }
        ],
        readings: [
          { label: '2025CSET154 Digital Design.pdf', rel: '05_94SGPA_PYQs_and_Tutorials/PYQs/2025CSET154 Digital Design.pdf' }
        ],
        conceptHtml: '<p>Exact same format as your Dec 22 exam: <strong>Sec A (attempt 6 of 8 × 2m = 12m)</strong>, <strong>Sec B (2 × 6m = 12m)</strong>, <strong>Sec C (2 × 8m = 16m)</strong>. Open the <strong>Mock Exam</strong> tab to run it with a live 2-hour timer and score yourself!</p>',
        questions: [
          {
            id: '6.1-q1', source: 'Mock 1 Checklist', tag: 'MOCK', marks: 40, type: 'self',
            prompt: 'Attempt the <strong>May 2026 (2025CSET154)</strong> paper under timed conditions in the <strong>Mock Exam</strong> tab, check every solution, and mark this step done when you score <strong>≥ 28/40</strong>!',
            hint: 'Click the "Mock Exam" tab in the top bar (or the button right above) to open the timed paper.',
            solutionHtml: 'Nice! Target in Section A: pick the 6 easiest guaranteed 2-mark questions (Q1a conversions, Q1b 1\'s/2\'s, Q1c canonical SOP, Q1d race-around, Q1e De Morgan, Q1h Verilog XOR = effortless <strong>12/12</strong>!).'
          }
        ]
      },
      {
        id: '6.2',
        title: 'Full Mock 2: May 2025 (CSET105) + Cheat Sheet PDF',
        est: '~45 min',
        yield: 'Bonus speed + PDF sheet',
        priority: 'HIGH',
        launchView: 'cheatsheet',
        videos: [
          { title: 'Number Systems Playlist (Review)', channel: 'Neso Academy', lang: 'EN', id: 'crSGS1uBSNQ', speed: '1.5x' }
        ],
        readings: [
          { label: 'CSET105 END TERM 2025.pdf', rel: '05_94SGPA_PYQs_and_Tutorials/PYQs/CSET105 END TERM 2025.pdf' },
          { label: 'CSET105 MID TERM 2025.pdf', rel: '05_94SGPA_PYQs_and_Tutorials/PYQs/CSET105 MID TERM 2025.pdf' }
        ],
        conceptHtml: '<p>Hit the <strong>Cheat Sheet</strong> tab and click <strong>Print / Save PDF</strong> to keep the 2-page ultra-condensed sheet ready for Tue morning revision, then speed-run May 2025!</p>',
        questions: [
          {
            id: '6.2-q1', source: 'Mock 2 & Cheat Sheet Checklist', tag: 'MOCK', marks: 10, type: 'self',
            prompt: 'Review all tables on the <strong>2-Page Cheat Sheet</strong> (FF excitation tables, universal gate counts, Ring vs Johnson, Verilog template) and check off May 2025 Q1A, Q3A/B, Q6B, Q8B, Q9!',
            hint: 'Notice how May 2025 Q3A, Q1B, Q6A, and Q8B repeat directly across tutorials & May 2026.',
            solutionHtml: 'Once you can write the <strong>4 FF excitation tables</strong> and the <strong>12-line Verilog testbench</strong> from memory, you walk into P-LH-102 - 34 practically unstoppable!'
          }
        ]
      },
      {
        id: '6.3',
        title: 'Final Blind Drill ("Quiz Me Blind") & Exam Day Check',
        est: '~20 min',
        yield: 'Final confidence lock',
        priority: 'HIGH',
        launchView: 'blind',
        videos: [
          { title: 'Neso Digital Electronics Playlist', channel: 'Neso Academy', lang: 'EN', url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm', speed: '1.5x' }
        ],
        readings: [
          { label: 'BTLAP_2026_Digital_Design_Final.pdf', rel: '00_Syllabus_and_BTLAP/BTLAP_2026_Digital_Design_Final.pdf' }
        ],
        conceptHtml: `
          <ul>
            <li><strong>Exam Hall Checklist (Tue Dec 22, 12:00 PM · P-LH-102 - 34):</strong></li>
            <li>Be seated by <strong>11:45 AM</strong> (no entry after 12:00 PM). Leave at <strong>11:25 AM</strong>!</li>
            <li>Carry: <strong>Admit Card + University ID + blue/black ball pen</strong> (NO phones, smartwatches, programmable calculators).</li>
            <li>Paper strategy: lock <strong>12/12 in Sec A</strong> first (~20 min), then Sec B (~35 min), then Sec C (~50 min), 15 min buffer to check carry/sign/Gray-code labels!</li>
          </ul>`,
        questions: [
          {
            id: '6.3-q1', source: 'Final Readiness Check', tag: 'BLIND', marks: 5, type: 'self',
            prompt: 'Open the <strong>Quiz Blind</strong> tab and clear at least <strong>10 random flashcards</strong> with 0 peeking! Come back here and claim your final checkmark! 🏆',
            hint: 'Use the "Missed Only" filter to kill any weak spots right before walking into the hall.',
            solutionHtml: '<strong>You\'re exam ready!</strong> Sleep well, trust the reps you put in, check <code>00 01 11 10</code> on every K-Map, and draw labeled time ticks on every waveform. Go crush 2026CSAE101!'
          }
        ]
      }
    ]
  }
];
