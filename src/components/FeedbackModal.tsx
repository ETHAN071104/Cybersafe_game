import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react';
import {
  type ChoiceType,
  type GameCard,
  type LangMode,
  GAME1_COPY,
  pickText,
} from '../data/gameData';
import { soundEngine } from '../utils/sound';

interface FeedbackModalProps {
  card: GameCard;
  chosen: ChoiceType;
  isCorrect: boolean;
  isLastCard: boolean;
  langMode: LangMode;
  onNext: () => void;
  onRetry: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  card,
  chosen,
  isCorrect,
  isLastCard,
  langMode,
  onNext,
  onRetry,
}) => {
  const gorgonPeeked = !isCorrect && card.answer === 'simpan' && chosen === 'kongsi';
  const feedbackText = pickText(isCorrect ? card.correctFeedback : card.wrongFeedback, langMode);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isCorrect) onNext();
        else onRetry();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCorrect, onNext, onRetry]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={`feedback-card feedback-simple ${isCorrect ? 'feedback-correct' : 'feedback-oops'}`}
        initial={{ scale: 0.75, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      >
        <motion.img
          src={gorgonPeeked ? '/assets/gorgon.png' : '/assets/kapten-siber.png'}
          alt={gorgonPeeked ? 'Gorgon' : 'Kapten Siber'}
          className="feedback-mascot-img"
          animate={gorgonPeeked ? { rotate: [-6, 6, -4, 0] } : { y: [0, -10, 0] }}
          transition={{ duration: 0.6 }}
        />

        <div className={`feedback-status-badge ${isCorrect ? 'badge-mint' : 'badge-coral'}`}>
          {isCorrect ? <ShieldCheck size={22} strokeWidth={2.8} /> : <AlertTriangle size={22} strokeWidth={2.8} />}
          <span>{pickText(isCorrect ? GAME1_COPY.correctHeader : GAME1_COPY.wrongHeader, langMode)}</span>
        </div>

        <p className="feedback-big-simple">{feedbackText}</p>

        {isCorrect ? (
          <button
            type="button"
            className="storybook-btn btn-mint btn-xl feedback-cta"
            onClick={() => {
              soundEngine.playPop();
              onNext();
            }}
          >
            <span>
              {isLastCard
                ? pickText(GAME1_COPY.finishBtn, langMode)
                : pickText(GAME1_COPY.nextCardBtn, langMode)}
            </span>
            <ArrowRight size={24} strokeWidth={3} />
          </button>
        ) : (
          <button
            type="button"
            className="storybook-btn btn-sunshine btn-xl feedback-cta"
            onClick={() => {
              soundEngine.playPop();
              onRetry();
            }}
          >
            <RotateCcw size={22} strokeWidth={2.8} />
            <span>{pickText(GAME1_COPY.tryAgainBtn, langMode)}</span>
          </button>
        )}
      </motion.div>
    </motion.div>
  );
};
