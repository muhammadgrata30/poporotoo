export function TechBrandLogo({ id, className = '', size = 28 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  };

  switch (id) {
    case 'html5':
      return (
        <svg {...common}>
          <path d="M5.5 3.5H26.5L24.6 25.4L16 28.5L7.4 25.4L5.5 3.5Z" fill="#E34F26" />
          <path d="M16 5.5V26.4L22.9 23.9L24.5 5.5H16Z" fill="#EF652A" />
          <path
            d="M16 14.3H11.5L11.2 10.8H16V7.5H7.6L8.5 17.6H16V14.3ZM16 22.8L12.1 21.7L11.8 18.8H8.6L9.1 24.3L16 26.3V22.8Z"
            fill="#EBEBEB"
          />
          <path
            d="M16 14.3V17.6H20L19.6 21.7L16 22.8V26.3L22.8 24.3L23.7 14.3H16ZM16 7.5V10.8H24L24.3 7.5H16Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg {...common}>
          <path d="M5.5 3.5H26.5L24.6 25.4L16 28.5L7.4 25.4L5.5 3.5Z" fill="#1572B6" />
          <path d="M16 5.5V26.4L22.9 23.9L24.5 5.5H16Z" fill="#33A9DC" />
          <path
            d="M16 14.3H8.3L8.6 17.6H16V14.3ZM16 7.5H7.6L7.9 10.8H16V7.5ZM16 22.8L12.1 21.7L11.8 18.8H8.6L9.1 24.3L16 26.3V22.8Z"
            fill="#EBEBEB"
          />
          <path
            d="M20.4 17.6L19.9 21.7L16 22.8V26.3L22.8 24.3L24 10.8H24.3L24.6 7.5H16V10.8H20.8L20.5 14.3H16V17.6H20.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="26" height="26" rx="2.5" fill="#F7DF1E" />
          <path
            d="M17.5 23.6C18.2 24.7 19 25.5 20.6 25.5C21.9 25.5 22.8 24.8 22.8 23.9C22.8 22.8 21.9 22.4 20.4 21.7L19.6 21.4C17.2 20.4 15.6 19.1 15.6 16.5C15.6 14.1 17.4 12.2 20.3 12.2C22.4 12.2 23.9 12.9 24.9 14.8L22.4 16.4C21.9 15.4 21.3 15 20.3 15C19.3 15 18.7 15.6 18.7 16.4C18.7 17.4 19.3 17.8 20.8 18.4L21.6 18.8C24.4 20 26 21.2 26 23.9C26 26.8 23.7 28.4 20.6 28.4C17.6 28.4 15.7 27 14.8 25.2L17.5 23.6ZM10.4 23.9C10.9 24.8 11.4 25.5 12.5 25.5C13.6 25.5 14.3 25.1 14.3 23.3V12.4H17.5V23.4C17.5 26.7 15.6 28.2 12.7 28.2C10.1 28.2 8.6 26.8 7.8 25.2L10.4 23.9Z"
            fill="#111111"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12.2" ry="4.7" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.7"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.7"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" fill="#0B0B0A" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
          <path d="M11.2 21.5V10.5H12.9L21.9 23.1L20.5 24.2L12.7 13.3V21.5H11.2Z" fill="#FFFFFF" />
          <rect x="19.3" y="10.5" width="1.6" height="8.5" fill="#FFFFFF" />
        </svg>
      );

    case 'vuejs':
      return (
        <svg {...common}>
          <path d="M3 5.5H8.2L16 19L23.8 5.5H29L16 28L3 5.5Z" fill="#41B883" />
          <path d="M8.2 5.5H13L16 10.7L19 5.5H23.8L16 19L8.2 5.5Z" fill="#35495E" />
        </svg>
      );

    case 'gsap':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="13" fill="#0E1B07" stroke="#88CE02" strokeWidth="1.5" />
          <path
            d="M21.2 13.3C19.8 11.4 17.2 10.6 14.8 11.2C11.9 11.9 10.1 14.5 10.3 17.5C10.5 20.6 13.1 22.7 16.4 22.5C19.3 22.3 21.6 20.2 22 17.1H16.2V14.8H24.4C24.5 20.1 21.4 24.8 16.2 25.1C11.4 25.4 7.5 22 7.5 17C7.5 11.9 11.5 8.2 16.5 8.4C19.5 8.5 21.9 9.7 23.4 11.7L21.2 13.3Z"
            fill="#88CE02"
          />
        </svg>
      );

    case 'threejs':
      return (
        <svg {...common}>
          <path
            d="M5 6.5L27 12.6L10.8 28L5 6.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 9.6L19.1 20.1L8 17.3L16 9.6Z"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="15.6" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg {...common}>
          <path
            d="M16 7.5C11.7 7.5 9.1 9.6 8 13.8C9.6 11.7 11.5 10.9 13.7 11.4C14.9 11.7 15.8 12.6 16.8 13.6C18.4 15.2 20.3 17 24.4 17C28.7 17 31.3 14.9 32.4 10.7C30.8 12.8 28.9 13.6 26.7 13.1C25.5 12.8 24.6 11.9 23.6 10.9C22 9.3 20.1 7.5 16 7.5ZM7.6 17C3.3 17 0.7 19.1 -0.4 23.3C1.2 21.2 3.1 20.4 5.3 20.9C6.5 21.2 7.4 22.1 8.4 23.1C10 24.7 11.9 26.5 16 26.5C20.3 26.5 22.9 24.4 24 20.2C22.4 22.3 20.5 23.1 18.3 22.6C17.1 22.3 16.2 21.4 15.2 20.4C13.6 18.8 11.7 17 7.6 17Z"
            transform="scale(0.84) translate(2.5 2.5)"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'express':
      return (
        <svg {...common}>
          <rect
            x="3"
            y="6"
            width="26"
            height="20"
            rx="3"
            fill="#141413"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="monospace"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.5"
          >
            EX
          </text>
        </svg>
      );

    case 'laravel':
      return (
        <svg {...common}>
          <path
            d="M4.5 8.5L10.5 5L16.5 8.5V16.2L21.5 13.2L27.5 16.7V23.2L16.5 29.2L4.5 22.3V8.5Z"
            stroke="#FF2D20"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 8.5L10.5 12L16.5 8.5M10.5 12V25.7M16.5 16.2L21.5 19.2L27.5 16.7M21.5 19.2V26.4"
            stroke="#FF2D20"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="16" cy="8.5" rx="10" ry="3.8" stroke="#4FA3D1" strokeWidth="1.6" />
          <path
            d="M6 8.5V23.5C6 25.6 10.5 27.3 16 27.3C21.5 27.3 26 25.6 26 23.5V8.5"
            stroke="#4FA3D1"
            strokeWidth="1.6"
          />
          <path
            d="M6 15.8C6 17.9 10.5 19.6 16 19.6C21.5 19.6 26 17.9 26 15.8"
            stroke="#E48E00"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="26" height="26" rx="2.5" fill="#3178C6" />
          <path
            d="M8.5 15.2H15.8V17.4H13.4V25.5H10.9V17.4H8.5V15.2ZM19.8 15C21.6 15 22.8 15.6 23.7 16.9L21.8 18.2C21.3 17.4 20.6 17 19.7 17C18.8 17 18.2 17.4 18.2 18.1C18.2 18.8 18.8 19.1 20.2 19.7L21 20C23.1 20.9 24.2 21.8 24.2 23.7C24.2 25.8 22.4 27 19.8 27C17.6 27 16.1 26.1 15.3 24.7L17.3 23.4C17.8 24.3 18.6 24.8 19.8 24.8C20.9 24.8 21.6 24.3 21.6 23.6C21.6 22.8 21 22.5 19.5 21.9L18.7 21.5C16.8 20.7 15.7 19.7 15.7 18C15.7 16.1 17.4 15 19.8 15Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nuxt':
      return (
        <svg {...common}>
          <path
            d="M4.2 24.5L13.2 8.2L22.2 24.5H4.2Z"
            stroke="#00DC82"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M14.2 24.5L20.5 13.2L27.6 24.5H14.2Z"
            stroke="#00C16A"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...common}>
          <path
            d="M16 3.5L26.8 9.8V22.2L16 28.5L5.2 22.2V9.8L16 3.5Z"
            fill="#122010"
            stroke="#5FA04E"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#83CD29"
            fontFamily="monospace"
            fontSize="9.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      );

    case 'php':
      return (
        <svg {...common}>
          <ellipse cx="16" cy="16" rx="13" ry="8.4" fill="#1D2136" stroke="#8892BF" strokeWidth="1.5" />
          <text
            x="16"
            y="19.4"
            textAnchor="middle"
            fill="#E2E6FF"
            fontFamily="monospace"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.4"
          >
            php
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg {...common}>
          <path
            d="M15.8 5.2C11.2 5.2 11.5 7.2 11.5 7.2V9.8H16V10.7H9.3C9.3 10.7 6 10.3 6 15.2C6 20.1 8.8 19.9 8.8 19.9H10.6V17.4C10.6 17.4 10.5 14.6 13.4 14.6H18.1C18.1 14.6 20.8 14.6 20.8 12V7.8C20.8 7.8 21.2 5.2 15.8 5.2ZM13.2 6.8C13.7 6.8 14.1 7.2 14.1 7.7C14.1 8.2 13.7 8.6 13.2 8.6C12.7 8.6 12.3 8.2 12.3 7.7C12.3 7.2 12.7 6.8 13.2 6.8Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 26.8C20.8 26.8 20.5 24.8 20.5 24.8V22.2H16V21.3H22.7C22.7 21.3 26 21.7 26 16.8C26 11.9 23.2 12.1 23.2 12.1H21.4V14.6C21.4 14.6 21.5 17.4 18.6 17.4H13.9C13.9 17.4 11.2 17.4 11.2 20V24.2C11.2 24.2 10.8 26.8 16.2 26.8ZM18.8 25.2C18.3 25.2 17.9 24.8 17.9 24.3C17.9 23.8 18.3 23.4 18.8 23.4C19.3 23.4 19.7 23.8 19.7 24.3C19.7 24.8 19.3 25.2 18.8 25.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...common}>
          <path
            d="M16 5.2C10.8 5.2 7.2 8.6 7.2 13.6C7.2 17.5 9.3 20.2 11.8 21.3V25.8L15.4 23.6H16.4C21.4 23.6 24.8 19.8 24.8 14C24.8 8.7 21.2 5.2 16 5.2Z"
            fill="#17283D"
            stroke="#5A8EC9"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="13.2" cy="13.2" r="1.4" fill="#FFFFFF" />
          <path d="M18.6 12.2C20.4 13.4 20.8 16.6 19.2 18.6" stroke="#8AB8EB" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg {...common}>
          <rect
            x="16"
            y="3.5"
            width="17.7"
            height="17.7"
            rx="2.2"
            transform="rotate(45 16 3.5)"
            fill="#F05032"
          />
          <path d="M13 10.5L19.2 16.7M15.8 13.3V20.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15.8" cy="13.2" r="1.8" fill="#FFFFFF" />
          <circle cx="15.8" cy="20.4" r="1.8" fill="#FFFFFF" />
          <circle cx="19.6" cy="17" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case 'figma':
      return (
        <svg {...common}>
          <path d="M12.5 5H16V12H12.5C10.6 12 9 10.4 9 8.5C9 6.6 10.6 5 12.5 5Z" fill="#F24E1E" />
          <path d="M16 5H19.5C21.4 5 23 6.6 23 8.5C23 10.4 21.4 12 19.5 12H16V5Z" fill="#FF7262" />
          <path d="M12.5 12H16V19H12.5C10.6 19 9 17.4 9 15.5C9 13.6 10.6 12 12.5 12Z" fill="#A259FF" />
          <circle cx="19.5" cy="15.5" r="3.5" fill="#1ABCFE" />
          <path d="M12.5 19H16V22.5C16 24.4 14.4 26 12.5 26C10.6 26 9 24.4 9 22.5C9 20.6 10.6 19 12.5 19Z" fill="#0ACF83" />
        </svg>
      );

    default:
      return null;
  }
}
