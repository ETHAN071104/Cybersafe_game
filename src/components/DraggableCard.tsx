import React from 'react';
import { motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import {
  type ChoiceType,
  type GameCard,
  type LangMode,
  GAME1_COPY,
  HUB_COPY,
  pickText,
} from '../data/gameData';
import { soundEngine } from '../utils/sound';

interface DraggableCardProps {
  card: GameCard;
  langMode: LangMode;
  disabled: boolean;
  flyDirection: ChoiceType | null;
  vaultRef: React.RefObject<HTMLButtonElement | null>;
  mailboxRef: React.RefObject<HTMLButtonElement | null>;
  onHoverZone: (zone: ChoiceType | null) => void;
  onChoose: (choice: ChoiceType) => void;
}

export const DraggableCard: React.FC<DraggableCardProps> = ({
  card,
  langMode,
  disabled,
  flyDirection,
  vaultRef,
  mailboxRef,
  onHoverZone,
  onChoose,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const simpanStampOpacity = useTransform(x, [-110, -35], [1, 0]);
  const kongsiStampOpacity = useTransform(x, [35, 110], [0, 1]);

  const cardTitle = pickText(card.title, langMode);

  const detectDropZone = (pointX: number, pointY: number, offsetX: number): ChoiceType | null => {
    const vRect = vaultRef.current?.getBoundingClientRect();
    const mRect = mailboxRef.current?.getBoundingClientRect();

    const pad = 32;
    if (
      vRect &&
      pointX >= vRect.left - pad &&
      pointX <= vRect.right + pad &&
      pointY >= vRect.top - pad &&
      pointY <= vRect.bottom + pad
    ) {
      return 'simpan';
    }
    if (
      mRect &&
      pointX >= mRect.left - pad &&
      pointX <= mRect.right + pad &&
      pointY >= mRect.top - pad &&
      pointY <= mRect.bottom + pad
    ) {
      return 'kongsi';
    }

    if (offsetX < -80) return 'simpan';
    if (offsetX > 80) return 'kongsi';
    return null;
  };

  const handleDragStart = () => {
    soundEngine.playPop();
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    onHoverZone(detectDropZone(info.point.x, info.point.y, info.offset.x));
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const zone = detectDropZone(info.point.x, info.point.y, info.offset.x);
    onHoverZone(null);
    if (zone && !disabled) {
      onChoose(zone);
    }
  };

  // Fly purely LEFT into Safe or RIGHT into Mailbox!
  const exitAnimation =
    flyDirection === 'simpan'
      ? { x: -320, y: -15, scale: 0.42, rotate: -18, opacity: 0 }
      : flyDirection === 'kongsi'
      ? { x: 320, y: -15, scale: 0.42, rotate: 18, opacity: 0 }
      : { scale: 0.85, opacity: 0 };

  return (
    <motion.div
      key={card.id}
      className="story-card story-card-simple"
      style={{ x, y, rotate }}
      initial={{ scale: 0.8, y: -24, opacity: 0 }}
      animate={flyDirection ? exitAnimation : { scale: 1, y: 0, x: 0, opacity: 1, rotate: 0 }}
      exit={exitAnimation}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      drag={!disabled && !flyDirection}
      dragSnapToOrigin
      dragElastic={0.85}
      whileDrag={{ scale: 1.05, cursor: 'grabbing', zIndex: 40 }}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
    >
      <motion.div className="card-stamp stamp-simpan" style={{ opacity: simpanStampOpacity }}>
        🔒 {pickText(GAME1_COPY.stampSimpan, langMode)}
      </motion.div>
      <motion.div className="card-stamp stamp-kongsi" style={{ opacity: kongsiStampOpacity }}>
        📮 {pickText(GAME1_COPY.stampKongsi, langMode)}
      </motion.div>

      <div className="card-washi-tape" aria-hidden="true" />

      {/* Big Title Above / Clean Picture Frame */}
      <h2 className="card-title-big">{cardTitle}</h2>

      <div className="card-art-frame card-art-big">
        <img src={card.imageUrl} alt={cardTitle} className="card-art-img" draggable={false} />
      </div>

      {/* Simple Listen Button Only */}
      <button
        type="button"
        className="card-speak-btn simple-listen-btn"
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.speak(cardTitle, langMode);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={pickText(HUB_COPY.listen, langMode)}
      >
        <Volume2 size={18} strokeWidth={2.8} />
        <span>{pickText(HUB_COPY.listen, langMode)}</span>
      </button>
    </motion.div>
  );
};
