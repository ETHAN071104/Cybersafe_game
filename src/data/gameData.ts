export type LangMode = 'bm' | 'en';
export type ChoiceType = 'simpan' | 'kongsi';
export type ScamVerdict = 'safe' | 'trap';

export interface LocalizedText {
  bm: string;
  en: string;
}

export function pickText(text: LocalizedText, lang: LangMode): string {
  return lang === 'bm' ? text.bm : text.en;
}

/* =========================================================
   HUB / SHARED NAVIGATION (SIMPLE, BIG TEXT ONLY)
   ========================================================= */
export const HUB_COPY = {
  hubTitle: {
    bm: 'Pilih Permainan!',
    en: 'Pick a Game!',
  },
  backToHub: {
    bm: 'Utama',
    en: 'Home',
  },
  game1Badge: {
    bm: 'Game 1 • 4–8 Tahun',
    en: 'Game 1 • Ages 4–8',
  },
  game1Title: {
    bm: 'Kongsi atau Simpan?',
    en: 'Secret Vault vs. Public',
  },
  game2Badge: {
    bm: 'Game 2 • 7–12 Tahun',
    en: 'Game 2 • Ages 7–12',
  },
  game2Title: {
    bm: 'Pemburu Penipu',
    en: 'Scam Busters',
  },
  game3Badge: {
    bm: 'Game 3 • 8–12 Tahun',
    en: 'Game 3 • Ages 8–12',
  },
  game3Title: {
    bm: 'Kubu Kata Laluan',
    en: 'Password Forge',
  },
  game4Badge: {
    bm: 'Game 4 • 9–12 Tahun',
    en: 'Game 4 • Ages 9–12',
  },
  game4Title: {
    bm: 'Jejak Digital',
    en: 'Digital Footprint',
  },
  playNow: {
    bm: 'Main!',
    en: 'Play!',
  },
  playAgain: {
    bm: 'Main Lagi!',
    en: 'Play Again!',
  },
  nextGame: {
    bm: 'Permainan Seterusnya',
    en: 'Next Game',
  },
  listen: {
    bm: 'Dengar',
    en: 'Listen',
  },
  completedTag: {
    bm: 'Selesai ✓',
    en: 'Done ✓',
  },
  grandCongratsTitle: {
    bm: 'TAHNIAH!',
    en: 'CONGRATULATIONS!',
  },
  grandCongratsSubtitle: {
    bm: 'Kamu Berjaya Tamatkan Semua Misi UMCyberSafe!',
    en: 'You Completed All UMCyberSafe Missions!',
  },
  grandChampionBadge: {
    bm: 'Juara UMCyberSafe!',
    en: 'UMCyberSafe Champion!',
  },
  grandRestartBtn: {
    bm: 'Main Semula (Game 1)',
    en: 'Start Again (Game 1)',
  },
  heroRibbon: {
    bm: 'Taman Siber Kanak-Kanak',
    en: 'Kids Cyber Safety Playground',
  },
  scrollToMascots: {
    bm: 'Kenali Maskot Kami!',
    en: 'Meet Our Mascots!',
  },
  mascotsHeading: {
    bm: 'Kenali Maskot Kami!',
    en: 'Meet Our Mascots!',
  },
  mascotsTagline: {
    bm: 'Dua watak utama dalam pengembaraan UMCyberSafe!',
    en: 'The two stars of our UMCyberSafe adventure!',
  },
  kaptenRole: {
    bm: 'Pelindung Siber',
    en: 'Cyber Guardian',
  },
  kaptenBio: {
    bm: 'Tapir Malaya berani dengan jubah biru! Kapten Siber membantu kanak-kanak menjaga rahsia, mengesan penipu, dan membina kata laluan kebal.',
    en: 'A brave Malayan Tapir in a royal blue cape! Kapten Siber helps kids guard secrets, spot scams, and build super strong passwords.',
  },
  kaptenSpeech: {
    bm: 'Hai kawan! Saya Kapten Siber! Jom belajar jadi wira internet yang bijak dan selamat!',
    en: 'Hi friend! I’m Kapten Siber! Let’s become smart, kind, and safe cyber heroes together!',
  },
  kaptenTraits: [
    { bm: '🛡️ Jaga Rahsia', en: '🛡️ Guards Secrets' },
    { bm: '🔎 Kesan Penipu', en: '🔎 Spots Scams' },
    { bm: '🏹 Lawan Gorgon', en: '🏹 Defeats Gorgon' },
  ],
  gorgonRole: {
    bm: 'Raksasa Data Nakal',
    en: 'Sneaky Data Monster',
  },
  gorgonBio: {
    bm: 'Raksasa ungu yang tamak data! Gorgon suka mencuri kata laluan lemah, menipu dengan hadiah percuma palsu, dan mengintai lokasi terbuka.',
    en: 'A greedy purple data monster! Gorgon loves stealing weak passwords, tricking kids with fake free prizes, and peeking at public locations.',
  },
  gorgonSpeech: {
    bm: 'Hehe! Saya Gorgon! Kalau kata laluan kamu lemah seperti 123456, saya nak pecah masuk!',
    en: 'Hehe! I’m Gorgon! If your password is weak like 123456, I’m sneaking right in!',
  },
  gorgonTraits: [
    { bm: '🔑 Curi Kata Laluan', en: '🔑 Steals Passwords' },
    { bm: '🎁 Hadiah Palsu', en: '🎁 Fake Prizes' },
    { bm: '📍 Intai Lokasi', en: '📍 Peeks Locations' },
  ],
  footerBannerText: {
    bm: 'Siap sedia jadi Juara UMCyberSafe?',
    en: 'Ready to become a UMCyberSafe Champion?',
  },
  startJourneyBtn: {
    bm: 'Mula Dari Game 1!',
    en: 'Start From Game 1!',
  },
};

