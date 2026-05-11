export type Affirmation = {
  id: string;
  text: string;
  reference: string;
  surah?: string;
  category: string;
};

export const AFFIRMATIONS: Affirmation[] = [
  // Tawakkul (Trust in Allah)
  {
    id: 'a1',
    text: 'Allah is sufficient for me — He is the best Disposer of affairs',
    reference: 'Quran 3:173',
    surah: 'Ali Imran',
    category: 'Tawakkul',
  },
  {
    id: 'a2',
    text: 'I put my trust in Allah, and He guides my heart to what is right',
    reference: 'Quran 65:3',
    surah: 'At-Talaq',
    category: 'Tawakkul',
  },
  {
    id: 'a3',
    text: 'Whoever relies upon Allah, He is sufficient for them',
    reference: 'Quran 65:3',
    surah: 'At-Talaq',
    category: 'Tawakkul',
  },

  // Sabr (Patience)
  {
    id: 'a4',
    text: 'With every hardship comes ease — I hold firm with patience',
    reference: 'Quran 94:6',
    surah: 'Ash-Sharh',
    category: 'Sabr',
  },
  {
    id: 'a5',
    text: 'Allah is with those who are patient — I am never alone in my struggle',
    reference: 'Quran 2:153',
    surah: 'Al-Baqarah',
    category: 'Sabr',
  },
  {
    id: 'a6',
    text: 'The patient will be given their reward without account',
    reference: 'Quran 39:10',
    surah: 'Az-Zumar',
    category: 'Sabr',
  },

  // Gratitude / Shukr
  {
    id: 'a7',
    text: 'If I am grateful, Allah will surely increase my blessings',
    reference: 'Quran 14:7',
    surah: 'Ibrahim',
    category: 'Gratitude',
  },
  {
    id: 'a8',
    text: 'Alhamdulillah — I count my blessings and find them countless',
    reference: 'Quran 16:18',
    surah: 'An-Nahl',
    category: 'Gratitude',
  },
  {
    id: 'a9',
    text: 'I am grateful for what Allah has bestowed on me and my parents',
    reference: 'Quran 27:19',
    surah: 'An-Naml',
    category: 'Gratitude',
  },

  // Inner Peace / Dhikr
  {
    id: 'a10',
    text: 'In the remembrance of Allah, my heart finds its true peace',
    reference: 'Quran 13:28',
    surah: 'Ar-Ra\'d',
    category: 'Inner Peace',
  },
  {
    id: 'a11',
    text: 'Allah did not burden me with more than I can bear',
    reference: 'Quran 2:286',
    surah: 'Al-Baqarah',
    category: 'Inner Peace',
  },
  {
    id: 'a12',
    text: 'My Lord has not forsaken me — His care for me has never lessened',
    reference: 'Quran 93:3',
    surah: 'Ad-Duha',
    category: 'Inner Peace',
  },

  // Hope / Mercy
  {
    id: 'a13',
    text: 'Allah\'s mercy encompasses all things — I am wrapped in His mercy',
    reference: 'Quran 7:156',
    surah: 'Al-A\'raf',
    category: 'Forgiveness',
  },
  {
    id: 'a14',
    text: 'I do not despair of the mercy of Allah — He forgives all sins',
    reference: 'Quran 39:53',
    surah: 'Az-Zumar',
    category: 'Forgiveness',
  },
  {
    id: 'a15',
    text: 'Allah loves those who turn to Him in repentance',
    reference: 'Quran 2:222',
    surah: 'Al-Baqarah',
    category: 'Forgiveness',
  },

  // Strength / Niyyah
  {
    id: 'a16',
    text: 'Allah does not change the condition of a people until they change what is in themselves',
    reference: 'Quran 13:11',
    surah: 'Ar-Ra\'d',
    category: 'Niyyah',
  },
  {
    id: 'a17',
    text: 'I was created in the best of forms — I honor the trust Allah placed in me',
    reference: 'Quran 95:4',
    surah: 'At-Tin',
    category: 'Confidence',
  },
  {
    id: 'a18',
    text: 'Allah has honored the children of Adam — I carry that dignity with me',
    reference: 'Quran 17:70',
    surah: 'Al-Isra',
    category: 'Confidence',
  },

  // Morning / Evening
  {
    id: 'a19',
    text: 'I begin this day in the name of Allah, the Most Gracious, the Most Merciful',
    reference: 'Quran 1:1',
    surah: 'Al-Fatiha',
    category: 'Morning',
  },
  {
    id: 'a20',
    text: 'My Lord, increase me in knowledge — I seek understanding every day',
    reference: 'Quran 20:114',
    surah: 'Ta-Ha',
    category: 'Morning',
  },
  {
    id: 'a21',
    text: 'As this day ends, I return everything to Allah with gratitude',
    reference: 'Quran 2:156',
    surah: 'Al-Baqarah',
    category: 'Evening',
  },

  // Dua / Prayer
  {
    id: 'a22',
    text: 'My Lord is near — He responds to those who call upon Him',
    reference: 'Quran 2:186',
    surah: 'Al-Baqarah',
    category: 'Dua',
  },
  {
    id: 'a23',
    text: 'I call upon Allah alone, sincerely devoting my faith to Him',
    reference: 'Quran 40:65',
    surah: 'Ghafir',
    category: 'Dua',
  },

  // Family / Community
  {
    id: 'a24',
    text: 'My Lord, grant me and my family goodness in this life and the next',
    reference: 'Quran 2:201',
    surah: 'Al-Baqarah',
    category: 'Family',
  },
  {
    id: 'a25',
    text: 'The believers are brothers and sisters — I show mercy and love to all',
    reference: 'Quran 49:10',
    surah: 'Al-Hujurat',
    category: 'Family',
  },

  // Health / Healing
  {
    id: 'a26',
    text: 'Allah is my healer — and when He heals, no illness remains',
    reference: 'Quran 26:80',
    surah: 'Ash-Shu\'ara',
    category: 'Health',
  },
  {
    id: 'a27',
    text: 'I care for this body as a trust from Allah, with gratitude',
    reference: 'Quran 28:77',
    surah: 'Al-Qasas',
    category: 'Health',
  },

  // Success / Rizq
  {
    id: 'a28',
    text: 'Allah is the best of providers — my sustenance is written and guaranteed',
    reference: 'Quran 62:11',
    surah: 'Al-Jumu\'ah',
    category: 'Success',
  },
  {
    id: 'a29',
    text: 'I spread in the earth seeking the bounty of Allah with a pure heart',
    reference: 'Quran 62:10',
    surah: 'Al-Jumu\'ah',
    category: 'Success',
  },

  // Quran
  {
    id: 'a30',
    text: 'The Quran is a healing for what is in my heart — I return to it daily',
    reference: 'Quran 10:57',
    surah: 'Yunus',
    category: 'Quran',
  },
  {
    id: 'a31',
    text: 'Every letter I recite from the Quran is a blessing multiplied tenfold',
    reference: 'Hadith — Tirmidhi',
    category: 'Quran',
  },

  // Light / Guidance
  {
    id: 'a32',
    text: 'Allah is the light of the heavens and the earth — He guides my path',
    reference: 'Quran 24:35',
    surah: 'An-Nur',
    category: 'Tawakkul',
  },
  {
    id: 'a33',
    text: 'Whoever walks a path seeking knowledge, Allah eases their way to Jannah',
    reference: 'Hadith — Muslim',
    category: 'Niyyah',
  },
];

/** Returns a shuffled copy so the feed feels fresh each session */
export function getShuffledAffirmations(): Affirmation[] {
  const copy = [...AFFIRMATIONS];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Filter by category */
export function getAffirmationsByCategory(categories: string[]): Affirmation[] {
  if (!categories.length) return AFFIRMATIONS;
  return AFFIRMATIONS.filter(a => categories.includes(a.category));
}
