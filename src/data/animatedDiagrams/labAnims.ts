import {
  CanvasAnimFn,
  CanvasPalette,
  circ,
  dashLine,
  drawArrow,
  movingDot,
  pulse,
  rrect,
  sineWave,
  text,
} from './palette';

export function buildLabAnims(getPalette: () => CanvasPalette): Record<string, CanvasAnimFn> {
  const band = (ctx: CanvasRenderingContext2D, W: number, y: number, label: string, color: string, C: CanvasPalette) => {
    rrect(ctx, W / 2 - 300, y, 600, 30, 8, C.gfill, color, 1.5);
    text(ctx, label, W / 2, y + 15, 11, color, 'center', 'bold');
  };

  return {
    lab_beee_ohms_bench(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'BEEE LAB BENCH: AMMETER IN SERIES, VOLTMETER IN PARALLEL', W / 2, 24, 13, C.head, 'center', 'bold');

      ctx.strokeStyle = C.dark;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(130, 90, 380, 190);

      rrect(ctx, 90, 160, 80, 50, 8, C.ofill, C.orange, 1.6);
      text(ctx, 'DC Supply', 130, 185, 10, C.orange, 'center', 'bold');

      circ(ctx, 290, 90, 22, C.gfill, C.green, 2);
      text(ctx, 'A', 290, 90, 13, C.green, 'center', 'bold');
      text(ctx, 'Ammeter (Series)', 290, 56, 10, C.green, 'center', 'bold');

      rrect(ctx, 470, 150, 80, 70, 8, C.panel, C.stroke, 1.8);
      text(ctx, 'Load R', 510, 185, 11, C.head, 'center', 'bold');

      dashLine(ctx, 510, 120, 620, 120, C.red);
      dashLine(ctx, 510, 250, 620, 250, C.red);
      ctx.strokeStyle = C.red;
      ctx.beginPath();
      ctx.moveTo(620, 120);
      ctx.lineTo(620, 250);
      ctx.stroke();
      circ(ctx, 620, 185, 22, C.pfill, C.red, 2);
      text(ctx, 'V', 620, 185, 13, C.red, 'center', 'bold');
      text(ctx, 'Voltmeter (Parallel)', 620, 98, 10, C.red, 'center', 'bold');

      movingDot(ctx, 130, 90, 510, 90, t, C.orange, 5, 2.6);
      movingDot(ctx, 510, 280, 130, 280, t + 1.3, C.orange, 5, 2.6);

      // Live V-I plot
      rrect(ctx, 700, 80, 250, 210, 10, C.paper, C.dark, 1.5);
      text(ctx, 'V-I Plot (Slope = R)', 825, 102, 11, C.head, 'center', 'bold');
      drawArrow(ctx, 735, 258, 920, 258, C.gray, 1.5, 6);
      drawArrow(ctx, 735, 258, 735, 128, C.gray, 1.5, 6);
      ctx.strokeStyle = C.green;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(735, 258);
      ctx.lineTo(905, 145);
      ctx.stroke();
      const k = (t * 0.4) % 1;
      circ(ctx, 735 + 170 * k, 258 - 113 * k, 5, C.red, null);

      band(ctx, W, 355, 'Safety check: keep series ammeter low-R, parallel voltmeter high-R; zero power when measuring R', C.green, C);
    },

    lab_beee_rlc_cro(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'BEEE LAB BENCH: AC PHASE, TRANSFORMER & CRO MEASUREMENTS', W / 2, 24, 13, C.head, 'center', 'bold');
      rrect(ctx, 60, 60, 460, 260, 10, C.panel, C.stroke, 1.6);
      text(ctx, 'CRO Dual-Trace Phase Observation', 290, 84, 11.5, C.head, 'center', 'bold');
      sineWave(ctx, 90, 190, 56, 400, 2, C.stroke, 2.5, t * 2);
      sineWave(ctx, 90, 190, 40, 400, 2, C.red, 2.2, t * 2 - 0.8);
      text(ctx, 'Blue: V_supply   |   Red: I_load (lagging phi)', 290, 290, 10, C.dark, 'center', 'bold');

      rrect(ctx, 550, 60, 390, 260, 10, C.gfill, C.green, 1.6);
      text(ctx, 'Bench Readings & Checks', 745, 84, 11.5, C.green, 'center', 'bold');
      text(ctx, '• Transformer: V2/V1 = N2/N1 (OC & SC tests)', 745, 130, 10, C.dark, 'center');
      text(ctx, '• Resonance: f_r = 1 / (2 pi sqrt(LC))', 745, 165, 10, C.dark, 'center');
      text(ctx, '• PF Improvement: shunt C cuts reactive lag', 745, 200, 10, C.dark, 'center');
      text(ctx, '• Regulator 7805/Zener: flat DC ripple check', 745, 235, 10, C.dark, 'center');
      circ(ctx, 745, 282, 16 + 3 * pulse(t, 2), C.ofill, C.orange, 1.5);
      text(ctx, 'CRO', 745, 282, 9.5, C.orange, 'center', 'bold');

      band(ctx, W, 355, 'CRO Time/Div gives frequency & phase difference; Volts/Div gives peak-to-peak amplitude', C.green, C);
    },

    lab_phy_bench(ctx, t, W) {
      const C = getPalette();
      text(ctx, 'PHYSICS LAB BENCH: INTERFERENCE, SPECTROMETER & QUANTUM APPARATUS', W / 2, 24, 13, C.head, 'center', 'bold');
      rrect(ctx, 60, 60, 440, 260, 10, C.panel, C.stroke, 1.6);
      text(ctx, "Newton's Rings / Air Wedge Fringes", 280, 84, 11.5, C.head, 'center', 'bold');
      for (let r = 18; r <= 78; r += 15) {
        const dr = r + 2 * Math.sin(t * 2 + r);
        circ(ctx, 280, 195, dr, null, r % 30 === 3 ? C.red : C.stroke, 2);
      }
      text(ctx, 'Dark center (Stokes pi phase shift) · D_n^2 = 4n lambda R', 280, 298, 10, C.dark, 'center');

      rrect(ctx, 530, 60, 410, 260, 10, C.ofill, C.orange, 1.6);
      text(ctx, 'Apparatus & Viva Accuracy Rules', 735, 84, 11.5, C.orange, 'center', 'bold');
      text(ctx, '• Travelling Microscope LC = 0.001 cm', 735, 128, 10, C.dark, 'center');
      text(ctx, '• Grating: (a+b) sin theta = n lambda (Sodium 589 nm)', 735, 164, 10, C.dark, 'center');
      text(ctx, '• Optical Fibre NA = sin theta_max = sqrt(n1^2 - n2^2)', 735, 200, 10, C.dark, 'center');
      text(ctx, '• Four-Probe / Hall / Solar V-I: track temp & dark/light curve', 735, 236, 10, C.dark, 'center');
      drawArrow(ctx, 580, 282, 890, 282, C.green, 2, 7);
      movingDot(ctx, 580, 282, 890, 282, t, C.green, 4.5, 2.2);

      band(ctx, W, 355, 'Always record Main Scale + (Vernier Coincidence × Least Count) and apply zero-error correction', C.green, C);
    },
  };
}