/* =========================================================
   GAME 1: SECRET VAULT (LEFT) VS MAILBOX (RIGHT) — SIMPLE
   ========================================================= */
export interface GameCard {
  id: 'address' | 'food' | 'uniform' | 'password' | 'cartoon';
  answer: ChoiceType;
  imageUrl: string;
  title: LocalizedText;
  correctFeedback: LocalizedText;
  wrongFeedback: LocalizedText;
}

export const ALL_GAME_CARDS: GameCard[] = [
  {
    id: 'address',
    answer: 'simpan',
    imageUrl: '/assets/card-address.jpg',
    title: { bm: 'Alamat Rumah', en: 'Home Address' },
    correctFeedback: {
      bm: 'Syabas! Alamat rumah ialah rahsia!',
      en: 'Awesome! Home address is a secret!',
    },
    wrongFeedback: {
      bm: 'Alamak! Jangan kongsi alamat rumah!',
      en: 'Oops! Never share your home address!',
    },
  },
  {
    id: 'food',
    answer: 'kongsi',
    imageUrl: '/assets/card-food.jpg',
    title: { bm: 'Makanan Kegemaran', en: 'Favorite Food' },
    correctFeedback: {
      bm: 'Betul! Makanan kegemaran selamat dikongsi!',
      en: 'Great! Favorite food is safe to share!',
    },
    wrongFeedback: {
      bm: 'Eh! Makanan kegemaran selamat dikongsi!',
      en: 'Hey! Favorite food is safe to share!',
    },
  },
  {
    id: 'uniform',
    answer: 'simpan',
    imageUrl: '/assets/card-uniform.jpg',
    title: { bm: 'Gambar Baju Sekolah', en: 'School Uniform Photo' },
    correctFeedback: {
      bm: 'Pandai! Lencana sekolah mesti disimpan!',
      en: 'Smart! Keep school badges secret!',
    },
    wrongFeedback: {
      bm: 'Hati-hati! Lencana sekolah dedah lokasi kamu!',
      en: 'Watch out! School badges show where you study!',
    },
  },
  {
    id: 'password',
    answer: 'simpan',
    imageUrl: '/assets/card-password.jpg',
    title: { bm: 'Kata Laluan', en: 'Password' },
    correctFeedback: {
      bm: 'Hebat! Kata laluan macam kunci rumah!',
      en: 'Awesome! Passwords are like house keys!',
    },
    wrongFeedback: {
      bm: 'Oh tidak! Jangan beri kata laluan!',
      en: 'Oh no! Never share your password!',
    },
  },
  {
    id: 'cartoon',
    answer: 'kongsi',
    imageUrl: '/assets/card-cartoon.jpg',
    title: { bm: 'Kartun Kegemaran', en: 'Favorite Cartoon' },
    correctFeedback: {
      bm: 'Tepat! Kartun kegemaran selamat dikongsi!',
      en: 'Yay! Favorite cartoons are safe to share!',
    },
    wrongFeedback: {
      bm: 'Jangan risau! Kartun selamat dikongsi!',
      en: 'No worries! Cartoons are safe to share!',
    },
  },
];

export const GAME1_COPY = {
  headerTag: { bm: 'Game 1', en: 'Game 1' },
  vaultTitle: { bm: 'SIMPAN', en: 'KEEP SECRET' },
  mailboxTitle: { bm: 'KONGSI', en: 'SHARE' },
  stampSimpan: { bm: 'SIMPAN!', en: 'SECRET!' },
  stampKongsi: { bm: 'KONGSI!', en: 'SHARE!' },
  correctHeader: { bm: 'Betul!', en: 'Correct!' },
  wrongHeader: { bm: 'Cuba Lagi!', en: 'Try Again!' },
  nextCardBtn: { bm: 'Seterusnya', en: 'Next' },
  finishBtn: { bm: 'Selesai!', en: 'Finish!' },
  tryAgainBtn: { bm: 'Cuba Lagi', en: 'Try Again' },
  victoryTitle: { bm: 'Tahniah, Wira Siber!', en: 'Yay, Cyber Hero!' },
  cardCounter: { bm: 'Kad', en: 'Card' },
};

