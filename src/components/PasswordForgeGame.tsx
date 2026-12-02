import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  RotateCcw,
  Award,
  Sparkles,
  ArrowRight,
  LayoutGrid,
  KeyRound,
  AlertTriangle,
} from 'lucide-react';
import {
  type LangMode,
  GAME3_COPY,
  HUB_COPY,
  pickText,
} from '../data/gameData';
import { analyzePassword } from '../utils/passwordStrength';
import { soundEngine } from '../utils/sound';

type BattleState = 'typing' | 'gorgon-smashing' | 'gate-broken' | 'firing-arrows' | 'victory';

interface PasswordForgeGameProps {
  langMode: LangMode;
  onStatusChange: (info: { playing: boolean; shieldPercent: number }) => void;
  onComplete: () => void;
  onGoHub: () => void;
  onGoNextGame: () => void;
}

const ARROW_FLIGHTS = [
  { id: 1, startX: 280, startY: 220, endX: -48, endY: -125, delay: 0 },
  { id: 2, startX: 250, startY: 210, endX: 0, endY: -145, delay: 0.12 },
  { id: 3, startX: 295, startY: 200, endX: 46, endY: -128, delay: 0.24 },
  { id: 4, startX: 260, startY: 225, endX: -22, endY: -110, delay: 0.36 },
  { id: 5, startX: 290, startY: 215, endX: 26, endY: -115, delay: 0.48 },
];

