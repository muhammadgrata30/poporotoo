import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { techStackGroups } from '../../data/projects';
import './TechStack.css';

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const sectionRef = useRef(null);
  const trackARef = useRef(null);
  const trackBRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const skewSetter = gsap.quickSetter('.atelier-stack-chip', 'skewX', 'deg');
      const clamp = gsap.utils.clamp(-10, 10);

      gsap.set(trackBRef.current, { xPercent: -25 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
          onUpdate: (self) => {
            skewSetter(clamp(self.getVelocity() / -350));
          },
          onLeave: () => skewSetter(0),
          onLeaveBack: () => skewSetter(0),
        },
      });

      tl.to(trackARef.current, { xPercent: -22, ease: 'none' }, 0).to(
        trackBRef.current,
        { xPercent: 0, ease: 'none' },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderChips = (items) =>
    [...items, ...items, ...items, ...items].map((tech, idx) => (
      <div key={`${tech.name}-${idx}`} className="atelier-stack-chip">
        <img src={`https://cdn.simpleicons.org/${tech.slug}/EFEBE3`} alt={tech.name} />
        <span className="chip-name">{tech.name}</span>
        <span className="chip-role">{tech.role}</span>
      </div>
    ));

  return (
    <div ref={sectionRef} className="atelier-stack">
      <div className="stack-header">
        <div>
          <span className="stack-eyebrow">(03) TECHNICAL ARSENAL</span>
          <h2 className="stack-title">
            Tools for <em>Precision</em> &amp; Scale.
          </h2>
        </div>
        <p className="stack-desc">
          From motion-choreographed React &amp; Next.js interfaces to resilient Express, Laravel,
          and MySQL architectures.
        </p>
      </div>

      <div className="stack-tracks">
        <div className="stack-track-row">
          <div ref={trackARef} className="stack-track-inner">
            {renderChips(techStackGroups.primary)}
          </div>
        </div>
        <div className="stack-track-row">
          <div ref={trackBRef} className="stack-track-inner">
            {renderChips(techStackGroups.secondary)}
          </div>
        </div>
      </div>
    </div>
  );
}
