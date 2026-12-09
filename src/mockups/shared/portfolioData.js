import { useEffect, useState } from 'react';
import { projects } from '../../data/projects';

export { projects };

export const PERSONA = {
  name: 'Muhammad Grata Herli',
  firstName: 'Muhammad',
  middleName: 'Grata',
  lastName: 'Herli',
  initials: 'MGH',
  role: 'UI/UX Designer & Frontend Developer',
  roleShort: 'Creative Technologist',
  location: 'Jakarta, Indonesia',
  coords: 'LAT 06.20 S // LON 106.84 E',
  timezone: 'WIB (GMT+7)',
  email: 'Muhammadgrata30@gmail.com',
  year: '2026',
  availability: 'AVAILABLE FOR FREELANCE',
  tagline: 'Designing the web with purpose, elegance, and soul.',
  bio: 'I am Muhammad Grata Herli — a UI/UX Designer and Frontend Developer orchestrating extraordinary digital experiences. I believe true mastery lies in the tension between brutalist structural honesty and timeless elegance. Every interface I build is a deliberate pursuit of depth, emotion, and enduring legacy.',
  manifesto:
    'True mastery does not demand volume. Between structural restraint and kinetic precision, we sculpt digital architectures that honor the human spirit.',
};

export const TECH_STACK = [
  { name: 'REACT', category: 'FRONTEND', level: 'CORE', slug: 'react' },
  { name: 'JAVASCRIPT', category: 'LANGUAGE', level: 'CORE', slug: 'javascript' },
  { name: 'HTML5', category: 'MARKUP', level: 'CORE', slug: 'html5' },
  { name: 'CSS / TAILWIND', category: 'STYLING', level: 'CORE', slug: 'tailwindcss' },
  { name: 'NEXT.JS', category: 'FRAMEWORK', level: 'PROD', slug: 'nextdotjs' },
  { name: 'VUE.JS', category: 'FRAMEWORK', level: 'PROD', slug: 'vuedotjs' },
  { name: 'EXPRESS.JS', category: 'BACKEND', level: 'API', slug: 'express' },
  { name: 'LARAVEL', category: 'BACKEND', level: 'API', slug: 'laravel' },
  { name: 'MYSQL', category: 'DATABASE', level: 'DATA', slug: 'mysql' },
];

export const SOCIALS = [
  { label: 'GITHUB', handle: '@muhammadgrata30', href: 'https://github.com/muhammadgrata30' },
  { label: 'INSTAGRAM', handle: '@muhammadgrataa', href: 'https://instagram.com/muhammadgrataa' },
  { label: 'TIKTOK', handle: '@gratasiiee', href: 'https://tiktok.com/@gratasiiee' },
];

export const MOCKUP_OPTIONS = [
  {
    id: '1',
    code: '01',
    group: 'CULTURAL',
    name: 'Jepang — Karesansui & Sumi-e',
    ref: 'Tokyo Brutalist Concrete & Tategaki',
    palette: ['#DCDAD3', '#0C0C0C', '#C92A1D'],
  },
  {
    id: '2',
    code: '02',
    group: 'CULTURAL',
    name: 'Korea — Seoul Celadon & Hanok',
    ref: 'Obangsaek & Hangul Modular Split',
    palette: ['#DDE5DF', '#111513', '#D1382B'],
  },
  {
    id: '3',
    code: '03',
    group: 'CULTURAL',
    name: 'Indonesia — Wayang Blencong',
    ref: 'Nusantara Kawung & Shadow Stage',
    palette: ['#12100E', '#D8A348', '#16263E'],
  },
  {
    id: '4',
    code: '04',
    group: 'CULTURAL',
    name: 'Amerika — NY Broadsheet & NASA',
    ref: 'Kinetic Newspaper & Flight Telemetry',
    palette: ['#F2EFE9', '#0E0E0E', '#DF291D'],
  },
  {
    id: '5',
    code: '05',
    group: 'CULTURAL',
    name: 'Turki — Ottoman Girih & Bosphorus',
    ref: '10-Fold Star Tessellation & Copper',
    palette: ['#091826', '#CC6B3A', '#EFE8DC'],
  },
  {
    id: '6',
    code: '06',
    group: 'WORLD',
    name: 'Laut — Abyssal Bathymetry',
    ref: '3D Ocean Trench & Bioluminescent Sonar',
    palette: ['#020812', '#00F5D4', '#0A1A2F'],
  },
  {
    id: '7',
    code: '07',
    group: 'WORLD',
    name: 'Hutan — Mycelium Herbarium',
    ref: 'Procedural Root Network & Specimens',
    palette: ['#09140E', '#B8DE6F', '#EAE5D8'],
  },
  {
    id: '8',
    code: '08',
    group: 'WORLD',
    name: 'Kota — Megalopolis Transit',
    ref: '3D Brutalist Skyline & Metro Map',
    palette: ['#0D0E12', '#FF9F0A', '#00C2FF'],
  },
  {
    id: '9',
    code: '09',
    group: 'WORLD',
    name: 'Otomotif — Carbon Aero Telemetry',
    ref: 'Wind-Tunnel Streamlines & Pit HUD',
    palette: ['#0A0B0D', '#E10600', '#FFD100'],
  },
  {
    id: '10',
    code: '10',
    group: 'ANTI-GRID',
    name: 'Anti-Mainstream — Spatial Desk',
    ref: 'Non-Linear Draggable OS & Physics',
    palette: ['#F1EFEA', '#0B0B0B', '#FF3B00'],
  },
];

