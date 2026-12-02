import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Award, Volume2, LayoutGrid, CheckCircle2 } from 'lucide-react';
import {
  type LangMode,
  FOOTPRINT_QUESTIONS,
  FOOTPRINT_CHOICES,
  GAME4_COPY,
  HUB_COPY,
  pickText,
} from '../data/gameData';
import { soundEngine } from '../utils/sound';
import { StarSlot } from './StorybookArt';

interface DigitalFootprintGameProps {
  langMode: LangMode;
  onProgressChange: (info: { playing: boolean; current: number; solved: number; total: number }) => void;
  onComplete: () => void;
  onGoHub: () => void;
  onGoGame1: () => void;
}

export const DigitalFootprintGame: React.FC<DigitalFootprintGameProps> = ({
  langMode,
  onProgressChange,
  onComplete,
  onGoHub,
  onGoGame1,
}) => {
  const [screen, setScreen] = useState<'playing' | 'victory'>('playing');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const questions = FOOTPRINT_QUESTIONS;
  const currentQ = questions[currentIndex];

  useEffect(() => {
    onProgressChange({
      playing: screen === 'playing',
      current: currentIndex + 1,
      solved: solvedCount,
      total: questions.length,
    });
  }, [screen, currentIndex, solvedCount, questions.length, onProgressChange]);

  const fireConfetti = useCallback((big = false) => {
    const colors = ['#F97316', '#FACC15', '#10B981', '#38BDF8', '#A855F7'];
    confetti({ particleCount: big ? 85 : 40, spread: big ? 88 : 65, origin: { y: 0.56 }, colors });
  }, []);

  const resetGame = () => {
    soundEngine.playPop();
    setCurrentIndex(0);
    setSolvedCount(0);
    setSelectedChoice(null);
    setStatus('idle');
    setScreen('playing');
  };

  const handleChoose = (choiceId: string) => {
    if (status === 'correct' || !currentQ) return;
    soundEngine.stopSpeech();
    setSelectedChoice(choiceId);

    if (choiceId === currentQ.correctChoiceId) {
      setStatus('correct');
      soundEngine.playRainbowMatch();
      fireConfetti(false);
      setSolvedCount((c) => Math.max(c, currentIndex + 1));

      setTimeout(() => {
        setSelectedChoice(null);
        setStatus('idle');
        if (currentIndex + 1 >= questions.length) {
          setScreen('victory');
          soundEngine.playVictory();
          fireConfetti(true);
          onComplete();
        } else {
          setCurrentIndex((i) => i + 1);
        }
      }, 950);
    } else {
      setStatus('wrong');
      soundEngine.playGentleOops();
      setTimeout(() => {
        setStatus('idle');
        setSelectedChoice(null);
      }, 800);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {/* ================= GAME 4 SIMPLE QUIZ (1 BIG TITLE + PHOTO + 3 BIG CHOICES) ================= */}
      {screen === 'playing' && currentQ && (
        <motion.section
          key={currentQ.id}
          className="g4-quiz-stage"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          {/* BIG QUESTION TITLE ROW (A + Big Bold Title — NO subtitles!) */}
          <div className="g4-quiz-title-row">
            <span className="g4-letter-pill">{currentQ.letter}</span>
            <h1 className="g4-big-question-title">
              {pickText(currentQ.questionTitle, langMode)}
            </h1>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => soundEngine.speak(pickText(currentQ.questionTitle, langMode), langMode)}
              aria-label={pickText(HUB_COPY.listen, langMode)}
            >
              <Volume2 size={20} strokeWidth={2.8} />
            </button>
          </div>

          {/* BIG CENTER ILLUSTRATION CARD */}
          <div className="g4-photo-frame">
            <img
              src={currentQ.imageUrl}
              alt={pickText(currentQ.questionTitle, langMode)}
              className="g4-photo-img"
            />
            <AnimatePresence>
              {status !== 'idle' && (
                <motion.div
                  className={`g4-photo-toast ${status === 'correct' ? 'toast-ok' : 'toast-no'}`}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {status === 'correct'
                    ? `✅ ${pickText(GAME4_COPY.correctToast, langMode)}`
                    : `🤔 ${pickText(GAME4_COPY.wrongToast, langMode)}`}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3 BIG CHOICE BUTTONS (#1, #2, #3 — BIG TEXT ONLY, NO SUBTITLES!) */}
          <div className="g4-choices-row">
            {FOOTPRINT_CHOICES.map((choice, idx) => {
              const isSelected = selectedChoice === choice.id;
              const isCorrectChoice = isSelected && status === 'correct';
              const isWrongChoice = isSelected && status === 'wrong';

              return (
                <motion.button
                  key={choice.id}
                  type="button"
                  className={`g4-choice-btn ${isCorrectChoice ? 'choice-ok' : ''} ${
                    isWrongChoice ? 'choice-no' : ''
                  }`}
                  whileHover={status !== 'correct' ? { scale: 1.03, y: -3 } : undefined}
                  whileTap={status !== 'correct' ? { scale: 0.96 } : undefined}
                  animate={isWrongChoice ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => handleChoose(choice.id)}
                  disabled={status === 'correct'}
                >
                  <span className="g4-choice-num">
                    {isCorrectChoice ? <CheckCircle2 size={18} strokeWidth={3} /> : `#${idx + 1}`}
                  </span>
                  <span className="g4-choice-big-text">
                    {pickText(choice.label, langMode)}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* ================= SIMPLE VICTORY SCREEN ================= */}
      {screen === 'victory' && (
        <motion.section
          key="g4-victory"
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
              <span>{pickText(GAME4_COPY.victoryTitle, langMode)}</span>
            </div>
            <div className="star-row">
              {questions.map((q) => (
                <StarSlot key={q.id} filled />
              ))}
            </div>
            <p className="feedback-big-simple">{pickText(GAME4_COPY.goldenRule, langMode)}</p>
            <div className="victory-actions">
              <button type="button" className="storybook-btn btn-rainbow btn-lg" onClick={resetGame}>
                <RotateCcw size={21} strokeWidth={2.8} />
                <span>{pickText(HUB_COPY.playAgain, langMode)}</span>
              </button>
              <button type="button" className="storybook-btn btn-mint btn-lg" onClick={onGoGame1}>
                <span>Game 1</span>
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
  );
};
