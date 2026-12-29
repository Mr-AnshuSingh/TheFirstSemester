import {
  CanvasAnimFn,
  CanvasPalette,
  circ,
  drawArrow,
  movingDot,
  pulse,
  rrect,
  text,
} from './palette';

export function buildUhvAnims(getPalette: () => CanvasPalette): Record<string, CanvasAnimFn> {
  const band = (ctx: CanvasRenderingContext2D, W: number, y: number, label: string, color: string, C: CanvasPalette) => {
    rrect(ctx, W / 2 - 300, y, 600, 30, 8, C.gfill, color, 1.5);
    text(ctx, label, W / 2, y + 15, 11, color, 'center', 'bold');
  };

  return {
    uhv_self_exploration(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'VALUE EDUCATION PROCESS: SELF-EXPLORATION (PROPOSAL -> VERIFY)', W / 2, 24, 13, C.head, 'center', 'bold');
      rrect(ctx, 70, 82, 240, 105, 10, C.panel, C.stroke, 1.6);
      text(ctx, '1. PROPOSAL', 190, 112, 12, C.head, 'center', 'bold');
      text(ctx, 'Verify on your own right —', 190, 140, 10, C.dark, 'center');
      text(ctx, 'do not assume blindly', 190, 158, 10, C.dark, 'center');

      drawArrow(ctx, 315, 135, 375, 135, C.dark, 2, 8);
      movingDot(ctx, 315, 135, 375, 135, t, C.head, 4.5, 2.5);

      rrect(ctx, 380, 68, 240, 132, 10, C.gfill, C.green, 1.8);
      text(ctx, '2. NATURAL ACCEPTANCE', 500, 96, 11.5, C.green, 'center', 'bold');
      text(ctx, 'Innate & invariant across', 500, 124, 10, C.dark, 'center');
      text(ctx, 'time, place & person', 500, 144, 10, C.dark, 'center');
      text(ctx, '(Sahaj Swikriti)', 500, 170, 10, C.green, 'center', 'bold');

      drawArrow(ctx, 625, 135, 685, 135, C.green, 2, 8);
      movingDot(ctx, 625, 135, 685, 135, t + 1.0, C.green, 4.5, 2.5);

      rrect(ctx, 690, 82, 240, 105, 10, C.ofill, C.orange, 1.6);
      text(ctx, '3. EXPERIENTIAL VALIDATION', 810, 112, 11, C.orange, 'center', 'bold');
      text(ctx, 'Live in Behaviour -> Mutual Happiness', 810, 140, 9.5, C.dark, 'center');
      text(ctx, 'Work with Nature -> Mutual Prosperity', 810, 160, 9.5, C.dark, 'center');

      rrect(ctx, 140, 232, 720, 92, 10, C.paper, C.dark, 1.5);
      text(ctx, 'SUKHA (Happiness of Self) vs SUVIDHA (Physical Facilities of Body)', 500, 258, 11.5, C.red, 'center', 'bold');
      text(ctx, 'Physical facilities are necessary & bounded for the Body; Happiness (trust, respect) is continuous in the Self.', 500, 288, 10, C.dark, 'center');
      band(ctx, W, 355, 'Priority order: Right Understanding > Relationship > Physical Facility (Animal vs Human consciousness)', C.green, C);
    },

    uhv_self_body(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'CO-EXISTENCE OF SELF ("I") AND BODY (THE HUMAN BEING)', W / 2, 24, 13, C.head, 'center', 'bold');

      rrect(ctx, 70, 64, 380, 246, 10, C.panel, C.stroke, 1.8);
      text(ctx, 'SELF ("I") — CONSCIOUS', 260, 92, 12, C.head, 'center', 'bold');
      text(ctx, '• Needs: Happiness, Respect, Trust', 260, 132, 10.5, C.dark, 'center');
      text(ctx, '• In Time: Continuous (not temporary)', 260, 162, 10.5, C.dark, 'center');
      text(ctx, '• Quantity: Qualitative (not kg/litres)', 260, 192, 10.5, C.dark, 'center');
      text(ctx, '• Fulfilled by: Right Understanding & Feeling', 260, 224, 10.5, C.green, 'center', 'bold');
      text(ctx, 'Activities: Desiring, Thinking, Selecting', 260, 266, 10, C.gray, 'center');

      rrect(ctx, 550, 64, 380, 246, 10, C.ofill, C.orange, 1.8);
      text(ctx, 'BODY — MATERIAL', 740, 92, 12, C.orange, 'center', 'bold');
      text(ctx, '• Needs: Food, Clothes, Shelter (Physico-chemical)', 740, 132, 10.5, C.dark, 'center');
      text(ctx, '• In Time: Temporary / Periodic', 740, 162, 10.5, C.dark, 'center');
      text(ctx, '• Quantity: Quantitative & Limited', 740, 192, 10.5, C.dark, 'center');
      text(ctx, '• Fulfilled by: Proper Physical Facility', 740, 224, 10.5, C.orange, 'center', 'bold');
      text(ctx, 'Sanyam (Self-regulation) -> Swasthya (Health)', 740, 266, 10, C.gray, 'center');

      drawArrow(ctx, 455, 160, 545, 160, C.dark, 1.8, 7);
      drawArrow(ctx, 545, 200, 455, 200, C.dark, 1.8, 7);
      movingDot(ctx, 455, 160, 545, 160, t, C.head, 4.5, 2);
      movingDot(ctx, 545, 200, 455, 200, t + 1, C.orange, 4.5, 2);

      band(ctx, W, 355, 'Self is the Seer, Doer, and Enjoyer; Body is an instrument cared for through Sanyam', C.green, C);
    },

    uhv_trust_respect(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'TRUST (INTENTION vs COMPETENCE) & RESPECT (RIGHT EVALUATION)', W / 2, 24, 13, C.head, 'center', 'bold');

      rrect(ctx, 60, 62, 420, 252, 10, C.gfill, C.green, 1.7);
      text(ctx, 'FOUNDATIONAL VALUE: TRUST (Vishwas)', 270, 90, 12, C.green, 'center', 'bold');
      text(ctx, '1. INTENTION (Natural Acceptance):', 270, 130, 10.5, C.dark, 'center', 'bold');
      text(ctx, 'Everyone wants happiness & mutual well-being', 270, 152, 10, C.dark, 'center');
      text(ctx, '2. COMPETENCE (Current Skill/Habit):', 270, 190, 10.5, C.dark, 'center', 'bold');
      text(ctx, 'Ability to execute without slips', 270, 212, 10, C.dark, 'center');
      rrect(ctx, 88, 240, 364, 52, 7, C.pfill, C.red, 1.3);
      text(ctx, 'Trap: Judging SELF by Intention, OTHERS by Competence!', 270, 266, 9.8, C.red, 'center', 'bold');

      rrect(ctx, 520, 62, 420, 252, 10, C.panel, C.stroke, 1.7);
      text(ctx, 'RESPECT (Samman) = RIGHT EVALUATION', 730, 90, 12, C.head, 'center', 'bold');
      const errs = ['Over-Evaluation (flattery / ego)', 'Under-Evaluation (insult / humiliation)', 'Otherwise-Evaluation (treating human as object)'];
      errs.forEach((e, idx) => {
        const pulseOn = Math.floor(t % 3) === idx;
        rrect(ctx, 548, 118 + idx * 46, 364, 34, 6, pulseOn ? C.ofill : C.paper, pulseOn ? C.orange : C.gray, 1.2);
        text(ctx, e, 730, 135 + idx * 46, 9.8, C.dark, 'center');
      });
      text(ctx, 'No Differentiation by Body, Wealth, Beliefs, or Post', 730, 276, 10, C.green, 'center', 'bold');

      band(ctx, W, 355, '9 Values in Relationship: Trust, Respect, Affection, Care, Guidance, Reverence, Glory, Gratitude, Love', C.green, C);
    },

    uhv_nature_four_orders(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'HARMONY AT 4 LEVELS & FOUR ORDERS IN NATURE', W / 2, 24, 13, C.head, 'center', 'bold');

      const orders = [
        ['1. MATERIAL ORDER', 'Soil, Air, Water, Metals', 'Composition & Decomposition', C.gray, C.panel],
        ['2. PRANIC (PLANT)', 'Trees, Herbs, Bio-cells', 'Nurturing / Worsening + Growth', C.green, C.gfill],
        ['3. ANIMAL ORDER', 'Body + I (Will to live)', 'Cruelty / Non-cruelty', C.orange, C.ofill],
        ['4. HUMAN (KNOWLEDGE)', 'Body + I (Right Understanding)', 'Perseverance, Bravery, Generosity', C.head, C.pfill],
      ];
      orders.forEach((o, i) => {
        const x = 50 + i * 228;
        const ring = 2 * pulse(t, 3, i * 0.8);
        rrect(ctx, x, 64 - ring, 214, 175, 10, o[4], o[3], 1.6);
        text(ctx, o[0], x + 107, 94 - ring, 11, o[3], 'center', 'bold');
        text(ctx, o[1], x + 107, 134 - ring, 10, C.dark, 'center');
        text(ctx, 'Innate Nature (Svabhava):', x + 107, 170 - ring, 9.5, C.gray, 'center');
        text(ctx, o[2], x + 107, 192 - ring, 9.5, o[3], 'center', 'bold');
      });

      rrect(ctx, 50, 260, 900, 74, 10, C.gfill, C.green, 1.5);
      text(ctx, 'RECYLABILITY & SELF-REGULATION IN NATURE + ETHICAL ENGINEERING DESIGN', 500, 282, 11, C.green, 'center', 'bold');
      text(ctx, 'Human Order learns Right Understanding -> chooses eco-friendly, cyclic, holistic technologies instead of exploitation.', 500, 308, 10, C.dark, 'center');
      band(ctx, W, 355, 'Existence is Co-existence (Units submerged in Space): Individual -> Family -> Society -> Nature/Existence', C.green, C);
    },
  };
}