export const CEO_OPTIONS = [
  {
    id: '1',
    code: '01',
    name: 'Stone & Slate Grav (Pinned Scrub)',
    ref: 'Beige #EBE9E1 + Slate #203C3D · Clash + Cormorant',
    palette: ['#EBE9E1', '#203C3D', '#111110'],
  },
  {
    id: '2',
    code: '02',
    name: 'Linen & Terracotta (Sticky Dossier)',
    ref: 'Linen #F4EFE6 + Rust #9C4A35 · Bodoni + Bricolage',
    palette: ['#F4EFE6', '#E7DFD1', '#9C4A35'],
  },
  {
    id: '3',
    code: '03',
    name: 'Sage & Travertine (Horizontal Pin)',
    ref: 'Travertine #EFECE4 + Sage #3B5249 · Playfair',
    palette: ['#EFECE4', '#D9DDD4', '#3B5249'],
  },
  {
    id: '4',
    code: '04',
    name: 'Sand & Umber (Interactive Chapters)',
    ref: 'Sand #EAE3D5 + Umber #3D312A · Shippori Mincho',
    palette: ['#EAE3D5', '#3D312A', '#B67B5B'],
  },
  {
    id: '5',
    code: '05',
    name: 'Alabaster Atelier (3D Tilt & Curtain)',
    ref: 'Alabaster #F2EFE9 + Forest #1E352F · Bodoni + DM Mono',
    palette: ['#F2EFE9', '#DDD7CC', '#1E352F'],
  },
];

export const FONT_OPTIONS = [
  {
    id: '1',
    code: '01',
    name: 'Swiss Precision (Switzer + Boska)',
    ref: 'Switzer + Boska + IBM Plex Mono',
    palette: ['#EBE7DF', '#243B36', '#161513'],
  },
  {
    id: '2',
    code: '02',
    name: 'Architectural Brutalist (Cabinet + Instrument)',
    ref: 'Cabinet Grotesk + Instrument Serif + General Sans',
    palette: ['#EBE7DF', '#8C4A32', '#161513'],
  },
  {
    id: '3',
    code: '03',
    name: 'Museum Monograph (Fraunces + Switzer)',
    ref: 'Fraunces Optical Serif + Switzer + Courier Prime',
    palette: ['#EBE7DF', '#8C4A32', '#243B36'],
  },
  {
    id: '4',
    code: '04',
    name: 'Neo-Industrial (Chillax + Antonio)',
    ref: 'Chillax + Antonio Condensed + IBM Plex Mono',
    palette: ['#EBE7DF', '#181715', '#8C4A32'],
  },
  {
    id: '5',
    code: '05',
    name: 'Avant-Garde Sculptural (Gambetta + Supreme)',
    ref: 'Gambetta + Supreme + Spline Sans Mono',
    palette: ['#EBE7DF', '#243B36', '#8C4A32'],
  },
];

export function useJakartaTime() {
  const [timeStr, setTimeStr] = useState('00:00:00 WIB');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setTimeStr(`${fmt.format(now)} WIB`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.lenis) {
    window.lenis.scrollTo(el, { offset: 0, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
