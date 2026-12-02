import type { LocalizedText } from '../data/gameData';

export interface PasswordAnalysis {
  score: number; // 0 to 100
  tier: 1 | 2 | 3 | 4; // 1=Wood, 2=Iron-Oak, 3=Steel, 4=Golden Cyber Shield
  hasMinLength: boolean;
  hasUpperAndLower: boolean;
  hasSymbol: boolean;
  hasNonSequentialNumber: boolean;
  hasWeakSequence: boolean;
  hasAnyDigit: boolean;
  hasAnyLetter: boolean;
  crackTime: LocalizedText;
  gateName: LocalizedText;
  nextTip: LocalizedText;
  gorgonReaction: LocalizedText;
}

const WEAK_SEQUENCES = [
  '1234',
  '2345',
  '3456',
  '4567',
  '5678',
  '6789',
  '0123',
  '9876',
  '6543',
  '5432',
  '4321',
  '1111',
  '0000',
  '2222',
  'abcd',
  'qwerty',
];

export function hasSequentialPattern(pw: string): boolean {
  const lower = pw.toLowerCase();
  return WEAK_SEQUENCES.some((seq) => lower.includes(seq));
}

export function analyzePassword(raw: string): PasswordAnalysis {
  const pw = raw.trim();

  const hasAnyLetter = /[a-zA-Z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasUpperAndLower = hasUpper && hasLower;
  const hasAnyDigit = /\d/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9\s]/.test(pw);
  const hasMinLength = pw.length >= 8;
  const hasWeakSequence = hasSequentialPattern(pw);
  const hasNonSequentialNumber = hasAnyDigit && !hasWeakSequence;

  // Calculate storybook shield percentage (matches the 20% -> 50% -> 80% -> 100% progression smoothly!)
  let score = 10;
  if (pw.length === 0) {
    score = 0;
  } else {
    // Base points for trying something
    score = 20;
    if (hasAnyLetter && hasMinLength) score += 10;
    if (hasUpperAndLower) score += 20;
    if (hasSymbol) score += 25;
    if (hasNonSequentialNumber) score += 25;
    else if (hasAnyDigit && hasWeakSequence) score += 5; // sequential digits like 123456 stay weak!

    // Special calibration so exact classic examples land cleanly on the intended tiers:
    // - "123456" -> 20% (Wood)
    // - "kuching" (lowercase single word, <8 or no upper/symbol/num) -> 25% (Wood)
    // - "Kucing123456" (has upper+lower+len, weak seq, no symbol) -> 55% (Iron-Oak)
    // - "Kucing#123456" (has upper+lower+len+symbol, still has 123456) -> 80% (Steel)
    // - "Kucing#2026!" or any >=8 char with upper+lower+symbol+non-seq digit -> 100% (Golden Shield)
    if (pw === '123456' || (hasWeakSequence && !hasAnyLetter && !hasSymbol)) {
      score = 20;
    } else if (!hasUpper && !hasSymbol && !hasAnyDigit) {
      score = Math.min(30, 20 + Math.floor(pw.length / 2) * 2);
    }

    if (hasMinLength && hasUpperAndLower && hasSymbol && hasNonSequentialNumber) {
      score = 100;
    } else {
      score = Math.min(90, score);
    }
  }

  let tier: 1 | 2 | 3 | 4 = 1;
  if (score >= 100) tier = 4;
  else if (score >= 75) tier = 3;
  else if (score >= 45) tier = 2;
  else tier = 1;

  // Crack time label
  let crackTime: LocalizedText;
  if (tier === 4) {
    crackTime = { bm: '100+ tahun! Mustahil dipecahkan!', en: '100+ years! Unbreakable!' };
  } else if (tier === 3) {
    crackTime = { bm: 'Beberapa hari — hampir kebal!', en: 'A few days — almost invincible!' };
  } else if (tier === 2) {
    crackTime = { bm: 'Beberapa minit — boleh kuat lagi!', en: 'A few minutes — can be stronger!' };
  } else {
    crackTime = { bm: 'Kurang 1 saat! Terlalu mudah diteka!', en: 'Under 1 second! Way too easy to guess!' };
  }

  // Gate tier name
  const gateNames: Record<1 | 2 | 3 | 4, LocalizedText> = {
    1: { bm: 'Pintu Kayu Rapuh', en: 'Fragile Wooden Gate' },
    2: { bm: 'Pintu Kayu Berjalur Besi', en: 'Iron-Banded Oak Gate' },
    3: { bm: 'Pintu Kubu Keluli', en: 'Heavy Steel Fortress Gate' },
    4: { bm: 'Perisai Siber Emas!', en: 'Golden Cyber Shield Gate!' },
  };

  // Context-aware next step tip
  let nextTip: LocalizedText;
  if (pw.length === 0) {
    nextTip = {
      bm: 'Taip perkataan kegemaran kamu untuk mula membina pintu kubu!',
      en: 'Type your favorite word to start building your castle gate!',
    };
  } else if (!hasAnyLetter) {
    nextTip = {
      bm: 'Cuba lagi! Nombor sahaja seperti 123456 sangat lemah. Tambah perkataan kegemaran dengan huruf besar!',
      en: 'Try again! Numbers alone like 123456 break instantly. Add a favorite word with an uppercase letter!',
    };
  } else if (!hasUpperAndLower) {
    nextTip = {
      bm: 'Cuba lagi! Pintu kayu ini mudah pecah — gabungkan Huruf Besar dan huruf kecil (contoh: Kuching)!',
      en: 'Try again! This wooden gate is easy to break — mix Uppercase and lowercase letters (e.g. Kuching)!',
    };
  } else if (!hasSymbol) {
    nextTip = {
      bm: 'Hampir kuat! Tambah simbol istimewa seperti #, !, @ atau $ untuk naik taraf ke pintu keluli!',
      en: 'Getting stronger! Add a special symbol like #, !, @ or $ to upgrade to a Steel Gate!',
    };
  } else if (hasWeakSequence) {
    nextTip = {
      bm: 'Awas! Gorgon cepat teka nombor berturutan seperti 123456 — tukar kepada tahun rahsia seperti 2026!',
      en: 'Watch out! Gorgon guesses sequential numbers like 123456 fast — swap them for a secret number like 2026!',
    };
  } else if (!hasAnyDigit) {
    nextTip = {
      bm: 'Tambah nombor unik (bukan 1234) seperti 2026 supaya pintu jadi Perisai Emas 100%!',
      en: 'Add unique numbers (not 1234) like 2026 to unlock the 100% Golden Shield!',
    };
  } else if (!hasMinLength) {
    nextTip = {
      bm: 'Panjangkan lagi kata laluan kepada sekurang-kurangnya 8 aksara supaya Gorgon gagal!',
      en: 'Make your password at least 8 characters long so Gorgon cannot break through!',
    };
  } else {
    nextTip = {
      bm: 'Mantap! Tekan "Uji Pintu!" untuk melancarkan Perisai Emas dan halau Gorgon!',
      en: 'Awesome! Tap "Test Gate!" to unleash the Golden Shield and blast Gorgon away!',
    };
  }

  // Gorgon's reaction behind the wall
  const gorgonReactions: Record<1 | 2 | 3 | 4, LocalizedText> = {
    1: {
      bm: 'Hehe! Pintu kayu rapuh ni saya ketuk sekali je pecah!',
      en: 'Hehe! One tap of my hammer will smash this wooden gate!',
    },
    2: {
      bm: 'Eh? Makin keras pula pintu ni... tapi saya cuba lagi!',
      en: 'Huh? This gate got tougher... let me hit it harder!',
    },
    3: {
      bm: 'Aduh! Keluli keras! Peluh saya... jangan tambah lagi!',
      en: 'Ouch! Heavy steel! I’m sweating... please don’t upgrade it more!',
    },
    4: {
      bm: 'TIDAAAK! Perisai terlalu kuat! Saya melambunggg!!',
      en: 'NOOO! The shield is too strong! I’m blasting off!!',
    },
  };

  return {
    score,
    tier,
    hasMinLength,
    hasUpperAndLower,
    hasSymbol,
    hasNonSequentialNumber,
    hasWeakSequence,
    hasAnyDigit,
    hasAnyLetter,
    crackTime,
    gateName: gateNames[tier],
    nextTip,
    gorgonReaction: gorgonReactions[tier],
  };
}
