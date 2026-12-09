import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Hero.css';

const photoUrl = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=1200&q=80";

// --- Awwwards Custom Cursor with States ---
const CustomCursor = ({ cursorText, cursorVariant }) => {
  const cursorRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out'
      });
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useEffect(() => {
    if (cursorVariant === 'hover') {
      gsap.to(cursorRef.current, { scale: 3.5, backgroundColor: 'var(--accent)', mixBlendMode: 'normal', duration: 0.3 });
    } else if (cursorVariant === 'image') {
      gsap.to(cursorRef.current, { scale: 5, backgroundColor: '#000', mixBlendMode: 'normal', duration: 0.4, ease: 'expo.out' });
    } else {
      gsap.to(cursorRef.current, { scale: 1, backgroundColor: 'var(--accent)', mixBlendMode: 'difference', duration: 0.3 });
    }
  }, [cursorVariant]);

  return (
    <div ref={cursorRef} className={`custom-cursor ${cursorVariant}`}>
      <span ref={textRef} className="cursor-text">{cursorText}</span>
    </div>
  );
};

// --- Awwwards Magnetic Wrapper ---
const Magnetic = ({ children, amount = 0.3, onMouseEnter, onMouseLeave }) => {
  const ref = useRef(null);
  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * amount;
    const y = (clientY - (top + height / 2)) * amount;
    gsap.to(ref.current, { x, y, duration: 1, ease: 'power3.out' });
  };
  const handleMouseLeave = (e) => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1.2, 0.4)' });
    if (onMouseLeave) onMouseLeave(e);
  };
  return React.cloneElement(children, { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave, onMouseEnter });
};

