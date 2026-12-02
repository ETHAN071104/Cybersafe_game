import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  RotateCcw,
  Award,
  Volume2,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  LayoutGrid,
} from 'lucide-react';
import {
  type LangMode,
  type ScamLevel,
  type ScamVerdict,
  SCAM_BUSTERS_LEVELS,
  GAME2_COPY,
  HUB_COPY,
  pickText,
} from '../data/gameData';
import { soundEngine } from '../utils/sound';
import { SafeShieldArt, TrapAlertArt, CartoonPointerFinger, StarSlot } from './StorybookArt';

interface ScamBustersGameProps {
  langMode: LangMode;
  onProgressChange: (info: { playing: boolean; current: number; solved: number; total: number }) => void;
  onComplete: () => void;
  onGoHub: () => void;
  onGoNextGame: () => void;
}

export const ScamBustersGame: React.FC<ScamBustersGameProps> = ({
  langMode,
  onProgressChange,
  onComplete,
  onGoHub,
  onGoNextGame,
}) => {
  const [screen, setScreen] = useState<'playing' | 'victory'>('playing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);

  // Animated finger tap target ('safe' | 'trap' | null)
  const [fingerTarget, setFingerTarget] = useState<ScamVerdict | null>(null);
  const [feedback, setFeedback] = useState<{
    level: ScamLevel;
    chosen: ScamVerdict;
    isCorrect: boolean;
  } | null>(null);

  const levels = SCAM_BUSTERS_LEVELS;
  const currentLevel = levels[currentIndex];

  useEffect(() => {
    onProgressChange({
      playing: screen === 'playing',
      current: currentIndex + 1,
      solved: solvedCount,
      total: levels.length,
    });
  }, [screen, currentIndex, solvedCount, levels.length, onProgressChange]);

  const fireConfetti = useCallback((big = false) => {
    const colors = ['#10B981', '#FACC15', '#1E3A8A', '#F97316'];
    confetti({ particleCount: big ? 80 : 36, spread: big ? 85 : 65, origin: { y: 0.56 }, colors });
  }, []);

  const resetGame = () => {
    soundEngine.playPop();
    setCurrentIndex(0);
    setSolvedCount(0);
    setFingerTarget(null);
    setFeedback(null);
    setScreen('playing');
  };

  // Show cartoon finger tapping the chosen button FIRST, then transition to feedback / next!
  const handlePickVerdict = useCallback(
    (choice: ScamVerdict) => {
      if (!currentLevel || feedback || fingerTarget) return;
      soundEngine.stopSpeech();
      soundEngine.playPop();
      setFingerTarget(choice);

      // Tap sound right as the animated finger presses down!
      setTimeout(() => {
        if (choice === 'safe') soundEngine.playSafeShield();
        else soundEngine.playTrapAlert();
      }, 280);

      // Show simple feedback modal right after the finger tap animation finishes
      setTimeout(() => {
        const isCorrect = choice === currentLevel.verdict;
        setFingerTarget(null);
        if (isCorrect) {
          soundEngine.playSuccess();
          setSolvedCount((c) => Math.max(c, currentIndex + 1));
          fireConfetti(false);
        } else {
          soundEngine.playGentleOops();
        }
        setFeedback({ level: currentLevel, chosen: choice, isCorrect });
      }, 760);
    },
    [currentLevel, feedback, fingerTarget, currentIndex, fireConfetti]
  );

  const handleNext = useCallback(() => {
    setFeedback(null);
    if (currentIndex + 1 >= levels.length) {
      setScreen('victory');
      soundEngine.playVictory();
      fireConfetti(true);
      onComplete();
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, levels.length, fireConfetti, onComplete]);

  const handleRetry = useCallback(() => {
    setFeedback(null);
  }, []);

  useEffect(() => {
    if (screen !== 'playing' || feedback || fingerTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePickVerdict('safe');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handlePickVerdict('trap');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, feedback, fingerTarget, handlePickVerdict]);

  return (
    <>
      <AnimatePresence mode="wait">
        {/* ================= GAME 2 SIMPLE STAGE (MATCHING SKETCH) ================= */}
        {screen === 'playing' && currentLevel && (
          <motion.section
            key="g2-simple-stage"
            className="g2-simple-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Big Clean Rounded Screen Card (NO small subtitles!) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLevel.id}
                className={`g2-clean-card card-kind-${currentLevel.uiKind}`}
                initial={{ scale: 0.88, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.88, y: -20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <div className="g2-clean-header">
                  <span className="g2-clean-sender">
                    {pickText(currentLevel.senderName, langMode)}
                  </span>
                  <button
                    type="button"
                    className="card-speak-btn"
                    onClick={() =>
                      soundEngine.speak(pickText(currentLevel.messageBody, langMode), langMode)
                    }
                    aria-label={pickText(HUB_COPY.listen, langMode)}
                  >
                    <Volume2 size={18} strokeWidth={2.8} />
                  </button>
                </div>

                {currentLevel.imageUrl && (
                  <div className="g2-clean-img-wrap">
                    <img
                      src={currentLevel.imageUrl}
                      alt=""
                      className="g2-clean-img"
                    />
                  </div>
                )}

                <p className="g2-clean-big-msg">
                  {pickText(currentLevel.messageBody, langMode)}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Two Big Simple Buttons (Big Text ONLY + Animated Pointer Finger!) */}
            <div className="g2-simple-btn-row">
              {/* LEFT: SAFE */}
              <div className="g2-btn-anchor">
                <motion.button
                  type="button"
                  className={`g2-big-choice btn-choice-safe ${
                    fingerTarget === 'safe' ? 'is-finger-pressed' : ''
                  }`}
                  whileHover={!fingerTarget ? { scale: 1.03, y: -3 } : undefined}
                  animate={fingerTarget === 'safe' ? { scale: [1, 1, 0.93, 1.02] } : { scale: 1 }}
                  transition={{ duration: 0.55 }}
                  onClick={() => handlePickVerdict('safe')}
                  disabled={Boolean(feedback) || Boolean(fingerTarget)}
                >
                  <SafeShieldArt />
                  <span className="g2-big-label">{pickText(GAME2_COPY.safeBtn, langMode)}</span>
                </motion.button>

                <AnimatePresence>
                  {fingerTarget === 'safe' && (
                    <motion.div
                      className="animated-finger-overlay"
                      initial={{ y: 78, x: 24, opacity: 0, scale: 1.15 }}
                      animate={{
                        y: [78, 8, 18, 8],
                        x: [24, 0, 0, 0],
                        opacity: [0, 1, 1, 1],
                        scale: [1.15, 1, 0.88, 1],
                      }}
                      exit={{ y: 50, opacity: 0 }}
                      transition={{ duration: 0.62, times: [0, 0.4, 0.65, 1] }}
                    >
                      <CartoonPointerFinger />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* RIGHT: TRAP! */}
              <div className="g2-btn-anchor">
                <motion.button
                  type="button"
                  className={`g2-big-choice btn-choice-trap ${
                    fingerTarget === 'trap' ? 'is-finger-pressed' : ''
                  }`}
                  whileHover={!fingerTarget ? { scale: 1.03, y: -3 } : undefined}
                  animate={fingerTarget === 'trap' ? { scale: [1, 1, 0.93, 1.02] } : { scale: 1 }}
                  transition={{ duration: 0.55 }}
                  onClick={() => handlePickVerdict('trap')}
                  disabled={Boolean(feedback) || Boolean(fingerTarget)}
                >
                  <TrapAlertArt />
                  <span className="g2-big-label">{pickText(GAME2_COPY.trapBtn, langMode)}</span>
                </motion.button>

                <AnimatePresence>
                  {fingerTarget === 'trap' && (
                    <motion.div
                      className="animated-finger-overlay"
                      initial={{ y: 78, x: 24, opacity: 0, scale: 1.15 }}
                      animate={{
                        y: [78, 8, 18, 8],
                        x: [24, 0, 0, 0],
                        opacity: [0, 1, 1, 1],
                        scale: [1.15, 1, 0.88, 1],
                      }}
                      exit={{ y: 50, opacity: 0 }}
                      transition={{ duration: 0.62, times: [0, 0.4, 0.65, 1] }}
                    >
                      <CartoonPointerFinger />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.section>
        )}

        {/* ================= SIMPLE VICTORY SCREEN ================= */}
        {screen === 'victory' && (
          <motion.section
            key="g2-victory"
            className="simple-victory-screen"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="simple-victory-card">
              <motion.img
                src="/assets/kapten-siber.png"
                alt="Kapten Siber"
                className="victory-mascot"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
              />
              <div className="hero-medal-pill">
                <Award size={20} strokeWidth={2.8} />
                <span>{pickText(GAME2_COPY.victoryTitle, langMode)}</span>
              </div>
              <div className="star-row">
                {levels.map((lv) => (
                  <StarSlot key={lv.id} filled />
                ))}
              </div>
              <div className="victory-actions">
                <button type="button" className="storybook-btn btn-coral btn-lg" onClick={resetGame}>
                  <RotateCcw size={21} strokeWidth={2.8} />
                  <span>{pickText(HUB_COPY.playAgain, langMode)}</span>
                </button>
                <button type="button" className="storybook-btn btn-royal btn-lg" onClick={onGoNextGame}>
                  <span>{pickText(HUB_COPY.nextGame, langMode)}</span>
                  <ArrowRight size={21} strokeWidth={2.8} />
                </button>
                <button type="button" className="storybook-btn btn-sunshine btn-lg" onClick={onGoHub}>
                  <LayoutGrid size={21} strokeWidth={2.6} />
                  <span>{pickText(HUB_COPY.backToHub, langMode)}</span>
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Simple Big-Text Feedback Modal */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`feedback-card feedback-simple ${
                feedback.isCorrect ? 'feedback-correct' : 'feedback-oops'
              }`}
              initial={{ scale: 0.75, y: 28, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            >
              <motion.img
                src={
                  !feedback.isCorrect && feedback.level.verdict === 'trap'
                    ? '/assets/gorgon.png'
                    : '/assets/kapten-siber.png'
                }
                alt=""
                className="feedback-mascot-img"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 0.55 }}
              />

              <div
                className={`feedback-status-badge ${
                  feedback.isCorrect ? 'badge-mint' : 'badge-coral'
                }`}
              >
                {feedback.isCorrect ? (
                  <ShieldCheck size={22} strokeWidth={2.8} />
                ) : (
                  <AlertTriangle size={22} strokeWidth={2.8} />
                )}
                <span>
                  {pickText(
                    feedback.isCorrect ? GAME2_COPY.correctHeader : GAME2_COPY.wrongHeader,
                    langMode
                  )}
                </span>
              </div>

              <p className="feedback-big-simple">
                {pickText(
                  feedback.isCorrect
                    ? feedback.level.correctFeedback
                    : feedback.level.wrongFeedback,
                  langMode
                )}
              </p>

              {feedback.isCorrect ? (
                <button
                  type="button"
                  className="storybook-btn btn-mint btn-xl feedback-cta"
                  onClick={() => {
                    soundEngine.playPop();
                    handleNext();
                  }}
                >
                  <span>
                    {currentIndex + 1 >= levels.length
                      ? pickText(GAME2_COPY.finishBtn, langMode)
                      : pickText(GAME2_COPY.nextBtn, langMode)}
                  </span>
                  <ArrowRight size={24} strokeWidth={3} />
                </button>
              ) : (
                <button
                  type="button"
                  className="storybook-btn btn-sunshine btn-xl feedback-cta"
                  onClick={() => {
                    soundEngine.playPop();
                    handleRetry();
                  }}
                >
                  <RotateCcw size={22} strokeWidth={2.8} />
                  <span>{pickText(GAME2_COPY.tryAgainBtn, langMode)}</span>
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
