export const STORY_OPTIONS_META = [
  { id: '1', code: '01', name: 'X-RAY LENS', tag: 'Dual-Layer Inverted Reveal' },
  { id: '2', code: '02', name: 'CINEMA REEL', tag: 'Pinned Horizontal Monograph' },
  { id: '3', code: '03', name: 'LIQUID MERCURY', tag: 'SVG Ripple & Counter-Scroll' },
  { id: '4', code: '04', name: 'SCULPTED CURTAIN', tag: 'Liquid-Fill Type & Film-Cut Hover' },
  { id: '5', code: '05', name: 'APERTURE BLINDS', tag: 'Pinned Cinema Shutter & Inversion' },
];

/* Option 01 — Dual-layer X-Ray Manifesto (Surface vs Inverted Truth) */
export const XRAY_SURFACE_LINES = [
  'SAYA TIDAK SEKADAR',
  'MENULIS KODE WEB.',
  'SAYA MEMAHAT RASA,',
  'GERAK, DAN KEHENINGAN.',
];

export const XRAY_TRUTH_LINES = [
  'MUHAMMAD GRATA HERLI.',
  'CREATIVE TECHNOLOGIST.',
  'SOMETIME YOU WIN,',
  'SOMETIMES YOU LEARN.',
];

export const XRAY_ESSAY = {
  lead: 'Berbasis di Jakarta Selatan, saya membangun antarmuka digital di persimpangan rekayasa front-end modern dan seni editorial — tempat setiap scroll terasa seperti menyentuh benda nyata.',
  aside: 'Arahkan kursor ke kanvas untuk menyingkap lapisan di balik layar.',
};

/* Option 02 — Horizontal Cinema Monograph */
export const MONOGRAPH_OBSESSION_LIST = [
  {
    id: 'perspective',
    index: '01',
    word: 'PERSPECTIVE',
    subtitle: 'SMK Wikrama · Visual Storytelling',
    insight:
      'Berawal dari rasa penasaran pas sekolah di SMK Wikrama, gue terbiasa ngelihat tampilan web bukan cuma soal elemen yang disusun rapi, tapi cara buat bercerita. Buat gue, desain yang ngena itu selalu dimulai dari sudut pandang yang jujur dan nyambung sama orang yang makai.',
  },
  {
    id: 'presence',
    index: '02',
    word: 'PRESENCE',
    subtitle: 'Contrast · Space · Craft',
    insight:
      'Gue percaya karya digital yang kelihatan mahal itu nggak perlu berisik buat narik perhatian. Lewat kontras yang pas, ruang kosong yang lega, sama detail yang niat, gue ngeracik tampilan yang kalem tapi tetep punya karakter kuat pas dilihat.',
  },
  {
    id: 'rhythm',
    index: '03',
    word: 'RHYTHM',
    subtitle: 'Natural Flow · Interaction',
    insight:
      'Tiap interaksi di layar itu punya flow-nya sendiri. Dari cara halaman kebuka sampai perpindahan antarbagian, semuanya gue atur biar kerasa ngalir natural, asik diikutin, dan nggak bikin mata cepet capek.',
  },
  {
    id: 'signature',
    index: '04',
    word: 'SIGNATURE',
    subtitle: 'PT. Daffascript Naga Asia · Graportico',
    insight:
      'Pengalaman ngasah standar kerja pas magang di PT. Daffascript Naga Asia sampai ngebangun studio Graportico bikin gue anti sama templat pasaran. Tiap proyek selalu gue mulai dari nol biar hasilnya bener-bener ngewakilin identitas asli pemiliknya.',
  },
];