export const PasswordForgeGame: React.FC<PasswordForgeGameProps> = ({
  langMode,
  onStatusChange,
  onComplete,
  onGoHub,
  onGoNextGame,
}) => {
  const [password, setPassword] = useState('123456');
  const [battleState, setBattleState] = useState<BattleState>('typing');
  const [gorgonHp, setGorgonHp] = useState(100);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const analysis = analyzePassword(password);

  useEffect(() => {
    onStatusChange({
      playing: battleState !== 'victory',
      shieldPercent: analysis.score,
    });
  }, [battleState, analysis.score, onStatusChange]);

  useEffect(() => {
    if (battleState === 'typing') {
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [battleState]);

  const fireVictoryConfetti = useCallback(() => {
    const colors = ['#10B981', '#FACC15', '#1E3A8A', '#F97316', '#38BDF8'];
    confetti({ particleCount: 85, spread: 88, origin: { y: 0.5 }, colors });
  }, []);

  const handleSubmitPassword = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (battleState !== 'typing') return;

    soundEngine.stopSpeech();

    if (analysis.tier === 4 && analysis.score === 100) {
      // STRONG PASSWORD -> HIDE CYAN POPUP & SHOOT ARROWS AT GORGON!
      setBattleState('firing-arrows');
      soundEngine.playArrowVolley();

      // Drain Gorgon's red HP bar step-by-step as arrows hit!
      setTimeout(() => setGorgonHp(60), 260);
      setTimeout(() => setGorgonHp(25), 520);
      setTimeout(() => {
        setGorgonHp(0);
        soundEngine.playShieldBlast();
        fireVictoryConfetti();
      }, 780);

      setTimeout(() => {
        soundEngine.playVictory();
        setBattleState('victory');
        onComplete();
      }, 1550);
    } else {
      // WEAK PASSWORD -> HIDE CYAN POPUP & GORGON SMASHES THE BROWN WOODEN GATE!
      setBattleState('gorgon-smashing');
      soundEngine.playGateSmash();

      setTimeout(() => {
        soundEngine.playGentleOops();
        setBattleState('gate-broken');
      }, 650);
    }
  };

  const handleTryAgain = () => {
    soundEngine.playPop();
    setBattleState('typing');
  };

  const handleReplay = () => {
    soundEngine.playPop();
    setPassword('123456');
    setGorgonHp(100);
    setBattleState('typing');
  };

  // Context-aware Magic Helpers inside the bright cyan popup
  const handleMagicWord = () => {
    soundEngine.playPop();
    const trimmed = password.trim();
    const word = langMode === 'bm' ? 'Kucing' : 'Tiger';
    if (!/[a-zA-Z]/.test(trimmed)) {
      setPassword(`${word}${trimmed || '123456'}`);
    } else if (!/[A-Z]/.test(trimmed)) {
      setPassword(trimmed.replace(/[a-z]/, (c) => c.toUpperCase()));
    } else if (!/[a-z]/.test(trimmed)) {
      setPassword(trimmed[0] + trimmed.slice(1).toLowerCase());
    }
    inputRef.current?.focus();
  };

  const handleMagicSymbol = () => {
    soundEngine.playPop();
    if (analysis.hasSymbol) return;
    const trimmed = password.trim();
    const m = trimmed.match(/^([a-zA-Z]+)(\d+.*)$/);
    setPassword(m ? `${m[1]}#${m[2]}` : `${trimmed}#`);
    inputRef.current?.focus();
  };

  const handleMagicYear = () => {
    soundEngine.playPop();
    const trimmed = password.trim();
    if (/(123456|12345|1234|2345|3456|0123|0000|1111)/.test(trimmed)) {
      setPassword(trimmed.replace(/(123456|12345|1234|2345|3456|0123|0000|1111)/, '2026!'));
    } else if (!/\d/.test(trimmed)) {
      const needSym = !/[^a-zA-Z0-9\s]/.test(trimmed);
      setPassword(`${trimmed}${needSym ? '#' : ''}2026!`);
    } else {
      setPassword(`${trimmed}!`);
    }
    inputRef.current?.focus();
  };

  const isGateBroken = battleState === 'gorgon-smashing' || battleState === 'gate-broken';
  const isFiring = battleState === 'firing-arrows';
  const isDefeated = battleState === 'victory' || (isFiring && gorgonHp === 0);

  return (
    <section className="g3-sketch-screen">
      {/* FULL BATTLEFIELD STAGE (50% SKY + GORGON BEHIND WALL, 50% CASTLE WALL + BROWN GATE + BOTTOM-RIGHT TAPIR) */}
      <div className="g3-battlefield">
        {/* ================= UPPER 50%: SKY + RED HP BAR + HALF-FACE & HANDS GORGON ================= */}
        <div className="g3-upper-half">
          {/* Bold RED HP Bar directly above Gorgon's head (matching sketch!) */}
          <div className="g3-red-hp-wrap">
            <div className="g3-red-hp-track">
              <motion.div
                className="g3-red-hp-fill"
                animate={{ width: `${gorgonHp}%` }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              />
            </div>
          </div>

          {/* HUGE PURPLE MONSTER — HALF FACE PEEKING + BOTH HANDS GRIPPING WALL */}
          <motion.div
            className="g3-giant-gorgon"
            animate={
              isDefeated
                ? { y: 180, rotate: 28, opacity: 0, scale: 0.7 }
                : battleState === 'gorgon-smashing'
                ? { y: [0, -18, 28, 12], scale: [1, 1.08, 1.12, 1.05] }
                : isFiring
                ? { x: [-10, 10, -8, 8, 0], y: [0, -6, 6, 0] }
                : { y: [0, -6, 0] }
            }
            transition={
              isDefeated
                ? { duration: 0.75, ease: 'easeIn' }
                : battleState === 'gorgon-smashing'
                ? { duration: 0.55 }
                : isFiring
                ? { duration: 0.45, repeat: 1 }
                : { repeat: Infinity, duration: 2.5, ease: 'easeInOut' }
            }
          >
            {/* Giant Peeking Gorgon Head (Half face rising over the battlements!) */}
            <img
              src="/assets/gorgon.png"
              alt="Gorgon peeking over castle wall"
              className="g3-giant-gorgon-head"
            />

            {/* Hit starbursts when arrows strike Gorgon! */}
            <AnimatePresence>
              {isFiring && (
                <motion.div
                  className="g3-gorgon-hit-stars"
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: [0.6, 1.35, 1], opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.25, duration: 0.45 }}
                >
                  💥⭐💥
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ================= LOWER 50%: CASTLE WALL + HANDS ON BATTLEMENTS + BROWN GATE + TAPIR BOTTOM-RIGHT ================= */}
        <div className="g3-lower-wall-half">
          {/* Stone Battlements across the 50% horizon */}
          <div className="g3-wall-battlements" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="g3-merlon" />
            ))}
          </div>

          {/* Gorgon's TWO PURPLE HANDS gripping right onto the stone battlements (matching sketch!) */}
          <AnimatePresence>
            {!isDefeated && (
              <motion.div
                className="g3-gorgon-hands-row"
                animate={
                  battleState === 'gorgon-smashing'
                    ? { y: [0, -14, 18, 6] }
                    : isFiring
                    ? { y: [0, -8, 0] }
                    : { y: 0 }
                }
                exit={{ y: 40, opacity: 0 }}
              >
                {/* Left Purple Grip Hand */}
                <svg viewBox="0 0 80 62" className="g3-purple-hand hand-left" fill="none" aria-hidden="true">
                  <path
                    d="M12 46C6 32 10 14 24 10C34 7 42 12 46 16C52 10 64 12 68 24C72 34 66 48 52 52H22C16 52 14 50 12 46Z"
                    fill="#9333EA"
                    stroke="#1E3A8A"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />
                  <path d="M26 24V46M40 20V46M54 24V46" stroke="#1E3A8A" strokeWidth="3.8" strokeLinecap="round" />
                </svg>

                {/* Right Purple Grip Hand */}
                <svg viewBox="0 0 80 62" className="g3-purple-hand hand-right" fill="none" aria-hidden="true">
                  <path
                    d="M12 46C6 32 10 14 24 10C34 7 42 12 46 16C52 10 64 12 68 24C72 34 66 48 52 52H22C16 52 14 50 12 46Z"
                    fill="#9333EA"
                    stroke="#1E3A8A"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />
                  <path d="M26 24V46M40 20V46M54 24V46" stroke="#1E3A8A" strokeWidth="3.8" strokeLinecap="round" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stone Brick Wall Surface */}
          <div className="g3-wall-surface">
            <div className="wall-stones" aria-hidden="true" />

            {/* CENTER BROWN GATE (UPGRADES BY PASSWORD STRENGTH OR SMASHES OPEN WHEN WEAK!) */}
            <motion.div
              className="g3-center-gate-wrap"
              animate={
                battleState === 'gorgon-smashing'
                  ? { x: [-12, 12, -10, 10, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.45 }}
            >
              <svg viewBox="0 0 260 210" className="g3-brown-gate-svg" fill="none" aria-hidden="true">
                {/* Stone Archway */}
                <path
                  d="M16 208V98C16 42 66 8 130 8C194 8 244 42 244 98V208H16Z"
                  fill="#CBD5E1"
                  stroke="#1E3A8A"
                  strokeWidth="5"
                />

                {/* Dark breach opening behind door when Gorgon breaks in! */}
                <path
                  d="M32 208V100C32 54 74 24 130 24C186 24 228 54 228 100V208H32Z"
                  fill="#1E1B4B"
                  stroke="#1E3A8A"
                  strokeWidth="4.5"
                />

                {!isGateBroken ? (
                  /* INTACT / UPGRADED GATE (Brown wood -> Iron -> Steel -> Golden Shield) */
                  <g>
                    <path
                      d="M32 208V100C32 54 74 24 130 24C186 24 228 54 228 100V208H32Z"
                      fill={
                        analysis.tier === 4
                          ? '#1E3A8A'
                          : analysis.tier === 3
                          ? '#2563EB'
                          : analysis.tier === 2
                          ? '#92400E'
                          : '#B45309'
                      }
                      stroke="#1E3A8A"
                      strokeWidth="4.5"
                    />
                    {/* Vertical wood planks */}
                    <line x1="78" y1="36" x2="78" y2="206" stroke="#1E3A8A" strokeWidth="3.5" opacity="0.55" />
                    <line x1="130" y1="24" x2="130" y2="206" stroke="#1E3A8A" strokeWidth="4.2" />
                    <line x1="182" y1="36" x2="182" y2="206" stroke="#1E3A8A" strokeWidth="3.5" opacity="0.55" />

                    {/* Cross reinforcement bar */}
                    <rect
                      x="36"
                      y="122"
                      width="188"
                      height="20"
                      rx="5"
                      fill={analysis.tier >= 2 ? '#475569' : '#78350F'}
                      stroke="#1E3A8A"
                      strokeWidth="3.5"
                    />

                    {/* Tier 4 Golden Shield Crest */}
                    {analysis.tier === 4 && (
                      <g>
                        <path
                          d="M130 62C112 71 93 74 84 77C84 116 96 147 130 168C164 147 176 116 176 77C167 74 148 71 130 62Z"
                          fill="#10B981"
                          stroke="#FACC15"
                          strokeWidth="5"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M130 86L137 102L154 104L141 115L145 132L130 123L115 132L119 115L106 104L123 102L130 86Z"
                          fill="#FACC15"
                          stroke="#1E3A8A"
                          strokeWidth="3"
                        />
                      </g>
                    )}
                  </g>
                ) : (
                  /* SMASHED / BROKEN WOODEN GATE! (Gorgon broke through!) */
                  <g>
                    {/* Splintered left half swung out */}
                    <path
                      d="M32 208V100C32 68 50 44 82 33L70 112L96 138L64 208H32Z"
                      fill="#B45309"
                      stroke="#1E3A8A"
                      strokeWidth="4"
                    />
                    {/* Splintered right half swung out */}
                    <path
                      d="M228 208V100C228 68 210 44 178 33L190 105L162 142L194 208H228Z"
                      fill="#B45309"
                      stroke="#1E3A8A"
                      strokeWidth="4"
                    />
                    {/* Flying wood shards */}
                    <rect x="108" y="92" width="32" height="12" rx="3" transform="rotate(-24 108 92)" fill="#D97706" stroke="#1E3A8A" strokeWidth="3" />
                    <rect x="128" y="136" width="28" height="11" rx="3" transform="rotate(28 128 136)" fill="#D97706" stroke="#1E3A8A" strokeWidth="3" />
                  </g>
                )}
              </svg>

              {/* Big Crash Explosion when Gorgon breaks the gate */}
              <AnimatePresence>
                {isGateBroken && (
                  <motion.div
                    className="g3-crash-boom"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1.25, opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    💥🪵💥
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* FLYING GOLDEN ARROWS SHOOTING UP AT GORGON! (When Strong Password Entered!) */}
            <AnimatePresence>
              {isFiring && (
                <div className="g3-arrow-layer" aria-hidden="true">
                  {ARROW_FLIGHTS.map((arrow) => (
                    <motion.svg
                      key={arrow.id}
                      viewBox="0 0 64 64"
                      className="g3-flying-arrow"
                      initial={{
                        x: arrow.startX,
                        y: arrow.startY,
                        opacity: 0,
                        scale: 0.7,
                        rotate: -125,
                      }}
                      animate={{
                        x: arrow.endX,
                        y: arrow.endY,
                        opacity: [0, 1, 1, 0],
                        scale: [0.8, 1.15, 1.15, 0.7],
                        rotate: -125,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: arrow.delay,
                        ease: 'easeOut',
                      }}
                    >
                      {/* Arrow shaft */}
                      <line x1="12" y1="52" x2="50" y2="14" stroke="#1E3A8A" strokeWidth="7" strokeLinecap="round" />
                      <line x1="12" y1="52" x2="50" y2="14" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
                      {/* Glowing arrowhead */}
                      <polygon points="56,8 37,13 51,27" fill="#10B981" stroke="#1E3A8A" strokeWidth="3" strokeLinejoin="round" />
                      {/* Feathers */}
                      <path d="M8 56L18 46M8 46L18 56" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
                    </motion.svg>
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* TAPIR (KAPTEN SIBER) IN THE BOTTOM-RIGHT CORNER (tapir在右下角!) */}
            <motion.div
              className="g3-tapir-bottom-right"
              animate={
                isFiring
                  ? { y: [0, -18, 0], scale: [1, 1.1, 1] }
                  : battleState === 'gorgon-smashing'
                  ? { x: [0, 8, -4, 0] }
                  : { y: [0, -5, 0] }
              }
              transition={
                isFiring
                  ? { duration: 0.5, repeat: 2 }
                  : { repeat: Infinity, duration: 2.6, ease: 'easeInOut' }
              }
            >
              <img
                src="/assets/kapten-siber.png"
                alt="Kapten Siber Tapir"
                className="g3-tapir-img"
              />
            </motion.div>
          </div>
        </div>

        {/* ================= CENTER FLOATING BRIGHT CYAN / MINT POPUP (亮青色弹窗) ================= */}
        <AnimatePresence>
          {battleState === 'typing' && (
            <motion.form
              key="cyan-popup"
              className="g3-cyan-popup"
              onSubmit={handleSubmitPassword}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.72, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            >
              <div className="cyan-popup-top">
                <h2 className="cyan-popup-title">
                  <KeyRound size={22} strokeWidth={2.8} />
                  <span>{pickText(GAME3_COPY.popupTitle, langMode)}</span>
                </h2>
                <span className={`cyan-strength-badge tier-pill-${analysis.tier}`}>
                  {analysis.score}%
                </span>
              </div>

              <div className="cyan-input-row">
                <input
                  ref={inputRef}
                  type="text"
                  className="cyan-text-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value.slice(0, 22))}
                  placeholder={pickText(GAME3_COPY.inputPlaceholder, langMode)}
                  autoComplete="off"
                  spellCheck={false}
                />
                <motion.button
                  type="submit"
                  className="storybook-btn btn-sunshine cyan-enter-btn"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{pickText(GAME3_COPY.enterBtn, langMode)}</span>
                </motion.button>
              </div>

              {/* Simple 3 Magic Chips */}
              <div className="cyan-magic-row">
                <button
                  type="button"
                  className={`magic-boost-btn ${analysis.hasUpperAndLower ? 'done' : ''}`}
                  onClick={handleMagicWord}
                  disabled={analysis.hasUpperAndLower}
                >
                  {analysis.hasAnyLetter
                    ? pickText(GAME3_COPY.magicCaps, langMode)
                    : pickText(GAME3_COPY.magicAddWord, langMode)}
                </button>
                <button
                  type="button"
                  className={`magic-boost-btn ${analysis.hasSymbol ? 'done' : ''}`}
                  onClick={handleMagicSymbol}
                  disabled={analysis.hasSymbol}
                >
                  {pickText(GAME3_COPY.magicSymbol, langMode)}
                </button>
                <button
                  type="button"
                  className={`magic-boost-btn ${
                    analysis.hasNonSequentialNumber && analysis.hasMinLength ? 'done' : ''
                  }`}
                  onClick={handleMagicYear}
                  disabled={analysis.hasNonSequentialNumber && analysis.hasMinLength}
                >
                  {pickText(GAME3_COPY.magicYear, langMode)}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* ================= GATE BROKEN OVERLAY ("TRY AGAIN!") ================= */}
        <AnimatePresence>
          {battleState === 'gate-broken' && (
            <motion.div
              key="broken-overlay"
              className="g3-result-popup result-broken"
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
            >
              <div className="feedback-status-badge badge-coral">
                <AlertTriangle size={22} strokeWidth={2.8} />
                <span>{pickText(GAME3_COPY.gorgonBrokenTitle, langMode)}</span>
              </div>
              <p className="g3-result-big-text">
                {pickText(GAME3_COPY.gorgonBrokenHint, langMode)}
              </p>
              <button
                type="button"
                className="storybook-btn btn-sunshine btn-xl"
                onClick={handleTryAgain}
              >
                <RotateCcw size={22} strokeWidth={2.8} />
                <span>{pickText(GAME3_COPY.tryAgainBtn, langMode)}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= ARROWS VICTORY OVERLAY ================= */}
        <AnimatePresence>
          {battleState === 'victory' && (
            <motion.div
              key="victory-overlay"
              className="g3-result-popup result-victory"
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
            >
              <div className="hero-medal-pill">
                <Award size={22} strokeWidth={2.8} />
                <span>{pickText(GAME3_COPY.arrowsVictoryTitle, langMode)}</span>
              </div>
              <div className="g3-forged-pill">
                <Sparkles size={20} strokeWidth={2.6} />
                <span>{password}</span>
              </div>
              <p className="g3-result-big-text">
                {pickText(GAME3_COPY.arrowsVictorySub, langMode)}
              </p>
              <div className="victory-actions">
                <button type="button" className="storybook-btn btn-royal btn-lg" onClick={handleReplay}>
                  <RotateCcw size={20} strokeWidth={2.8} />
                  <span>{pickText(HUB_COPY.playAgain, langMode)}</span>
                </button>
                <button type="button" className="storybook-btn btn-mint btn-lg" onClick={onGoNextGame}>
                  <span>{pickText(HUB_COPY.nextGame, langMode)}</span>
                  <ArrowRight size={20} strokeWidth={2.8} />
                </button>
                <button type="button" className="storybook-btn btn-sunshine btn-lg" onClick={onGoHub}>
                  <LayoutGrid size={20} strokeWidth={2.6} />
                  <span>{pickText(HUB_COPY.backToHub, langMode)}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
