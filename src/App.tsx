import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  VolumeX,
  Home,
  Play,
  RotateCcw,
  Award,
  Lock,
  Search,
  KeyRound,
  Footprints,
  LayoutGrid,
  Shield,
  ArrowRight,
  Mail,
  Trophy,
  CheckCircle2,
} from 'lucide-react';
import {
  type ChoiceType,
  type GameCard,
  type LangMode,
  GAME1_COPY,
  GAME2_COPY,
  GAME3_COPY,
  GAME4_COPY,
  HUB_COPY,
  pickText,
  pickRandomRoundCards,
} from './data/gameData';
import { soundEngine } from './utils/sound';
import {
  UmShieldEmblem,
  StarSlot,
  SecretVaultArt,
  PublicMailboxArt,
} from './components/StorybookArt';
import { DraggableCard } from './components/DraggableCard';
import { FeedbackModal } from './components/FeedbackModal';
import { ScamBustersGame } from './components/ScamBustersGame';
import { PasswordForgeGame } from './components/PasswordForgeGame';
import { DigitalFootprintGame } from './components/DigitalFootprintGame';

type ActiveModule = 'hub' | 'game1' | 'game2' | 'game3' | 'game4' | 'grand-finale';
type GameId = 'game1' | 'game2' | 'game3' | 'game4';

interface Game1FeedbackState {
  card: GameCard;
  chosen: ChoiceType;
  isCorrect: boolean;
}