export default function Hero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const preloaderRef = useRef(null);
  const counterRef = useRef(null);

  const [cursorState, setCursorState] = useState({ text: '', variant: 'default' });
  const [isLoaded, setIsLoaded] = useState(false);

  // Spotlight & 3D Parallax Tracker
  const handleMouseMove = (e) => {
    if (!containerRef.current || !isLoaded) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Set spotlight pixel coords
    containerRef.current.style.setProperty('--cursor-x', `${clientX}px`);
    containerRef.current.style.setProperty('--cursor-x', `${clientX}px`);
    containerRef.current.style.setProperty('--cursor-y', `${clientY}px`);

    // Normalized coords for 3D tilt
    const normX = (clientX / innerWidth) * 2 - 1;
    const normY = (clientY / innerHeight) * 2 - 1;

    // 3D Tilt on Image
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        rotateX: -normY * 12,
        rotateY: normX * 12,
        transformPerspective: 1000,
        ease: 'power3.out',
        duration: 1
      });
    }

    // Opposite subtle Parallax on Text
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: normX * -30,
        y: normY * -30,
        ease: 'power2.out',
        duration: 2
      });
    }
  };

  useEffect(() => {
    // 1. Preloader Sequence
    const preloaderTl = gsap.timeline({
      onComplete: () => {
        setIsLoaded(true);
        playMainAnimation();
      }
    });

    const fakeProgress = { val: 0 };
    preloaderTl.to(fakeProgress, {
      val: 100,
      duration: 2.5,
      ease: 'expo.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.innerText = Math.round(fakeProgress.val) + '%';
        }
      }
    })
    .to('.preloader-progress', { scaleX: 1, duration: 2.5, ease: 'expo.inOut' }, 0)
    .to(preloaderRef.current, { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, "+=0.2");

    // 2. Main Entrance Sequence (Plays after preloader)
    const playMainAnimation = () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      gsap.set('.word-line span', { y: '120%', rotateZ: 5 });
      gsap.set('.hero-image-clip', { clipPath: 'inset(100% 0 0 0)' });
      gsap.set('.marquee-track', { opacity: 0 });

      tl.to('.hero-image-clip', { clipPath: 'inset(0% 0 0 0)', duration: 1.8, ease: 'expo.inOut' })
        .to('.word-line span', { y: '0%', rotateZ: 0, duration: 1.5, stagger: 0.1 }, "-=1.2")
        .fromTo('.nav-reveal', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, "-=1")
        .to('.marquee-track', { opacity: 0.05, duration: 1 }, "-=1")
        .fromTo('.spin-badge', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.5)' }, "-=0.5");

      // Continuous Marquee
      gsap.to('.marquee-inner', {
        xPercent: -50,
        ease: 'none',
        duration: 25,
        repeat: -1
      });
    };
  }, []);

  return (
    <>
      {/* ── Preloader ── */}
      <div className="preloader-overlay" ref={preloaderRef}>
        <div className="preloader-content">
          <div className="preloader-brand">MGH.</div>
          <div className="preloader-counter" ref={counterRef}>0%</div>
        </div>
        <div className="preloader-bar-wrap">
          <div className="preloader-progress"></div>
        </div>
      </div>

      <section ref={containerRef} className="hero-editorial-v2" id="hero" onMouseMove={handleMouseMove}>
        <CustomCursor cursorText={cursorState.text} cursorVariant={cursorState.variant} />
        
        {/* Spotlight Grid Background */}
        <div className="hero-bg-grid-spotlight"></div>
        <div className="hero-noise-overlay"></div>

        {/* Marquee Background */}
        <div className="marquee-track">
          <div className="marquee-inner">
            <span>CREATIVE DEVELOPER • DESIGNER • INNOVATOR • </span>
            <span>CREATIVE DEVELOPER • DESIGNER • INNOVATOR • </span>
          </div>
        </div>

        {/* Navigation */}
        <header className="hero-header-v2">
          <div className="logo-box nav-reveal">
            <Magnetic onMouseEnter={() => setCursorState({text:'', variant:'hover'})} onMouseLeave={() => setCursorState({text:'', variant:'default'})}>
              <a href="#hero">MGH.</a>
            </Magnetic>
          </div>
          <nav className="nav-links-v2 nav-reveal">
            <Magnetic onMouseEnter={() => setCursorState({text:'', variant:'hover'})} onMouseLeave={() => setCursorState({text:'', variant:'default'})}><a href="#work">WORK</a></Magnetic>
            <Magnetic onMouseEnter={() => setCursorState({text:'', variant:'hover'})} onMouseLeave={() => setCursorState({text:'', variant:'default'})}><a href="#about">ABOUT</a></Magnetic>
            <Magnetic onMouseEnter={() => setCursorState({text:'', variant:'hover'})} onMouseLeave={() => setCursorState({text:'', variant:'default'})}><a href="#contact">CONTACT</a></Magnetic>
          </nav>
        </header>

        {/* Main Layout Grid */}
        <div className="hero-grid-v2">
          
          {/* Left Typography Area */}
          <div className="hero-title-area" ref={textRef}>
            <h1 className="massive-title">
              <div className="word-line-mask"><span className="word-line"><span>MUHAMMAD</span></span></div>
              <div className="word-line-mask"><span className="word-line indent-1"><span>GRATA</span></span></div>
              <div className="word-line-mask"><span className="word-line indent-2"><span>HERLI<span className="dot-accent">.</span></span></span></div>
            </h1>

            <div className="hero-bottom-text nav-reveal">
              <p className="editorial-desc">
                Designing the web with purpose, elegance, <br/>
                and a brutalist edge. Based in Indonesia.
              </p>
              <Magnetic amount={0.1} onMouseEnter={() => setCursorState({text:'', variant:'hover'})} onMouseLeave={() => setCursorState({text:'', variant:'default'})}>
                <a href="#work" className="btn-explore">
                  EXPLORE PORTFOLIO <span className="arrow">↗</span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Image Area */}
          <div className="hero-image-area">
            <div 
              className="hero-image-clip" 
              ref={imageRef}
              onMouseEnter={() => setCursorState({text:'DISCOVER', variant:'image'})} 
              onMouseLeave={() => setCursorState({text:'', variant:'default'})}
            >
              <img src={photoUrl} alt="Portrait" className="hero-portrait-v2" />
              
              {/* Spinning Text Badge */}
              <Magnetic amount={0.5}>
                <div className="spin-badge">
                  <svg viewBox="0 0 100 100" className="spin-svg">
                    <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                    <text>
                      <textPath href="#circlePath" startOffset="0%">
                        AVAILABLE FOR WORK • OPEN TO HIRE • 
                      </textPath>
                    </text>
                  </svg>
                  <div className="spin-center-dot"></div>
                </div>
              </Magnetic>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
