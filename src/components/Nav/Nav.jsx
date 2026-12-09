import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Nav.css';

const links = [
  { label: 'Profile', href: '#hero' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 2.8 }
    );
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav ref={navRef} className="nav">
      <a href="#hero" className="nav-logo" onClick={(e) => handleNav(e, '#hero')}>
        MGH<span className="nav-logo-dot">.</span>
      </a>
      <ul className="nav-links">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="nav-link" onClick={(e) => handleNav(e, href)}>
              <span className="nav-link-inner">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
