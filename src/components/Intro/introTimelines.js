import { gsap } from 'gsap';

export const NEW_OPTION_IDS = ['4', '5', '6', '7', '8'];

export const SIGNATURE_STROKE_PATHS = [
  { d: 'M 308 12 L 155 188 L 22 356 L 340 278 L 656 205', dur: 0.44, ease: 'power1.inOut' },
  { d: 'M 250 228 L 326 192 L 348 295 L 308 380 L 182 448', dur: 0.34, ease: 'power2.inOut' },
  {
    d: 'M 340 152 L 380 280 L 392 150 L 426 285 L 448 205 L 478 278 L 418 52 L 548 272 L 582 254 L 475 300 L 401 315 L 310 375 L 182 448 L 415 345 L 460 338 L 720 232',
    dur: 0.62,
    ease: 'power1.inOut',
  },
  { d: 'M 418 52 L 454 285 L 488 512', dur: 0.28, ease: 'power3.out' },
];

export function buildNewOptionTimeline({
  tl,
  rootEl,
  optionId,
  handoffLogoEl,
  taglineEl,
  swarmStateRef,
  flyLogoToHeroHeadline,
}) {
  if (!rootEl) return;

  if (optionId === '4') {
    const blades = rootEl.querySelectorAll('.inv-iris-blade');
    const fStopLabel = rootEl.querySelector('.inv-fstop-val');

    gsap.set(handoffLogoEl, { opacity: 0, scale: 0.65, filter: 'blur(14px)' });
    gsap.set(taglineEl, { opacity: 0, y: 12 });

    tl.fromTo(
      '.inv-ring-outer, .inv-ring-mid, .inv-ring-inner',
      { opacity: 0, scale: 1.25 },
      { opacity: 1, scale: 1, stagger: 0.08, duration: 0.72, ease: 'power3.out' },
      0.05
    )
      .to('.inv-ring-outer', { rotation: 68, duration: 2.35, ease: 'power1.inOut' }, 0.05)
      .to('.inv-ring-mid', { rotation: -115, duration: 2.35, ease: 'power1.inOut' }, 0.05)
      .to('.inv-ring-inner', { rotation: 185, duration: 2.35, ease: 'power1.inOut' }, 0.05);

    blades.forEach((blade, idx) => {
      const baseAngle = idx * 36;
      tl.set(blade, { rotation: baseAngle }, 0)
        .to(blade, { rotation: baseAngle + 14, duration: 0.28, ease: 'power2.inOut' }, 0.45)
        .to(
          blade,
          {
            rotation: baseAngle + 62,
            scale: 1.48,
            opacity: 0,
            duration: 0.92,
            ease: 'power3.inOut',
          },
          0.95 + idx * 0.018
        );
    });

    const fObj = { f: 16 };
    tl.to(
      fObj,
      {
        f: 1.4,
        duration: 1.15,
        ease: 'power2.out',
        onUpdate: () => {
          if (fStopLabel) {
            fStopLabel.textContent = `F/${fObj.f.toFixed(1)} · 1/4000S`;
          }
        },
      },
      0.3
    );

    tl.to(
      handoffLogoEl,
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.85, ease: 'expo.out' },
      1.12
    ).to(taglineEl, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 1.42);

    const exitStart = 2.38;
    tl.to(
      [
        taglineEl,
        '.inv-ring-outer, .inv-ring-mid, .inv-ring-inner, .inv-iris-telemetry',
        '.ic-blueprint-grid',
      ],
      { opacity: 0, duration: 0.52, ease: 'power2.out' },
      exitStart
    );
    flyLogoToHeroHeadline(tl, exitStart + 0.04);
    return;
  }

  if (optionId === '5') {
    const paths = Array.from(rootEl.querySelectorAll('.inv-sig-path'));
    const nibEl = rootEl.querySelector('.inv-sig-nib');
    const lengths = paths.map((p) => p.getTotalLength());
    paths.forEach((p, idx) => {
      gsap.set(p, { strokeDasharray: lengths[idx] + 4, strokeDashoffset: lengths[idx] + 4 });
    });
    gsap.set(handoffLogoEl, { opacity: 0, y: 24, scale: 0.85 });
    gsap.set(taglineEl, { opacity: 0, y: 12 });

    tl.fromTo('.inv-ruler--x', { scaleX: 0 }, { scaleX: 1, duration: 0.62, ease: 'expo.out' }, 0.04)
      .fromTo('.inv-ruler--y', { scaleY: 0 }, { scaleY: 1, duration: 0.62, ease: 'expo.out' }, 0.08);

    let cursor = 0.22;
    if (nibEl) {
      tl.to(nibEl, { opacity: 1, duration: 0.1 }, cursor);
    }

    SIGNATURE_STROKE_PATHS.forEach((spec, idx) => {
      const pEl = paths[idx];
      const len = lengths[idx];
      if (!pEl) return;
      tl.to(
        pEl,
        {
          strokeDashoffset: 0,
          duration: spec.dur,
          ease: spec.ease,
          onUpdate() {
            if (!nibEl) return;
            const prog = this.progress();
            if (prog <= 0 || (prog >= 1 && idx < paths.length - 1)) return;
            const off = parseFloat(gsap.getProperty(pEl, 'strokeDashoffset')) || 0;
            const pt = pEl.getPointAtLength(Math.max(0, Math.min(len, len - off)));
            gsap.set(nibEl, { x: pt.x, y: pt.y });
          },
        },
        cursor
      );
      cursor += spec.dur;
    });

    if (nibEl) {
      tl.to(nibEl, { opacity: 0, scale: 0.3, duration: 0.18 }, cursor);
    }

    tl.fromTo(
      '.inv-sig-ripple',
      { scale: 0.2, opacity: 0.85 },
      { scale: 2.3, opacity: 0, duration: 0.78, ease: 'power2.out' },
      cursor - 0.05
    )
      .to(
        '.inv-sig-crown',
        { y: -155, scale: 0.44, opacity: 0.6, duration: 0.72, ease: 'power3.inOut' },
        cursor
      )
      .to(
        handoffLogoEl,
        { opacity: 1, y: 38, scale: 1, duration: 0.72, ease: 'expo.out' },
        cursor + 0.08
      )
      .to(taglineEl, { opacity: 1, y: 24, duration: 0.56, ease: 'power3.out' }, cursor + 0.26);

    const exitStart = cursor + 0.88;
    tl.to(
      [
        '.inv-sig-crown, .inv-ruler--x, .inv-ruler--y',
        taglineEl,
        '.ic-blueprint-grid',
      ],
      { opacity: 0, duration: 0.5, ease: 'power2.out' },
      exitStart
    );
    flyLogoToHeroHeadline(tl, exitStart + 0.04);
    return;
  }

  if (optionId === '6') {
    gsap.set(handoffLogoEl, { opacity: 0, clipPath: 'inset(50% 0% 50% 0%)' });
    gsap.set(taglineEl, { opacity: 0, y: 12 });

    tl.to(swarmStateRef.current, { collapse: 1, duration: 1.48, ease: 'power3.inOut' }, 0.05)
      .fromTo(
        '.inv-mercury-core',
        { scale: 0.2, opacity: 0 },
        { scale: 1.45, opacity: 1, duration: 0.55, ease: 'power2.in' },
        1.12
      )
      .fromTo(
        '.inv-mercury-laser',
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, opacity: 1, duration: 0.42, ease: 'expo.out' },
        1.5
      )
      .to('.inv-mercury-core', { scale: 2.8, opacity: 0, duration: 0.52, ease: 'power2.out' }, 1.66)
      .to('.inv-mercury-laser', { opacity: 0, duration: 0.42, ease: 'power2.out' }, 1.92)
      .to(swarmStateRef.current, { disperse: 1, duration: 0.95, ease: 'power2.out' }, 1.72)
      .to(
        handoffLogoEl,
        { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.72, ease: 'expo.out' },
        1.68
      )
      .to(taglineEl, { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out' }, 1.92);

    const exitStart = 2.58;
    tl.to(
      [
        taglineEl,
        '.inv-coord-badge, .inv-mercury-canvas',
        '.ic-blueprint-grid',
      ],
      { opacity: 0, duration: 0.48, ease: 'power2.out' },
      exitStart
    );
    flyLogoToHeroHeadline(tl, exitStart + 0.04);
    return;
  }

  if (optionId === '7') {
    const cols = rootEl.querySelectorAll('.inv-monolith-col');
    gsap.set(handoffLogoEl, { opacity: 0, scale: 0.72 });
    gsap.set(taglineEl, { opacity: 0, y: 12 });

    cols.forEach((col, idx) => {
      gsap.set(col, { yPercent: idx % 2 === 0 ? -100 : 100 });
      tl.to(col, { yPercent: 0, duration: 0.62, ease: 'power3.out' }, 0.04 + idx * 0.05);
    });

    const foldOrder = [2, 3, 1, 4, 0, 5];
    foldOrder.forEach((colIdx, step) => {
      const col = cols[colIdx];
      if (!col) return;
      const dir = colIdx < 3 ? -1 : 1;
      tl.to(
        col,
        {
          rotationY: dir * 82,
          xPercent: dir * 32,
          scale: 0.88,
          opacity: 0,
          duration: 0.96,
          ease: 'power3.inOut',
        },
        0.92 + step * 0.075
      );
    });

    tl.fromTo(
      '.inv-monolith-rays',
      { opacity: 0, scaleX: 0.45 },
      { opacity: 0.95, scaleX: 1.1, duration: 0.9, ease: 'power2.out' },
      0.95
    )
      .to(handoffLogoEl, { opacity: 1, scale: 1, duration: 0.86, ease: 'expo.out' }, 1.18)
      .to(taglineEl, { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out' }, 1.48);

    const exitStart = 2.42;
    tl.to(
      [
        '.inv-monolith-rays',
        taglineEl,
        '.ic-blueprint-grid',
      ],
      { opacity: 0, duration: 0.5, ease: 'power2.out' },
      exitStart
    );
    flyLogoToHeroHeadline(tl, exitStart + 0.05);
    return;
  }

  // Option 08 — Prism Horizon Shutter
  gsap.set(handoffLogoEl, { opacity: 0 });
  gsap.set('.inv-prism-solid', { clipPath: 'inset(0% 100% 0% 0%)' });
  gsap.set(taglineEl, { opacity: 0, y: 10 });

  tl.fromTo(
    '.inv-prism-filament',
    { scaleX: 0, opacity: 1 },
    { scaleX: 1, opacity: 1, duration: 0.52, ease: 'expo.out' },
    0.04
  )
    .to('.inv-shutter-panel--top', { yPercent: -100, duration: 0.92, ease: 'power3.inOut' }, 0.52)
    .to('.inv-shutter-panel--bot', { yPercent: 100, duration: 0.92, ease: 'power3.inOut' }, 0.52)
    .to('.inv-prism-filament', { opacity: 0, duration: 0.35 }, 0.82)
    .fromTo(
      '.inv-prism-aurora',
      { opacity: 0, scaleY: 0.1 },
      { opacity: 0.9, scaleY: 1, duration: 0.95, ease: 'power3.out' },
      0.56
    )
    .fromTo(
      '.inv-brackets-wrap',
      { opacity: 0, scale: 1.18 },
      { opacity: 1, scale: 1, duration: 0.78, ease: 'power3.out' },
      0.72
    )
    .to(handoffLogoEl, { opacity: 1, duration: 0.25 }, 0.88)
    .fromTo(
      '.inv-prism-scan-bar',
      { left: '0%', opacity: 0 },
      { left: '100%', opacity: 1, duration: 0.85, ease: 'power2.inOut' },
      0.94
    )
    .to('.inv-prism-scan-bar', { opacity: 0, duration: 0.2 }, 1.72)
    .to(
      '.inv-prism-solid',
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power2.inOut' },
      0.94
    )
    .to(taglineEl, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 1.52);

  const exitStart = 2.48;
  tl.to(
    [
      '.inv-prism-aurora, .inv-brackets-wrap',
      taglineEl,
      '.ic-blueprint-grid',
    ],
    { opacity: 0, duration: 0.52, ease: 'power2.out' },
    exitStart
  );
  flyLogoToHeroHeadline(tl, exitStart + 0.05);
}
