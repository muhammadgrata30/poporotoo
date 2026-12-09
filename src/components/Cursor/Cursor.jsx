import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Cursor.css';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.45, ease: 'power2.out' });
    };

    const onEnterLink = () => {
      gsap.to(ring, { scale: 2.2, borderColor: 'var(--accent)', duration: 0.3, ease: 'power2.out' });
      gsap.to(dot, { scale: 0, duration: 0.3 });
    };

    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(0,0,0,0.5)', duration: 0.3, ease: 'power2.out' });
      gsap.to(dot, { scale: 1, duration: 0.3 });
    };

    const onEnterBtn = () => {
      gsap.to(ring, { scale: 3, backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', opacity: 0.1, duration: 0.3 });
    };

    const onLeaveBtn = () => {
      gsap.to(ring, { scale: 1, backgroundColor: 'transparent', borderColor: 'rgba(0,0,0,0.5)', opacity: 1, duration: 0.3 });
    };

    window.addEventListener('mousemove', onMove);

    // Delegate events
    document.querySelectorAll('a, [data-cursor-link]').forEach(el => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    document.querySelectorAll('button, [data-cursor-btn]').forEach(el => {
      el.addEventListener('mouseenter', onEnterBtn);
      el.addEventListener('mouseleave', onLeaveBtn);
    });

    // Re-attach after DOM mutations
    const observer = new MutationObserver(() => {
      document.querySelectorAll('a:not([data-cursor-attached]), [data-cursor-link]:not([data-cursor-attached])').forEach(el => {
        el.dataset.cursorAttached = true;
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
      document.querySelectorAll('button:not([data-cursor-attached]), [data-cursor-btn]:not([data-cursor-attached])').forEach(el => {
        el.dataset.cursorAttached = true;
        el.addEventListener('mouseenter', onEnterBtn);
        el.addEventListener('mouseleave', onLeaveBtn);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
