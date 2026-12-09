import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Loader.css';

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    // Count up 0 → 100
    tl.to(countRef.current, {
      innerText: 100,
      duration: 1.8,
      ease: 'power2.inOut',
      snap: { innerText: 1 },
      onUpdate() {
        countRef.current.textContent = Math.round(
          gsap.getProperty(countRef.current, 'innerText')
        );
      },
    });

    // Progress bar
    tl.to(barRef.current, { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, '<');

    // Text reveal
    tl.fromTo(textRef.current,
      { opacity: 0, yPercent: 30 },
      { opacity: 1, yPercent: 0, duration: 0.6, ease: 'power2.out' },
      '-=1.2'
    );

    tl.to({}, { duration: 0.3 }); // brief pause before exit
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="loader">
      <div className="loader-inner">
        <span ref={textRef} className="loader-name">GRATA</span>
        <div className="loader-bottom">
          <div className="loader-bar-track">
            <div ref={barRef} className="loader-bar" />
          </div>
          <span ref={countRef} className="loader-count">0</span>
        </div>
      </div>
    </div>
  );
}
