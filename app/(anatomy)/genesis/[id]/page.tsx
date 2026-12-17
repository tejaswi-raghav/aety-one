import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CAST, castById } from '@/lib/genesis/cast';
import { lookById } from '@/lib/anatomy/looks';
import { ASSETS } from '@/lib/genesis/registry';
import { FlowImage, FlowVideo } from '@/components/a2/FlowMedia';
import { FLOW, poster } from '@/lib/genesis/media';

export function generateStaticParams() { return CAST.map((c) => ({ id: c.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> { const c = castById((await params).id); return { title: c ? `${c.name} — GENESIS / 2100` : 'Not found' }; }

export default async function CastPage({ params }: { params: Promise<{ id: string }> }) {
  const c = castById((await params).id); if (!c) notFound();
  const portrait = ASSETS.find((a) => a.id === `portrait-${c.id}`)!;
  const row = (k: string, v: string) => <div key={k}><dt className="a2-mono">{k}</dt><dd>{v}</dd></div>;
  return (
    <article className="gen-sheet cg">
      <section className="cg-hero" aria-label={`${c.name}, ${c.epithet}`}>
        <div className="cg-media">
          <FlowVideo src={FLOW.clip(c.id)} poster={poster(c.id)} label={`AI-GENERATED CONCEPT FILM · ${c.name}`} />
          <FlowImage src={FLOW.portrait(c.id)} alt={`AI-generated portrait of ${c.name}, an original fictional adult`} />
        </div>
        <div className="cg-copy">
          <p className="a2-mono"><a href="/genesis">← GENESIS / 2100</a>{c.hero ? ' · CENTRAL MUSE' : ''}</p>
          <h1>{c.name}</h1><p className="gen-ep">{c.epithet}</p><p className="cg-arch">{c.archetype}</p>
          <p className="cg-sig">{c.signature}</p>
        </div>
      </section>
      <section><h2>WARDROBE</h2><p>{c.wardrobeNote}</p>
        <ul className="gen-ward">{c.wardrobe.map((w) => { const l = lookById(w)!; return <li key={w}><a href={`/look/${w}`}><img src={`/renders/${w}.png`} alt={`Concept render: ${l.name}`} loading="lazy" /><span className="a2-mono">{l.code} · L0{l.level}</span><b>{l.name}</b></a></li>; })}</ul></section>
      <section><h2>{c.space.name}</h2><p>{c.space.text}</p></section>
      <section><h2>FIRST SCENE</h2><p>{c.arc}</p></section>
      <details className="cg-dossier"><summary>PRODUCTION DOSSIER</summary>
        <dl className="gen-facts">
          {row('AGE', c.age)}{row('HEIGHT', c.height)}{row('SKIN', c.skin)}{row('BUILD', c.build)}{row('GENDER EXPRESSION', c.expression)}{row('CULTURAL INFLUENCES', c.culture)}
          {row('HAIR', c.hair)}{row('EYES', c.eyes)}{row('PROPORTIONS', c.proportions)}{row('MOVEMENT', c.movement)}{row('VOICE', c.voice)}{row('PERSONALITY', c.personality)}
        </dl>
        <h2>FACE REFERENCE</h2><ul className="a2-list">{c.face.map((f) => <li key={f}>{f}</li>)}</ul>
        <ul className="gen-pal">{c.palette.map(([n, h]) => <li key={n}><i style={{ background: h }} />{n} <span className="a2-mono">{h}</span></li>)}</ul>
        <h2>RELATIONSHIPS</h2><ul className="a2-list">{c.relationships.map((r) => <li key={r.with}><b><a href={`/genesis/${CAST.find((x) => x.name === r.with)?.id}`}>{r.with}</a></b>: {r.text}</li>)}</ul>
        <p className="a2-note">Fictional adult, AI-generated. Not modelled on any real person. Asset status: {portrait.note}</p>
      </details>
    </article>
  );
}