export function pickRandomRoundCards(count = 4): GameCard[] {
  const pool = [...ALL_GAME_CARDS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/* =========================================================
   GAME 2: SCAM BUSTERS (ULTRA-SIMPLE, BIG TEXT ONLY!)
   ========================================================= */
export interface ScamLevel {
  id: 'robux-bait' | 'stranger-dm' | 'mama-chat' | 'fake-emergency';
  verdict: ScamVerdict;
  uiKind: 'game-popup' | 'game-dm' | 'family-whatsapp' | 'urgent-sms';
  senderName: LocalizedText;
  messageBody: LocalizedText;
  imageUrl?: string;
  correctFeedback: LocalizedText;
  wrongFeedback: LocalizedText;
}

export const SCAM_BUSTERS_LEVELS: ScamLevel[] = [
  {
    id: 'robux-bait',
    verdict: 'trap',
    uiKind: 'game-popup',
    senderName: { bm: '🎁 HADIAH PERCUMA!', en: '🎁 FREE PRIZE!' },
    messageBody: {
      bm: 'TAHNIAH! Klik sini dapat 1,000,000 Robux PERCUMA!',
      en: 'CONGRATS! Click here for 1,000,000 FREE Robux!',
    },
    imageUrl: '/assets/game2-robux-trap.jpg',
    correctFeedback: {
      bm: 'Betul! Hadiah percuma melampau ialah umpan!',
      en: 'Right! Free prizes too good to be true are traps!',
    },
    wrongFeedback: {
      bm: 'Awas! Itu perangkap si Gorgon!',
      en: 'Watch out! That is Gorgon’s trap!',
    },
  },
  {
    id: 'stranger-dm',
    verdict: 'trap',
    uiKind: 'game-dm',
    senderName: { bm: '👤 Orang Asing', en: '👤 Stranger' },
    messageBody: {
      bm: 'Hai adik, nama siapa? Tinggal kat mana?',
      en: 'Hi kiddo, what’s your name? Where do you live?',
    },
    correctFeedback: {
      bm: 'Hebat! Jangan balas orang asing — beritahu ibu bapa!',
      en: 'Awesome! Don’t reply to strangers — tell your parents!',
    },
    wrongFeedback: {
      bm: 'Hati-hati! Orang asing tak boleh tahu alamat kamu!',
      en: 'Careful! Strangers must not know where you live!',
    },
  },
  {
    id: 'mama-chat',
    verdict: 'safe',
    uiKind: 'family-whatsapp',
    senderName: { bm: 'Mama ❤️', en: 'Mom ❤️' },
    messageBody: {
      bm: 'Adik, nanti balik sekolah mama beli nasi ayam ya.',
      en: 'Sweetie, Mom will buy chicken rice after school.',
    },
    imageUrl: '/assets/game2-nasi-ayam.jpg',
    correctFeedback: {
      bm: 'Bijak! Mesej biasa daripada Mama selamat!',
      en: 'Smart! Normal messages from Mom are safe!',
    },
    wrongFeedback: {
      bm: 'Eh, ini mesej biasa daripada Mama — ia selamat!',
      en: 'Hey, that’s a normal message from Mom — it’s safe!',
    },
  },
  {
    id: 'fake-emergency',
    verdict: 'trap',
    uiKind: 'urgent-sms',
    senderName: { bm: '📱 Nombor Asing', en: '📱 Unknown Number' },
    messageBody: {
      bm: 'Ayah kemalangan! Cepat bagi nombor PIN bank ibu!',
      en: 'Dad had an accident! Quick send Mom’s bank PIN!',
    },
    correctFeedback: {
      bm: 'Cemerlang! Jangan panik — semak terus dengan ibu bapa!',
      en: 'Brilliant! Don’t panic — check with your parents first!',
    },
    wrongFeedback: {
      bm: 'Awas! Kawan ayah tak akan minta PIN bank!',
      en: 'Watch out! Real friends never ask for bank PINs!',
    },
  },
];

export const GAME2_COPY = {
  headerTag: { bm: 'Game 2', en: 'Game 2' },
  caseCounter: { bm: 'Soalan', en: 'Level' },
  safeBtn: { bm: 'SELAMAT', en: 'SAFE' },
  trapBtn: { bm: 'PERANGKAP!', en: 'TRAP!' },
  correctHeader: { bm: 'Betul!', en: 'Correct!' },
  wrongHeader: { bm: 'Cuba Lagi!', en: 'Try Again!' },
  nextBtn: { bm: 'Seterusnya', en: 'Next' },
  finishBtn: { bm: 'Selesai!', en: 'Finish!' },
  tryAgainBtn: { bm: 'Cuba Lagi', en: 'Try Again' },
  victoryTitle: { bm: 'Detektif Hebat!', en: 'Super Detective!' },
};

/* =========================================================
   GAME 3: PASSWORD FORGE (HALF WALL + CYAN POPUP + ARROWS!)
   ========================================================= */
export const GAME3_COPY = {
  headerTag: { bm: 'Game 3', en: 'Game 3' },
  popupTitle: { bm: 'Taip Kata Laluan!', en: 'Type a Password!' },
  inputPlaceholder: { bm: 'Contoh: Kucing#2026!', en: 'e.g. Tiger#2026!' },
  enterBtn: { bm: 'ENTER!', en: 'ENTER!' },
  gorgonBrokenTitle: { bm: 'Gorgon Pecah Masuk!', en: 'Gorgon Broke In!' },
  gorgonBrokenHint: {
    bm: 'Cuba lagi! Guna Huruf Besar + Simbol (#) + Nombor Unik!',
    en: 'Try again! Use Uppercase + Symbol (#) + Unique Numbers!',
  },
  arrowsVictoryTitle: { bm: 'Kata Laluan Kuat!', en: 'Super Password!' },
  arrowsVictorySub: {
    bm: 'Anak panah halau Gorgon! Aktifkan 2FA untuk kunci berganda!',
    en: 'Arrows defeated Gorgon! Turn on 2FA for double protection!',
  },
  magicAddWord: { bm: '+ Kucing', en: '+ Tiger' },
  magicCaps: { bm: '+ Huruf Besar', en: '+ Uppercase' },
  magicSymbol: { bm: '+ #', en: '+ #' },
  magicYear: { bm: '2026!', en: '2026!' },
  tryAgainBtn: { bm: 'Cuba Lagi!', en: 'Try Again!' },
  forgedLabel: { bm: 'Kata Laluan Kuat Kamu:', en: 'Your Strong Password:' },
};

/* =========================================================
   GAME 4: DIGITAL FOOTPRINT (1 BIG QUESTION + PIC + 3 BIG CHOICES)
   ========================================================= */
export interface FootprintQuestion {
  id: 'bullying' | 'avatar' | 'location';
  letter: 'A' | 'B' | 'C';
  imageUrl: string;
  questionTitle: LocalizedText;
  correctChoiceId: 'bullying' | 'avatar' | 'location';
}

export interface FootprintChoice {
  id: 'bullying' | 'avatar' | 'location';
  label: LocalizedText;
}

export const FOOTPRINT_QUESTIONS: FootprintQuestion[] = [
  {
    id: 'bullying',
    letter: 'A',
    imageUrl: '/assets/game4-mean-comment.jpg',
    questionTitle: {
      bm: 'Komen kasar & marah kawan',
      en: 'Posting mean comments to teammates',
    },
    correctChoiceId: 'bullying',
  },
  {
    id: 'avatar',
    letter: 'B',
    imageUrl: '/assets/game4-cartoon-avatar.jpg',
    questionTitle: {
      bm: 'Guna nama samaran & avatar kartun',
      en: 'Use nickname & cartoon avatar',
    },
    correctChoiceId: 'avatar',
  },
  {
    id: 'location',
    letter: 'C',
    imageUrl: '/assets/game4-location-pin.jpg',
    questionTitle: {
      bm: 'Kongsi lokasi sebenar secara umum',
      en: 'Share live location publicly',
    },
    correctChoiceId: 'location',
  },
];

export const FOOTPRINT_CHOICES: FootprintChoice[] = [
  {
    id: 'bullying',
    label: {
      bm: 'Kawan sedih & jejak kekal',
      en: 'Friend sad & stays forever',
    },
  },
  {
    id: 'avatar',
    label: {
      bm: 'Identiti terlindung & selamat',
      en: 'Identity stays safe',
    },
  },
  {
    id: 'location',
    label: {
      bm: 'Orang asing tahu lokasi',
      en: 'Strangers know your location',
    },
  },
];

export const GAME4_COPY = {
  headerTag: { bm: 'Game 4', en: 'Game 4' },
  counter: { bm: 'Soalan', en: 'Question' },
  correctToast: { bm: 'Betul! Hebat!', en: 'Correct! Awesome!' },
  wrongToast: { bm: 'Cuba pilihan lain!', en: 'Try another one!' },
  victoryTitle: { bm: 'Wira Jejak Digital!', en: 'Digital Footprint Hero!' },
  goldenRule: {
    bm: 'Ingat: Sentiasa Baik & Selamat di Internet!',
    en: 'Remember: Always Be Kind & Safe Online!',
  },
};