/* Option 03 — Liquid Mercury Counter-Scroll Bands */
export const MERCURY_BANDS = [
  {
    id: 'b1',
    left: 'MUHAMMAD GRATA',
    right: 'CREATIVE TECHNOLOGIST',
    note: 'Berangkat dari obsesi terhadap detail tipografi, fisika scroll, dan arsitektur web presisi di Jakarta Selatan.',
  },
  {
    id: 'b2',
    left: 'ENGINEERED MOTION',
    right: 'LIVING INTERFACES',
    note: 'Menyatukan React, Next.js, Vue, GSAP, Lenis, dan Three.js menjadi satu kesatuan pengalaman yang utuh.',
  },
  {
    id: 'b3',
    left: 'ZERO TEMPLATES',
    right: 'WIN OR LEARN',
    note: 'Sometime you win, sometimes you learn — setiap iterasi adalah jalan untuk melampaui standar konvensional.',
  },
];

/* Option 04 — Sculpted Curtain Inline Film-Cut Keywords */
export const FILMCUT_SEGMENTS = [
  { type: 'text', value: 'Saya ' },
  {
    type: 'keyword',
    id: 'grata',
    value: 'Muhammad Grata Herli',
    reveal: 'Jakarta Selatan · Creative Technologist',
    caption: 'Membangun situs web yang memadukan presisi rekayasa dengan rasa editorial kelas galeri.',
  },
  { type: 'text', value: ', membangun antarmuka web modern yang memadukan ' },
  {
    type: 'keyword',
    id: 'engineering',
    value: 'arsitektur front-end',
    reveal: 'React · Next.js · Vue · TypeScript · MySQL',
    caption: 'Fondasi kode bersih, cepat, dan terstruktur tanpa mengorbankan kebebasan artistik.',
  },
  { type: 'text', value: ' dengan ' },
  {
    type: 'keyword',
    id: 'motion',
    value: 'koreografi gerak & 3D',
    reveal: 'GSAP · ScrollTrigger · Lenis · Three.js',
    caption: 'Ritme scroll dengan inersia alami, transisi tirai halus, dan pencahayaan liquid chrome.',
  },
  { type: 'text', value: '. Bagi saya, setiap proyek adalah kanvas untuk ' },
  {
    type: 'keyword',
    id: 'mantra',
    value: 'menang atau belajar',
    reveal: 'Sometime you win, sometimes you learn.',
    caption: 'Menolak hasil generik; terus bereksperimen hingga setiap piksel punya alasan kuat untuk hadir.',
  },
  { type: 'text', value: ' — menciptakan karya digital yang benar-benar terasa satu-satunya.' },
];

/* Option 05 — Pinned Cinema Aperture Scenes */
export const APERTURE_SCENES = [
  {
    id: 's1',
    num: '01',
    eyebrow: 'IDENTITY · JAKARTA SELATAN',
    headline: 'THE MIND BEHIND THE CHROME.',
    copy: 'Saya Muhammad Grata Herli — Creative Technologist yang memperlakukan browser layaknya ruang pameran arsitektur. Bukan sekadar halaman informasi, melainkan perjalanan visual yang meninggalkan jejak.',
    stripLabel: 'ORIGIN & IDENTITY',
    stripDetail: 'MUHAMMAD GRATA HERLI — JAKARTA, ID',
  },
  {
    id: 's2',
    num: '02',
    eyebrow: 'DISCIPLINE · ENGINEERING & MOTION',
    headline: 'PRECISION MEETS WEIGHTLESS MOTION.',
    copy: 'Menggabungkan ketajaman React, Next.js, Vue, dan MySQL bersama koreografi GSAP ScrollTrigger, Lenis inertia, dan real-time 3D WebGL agar setiap interaksi terasa hidup dan responsif.',
    stripLabel: 'CRAFT & EXECUTION',
    stripDetail: 'REACT · NEXT.JS · VUE · GSAP · THREE.JS',
  },
  {
    id: 's3',
    num: '03',
    eyebrow: 'ETHOS · ONE OF ONE',
    headline: 'SOMETIME YOU WIN, SOMETIMES YOU LEARN.',
    copy: 'Saya percaya karya terbaik lahir ketika kita berani meninggalkan pola generik. Menang memberi keyakinan, belajar memberi kedalaman — keduanya menempa standar karya yang tak pernah biasa.',
    stripLabel: 'PHILOSOPHY & STANDARD',
    stripDetail: 'ZERO TEMPLATES · RELENTLESS ITERATION',
  },
];
