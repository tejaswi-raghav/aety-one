/** Flow media slots. Files are dropped into public/flow/. Nothing here claims a file exists: pages probe for it. */
export const FLOW = {
  portrait: (id: string) => `/flow/portrait-${id}.webp`,
  clip: (id: string) => `/flow/clip-${id}.mp4`,
  plate: (k: 'transition' | 'dawn' | 'glasshouse' | 'dusk' | 'runway') => `/flow/plate-${k}.mp4`,
};
/** Which Flow footage sits behind which 24-hours chapter (index = chapter). */
export const CHAPTER_MEDIA: ({ plate?: ReturnType<typeof FLOW.plate>; clip?: string; who?: string } | null)[] = [
  { plate: FLOW.plate('dawn'), clip: FLOW.clip('adaem'), who: 'ADÆM' },
  { plate: FLOW.plate('glasshouse'), clip: FLOW.clip('evae'), who: 'EVÆ' },
  null,
  null,
  { plate: FLOW.plate('dusk'), clip: FLOW.clip('lucael'), who: 'LUCÆL' },
  { plate: FLOW.plate('runway'), clip: FLOW.clip('lilith'), who: 'LILITH' },
];
export const AI_LABEL = 'AI-GENERATED CONCEPT FILM · GOOGLE FLOW';
/** First-frame stills extracted from the Flow clips, so something shows before (or without) video. */
export const poster = (k: string) => `/flow/poster-${k}.jpg`;
/** Full-bleed footage per 24-hours chapter, used by the no-WebGL / reduced-motion layout. `k` is the poster+clip key. */
export const STATIC_BG: { k: string; src: string; label: string; pos?: string }[] = [
  { k: 'adaem', src: FLOW.clip('adaem'), label: 'AI-GENERATED CONCEPT FILM · ADÆM', pos: '50% 30%' },
  { k: 'evae', src: FLOW.clip('evae'), label: 'AI-GENERATED CONCEPT FILM · EVÆ', pos: '50% 30%' },
  { k: 'kaein', src: FLOW.clip('kaein'), label: 'AI-GENERATED CONCEPT FILM · KÆIN', pos: '50% 35%' },
  { k: 'glasshouse', src: FLOW.plate('glasshouse'), label: 'AI-GENERATED CONCEPT FILM · THE FLAGSHIP INTERIOR' },
  { k: 'lucael', src: FLOW.clip('lucael'), label: 'AI-GENERATED CONCEPT FILM · LUCÆL', pos: '50% 30%' },
  { k: 'lilith', src: FLOW.clip('lilith'), label: 'AI-GENERATED CONCEPT FILM · LILITH', pos: '50% 30%' },
];
