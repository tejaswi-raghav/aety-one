import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CAST, castById } from '@/lib/genesis/cast';
import { lookById } from '@/lib/anatomy/looks';
import { ASSETS } from '@/lib/genesis/registry';
import { FlowImage, FlowVideo } from '@/components/a2/FlowMedia';
import { FLOW } from '@/lib/genesis/media';

export function generateStaticParams() { return CAST.map((c) => ({ id: c.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> { const c = castById((await params).id); return { title: c ? `${c.name} — GENESIS / 2100` : 'Not found' }; }

export default async function CastPage({ params }: { params: Promise<{ id: string }> }) {
  const c = castById((await params).id); if (!c) notFound();
  const portrait = ASSETS.find((a) => a.id === `portrait-${c.id}`)!;
  const row = (k: string, v: string) => <div key={k}><dt className="a2-mono">{k}</dt><dd>{v}</dd></div>;
  return (
    <article className="gen-sheet">
      <p className="a2-mono"><a href="/genesis">← GENESIS / 2100</a> · REFERENCE SHEET{c.hero ? ' · CENTRAL MUSE' : ''}</p>
      <header><h1>{c.name}</h1><p className="gen-ep">{c.epithet}</p><p>{c.archetype}</p></header>
      <div className="gen-plate" role="img" aria-label={`Portrait placeholder for ${c.name}. No portrait has been generated.`} style={{ background: `linear-gradient(135deg, ${c.palette[0][1]}, ${c.palette[2][1]})` }}>
        <span className="a2-mono">PORTRAIT NOT GENERATED</span><b>{c.name}</b><small>{portrait.note}</small>
      </div>
      <div className="gen-flow"><FlowImage src={FLOW.portrait(c.id)} alt={`AI-generated portrait of ${c.name}, an original fictional adult`} /><FlowVideo src={FLOW.clip(c.id)} label={`AI-GENERATED CONCEPT FILM · ${c.name}`} /></div>
      <dl className="gen-facts">
        {row('AGE', c.age)}{row('HEIGHT', c.height)}{row('SKIN', c.skin)}{row('BUILD', c.build)}{row('GENDER EXPRESSION', c.expression)}{row('CULTURAL INFLUENCES', c.culture)}
        {row('HAIR', c.hair)}{row('EYES', c.eyes)}{row('PROPORTIONS', c.proportions)}{row('MOVEMENT', c.movement)}{row('VOICE', c.voice)}{row('PERSONALITY', c.personality)}
      </dl>
      <section><h2>FACE REFERENCE</h2><ul className="a2-list">{c.face.map((f) => <li key={f}>{f}</li>)}</ul><p className="a2-note">Written as a design spec for a future likeness. It is not modelled on any real person.</p></section>
      <section><h2>AESTHETIC SIGNATURE</h2><p>{c.signature}</p>
        <ul className="gen-pal">{c.palette.map(([n, h]) => <li key={n}><i style={{ background: h }} />{n} <span className="a2-mono">{h}</span></li>)}</ul></section>
      <section><h2>WARDROBE</h2><p>{c.wardrobeNote} All of it is a concept: none has been made, and none is limited by gender.</p>
        <ul className="gen-ward">{c.wardrobe.map((w) => { const l = lookById(w)!; return <li key={w}><a href={`/look/${w}`}><img src={`/renders/${w}.png`} alt={`Concept render: ${l.name}`} loading="lazy" /><span className="a2-mono">{l.code} · L0{l.level}</span><b>{l.name}</b></a></li>; })}</ul></section>
      <section><h2>PERSONAL SPACE</h2><p><b>{c.space.name}.</b> {c.space.text}</p></section>
      <section><h2>RELATIONSHIPS</h2><ul className="a2-list">{c.relationships.map((r) => <li key={r.with}><b><a href={`/genesis/${CAST.find((x) => x.name === r.with)?.id}`}>{r.with}</a></b>: {r.text}</li>)}</ul></section>
      <section><h2>ARC AND FIRST SCENE</h2><p>{c.arc}</p><p className="a2-mono">{c.scene}</p></section>
    </article>
  );
}
