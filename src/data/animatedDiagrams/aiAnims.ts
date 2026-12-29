import {
  CanvasAnimFn,
  CanvasPalette,
  circ,
  dashLine,
  drawArrow,
  movingDot,
  pulse,
  rrect,
  text,
} from './palette';

export function buildAiAnims(getPalette: () => CanvasPalette): Record<string, CanvasAnimFn> {
  const band = (ctx: CanvasRenderingContext2D, W: number, y: number, label: string, color: string, C: CanvasPalette) => {
    rrect(ctx, W / 2 - 300, y, 600, 30, 8, C.gfill, color, 1.5);
    text(ctx, label, W / 2, y + 15, 11, color, 'center', 'bold');
  };

  return {
    ai_paradigm(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'THE PARADIGM SHIFT: CLASSIC PROGRAMMING vs DATA-DRIVEN AI', W / 2, 24, 13, C.head, 'center', 'bold');

      // Top box: Classical Deterministic
      rrect(ctx, 50, 50, 900, 125, 10, C.panel, C.stroke, 1.6);
      text(ctx, '1. TRADITIONAL PROGRAMMING (Rule-Based)', 240, 72, 12, C.head, 'center', 'bold');
      rrect(ctx, 80, 90, 170, 56, 8, C.paper, C.dark, 1.4);
      text(ctx, 'DATA (Inputs)', 165, 118, 11, C.dark, 'center', 'bold');
      text(ctx, '+', 272, 118, 16, C.dark, 'center', 'bold');
      rrect(ctx, 295, 90, 200, 56, 8, C.ofill, C.orange, 1.4);
      text(ctx, 'HAND-WRITTEN RULES', 395, 118, 10.5, C.orange, 'center', 'bold');
      drawArrow(ctx, 505, 118, 575, 118, C.dark, 2, 8);
      movingDot(ctx, 505, 118, 575, 118, t, C.orange, 4.5, 2.4);
      rrect(ctx, 585, 90, 170, 56, 8, C.paper, C.dark, 1.4);
      text(ctx, 'PROGRAM', 670, 118, 11, C.dark, 'center', 'bold');
      drawArrow(ctx, 765, 118, 805, 118, C.dark, 2, 8);
      rrect(ctx, 812, 90, 118, 56, 8, C.gfill, C.green, 1.4);
      text(ctx, 'OUTPUTS', 871, 118, 11, C.green, 'center', 'bold');

      // Bottom box: Machine Learning
      rrect(ctx, 50, 196, 900, 130, 10, C.gfill, C.green, 1.6);
      text(ctx, '2. EMPIRICAL DATA-DRIVEN AI (Machine Learning)', 270, 218, 12, C.green, 'center', 'bold');
      rrect(ctx, 80, 238, 170, 56, 8, C.paper, C.dark, 1.4);
      text(ctx, 'LARGE DATA', 165, 266, 11, C.dark, 'center', 'bold');
      text(ctx, '+', 272, 266, 16, C.dark, 'center', 'bold');
      rrect(ctx, 295, 238, 200, 56, 8, C.gfill, C.green, 1.4);
      text(ctx, 'KNOWN OUTPUTS / LABELS', 395, 266, 10.5, C.green, 'center', 'bold');
      drawArrow(ctx, 505, 266, 575, 266, C.green, 2, 8);
      movingDot(ctx, 505, 266, 575, 266, t + 0.6, C.green, 4.5, 2.4);
      rrect(ctx, 585, 238, 170, 56, 8, C.paper, C.green, 1.4);
      text(ctx, 'ML TRAINING', 670, 266, 11, C.green, 'center', 'bold');
      drawArrow(ctx, 765, 266, 805, 266, C.green, 2, 8);
      rrect(ctx, 812, 238, 118, 56, 8, C.ofill, C.orange, 1.5);
      text(ctx, 'LEARNED RULES', 871, 266, 10.5, C.orange, 'center', 'bold');

      band(ctx, W, 354, 'AI flips the equation: give Data + Answers -> the system learns the Rules automatically', C.green, C);
    },

    ai_triad(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'THE MODERN AI TRIAD & DIGITIZED SIGNALS', W / 2, 24, 13, C.head, 'center', 'bold');

      const nodes = [
        { x: 500, y: 100, title: 'MASSIVE DATA', sub: 'Pixels · Waveforms · Tokens', fill: C.panel, stroke: C.stroke },
        { x: 250, y: 270, title: 'HARDWARE COMPUTE', sub: 'GPUs / TPUs · Parallel Matrix Ops', fill: C.ofill, stroke: C.orange },
        { x: 750, y: 270, title: 'ALGORITHMS', sub: 'Deep Nets · Transformers · Optimization', fill: C.gfill, stroke: C.green },
      ];

      drawArrow(ctx, 440, 128, 300, 232, C.dark, 2, 7);
      drawArrow(ctx, 560, 128, 700, 232, C.dark, 2, 7);
      drawArrow(ctx, 370, 270, 630, 270, C.dark, 2, 7);
      movingDot(ctx, 440, 128, 300, 232, t, C.orange, 5, 2.5);
      movingDot(ctx, 560, 128, 700, 232, t + 0.8, C.green, 5, 2.5);
      movingDot(ctx, 370, 270, 630, 270, t + 1.6, C.head, 5, 2.5);

      for (const n of nodes) {
        rrect(ctx, n.x - 135, n.y - 36, 270, 72, 10, n.fill, n.stroke, 1.8);
        text(ctx, n.title, n.x, n.y - 10, 12, n.stroke, 'center', 'bold');
        text(ctx, n.sub, n.x, n.y + 14, 10, C.dark, 'center');
      }

      const r = 24 + 4 * pulse(t, 2);
      circ(ctx, 500, 215, r, C.pfill, C.red, 1.8);
      text(ctx, 'AI', 500, 215, 13, C.red, 'center', 'bold');

      band(ctx, W, 355, 'Pixels (images), Audio samples (sound), and Tokens (text) turn the physical world into numbers', C.head, C);
    },

    ai_ml_paradigms(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'LEARNING PARADIGMS & OVERFITTING vs GENERALIZATION', W / 2, 24, 13, C.head, 'center', 'bold');

      const cards = [
        { x: 50, title: 'SUPERVISED', body: 'Labeled pairs (X, y)', ex: 'Regression & Classification', col: C.stroke, fill: C.panel },
        { x: 365, title: 'UNSUPERVISED', body: 'No labels — find hidden groups', ex: 'Clustering (soil/load clusters)', col: C.green, fill: C.gfill },
        { x: 680, title: 'REINFORCEMENT', body: 'Agent acts -> Reward / Penalty', ex: 'Robotics & Traffic Control', col: C.orange, fill: C.ofill },
      ];
      cards.forEach((c, idx) => {
        const lift = 3 * pulse(t, 2.8, idx * 1.4);
        rrect(ctx, c.x, 54 - lift, 270, 122, 10, c.fill, c.col, 1.6);
        text(ctx, c.title, c.x + 135, 76 - lift, 12, c.col, 'center', 'bold');
        text(ctx, c.body, c.x + 135, 104 - lift, 10.5, C.dark, 'center');
        text(ctx, c.ex, c.x + 135, 130 - lift, 10, C.gray, 'center');
      });

      // Confusion tradeoff bar: False Alarm vs Missed Danger
      rrect(ctx, 50, 200, 900, 130, 10, C.paper, C.dark, 1.4);
      text(ctx, 'REAL-WORLD MISTAKE TRADEOFF + GENERALIZATION', 500, 222, 11.5, C.red, 'center', 'bold');
      rrect(ctx, 80, 242, 390, 68, 8, C.ofill, C.orange, 1.4);
      text(ctx, 'FALSE POSITIVE (False Alarm)', 275, 264, 11, C.orange, 'center', 'bold');
      text(ctx, 'Triggers maintenance when machine is healthy', 275, 286, 10, C.dark, 'center');
      rrect(ctx, 530, 242, 390, 68, 8, C.pfill, C.red, 1.4);
      text(ctx, 'FALSE NEGATIVE (Missed Danger)', 725, 264, 11, C.red, 'center', 'bold');
      text(ctx, 'Fails to flag a structural crack / brake fault', 725, 286, 10, C.dark, 'center');

      band(ctx, W, 355, 'Learning = generalizes to unseen test data; Memorizing (overfitting) fails outside lab samples', C.green, C);
    },

    ai_rtcf(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'GENERATIVE AI: NEXT-TOKEN LLM + RTCF PROMPT BLUEPRINT', W / 2, 24, 13, C.head, 'center', 'bold');

      // Token stream animation
      rrect(ctx, 50, 52, 900, 108, 10, C.panel, C.stroke, 1.5);
      text(ctx, 'AUTOREGRESSIVE NEXT-TOKEN PREDICTION (Context Window)', 500, 72, 11.5, C.head, 'center', 'bold');
      const tokens = ['Prompt', '->', 'Token 1', 'Token 2', 'Token 3', 'Next?'];
      const activeIdx = Math.floor((t * 1.4) % tokens.length);
      tokens.forEach((tk, i) => {
        const bx = 95 + i * 140;
        const on = i <= activeIdx;
        rrect(ctx, bx, 94, 116, 44, 7, on ? C.gfill : C.paper, on ? C.green : C.gray, on ? 1.8 : 1);
        text(ctx, tk, bx + 58, 116, 10.5, on ? C.green : C.gray, 'center', on ? 'bold' : 'normal');
      });

      // RTCF Pillars
      const rtcf = [
        ['R — ROLE', 'Act as a Civil/BEEE tutor', C.stroke, C.panel],
        ['T — TASK', 'Derive or compare cleanly', C.green, C.gfill],
        ['C — CONTEXT', 'Unit data, limits & constraints', C.orange, C.ofill],
        ['F — FORMAT', 'Table, steps, verify citations', C.red, C.pfill],
      ];
      rtcf.forEach((r, i) => {
        const x = 50 + i * 228;
        rrect(ctx, x, 184, 214, 132, 9, r[3], r[2], 1.6);
        text(ctx, r[0], x + 107, 212, 12, r[2], 'center', 'bold');
        text(ctx, r[1], x + 107, 252, 10, C.dark, 'center');
        text(ctx, 'Zero / One / Few-Shot', x + 107, 286, 9.5, C.gray, 'center');
      });

      band(ctx, W, 355, 'LLMs predict probable tokens, NOT verified truth — always fact-check formulas, stats, and references', C.red, C);
    },

    ai_dpi(ctx, t, W) {
      const C = getPalette();
      text(ctx, "INDIA'S AI LANDSCAPE & DIGITAL PUBLIC INFRASTRUCTURE (DPI)", W / 2, 24, 13, C.head, 'center', 'bold');

      const pillars = [
        ['PROJECT BHASHINI', '22+ Indian Languages', 'Speech-to-speech inclusion', C.stroke, C.panel],
        ['UPI FRAUD AI', 'Real-time anomaly risk', 'Flags mule/phishing txns', C.green, C.gfill],
        ['AGRISTACK AI', 'Satellite + Soil + Weather', 'Crop advisory & pest alert', C.orange, C.ofill],
        ['ABDM HEALTH', 'Structured clinical flow', 'Triage & rural diagnostics', C.red, C.pfill],
      ];
      pillars.forEach((p, i) => {
        const x = 50 + i * 228;
        const glow = pulse(t, 2.4, i * 0.9) > 0.6;
        rrect(ctx, x, 64, 214, 165, 10, p[4], p[3], glow ? 2.4 : 1.4);
        text(ctx, p[0], x + 107, 94, 11.5, p[3], 'center', 'bold');
        text(ctx, p[1], x + 107, 136, 10.5, C.dark, 'center', 'bold');
        text(ctx, p[2], x + 107, 166, 9.5, C.gray, 'center');
        text(ctx, 'IndiaAI Mission', x + 107, 204, 9.5, p[3], 'center', 'bold');
      });

      rrect(ctx, 50, 250, 900, 86, 10, C.paper, C.dark, 1.5);
      text(ctx, 'COMMON CASE TEMPLATE (Used across Manufacturing, Civil, Electrical, Chemical, Finance)', 500, 272, 11, C.head, 'center', 'bold');
      const flow = ['1. Problem', '2. Domain Data', '3. AI Task Type', '4. Measurable Benefit', '5. Engineering Risk'];
      flow.forEach((f, idx) => {
        const bx = 72 + idx * 176;
        rrect(ctx, bx, 290, 152, 32, 6, C.panel, C.stroke, 1.2);
        text(ctx, f, bx + 76, 306, 9.5, C.dark, 'center', 'bold');
        if (idx < 4) drawArrow(ctx, bx + 153, 306, bx + 174, 306, C.stroke, 1.6, 5);
      });
      movingDot(ctx, 72, 306, 910, 306, t, C.red, 4.5, 4);

      band(ctx, W, 355, 'Sovereign compute + multilingual access (Bhashini) scale AI safely across population-scale DPI', C.green, C);
    },

    ai_responsible(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'RESPONSIBLE AI (MODULE 5A & 5B): BIAS, DPDP ACT 2023/2025 & FUTURE', W / 2, 24, 13, C.head, 'center', 'bold');

      const boxes = [
        ['BIAS & FAIRNESS', 'Dialect/gender/region proxy check', 'Audit dataset & test subsets', C.orange, C.ofill],
        ['DEEPFAKE DEFENCE', 'Source -> Provenance -> Reverse search', 'Helpline 1930 / cybercrime.gov.in', C.red, C.pfill],
        ['DPDP ACT 2023 / 2025', 'Data Principal vs Data Fiduciary', 'Clear consent & purpose limit', C.stroke, C.panel],
        ['GREEN & FUTURE AI', 'Energy/water/e-waste footprint', 'Agentic · Physical · Edge · Twins', C.green, C.gfill],
      ];
      boxes.forEach((b, i) => {
        const x = 50 + (i % 2) * 460;
        const y = 54 + Math.floor(i / 2) * 140;
        rrect(ctx, x, y, 440, 122, 10, b[4], b[3], 1.6);
        text(ctx, b[0], x + 220, y + 26, 12, b[3], 'center', 'bold');
        text(ctx, b[1], x + 220, y + 60, 10.5, C.dark, 'center', 'bold');
        text(ctx, b[2], x + 220, y + 90, 10, C.gray, 'center');
      });

      dashLine(ctx, 495, 115, 505, 115, C.dark);
      circ(ctx, 500, 185, 22 + 3 * pulse(t, 2), C.paper, C.dark, 1.8);
      text(ctx, 'ETHICS', 500, 185, 9, C.dark, 'center', 'bold');

      band(ctx, W, 355, 'Safety-critical engineering keeps human-in-the-loop oversight, explicit privacy consent, and verified evidence', C.green, C);
    },

    // Classical AI Archive live diagrams (never lost!)
    ai_arch_peas(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'CLASSICAL AI ARCHIVE: AGENT–ENVIRONMENT LOOP & PEAS', W / 2, 24, 13, C.head, 'center', 'bold');
      rrect(ctx, 90, 80, 250, 130, 10, C.panel, C.stroke, 1.8);
      text(ctx, 'INTELLIGENT AGENT', 215, 115, 12, C.head, 'center', 'bold');
      text(ctx, 'Sensors -> Agent Program -> Actuators', 215, 148, 10, C.dark, 'center');
      rrect(ctx, 660, 80, 250, 130, 10, C.gfill, C.green, 1.8);
      text(ctx, 'TASK ENVIRONMENT', 785, 115, 12, C.green, 'center', 'bold');
      text(ctx, 'Observable · Deterministic · Dynamic', 785, 148, 10, C.dark, 'center');

      drawArrow(ctx, 660, 115, 340, 115, C.stroke, 2.2, 8);
      movingDot(ctx, 660, 115, 340, 115, t, C.head, 5, 2.5);
      text(ctx, 'Percepts (Sensors)', 500, 96, 10.5, C.head, 'center', 'bold');

      drawArrow(ctx, 340, 175, 660, 175, C.orange, 2.2, 8);
      movingDot(ctx, 340, 175, 660, 175, t + 1.2, C.orange, 5, 2.5);
      text(ctx, 'Actions (Actuators)', 500, 195, 10.5, C.orange, 'center', 'bold');

      rrect(ctx, 90, 242, 820, 84, 10, C.ofill, C.orange, 1.5);
      text(ctx, 'PEAS: P = Performance Measure | E = Environment | A = Actuators | S = Sensors', 500, 268, 11, C.orange, 'center', 'bold');
      text(ctx, 'Agent Ladder: Simple Reflex -> Model-Based -> Goal-Based -> Utility-Based -> Learning Agent', 500, 298, 10.5, C.dark, 'center');
      band(ctx, W, 355, 'Classical Archive preserved: every agent design starts by specifying PEAS and environment observability', C.green, C);
    },

    ai_arch_search(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'CLASSICAL AI ARCHIVE: BFS, DFS, A* (f = g + h) & ALPHA-BETA', W / 2, 24, 13, C.head, 'center', 'bold');
      const nodes: [number, number, string][] = [
        [500, 74, 'S (g=0, h=6)'],
        [280, 160, 'A (g=2, h=3)'],
        [720, 160, 'B (g=3, h=5)'],
        [170, 260, 'C (g=5, h=1)'],
        [390, 260, 'G (Goal!)'],
      ];
      drawArrow(ctx, 500, 96, 280, 138, C.green, 2, 6);
      drawArrow(ctx, 500, 96, 720, 138, C.gray, 1.5, 6);
      drawArrow(ctx, 280, 182, 170, 238, C.gray, 1.5, 6);
      drawArrow(ctx, 280, 182, 390, 238, C.green, 2.2, 6);
      movingDot(ctx, 500, 96, 280, 138, t, C.green, 5, 3);
      movingDot(ctx, 280, 182, 390, 238, t + 1.5, C.green, 5, 3);

      nodes.forEach(([x, y, lbl], idx) => {
        const hi = idx === 0 || idx === 1 || idx === 4;
        rrect(ctx, x - 75, y - 20, 150, 40, 8, hi ? C.gfill : C.panel, hi ? C.green : C.gray, 1.5);
        text(ctx, lbl, x, y, 10.5, hi ? C.green : C.dark, 'center', 'bold');
      });

      rrect(ctx, 540, 224, 410, 98, 9, C.pfill, C.red, 1.5);
      text(ctx, 'A* Optimality & Alpha-Beta Pruning', 745, 248, 11, C.red, 'center', 'bold');
      text(ctx, 'Admissible: h(n) <= h*(n) | Prune when alpha >= beta', 745, 276, 10, C.dark, 'center');
      text(ctx, 'BFS = FIFO queue (shortest path); DFS = LIFO stack', 745, 300, 9.5, C.gray, 'center');
      band(ctx, W, 355, 'A* expands lowest f(n) = g(n) + h(n) first while Minimax + Alpha-Beta skips dominated game branches', C.green, C);
    },

    ai_arch_logic_bayes(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'CLASSICAL AI ARCHIVE: RESOLUTION, CHAINING, BAYES & PERCEPTRON', W / 2, 24, 13, C.head, 'center', 'bold');
      rrect(ctx, 50, 56, 435, 260, 10, C.panel, C.stroke, 1.5);
      text(ctx, 'PROPOSITIONAL LOGIC & RESOLUTION', 267, 80, 11.5, C.head, 'center', 'bold');
      text(ctx, '1. Convert KB and !Goal to CNF', 267, 114, 10.5, C.dark, 'center');
      text(ctx, '2. Resolve (A v B) and (!A v C) -> (B v C)', 267, 146, 10.5, C.dark, 'center');
      text(ctx, '3. Derive Empty Clause [] => Proven!', 267, 178, 10.5, C.green, 'center', 'bold');
      text(ctx, 'Forward Chaining: Data -> Goal', 267, 224, 10, C.gray, 'center');
      text(ctx, 'Backward Chaining: Goal -> Sub-goals', 267, 250, 10, C.gray, 'center');

      rrect(ctx, 515, 56, 435, 260, 10, C.ofill, C.orange, 1.5);
      text(ctx, 'BAYES RULE & PERCEPTRON WEIGHTS', 732, 80, 11.5, C.orange, 'center', 'bold');
      text(ctx, 'P(H|E) = P(E|H) P(H) / P(E)', 732, 118, 11.5, C.dark, 'center', 'bold');
      text(ctx, 'Fuzzy Set: mu in [0, 1], AND=min, OR=max', 732, 152, 10, C.dark, 'center');
      text(ctx, 'Perceptron: y = step(sum w_i x_i + b)', 732, 198, 10.5, C.green, 'center', 'bold');
      text(ctx, 'Update: w <- w + eta (target - y) x', 732, 230, 10, C.dark, 'center');
      circ(ctx, 732, 276, 16 + 3 * pulse(t, 2), C.gfill, C.green, 1.6);
      text(ctx, 'Sum', 732, 276, 9.5, C.green, 'center', 'bold');

      band(ctx, W, 355, 'Logical inference guarantees deduction; Bayes updates belief under uncertainty; Perceptron learns weights', C.green, C);
    },
  };
}
