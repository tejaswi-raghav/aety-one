import type { Metadata } from 'next';
import { CAST } from '@/lib/genesis/cast';
import { LandingNav } from '../LandingNav';
import { Hall, type Bay } from '../Hall';

export const metadata: Metadata = { title: 'The inhabitants: ÆTY ONE', description: 'Eight fictional people live in the house. Six have been photographed.' };

const epi = (id: string) => CAST.find((c) => c.id === id)?.epithet ?? '';
const alt = (n: string, what: string) => `${n}, ${what}. AI-generated image of a fictional person.`;

const BAYS: Bay[] = [
  { id: 'adaem', tone: 'dark', name: 'Adæm', epithet: epi('adaem'), kind: 'inset', bg: '#2b2e31', fg: '#e8e4db', img: '/flow/lp-adaem.webp', alt: alt('Adæm', 'in a long dark coat'), pos: '50% 20%' },
  { id: 'evae', tone: 'light', name: 'Evæ', epithet: epi('evae'), kind: 'inset', flip: true, bg: '#d6dcdd', fg: '#191b19', img: '/flow/lp-evae.webp', alt: alt('Evæ', 'in a pale blue coat over a metallic top'), pos: '50% 20%' },
  { id: 'lilith', tone: 'dark', name: 'Lilith', epithet: epi('lilith'), kind: 'full', bg: '#0e100f', fg: '#e8e4db', img: '/flow/lp-hero-lilith.webp', alt: alt('Lilith', 'in a black sculpted shell collar'), pos: '58% 8%' },
  { id: 'lucael', tone: 'light', name: 'Lucæl', epithet: epi('lucael'), kind: 'strip', bg: '#eceeee', fg: '#191b19', img: '/flow/portrait-lucael.webp', alt: alt('Lucæl', 'close crop of the eyes'), pos: '50% 36%' },
  { id: 'kaein', tone: 'dark', name: 'Kæin', epithet: epi('kaein'), kind: 'inset', bg: '#343d35', fg: '#e8e4db', img: '/flow/lp-kaein.webp', alt: alt('Kæin', 'in a heavy work jacket'), pos: '50% 20%' },
  { id: 'aebel', tone: 'dark', name: 'Æbel', epithet: epi('aebel'), kind: 'inset', flip: true, bg: '#702e38', fg: '#e8e4db', img: '/flow/lp-aebel.webp', alt: alt('Æbel', 'in a knit sweater'), pos: '50% 20%' },
  { id: 'sophiae', tone: 'light', name: 'Sophiæ', epithet: epi('sophiae'), kind: 'empty', bg: '#e8e4db', fg: '#191b19' },
  { id: 'aenoch', tone: 'light', name: 'Ænoch', epithet: epi('aenoch'), kind: 'empty', bg: '#d3d0c7', fg: '#191b19' },
];

export default function Inhabitants() {
  return (
    <>
      <LandingNav adaptive />
      <main id="main"><Hall bays={BAYS} /></main>
    </>
  );
}
