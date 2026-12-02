import React from 'react';
import { motion } from 'framer-motion';

export const UmShieldEmblem: React.FC<{ size?: number }> = ({ size = 38 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M32 6C24 10 15 11.5 11 12.5C11 31 16.5 47 32 58C47.5 47 53 31 53 12.5C49 11.5 40 10 32 6Z"
      fill="#1E3A8A"
      stroke="#1E3A8A"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M32 11C25.5 14 18.5 15.2 15.5 16C15.5 31 20 43.5 32 52.5C44 43.5 48.5 31 48.5 16C45.5 15.2 38.5 14 32 11Z"
      fill="#2563EB"
    />
    <path
      d="M32 19L35.3 26.8L43.8 27.5L37.3 33.1L39.3 41.4L32 36.9L24.7 41.4L26.7 33.1L20.2 27.5L28.7 26.8L32 19Z"
      fill="#FACC15"
      stroke="#1E3A8A"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const StarSlot: React.FC<{ filled: boolean; active?: boolean }> = ({
  filled,
  active = false,
}) => (
  <motion.svg
    width="32"
    height="32"
    viewBox="0 0 40 40"
    fill="none"
    animate={
      filled
        ? { scale: [1, 1.32, 1], rotate: [0, -10, 8, 0] }
        : active
        ? { scale: [1, 1.1, 1] }
        : { scale: 1 }
    }
    transition={{ duration: 0.45 }}
    aria-hidden="true"
  >
    <path
      d="M20 4.5L24.5 13.7L34.7 15.1L27.3 22.3L29.1 32.4L20 27.6L10.9 32.4L12.7 22.3L5.3 15.1L15.5 13.7L20 4.5Z"
      fill={filled ? '#FACC15' : '#FEF9E7'}
      stroke="#1E3A8A"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {filled && <circle cx="17" cy="15" r="2.2" fill="#FFFDF7" opacity="0.85" />}
  </motion.svg>
);

/** Game 1 LEFT: Hand-drawn Mint Green Safe / Vault */
export const SecretVaultArt: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="side-box-art">
    <svg viewBox="0 0 150 132" className="zone-svg" fill="none" aria-hidden="true">
      <rect x="33" y="108" width="18" height="14" rx="5" fill="#1E3A8A" />
      <rect x="99" y="108" width="18" height="14" rx="5" fill="#1E3A8A" />
      <rect
        x="22"
        y="24"
        width="106"
        height="88"
        rx="18"
        fill="#10B981"
        stroke="#1E3A8A"
        strokeWidth="4.5"
      />
      <rect
        x="34"
        y="36"
        width="82"
        height="64"
        rx="10"
        fill="#065F46"
        stroke="#1E3A8A"
        strokeWidth="3.5"
      />
      <motion.g
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        style={{ transformOrigin: '75px 68px' }}
      >
        <path
          d="M75 53L78.6 62.2L88.2 63L81 69.3L83.2 78.8L75 73.8L66.8 78.8L69 69.3L61.8 63L71.4 62.2L75 53Z"
          fill="#FACC15"
          stroke="#1E3A8A"
          strokeWidth="2.5"
        />
      </motion.g>
      <rect x="19" y="42" width="12" height="16" rx="4" fill="#FACC15" stroke="#1E3A8A" strokeWidth="3.2" />
      <rect x="19" y="78" width="12" height="16" rx="4" fill="#FACC15" stroke="#1E3A8A" strokeWidth="3.2" />
      <motion.g
        animate={active ? { x: -16, scaleX: 0.72 } : { x: 0, scaleX: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        style={{ transformOrigin: '34px 68px' }}
      >
        <rect
          x="34"
          y="36"
          width="82"
          height="64"
          rx="10"
          fill="#34D399"
          stroke="#1E3A8A"
          strokeWidth="3.8"
        />
        <motion.g
          animate={active ? { rotate: 65 } : { rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          style={{ transformOrigin: '76px 68px' }}
        >
          <circle cx="76" cy="68" r="19" fill="#FACC15" stroke="#1E3A8A" strokeWidth="3.8" />
          <circle cx="76" cy="68" r="10" fill="#FEF08A" stroke="#1E3A8A" strokeWidth="2.5" />
          <line x1="76" y1="49" x2="76" y2="87" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="57" y1="68" x2="95" y2="68" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="76" cy="68" r="5" fill="#1E3A8A" />
        </motion.g>
      </motion.g>
    </svg>
  </div>
);

/** Game 1 RIGHT: Hand-drawn Cute Storybook Mailbox (信箱) matching user's sketch! */
export const PublicMailboxArt: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="side-box-art">
    <svg viewBox="0 0 150 132" className="zone-svg" fill="none" aria-hidden="true">
      {/* Wooden post */}
      <rect
        x="67"
        y="74"
        width="18"
        height="48"
        rx="6"
        fill="#B45309"
        stroke="#1E3A8A"
        strokeWidth="4"
      />
      {/* Grass tuft at base */}
      <path
        d="M52 122C58 114 94 114 100 122"
        stroke="#10B981"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Mailbox rounded body */}
      <motion.g
        animate={active ? { rotate: -5, scale: 1.07 } : { rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        style={{ transformOrigin: '76px 74px' }}
      >
        <path
          d="M32 76V46C32 30 45 20 62 20H104C116 20 124 29 124 44V76H32Z"
          fill="#EF4444"
          stroke="#1E3A8A"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Highlight curve */}
        <path
          d="M46 31H102"
          stroke="#FCA5A5"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Front mailbox door / opening */}
        <path
          d="M32 76V46C32 30 42 20 55 20C68 20 76 30 76 46V76H32Z"
          fill="#F97316"
          stroke="#1E3A8A"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* Letter envelope peeking out when active! */}
        <motion.g
          animate={active ? { x: -12, y: -4, opacity: 1 } : { x: 0, y: 0, opacity: 0.9 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
        >
          <rect
            x="40"
            y="43"
            width="28"
            height="20"
            rx="4"
            fill="#FFFDF7"
            stroke="#1E3A8A"
            strokeWidth="3"
          />
          <path d="M41 45L54 55L67 45" stroke="#1E3A8A" strokeWidth="2.8" strokeLinejoin="round" />
        </motion.g>

        {/* Little red/yellow mail flag on side */}
        <motion.g
          animate={active ? { rotate: -35 } : { rotate: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          style={{ transformOrigin: '104px 56px' }}
        >
          <line x1="104" y1="56" x2="104" y2="26" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" />
          <rect
            x="104"
            y="24"
            width="22"
            height="14"
            rx="4"
            fill="#FACC15"
            stroke="#1E3A8A"
            strokeWidth="3.2"
          />
          <circle cx="104" cy="56" r="5" fill="#FACC15" stroke="#1E3A8A" strokeWidth="2.5" />
        </motion.g>
      </motion.g>
    </svg>
  </div>
);

/** Game 2: Cute Cartoon Pointing Finger SVG for tap animation! */
export const CartoonPointerFinger: React.FC = () => (
  <svg viewBox="0 0 90 110" width="76" height="92" fill="none" aria-hidden="true">
    {/* Tap sparkle burst */}
    <path
      d="M45 4L45 14M26 12L33 19M64 12L57 19"
      stroke="#FACC15"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Warm storybook pointing hand */}
    <path
      d="M37 28C37 22 41 18 46 18C51 18 55 22 55 28V52C58 49 63 49 66 53C69 51 74 52 76 57C79 62 77 77 71 88C66 98 56 102 44 102C31 102 22 93 20 80L17 65C16 59 20 55 25 55C29 55 33 58 35 63L37 28Z"
      fill="#FDBA74"
      stroke="#1E3A8A"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    {/* Fingernail highlight */}
    <rect
      x="41"
      y="23"
      width="10"
      height="11"
      rx="5"
      fill="#FFF7ED"
      stroke="#1E3A8A"
      strokeWidth="2.4"
    />
    {/* Soft knuckle lines */}
    <path d="M55 55V67M65 57V68" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const SafeShieldArt: React.FC = () => (
  <div className="g2-btn-art">
    <svg viewBox="0 0 96 96" className="zone-svg" fill="none" aria-hidden="true">
      <path
        d="M48 10C36 16 23 18.5 17 20C17 48 25 71 48 86C71 71 79 48 79 20C73 18.5 60 16 48 10Z"
        fill="#ECFDF5"
        stroke="#1E3A8A"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M48 18C38.5 22.5 28.5 24.5 24 25.5C24 47.5 30.5 65.5 48 77.5C65.5 65.5 72 47.5 72 25.5C67.5 24.5 57.5 22.5 48 18Z"
        fill="#34D399"
        stroke="#1E3A8A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M35 48L44.5 57.5L63 38"
        stroke="#1E3A8A"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35 48L44.5 57.5L63 38"
        stroke="#FFFDF7"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const TrapAlertArt: React.FC = () => (
  <div className="g2-btn-art">
    <svg viewBox="0 0 96 96" className="zone-svg" fill="none" aria-hidden="true">
      <line x1="48" y1="8" x2="48" y2="17" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="18" y1="22" x2="25" y2="28" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="78" y1="22" x2="71" y2="28" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M48 22L81 76C83 79.5 80.5 84 76.5 84H19.5C15.5 84 13 79.5 15 76L48 22Z"
        fill="#FACC15"
        stroke="#1E3A8A"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M48 32L72 74H24L48 32Z"
        fill="#FFF7ED"
        stroke="#1E3A8A"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <line x1="48" y1="45" x2="48" y2="60" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
      <circle cx="48" cy="69" r="3.6" fill="#1E3A8A" />
    </svg>
  </div>
);
