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
