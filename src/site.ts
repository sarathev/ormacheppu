// Central site settings. Edit names, colours and the form endpoint here.

export const SITE = {
  name: 'Ormacheppu',
  name_ml: 'ഓർമ്മച്ചെപ്പ്',
  tagline: 'A memory box of old Kerala',
  tagline_ml: 'പഴയ കേരളത്തിന്റെ ഓർമ്മച്ചെപ്പ്',
  description:
    'Old Malayalam movies, habits, games, instruments, devices and magazines — the Kerala we grew up in.',
  // Paste a Formspree / Tally / Getform endpoint here to switch on the
  // "Share a memory" form, e.g. 'https://formspree.io/f/abcdwxyz'.
  submitEndpoint: '',
  // Cloudflare Web Analytics token (from the snippet's "token" value).
  // Leave empty to turn analytics off.
  analyticsToken: '623174a19ad54857a15a10bb9ac9d6e5',
};

export const DECADES = ['1960s', '1970s', '1980s', '1990s', '2000s'] as const;
export type Decade = (typeof DECADES)[number];

export const CATEGORIES = [
  {
    slug: 'cinema',
    en: 'Cinema',
    ml: 'സിനിമ',
    color: '#A0452E',
    blurb: 'Bench seats, paper tickets, the interval rush and films we still quote.',
  },
  {
    slug: 'habits',
    en: 'Habits',
    ml: 'ശീലങ്ങൾ',
    color: '#2E5E3A',
    blurb: 'Morning radio, waiting for the postman, evenings at the chaya kada.',
  },
  {
    slug: 'games',
    en: 'Games',
    ml: 'കളികൾ',
    color: '#B8860B',
    blurb: 'Sticks, stones, tiles and marbles — no batteries needed.',
  },
  {
    slug: 'instruments',
    en: 'Instruments',
    ml: 'വാദ്യങ്ങൾ',
    color: '#7A2E1F',
    blurb: 'The chenda that shakes the ground and the edakka that sings.',
  },
  {
    slug: 'devices',
    en: 'Devices',
    ml: 'ഉപകരണങ്ങൾ',
    color: '#3D6A99',
    blurb: 'Cabinet TVs, two-in-ones, rotary phones and antennas on the roof.',
  },
  {
    slug: 'magazines',
    en: 'Magazines',
    ml: 'മാസികകൾ',
    color: '#5B3F7A',
    blurb: 'Balarama, weekly serial novels and the wait for the next issue.',
  },
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as unknown as [
  (typeof CATEGORIES)[number]['slug'],
  ...(typeof CATEGORIES)[number]['slug'][],
];
export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export function getCategory(slug: string) {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) throw new Error(`Unknown category: ${slug}`);
  return cat;
}

/** Entry ids look like "cinema/nadodikkattu"; this returns "nadodikkattu". */
export function entrySlug(id: string) {
  return id.split('/').pop()!;
}

export function entryUrl(entry: { id: string; data: { category: string } }) {
  return `/${entry.data.category}/${entrySlug(entry.id)}/`;
}

/** First visible Malayalam letter (keeps vowel signs attached). */
export function firstLetter(text: string) {
  const seg = new Intl.Segmenter('ml', { granularity: 'grapheme' });
  return [...seg.segment(text)][0]?.segment ?? '';
}
