import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Lock,
  Search,
  KeyRound,
  Footprints,
  Sparkles,
  ChevronDown,
  Volume2,
  Shield,
  Flame,
  Trophy,
} from 'lucide-react';
import { type LangMode, HUB_COPY, pickText } from '../data/gameData';
import { soundEngine } from '../utils/sound';

export type HubGameId = 'game1' | 'game2' | 'game3' | 'game4';

interface HomePageProps {
  langMode: LangMode;
  completedGames: HubGameId[];
  onSelectGame: (game: HubGameId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  langMode,
  completedGames,
  onSelectGame,
}) => {
  const mascotsRef = useRef<HTMLDivElement | null>(null);

  const scrollToMascots = () => {
    soundEngine.playPop();
    mascotsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const gameCards: Array<{
    id: HubGameId;
    num: string;
    badge: { bm: string; en: string };
    title: { bm: string; en: string };
    artUrl: string;
    artStyle: 'photo' | 'wide';
    cardClass: string;
    pillClass: string;
    btnClass: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'game1',
      num: '01',
      badge: HUB_COPY.game1Badge,
      title: HUB_COPY.game1Title,
      artUrl: '/assets/card-address.jpg',
      artStyle: 'photo',
      cardClass: 'hp-card-g1',
      pillClass: 'pill-g1',
      btnClass: 'btn-mint',
      icon: <Lock size={14} strokeWidth={2.8} />,
    },
    {
      id: 'game2',
      num: '02',
      badge: HUB_COPY.game2Badge,
      title: HUB_COPY.game2Title,
      artUrl: '/assets/game2-robux-trap.jpg',
      artStyle: 'wide',
      cardClass: 'hp-card-g2',
      pillClass: 'pill-g2',
      btnClass: 'btn-coral',
      icon: <Search size={14} strokeWidth={2.8} />,
    },
    {
      id: 'game3',
      num: '03',
      badge: HUB_COPY.game3Badge,
      title: HUB_COPY.game3Title,
      artUrl: '/assets/card-password.jpg',
      artStyle: 'photo',
      cardClass: 'hp-card-g3',
      pillClass: 'pill-g3',
      btnClass: 'btn-royal',
      icon: <KeyRound size={14} strokeWidth={2.8} />,
    },
    {
      id: 'game4',
      num: '04',
      badge: HUB_COPY.game4Badge,
      title: HUB_COPY.game4Title,
      artUrl: '/assets/game4-cartoon-avatar.jpg',
      artStyle: 'photo',
      cardClass: 'hp-card-g4',
      pillClass: 'pill-g4',
      btnClass: 'btn-rainbow',
      icon: <Footprints size={14} strokeWidth={2.8} />,
    },
  ];

  return (
    <motion.div
      key="homepage"
      className="hp-wrapper"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {/* ================= TOP HERO + 4 GAME SELECTION ================= */}
      <section className="hp-hero-section">
        <div className="hp-hero-banner">
          <motion.img
            src="/assets/kapten-siber.png"
            alt="Kapten Siber"
            className="hp-banner-mascot hp-banner-left"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.1, ease: 'easeInOut' }}
          />

          <div className="hp-hero-center">
            <div className="age-ribbon hp-hero-ribbon">
              <Sparkles size={15} strokeWidth={2.7} />
              <span>{pickText(HUB_COPY.heroRibbon, langMode)}</span>
              {completedGames.length > 0 && (
                <span className="hp-ribbon-progress">⭐ {completedGames.length}/4</span>
              )}
            </div>
            <h1 className="hp-hero-title">{pickText(HUB_COPY.hubTitle, langMode)}</h1>
          </div>

          <motion.img
            src="/assets/gorgon.png"
            alt="Gorgon"
            className="hp-banner-mascot hp-banner-right"
            animate={{ y: [0, -5, 0], rotate: [-2.5, 2.5, -2.5] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          />
        </div>

        {/* 4 STORYBOOK GAME CARDS (2x2 GRID) */}
        <div className="hp-games-grid">
          {gameCards.map((g, idx) => {
            const isDone = completedGames.includes(g.id);
            return (
              <motion.button
                key={g.id}
                type="button"
                className={`hp-game-card ${g.cardClass}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, type: 'spring', stiffness: 280, damping: 22 }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectGame(g.id)}
              >
                {/* Decorative top accent stripe */}
                <div className="hp-card-header">
                  <div className="hp-card-badges">
                    <span className={`hub-age-pill ${g.pillClass}`}>
                      {g.icon}
                      {pickText(g.badge, langMode)}
                    </span>
                    {isDone && (
                      <span className="hub-done-pill">
                        {pickText(HUB_COPY.completedTag, langMode)}
                      </span>
                    )}
                  </div>
                  <span className="hp-game-num">{g.num}</span>
                </div>

                {/* Center Artwork Frame + Big Title */}
                <div className="hp-card-body">
                  <div className={`hp-art-sticker ${g.artStyle === 'wide' ? 'art-wide' : ''}`}>
                    <img src={g.artUrl} alt={pickText(g.title, langMode)} />
                  </div>
                  <h2 className="hp-card-title">{pickText(g.title, langMode)}</h2>
                </div>

                {/* Big Tactile Play Button */}
                <span className={`storybook-btn ${g.btnClass} btn-lg hp-play-cta`}>
                  <Play size={20} fill="currentColor" strokeWidth={2.5} />
                  <span>{pickText(HUB_COPY.playNow, langMode)}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Smooth Scroll Cue Down to Mascots */}
        <motion.button
          type="button"
          className="hp-scroll-cue"
          onClick={scrollToMascots}
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
        >
          <span>{pickText(HUB_COPY.scrollToMascots, langMode)}</span>
          <ChevronDown size={20} strokeWidth={3} />
        </motion.button>
      </section>

      {/* ================= SCROLL-DOWN SECTION: MEET OUR 2 MASCOTS ================= */}
      <section ref={mascotsRef} className="hp-mascots-section">
        <div className="hp-section-divider" aria-hidden="true">
          <span className="divider-line" />
          <span className="divider-star">✨ 🛡️ 👾 ✨</span>
          <span className="divider-line" />
        </div>

        <div className="hp-mascots-header">
          <h2 className="hp-mascots-title">{pickText(HUB_COPY.mascotsHeading, langMode)}</h2>
          <p className="hp-mascots-sub">{pickText(HUB_COPY.mascotsTagline, langMode)}</p>
        </div>

        <div className="hp-mascots-grid">
          {/* MASCOT 1: KAPTEN SIBER */}
          <motion.article
            className="hp-mascot-profile profile-hero"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <div className="hp-profile-stage stage-hero">
              <span className="hp-role-pill role-hero">
                <Shield size={16} strokeWidth={2.8} />
                {pickText(HUB_COPY.kaptenRole, langMode)}
              </span>
              <motion.img
                src="/assets/kapten-siber.png"
                alt="Kapten Siber"
                className="hp-profile-img"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              />
            </div>

            <div className="hp-profile-content">
              <div className="hp-profile-name-row">
                <h3 className="hp-profile-name">Kapten Siber</h3>
                <button
                  type="button"
                  className="hp-voice-btn"
                  onClick={() =>
                    soundEngine.speak(pickText(HUB_COPY.kaptenSpeech, langMode), langMode)
                  }
                >
                  <Volume2 size={16} strokeWidth={2.8} />
                  <span>{pickText(HUB_COPY.listen, langMode)}</span>
                </button>
              </div>

              <div className="hp-profile-quote quote-hero">
                “{pickText(HUB_COPY.kaptenSpeech, langMode)}”
              </div>

              <p className="hp-profile-bio">{pickText(HUB_COPY.kaptenBio, langMode)}</p>

              <div className="hp-trait-row">
                {HUB_COPY.kaptenTraits.map((trait, i) => (
                  <span key={i} className="hp-trait-chip trait-hero">
                    {pickText(trait, langMode)}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          {/* MASCOT 2: GORGON */}
          <motion.article
            className="hp-mascot-profile profile-villain"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
          >
            <div className="hp-profile-stage stage-villain">
              <span className="hp-role-pill role-villain">
                <Flame size={16} strokeWidth={2.8} />
                {pickText(HUB_COPY.gorgonRole, langMode)}
              </span>
              <motion.img
                src="/assets/gorgon.png"
                alt="Gorgon"
                className="hp-profile-img"
                animate={{ y: [0, -6, 0], rotate: [-2.5, 2.5, -2.5] }}
                transition={{ repeat: Infinity, duration: 2.7, ease: 'easeInOut' }}
              />
            </div>

            <div className="hp-profile-content">
              <div className="hp-profile-name-row">
                <h3 className="hp-profile-name">Gorgon</h3>
                <button
                  type="button"
                  className="hp-voice-btn"
                  onClick={() =>
                    soundEngine.speak(pickText(HUB_COPY.gorgonSpeech, langMode), langMode)
                  }
                >
                  <Volume2 size={16} strokeWidth={2.8} />
                  <span>{pickText(HUB_COPY.listen, langMode)}</span>
                </button>
              </div>

              <div className="hp-profile-quote quote-villain">
                “{pickText(HUB_COPY.gorgonSpeech, langMode)}”
              </div>

              <p className="hp-profile-bio">{pickText(HUB_COPY.gorgonBio, langMode)}</p>

              <div className="hp-trait-row">
                {HUB_COPY.gorgonTraits.map((trait, i) => (
                  <span key={i} className="hp-trait-chip trait-villain">
                    {pickText(trait, langMode)}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Bottom Storybook Call-to-Action Ribbon */}
        <div className="hp-bottom-cta-banner">
          <div className="hp-bottom-cta-text">
            <Trophy size={26} strokeWidth={2.6} className="hp-cta-trophy" />
            <span>{pickText(HUB_COPY.footerBannerText, langMode)}</span>
          </div>
          <button
            type="button"
            className="storybook-btn btn-mint btn-lg"
            onClick={() => onSelectGame('game1')}
          >
            <Play size={20} fill="currentColor" strokeWidth={2.5} />
            <span>{pickText(HUB_COPY.startJourneyBtn, langMode)}</span>
          </button>
        </div>
      </section>
    </motion.div>
  );
};