export function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('hub');
  const [langMode, setLangMode] = useState<LangMode>('bm');
  const [muted, setMuted] = useState(false);
  const [completedGames, setCompletedGames] = useState<GameId[]>([]);

  // Game 1 state (jumps straight into gameplay!)
  const [g1Victory, setG1Victory] = useState(false);
  const [roundCards, setRoundCards] = useState<GameCard[]>(() => pickRandomRoundCards(4));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [hoveredZone, setHoveredZone] = useState<ChoiceType | null>(null);
  const [flyDirection, setFlyDirection] = useState<ChoiceType | null>(null);
  const [feedback, setFeedback] = useState<Game1FeedbackState | null>(null);
  const [cardAttemptKey, setCardAttemptKey] = useState(0);

  // Shared top bar status for Games 2–4
  const [g2Progress, setG2Progress] = useState({ playing: false, current: 1, solved: 0, total: 4 });
  const [g2SessionKey, setG2SessionKey] = useState(0);
  const [g3Status, setG3Status] = useState({ playing: false, shieldPercent: 20 });
  const [g3SessionKey, setG3SessionKey] = useState(0);
  const [g4Progress, setG4Progress] = useState({ playing: false, current: 1, solved: 0, total: 3 });
  const [g4SessionKey, setG4SessionKey] = useState(0);

  const vaultRef = useRef<HTMLButtonElement | null>(null);
  const mailboxRef = useRef<HTMLButtonElement | null>(null);

  const currentCard = roundCards[currentIndex];

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.muted = next;
    if (next) soundEngine.stopSpeech();
    else soundEngine.playPop();
  };

  const toggleLang = (mode: LangMode) => {
    soundEngine.stopSpeech();
    setLangMode(mode);
    soundEngine.playPop();
  };

  const startFreshGame1 = useCallback(() => {
    setRoundCards(pickRandomRoundCards(4));
    setCurrentIndex(0);
    setSolvedCount(0);
    setG1Victory(false);
    setHoveredZone(null);
    setFlyDirection(null);
    setFeedback(null);
    setCardAttemptKey((k) => k + 1);
  }, []);

  const navigateModule = (mod: ActiveModule) => {
    soundEngine.stopSpeech();
    soundEngine.playPop();
    setFeedback(null);
    setFlyDirection(null);
    setHoveredZone(null);
    if (mod === 'game1') {
      startFreshGame1();
    } else if (mod === 'game2') {
      setG2SessionKey((k) => k + 1);
    } else if (mod === 'game3') {
      setG3SessionKey((k) => k + 1);
    } else if (mod === 'game4') {
      setG4SessionKey((k) => k + 1);
    }
    setActiveModule(mod);
  };

  const fireCelebrationConfetti = useCallback((big = false) => {
    const colors = ['#10B981', '#FACC15', '#1E3A8A', '#F97316', '#38BDF8'];
    confetti({ particleCount: big ? 80 : 38, spread: big ? 85 : 65, origin: { y: 0.56 }, colors });
  }, []);

  const fireGrandFinaleConfetti = useCallback(() => {
    const colors = ['#FACC15', '#10B981', '#1E3A8A', '#F97316', '#EC4899', '#38BDF8'];
    confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 70, angle: 60, spread: 70, origin: { x: 0.1, y: 0.65 }, colors });
      confetti({ particleCount: 70, angle: 120, spread: 70, origin: { x: 0.9, y: 0.65 }, colors });
    }, 280);
    setTimeout(() => {
      confetti({ particleCount: 85, spread: 110, origin: { y: 0.42 }, colors });
    }, 620);
  }, []);

  const markGameCompleted = useCallback(
    (gameId: GameId) => {
      setCompletedGames((prev) => {
        const next = prev.includes(gameId) ? prev : [...prev, gameId];
        if (next.length === 4) {
          setTimeout(() => {
            setActiveModule('grand-finale');
            soundEngine.playVictory();
            fireGrandFinaleConfetti();
          }, 450);
        }
        return next;
      });
    },
    [fireGrandFinaleConfetti]
  );

  const handleChooseG1 = useCallback(
    (choice: ChoiceType) => {
      if (!currentCard || feedback || flyDirection) return;
      soundEngine.stopSpeech();
      if (choice === 'simpan') soundEngine.playVaultClick();
      else soundEngine.playMegaphonePop();

      setFlyDirection(choice);
      setHoveredZone(null);

      const isCorrect = choice === currentCard.answer;
      setTimeout(() => {
        if (isCorrect) {
          soundEngine.playSuccess();
          setSolvedCount((c) => Math.max(c, currentIndex + 1));
          fireCelebrationConfetti(false);
        } else {
          soundEngine.playGentleOops();
        }
        setFeedback({ card: currentCard, chosen: choice, isCorrect });
      }, 260);
    },
    [currentCard, feedback, flyDirection, currentIndex, fireCelebrationConfetti]
  );

  const handleNextCardG1 = useCallback(() => {
    setFeedback(null);
    setFlyDirection(null);
    if (currentIndex + 1 >= roundCards.length) {
      setG1Victory(true);
      soundEngine.playVictory();
      fireCelebrationConfetti(true);
      markGameCompleted('game1');
    } else {
      setCurrentIndex((i) => i + 1);
      setCardAttemptKey((k) => k + 1);
    }
  }, [currentIndex, roundCards.length, fireCelebrationConfetti, markGameCompleted]);

  const handleRetryCardG1 = useCallback(() => {
    setFeedback(null);
    setFlyDirection(null);
    setCardAttemptKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (activeModule !== 'game1' || g1Victory || feedback) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleChooseG1('simpan');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleChooseG1('kongsi');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModule, g1Victory, feedback, handleChooseG1]);

  const activeHeaderTag =
    activeModule === 'game1'
      ? pickText(GAME1_COPY.headerTag, langMode)
      : activeModule === 'game2'
      ? pickText(GAME2_COPY.headerTag, langMode)
      : activeModule === 'game3'
      ? pickText(GAME3_COPY.headerTag, langMode)
      : activeModule === 'game4'
      ? pickText(GAME4_COPY.headerTag, langMode)
      : activeModule === 'grand-finale'
      ? pickText(HUB_COPY.grandChampionBadge, langMode)
      : langMode === 'bm'
      ? 'Taman Siber'
      : 'Kids Arcade';

  return (
    <div className="storybook-app">
      {/* Soft Picture-Book Background */}
      <div className="bg-decor" aria-hidden="true">
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="bg-meadow" />
      </div>

      {/* Top Bar */}
      <header className="top-bar">
        <div className="brand-cluster">
          <button
            type="button"
            className="brand-pill"
            onClick={() => navigateModule('hub')}
          >
            <UmShieldEmblem size={34} />
            <div className="brand-text">
              <span className="brand-name">UMCyberSafe</span>
              <span className="brand-game-tag">{activeHeaderTag}</span>
            </div>
          </button>
        </div>

        {/* Center Progress / Game Quick Switch */}
        {activeModule === 'game1' && !g1Victory ? (
          <div className="progress-pill">
            <span className="progress-label">
              {pickText(GAME1_COPY.cardCounter, langMode)} {currentIndex + 1}/{roundCards.length}
            </span>
            <div className="star-row">
              {roundCards.map((c, idx) => (
                <StarSlot key={c.id} filled={idx < solvedCount} active={idx === currentIndex} />
              ))}
            </div>
          </div>
        ) : activeModule === 'game2' && g2Progress.playing ? (
          <div className="progress-pill">
            <span className="progress-label">
              {pickText(GAME2_COPY.caseCounter, langMode)} {g2Progress.current}/{g2Progress.total}
            </span>
            <div className="star-row">
              {Array.from({ length: g2Progress.total }).map((_, idx) => (
                <StarSlot
                  key={idx}
                  filled={idx < g2Progress.solved}
                  active={idx === g2Progress.current - 1}
                />
              ))}
            </div>
          </div>
        ) : activeModule === 'game3' && g3Status.playing ? (
          <div className="progress-pill">
            <Shield size={18} strokeWidth={2.8} />
            <span className="progress-label">{g3Status.shieldPercent}%</span>
          </div>
        ) : activeModule === 'game4' && g4Progress.playing ? (
          <div className="progress-pill">
            <span className="progress-label">
              {pickText(GAME4_COPY.counter, langMode)} {g4Progress.current}/{g4Progress.total}
            </span>
            <div className="star-row">
              {Array.from({ length: g4Progress.total }).map((_, idx) => (
                <StarSlot
                  key={idx}
                  filled={idx < g4Progress.solved}
                  active={idx === g4Progress.current - 1}
                />
              ))}
            </div>
          </div>
        ) : (
          <nav className="game-nav-tabs" aria-label="Games">
            <button
              type="button"
              className={`nav-tab-btn ${activeModule === 'hub' ? 'active' : ''}`}
              onClick={() => navigateModule('hub')}
            >
              <LayoutGrid size={15} strokeWidth={2.7} />
              <span>{pickText(HUB_COPY.backToHub, langMode)}</span>
            </button>
            <button type="button" className="nav-tab-btn" onClick={() => navigateModule('game1')}>1</button>
            <button type="button" className="nav-tab-btn" onClick={() => navigateModule('game2')}>2</button>
            <button type="button" className="nav-tab-btn" onClick={() => navigateModule('game3')}>3</button>
            <button type="button" className="nav-tab-btn" onClick={() => navigateModule('game4')}>4</button>
          </nav>
        )}

        {/* Right Controls */}
        <div className="controls-cluster">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${langMode === 'bm' ? 'active' : ''}`}
              onClick={() => toggleLang('bm')}
            >
              BM
            </button>
            <button
              type="button"
              className={`lang-btn ${langMode === 'en' ? 'active' : ''}`}
              onClick={() => toggleLang('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX size={20} strokeWidth={2.7} /> : <Volume2 size={20} strokeWidth={2.7} />}
          </button>

          {activeModule !== 'hub' && (
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => navigateModule('hub')}
              aria-label={pickText(HUB_COPY.backToHub, langMode)}
            >
              <Home size={20} strokeWidth={2.7} />
            </button>
          )}
        </div>
      </header>

      {/* MAIN STAGE */}
      <main className="main-stage">
        <AnimatePresence mode="wait">
          {/* ================= CLEAN SIMPLE 4-GAME HUB ================= */}
          {activeModule === 'hub' && (
            <motion.section
              key="hub"
              className="hub-screen hub-simple"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="hub-title-bar">
                <h1 className="hero-title">{pickText(HUB_COPY.hubTitle, langMode)}</h1>
                {completedGames.length > 0 && (
                  <span className="hub-progress-badge">
                    ⭐ {completedGames.length}/4
                  </span>
                )}
              </div>

              <div className="hub-cards-grid hub-grid-simple">
                {/* GAME 1 */}
                <motion.button
                  type="button"
                  className="hub-game-card hub-card-g1 hub-clickable"
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateModule('game1')}
                >
                  <div className="hub-card-top">
                    <div className="hub-pill-stack">
                      <span className="hub-age-pill pill-g1">
                        <Lock size={14} strokeWidth={2.8} />
                        {pickText(HUB_COPY.game1Badge, langMode)}
                      </span>
                      {completedGames.includes('game1') && (
                        <span className="hub-done-pill">{pickText(HUB_COPY.completedTag, langMode)}</span>
                      )}
                    </div>
                    <img src="/assets/kapten-siber.png" alt="" className="hub-mascot-thumb" />
                  </div>
                  <h2 className="hub-card-title">{pickText(HUB_COPY.game1Title, langMode)}</h2>
                  <span className="storybook-btn btn-mint btn-lg hub-play-btn">
                    <Play size={20} fill="currentColor" strokeWidth={2.5} />
                    <span>{pickText(HUB_COPY.playNow, langMode)}</span>
                  </span>
                </motion.button>

                {/* GAME 2 */}
                <motion.button
                  type="button"
                  className="hub-game-card hub-card-g2 hub-clickable"
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateModule('game2')}
                >
                  <div className="hub-card-top">
                    <div className="hub-pill-stack">
                      <span className="hub-age-pill pill-g2">
                        <Search size={14} strokeWidth={2.8} />
                        {pickText(HUB_COPY.game2Badge, langMode)}
                      </span>
                      {completedGames.includes('game2') && (
                        <span className="hub-done-pill">{pickText(HUB_COPY.completedTag, langMode)}</span>
                      )}
                    </div>
                    <img src="/assets/gorgon.png" alt="" className="hub-mascot-thumb" />
                  </div>
                  <h2 className="hub-card-title">{pickText(HUB_COPY.game2Title, langMode)}</h2>
                  <span className="storybook-btn btn-coral btn-lg hub-play-btn">
                    <Play size={20} fill="currentColor" strokeWidth={2.5} />
                    <span>{pickText(HUB_COPY.playNow, langMode)}</span>
                  </span>
                </motion.button>

                {/* GAME 3 */}
                <motion.button
                  type="button"
                  className="hub-game-card hub-card-g3 hub-clickable"
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateModule('game3')}
                >
                  <div className="hub-card-top">
                    <div className="hub-pill-stack">
                      <span className="hub-age-pill pill-g3">
                        <KeyRound size={14} strokeWidth={2.8} />
                        {pickText(HUB_COPY.game3Badge, langMode)}
                      </span>
                      {completedGames.includes('game3') && (
                        <span className="hub-done-pill">{pickText(HUB_COPY.completedTag, langMode)}</span>
                      )}
                    </div>
                    <img src="/assets/card-password.jpg" alt="" className="hub-circle-thumb" />
                  </div>
                  <h2 className="hub-card-title">{pickText(HUB_COPY.game3Title, langMode)}</h2>
                  <span className="storybook-btn btn-royal btn-lg hub-play-btn">
                    <Play size={20} fill="currentColor" strokeWidth={2.5} />
                    <span>{pickText(HUB_COPY.playNow, langMode)}</span>
                  </span>
                </motion.button>

                {/* GAME 4 */}
                <motion.button
                  type="button"
                  className="hub-game-card hub-card-g4 hub-clickable"
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigateModule('game4')}
                >
                  <div className="hub-card-top">
                    <div className="hub-pill-stack">
                      <span className="hub-age-pill pill-g4">
                        <Footprints size={14} strokeWidth={2.8} />
                        {pickText(HUB_COPY.game4Badge, langMode)}
                      </span>
                      {completedGames.includes('game4') && (
                        <span className="hub-done-pill">{pickText(HUB_COPY.completedTag, langMode)}</span>
                      )}
                    </div>
                    <img src="/assets/game4-cartoon-avatar.jpg" alt="" className="hub-circle-thumb" />
                  </div>
                  <h2 className="hub-card-title">{pickText(HUB_COPY.game4Title, langMode)}</h2>
                  <span className="storybook-btn btn-rainbow btn-lg hub-play-btn">
                    <Play size={20} fill="currentColor" strokeWidth={2.5} />
                    <span>{pickText(HUB_COPY.playNow, langMode)}</span>
                  </span>
                </motion.button>
              </div>
            </motion.section>
          )}

          {/* ================= GAME 1: LEFT SAFE + TAPIR | CENTER CARD | RIGHT MAILBOX + GORGON ================= */}
          {activeModule === 'game1' && !g1Victory && currentCard && (
            <motion.section
              key="g1-leftright"
              className="g1-leftright-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* LEFT SIDE: GREEN SAFE (TOP) + KAPTEN SIBER TAPIR (BOTTOM) */}
              <div className="g1-side-col g1-side-left">
                <motion.button
                  ref={vaultRef}
                  type="button"
                  className={`g1-side-box box-safe ${hoveredZone === 'simpan' ? 'is-active' : ''}`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleChooseG1('simpan')}
                  disabled={Boolean(feedback) || Boolean(flyDirection)}
                >
                  <SecretVaultArt active={hoveredZone === 'simpan'} />
                  <div className="g1-side-box-title">
                    <Lock size={22} strokeWidth={3} />
                    <span>{pickText(GAME1_COPY.vaultTitle, langMode)}</span>
                  </div>
                </motion.button>

                <motion.img
                  src="/assets/kapten-siber.png"
                  alt="Kapten Siber"
                  className="g1-corner-mascot"
                  animate={
                    hoveredZone === 'simpan'
                      ? { scale: 1.12, y: -10 }
                      : { scale: 1, y: [0, -6, 0] }
                  }
                  transition={
                    hoveredZone === 'simpan'
                      ? { type: 'spring', stiffness: 300, damping: 18 }
                      : { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                  }
                />
              </div>

              {/* CENTER: SINGLE SIMPLE DRAGGABLE CARD */}
              <div className="card-deck-slot">
                <div className="deck-shadow-card" aria-hidden="true" />
                <AnimatePresence mode="wait">
                  <DraggableCard
                    key={`${currentCard.id}-${cardAttemptKey}`}
                    card={currentCard}
                    langMode={langMode}
                    disabled={Boolean(feedback)}
                    flyDirection={flyDirection}
                    vaultRef={vaultRef}
                    mailboxRef={mailboxRef}
                    onHoverZone={setHoveredZone}
                    onChoose={handleChooseG1}
                  />
                </AnimatePresence>
              </div>

              {/* RIGHT SIDE: RED MAILBOX (TOP) + GORGON (BOTTOM) */}
              <div className="g1-side-col g1-side-right">
                <motion.button
                  ref={mailboxRef}
                  type="button"
                  className={`g1-side-box box-mailbox ${hoveredZone === 'kongsi' ? 'is-active' : ''}`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleChooseG1('kongsi')}
                  disabled={Boolean(feedback) || Boolean(flyDirection)}
                >
                  <PublicMailboxArt active={hoveredZone === 'kongsi'} />
                  <div className="g1-side-box-title">
                    <Mail size={22} strokeWidth={3} />
                    <span>{pickText(GAME1_COPY.mailboxTitle, langMode)}</span>
                  </div>
                </motion.button>

                <motion.img
                  src="/assets/gorgon.png"
                  alt="Gorgon"
                  className="g1-corner-mascot"
                  animate={
                    hoveredZone === 'kongsi'
                      ? { scale: 1.12, y: -10, rotate: 6 }
                      : { scale: 1, y: [0, -5, 0], rotate: [-2, 2, -2] }
                  }
                  transition={
                    hoveredZone === 'kongsi'
                      ? { type: 'spring', stiffness: 300, damping: 18 }
                      : { repeat: Infinity, duration: 2.8, ease: 'easeInOut' }
                  }
                />
              </div>
            </motion.section>
          )}

          {/* GAME 1 SIMPLE VICTORY */}
          {activeModule === 'game1' && g1Victory && (
            <motion.section
              key="g1-victory"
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
                  <span>{pickText(GAME1_COPY.victoryTitle, langMode)}</span>
                </div>
                <div className="star-row">
                  {roundCards.map((c) => (
                    <StarSlot key={c.id} filled />
                  ))}
                </div>
                <div className="victory-actions">
                  <button
                    type="button"
                    className="storybook-btn btn-mint btn-lg"
                    onClick={() => {
                      soundEngine.playPop();
                      startFreshGame1();
                    }}
                  >
                    <RotateCcw size={21} strokeWidth={2.8} />
                    <span>{pickText(HUB_COPY.playAgain, langMode)}</span>
                  </button>
                  <button
                    type="button"
                    className="storybook-btn btn-coral btn-lg"
                    onClick={() => navigateModule('game2')}
                  >
                    <span>{pickText(HUB_COPY.nextGame, langMode)}</span>
                    <ArrowRight size={21} strokeWidth={2.8} />
                  </button>
                  <button
                    type="button"
                    className="storybook-btn btn-sunshine btn-lg"
                    onClick={() => navigateModule('hub')}
                  >
                    <LayoutGrid size={21} strokeWidth={2.6} />
                    <span>{pickText(HUB_COPY.backToHub, langMode)}</span>
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {/* ================= GAME 2 ================= */}
          {activeModule === 'game2' && (
            <ScamBustersGame
              key={`g2-${g2SessionKey}`}
              langMode={langMode}
              onProgressChange={setG2Progress}
              onComplete={() => markGameCompleted('game2')}
              onGoHub={() => navigateModule('hub')}
              onGoNextGame={() => navigateModule('game3')}
            />
          )}

          {/* ================= GAME 3 ================= */}
          {activeModule === 'game3' && (
            <PasswordForgeGame
              key={`g3-${g3SessionKey}`}
              langMode={langMode}
              onStatusChange={setG3Status}
              onComplete={() => markGameCompleted('game3')}
              onGoHub={() => navigateModule('hub')}
              onGoNextGame={() => navigateModule('game4')}
            />
          )}

          {/* ================= GAME 4 ================= */}
          {activeModule === 'game4' && (
            <DigitalFootprintGame
              key={`g4-${g4SessionKey}`}
              langMode={langMode}
              onProgressChange={setG4Progress}
              onComplete={() => markGameCompleted('game4')}
              onGoHub={() => navigateModule('hub')}
              onGoGame1={() => navigateModule('game1')}
            />
          )}

          {/* ================= GRAND FINALE: ALL 4 GAMES COMPLETED ("TAHNIAH!") ================= */}
          {activeModule === 'grand-finale' && (
            <motion.section
              key="grand-finale"
              className="grand-finale-screen"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              <div className="grand-finale-card">
                <div className="grand-trophy-stage">
                  <motion.img
                    src="/assets/kapten-siber.png"
                    alt="Kapten Siber"
                    className="grand-mascot"
                    animate={{ y: [0, -12, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  />
                  <motion.div
                    className="grand-trophy-circle"
                    animate={{ rotate: [-6, 6, -6], scale: [1, 1.07, 1] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                  >
                    <Trophy size={54} strokeWidth={2.4} />
                  </motion.div>
                </div>

                <div className="hero-medal-pill grand-champion-pill">
                  <Award size={22} strokeWidth={2.8} />
                  <span>{pickText(HUB_COPY.grandChampionBadge, langMode)}</span>
                </div>

                <h1 className="grand-congrats-title">
                  🎉 {pickText(HUB_COPY.grandCongratsTitle, langMode)} 🎉
                </h1>

                <p className="grand-congrats-sub">
                  {pickText(HUB_COPY.grandCongratsSubtitle, langMode)}
                </p>

                {/* All 4 Completed Mission Stamps */}
                <div className="grand-stamps-row">
                  {(['game1', 'game2', 'game3', 'game4'] as GameId[]).map((g, idx) => (
                    <div key={g} className="grand-stamp-chip">
                      <CheckCircle2 size={18} strokeWidth={3} />
                      <span>Game {idx + 1}</span>
                    </div>
                  ))}
                </div>

                <div className="victory-actions">
                  <button
                    type="button"
                    className="storybook-btn btn-mint btn-xl"
                    onClick={() => {
                      setCompletedGames([]);
                      navigateModule('game1');
                    }}
                  >
                    <RotateCcw size={22} strokeWidth={2.8} />
                    <span>{pickText(HUB_COPY.grandRestartBtn, langMode)}</span>
                  </button>
                  <button
                    type="button"
                    className="storybook-btn btn-sunshine btn-xl"
                    onClick={() => navigateModule('hub')}
                  >
                    <LayoutGrid size={22} strokeWidth={2.6} />
                    <span>{pickText(HUB_COPY.backToHub, langMode)}</span>
                  </button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Game 1 Feedback Modal */}
      <AnimatePresence>
        {activeModule === 'game1' && feedback && (
          <FeedbackModal
            card={feedback.card}
            chosen={feedback.chosen}
            isCorrect={feedback.isCorrect}
            isLastCard={currentIndex + 1 >= roundCards.length}
            langMode={langMode}
            onNext={handleNextCardG1}
            onRetry={handleRetryCardG1}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
