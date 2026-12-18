import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOOKS, LEVELS, familyById, lookById } from '@/lib/anatomy/looks';
import { shots, LABEL } from '@/lib/world/garment';
import { CAST } from '@/lib/genesis/cast';
import { LandingNav } from '../../LandingNav';

export function generateStaticParams() { return LOOKS.map((l) => ({ id: l.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const l = lookById((await params).id); return { title: l ? `${l.name}: ÆTY ONE gallery` : 'Not found' };
}

export default async function Look({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id; const l = lookById(id); if (!l) notFound();
  const f = familyById(l.family); const s = shots(id); const lv = LEVELS[l.level];
  const i = LOOKS.indexOf(l); const next = LOOKS[(i + 1) % LOOKS.length];
  const wearer = CAST.find((c) => c.wardrobe.includes(id));
  const title = l.name.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
  return (
    <main id="main" className="lk" style={{ '--g': f.ground, '--i': f.ink, '--a': f.accent } as React.CSSProperties}>
      <style>{`html{background:${f.ground}}`}</style>
      <LandingNav />
      <div className="lk-sticky">
        <p className="lk-fam"><a href="/gallery">{f.name.toLowerCase()}</a></p>
        <h1>{title}</h1>
        <p className="lk-concept">{l.concept}</p>
        <p className="lk-status">{lv.name.toLowerCase()}. {lv.blurb}</p>
        {wearer && <p className="lk-wear">Worn by <a href={`/genesis/${wearer.id}`}>{wearer.name}</a>.</p>}
      </div>
      <div className="lk-views">
        <figure className="lk-hero"><img src={s.hero ?? s.study} alt={s.photographed ? `${l.name}, front, AI-generated image of a concept garment` : `Construction study of ${l.name}, front, on a mannequin`} /><figcaption className="fine">{s.photographed ? LABEL.photo : LABEL.study}</figcaption></figure>
        <div className="lk-pair">
          <figure>{s.back ? <img src={s.back} alt={`${l.name}, back`} loading="lazy" /> : <div className="lk-empty"><p>Back view<br />Not yet photographed</p></div>}</figure>
          <figure>{s.detail ? <img src={s.detail} alt={`${l.name}, detail`} loading="lazy" /> : <div className="lk-empty"><p>Detail<br />Not yet photographed</p></div>}</figure>
        </div>
        <div className="lk-spec">
          <h2>Silhouette</h2>
          <p>{l.silhouette.front} {l.silhouette.back} {l.silhouette.side}</p>
          <h2>Material candidates</h2>
          <p>{l.materials.join('; ')}. Candidates only: no supplier or performance has been validated.</p>
          <h2>Construction</h2>
          <p>{l.seams.join('; ')}. {l.closures.join('; ')}.{l.structure.length ? ` Structure: ${l.structure.join('; ')}.` : ''}</p>
          <h2>Movement</h2>
          <p>{l.motion}</p>
          <h2>Before it could exist</h2>
          <ul>{l.prototype.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="lk-act">{l.level === 3 ? <span>Digital only. It cannot be requested.</span> : <a href={`/boutique?look=${l.id}#${l.level === 1 ? 'interest' : 'commission'}`}>{l.level === 1 ? 'Register interest' : 'Ask about a commission'}</a>}</p>
        </div>
      </div>
      <a className="lk-next" href={`/gallery/${next.id}`}><span className="fine">Next</span><span>{next.name.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</span></a>
    </main>
  );
}
