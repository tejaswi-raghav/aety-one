import type { Metadata } from 'next';
import { AeMark, Wordmark } from '@/components/a2/Brand';
import { Emblem } from '@/components/a2/EngineClient';

export const metadata: Metadata = { title: 'Brand — ÆTY ONE ANATOMY 2100', description: 'Wordmark, Æ mark, type, palette, material system and brand applications.' };

const PALETTE: [string, string, string][] = [['LIQUID MERCURY', '#C5C9CE', '#080808'], ['TITANIUM', '#9299A1', '#080808'], ['POLISHED STEEL', '#666D75', '#F5F6F7'], ['ICE BLUE', '#A6DDF2', '#080808'], ['GLACIAL WHITE', '#F5F6F7', '#080808'], ['ARCHITECTURAL BEIGE', '#DDD3C2', '#080808'], ['TAUPE', '#A99E8B', '#080808'], ['CHARCOAL', '#292B2D', '#F5F6F7'], ['ABSOLUTE BLACK', '#080808', '#F5F6F7']];

export default function Brand() {
  return (
    <div className="a2-brand">
      <header className="a2-page-head"><p className="a2-mono">BRAND SYSTEM · ANATOMY 2100</p><h1>BRAND</h1><p className="a2-lede">One mark, one palette, one rule: say what is real. The Æ is built from two constructed forms, an A frame and a crossbar-and-stem E, sharing one stroke.</p></header>
      <section className="a2-b-mark" aria-label="Marks">
        <div className="big"><AeMark size={260} stroke={4} title="Æ mark" /></div>
        <div className="word"><Wordmark size={72} /><p className="a2-mono">WORDMARK: CONDENSED LIGHT CAPITALS, WIDE TRACKING, THE Æ MARK REPLACING THE LIGATURE</p></div>
        <div className="small">{[16, 24, 40].map((s) => <AeMark key={s} size={s} stroke={5} />)}<p className="a2-mono">MINIMUM 16 PX / 6 MM</p></div>
      </section>
      <section aria-labelledby="pal"><h2 id="pal">PALETTE</h2>
        <ul className="a2-pal">{PALETTE.map(([n, h, ink]) => <li key={n} style={{ background: h, color: ink }}><b>{n}</b><span className="a2-mono" style={{ color: ink }}>{h}</span></li>)}</ul>
        <p className="a2-mono">PRIMARY SURFACES: GLACIAL WHITE, MERCURY, ICE BLUE. DARK ENVIRONMENTS (CHARCOAL, ABSOLUTE BLACK) ARE FOR CINEMATIC MOMENTS ONLY. TEXT ON ANY SWATCH IS CHOSEN FOR READABLE CONTRAST.</p></section>
      <section aria-labelledby="ty"><h2 id="ty">TYPE</h2>
        <div className="a2-type">
          <p className="d">ANATOMY 2100</p><p className="a2-mono">DISPLAY · BARLOW CONDENSED 200–300 · OVERSIZED, TIGHT</p>
          <p className="s">Geometric sans for everything that has to be read. Inter Tight, regular weight, set at a comfortable size.</p><p className="a2-mono">TEXT · INTER TIGHT</p>
          <p className="m">AE-02 / L02 EXPERIMENTAL ATELIER / CONCEPT</p><p className="a2-mono">ANNOTATION · IBM PLEX MONO, CAPITALS, WIDE TRACKING</p>
        </div></section>
      <section aria-labelledby="ap"><h2 id="ap">APPLICATIONS</h2>
        <p className="a2-warn">All are mock-ups on screen. None has been printed, and the passport specimen holds no real product data.</p>
        <div className="a2-apps">
          <figure className="label"><div><AeMark size={34} stroke={5} /><b>ÆTY ONE</b><small>AE-05 CRANE COAT · CONCEPT · SIZE —</small><small>COMPOSITION: TO BE SET AT PRODUCTION</small></div><figcaption className="a2-mono">GARMENT LABEL</figcaption></figure>
          <figure className="tag"><div><i /><b>ANATOMY 2100</b><small>L01 / READY-TO-WEAR</small></div><figcaption className="a2-mono">HANG TAG</figcaption></figure>
          <figure className="box"><div><Wordmark size={22} style={{ color: '#F5F6F7' }} /><small>PACKAGING: MATTE CHARCOAL BOX, SILVER FOIL Æ</small></div><figcaption className="a2-mono">PACKAGING</figcaption></figure>
          <figure className="bag"><div><AeMark size={46} stroke={4} color="#292B2D" /></div><figcaption className="a2-mono">SHOPPING BAG</figcaption></figure>
          <figure className="auth"><div><Emblem words="specimen" size={72} /><small>SPECIMEN CARD · NOT A PROOF OF AUTHENTICITY</small></div><figcaption className="a2-mono">AUTHENTICATION CARD</figcaption></figure>
          <figure className="dpp"><div><b>DIGITAL PRODUCT PASSPORT — SPECIMEN</b><dl><dt>PRODUCT ID</dt><dd>SPECIMEN-0000</dd><dt>MATERIALS</dt><dd>NOT SET</dd><dt>ORIGIN</dt><dd>NOT SET</dd><dt>CARE</dt><dd>NOT SET</dd><dt>REPAIR</dt><dd>NOT SET</dd></dl><small>LAYOUT ONLY. A REAL PASSPORT NEEDS VERIFIED DATA FROM A REAL PRODUCT.</small></div><figcaption className="a2-mono">DIGITAL PRODUCT PASSPORT LAYOUT</figcaption></figure>
          <figure className="inv"><div><small>YOU ARE INVITED TO</small><b>ANATOMY 2100</b><small>DATE AND PLACE: TO BE ANNOUNCED</small></div><figcaption className="a2-mono">INVITATION</figcaption></figure>
          <figure className="poster"><div><span>ANATOMY</span><span>2100</span></div><figcaption className="a2-mono">POSTER</figcaption></figure>
          <figure className="cat"><div><small>CATALOGUE Nº 01</small><b>THE ARCHITECTURE OF BEING</b></div><figcaption className="a2-mono">CATALOGUE COVER</figcaption></figure>
          <figure className="title"><div><AeMark size={30} stroke={4} color="#F5F6F7" /><b>ANATOMY 2100</b><small>A TRANSMISSION</small></div><figcaption className="a2-mono">FILM TITLE CARD</figcaption></figure>
        </div></section>
    </div>
  );
}
