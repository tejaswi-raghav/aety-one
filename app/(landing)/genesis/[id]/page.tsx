import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CAST, castById } from '@/lib/genesis/cast';
import { lookById } from '@/lib/anatomy/looks';
import { envById, ringStep } from '@/lib/world/environments';
import { has, firstOf } from '@/lib/world/assets';
import { Section } from '@/components/world/Section';
import { LandingNav } from '../../LandingNav';
import { Lamp } from './Lamp';

export function generateStaticParams() { return CAST.map((c) => ({ id: c.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = castById((await params).id); const e = c && envById(c.id);
  return { title: c && e ? `${c.name}, ${e.room}: ÆTY ONE` : 'Not found' };
}

const PLACE = (c: string) => c.replace(/^\d\d:\d\d · /, '');

export default async function Room({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id; const c = castById(id); const e = envById(id); if (!c || !e) notFound();
  const room = firstOf(`/world/room-${id}.webp`);
  const full = firstOf(`/world/full-${id}.webp`);
  const crop = firstOf(`/flow/lp-${id}.webp`, id === 'lilith' ? '/flow/lp-hero-lilith.webp' : undefined);
  const wide = firstOf(`/flow/portrait-${id}.webp`);
  const clip = has(`/flow/clip-${id}.mp4`) ? `/flow/clip-${id}.mp4` : undefined;
  const person = full ?? crop ?? wide;
  const alt = `${c.name}, an AI-generated image of a fictional person`;
  const next = castById(ringStep(id, 1))!; const nextEnv = envById(next.id)!; const prev = castById(ringStep(id, -1))!; const prevEnv = envById(prev.id)!;
  const style = { '--rbg': e.bg, '--rink': e.ink, '--racc': e.accent, '--rhush': e.hush } as React.CSSProperties;
  const vt = { viewTransitionName: `n-${id}` } as React.CSSProperties;
  const Setting = <div className="rm-set">{room ? <img src={room} alt={`${e.room}, an AI-generated architectural image`} /> : <Section env={e} />}</div>;
  const Name = <h1 className="rm-name" style={vt}>{c.name}</h1>;

  return (
    <main className={`rm rm-${id}`} style={style} data-room={id}>
      <style>{`html{background:${e.bg}}`}</style>
      <LandingNav blend={['adaem', 'lilith', 'kaein'].includes(id)} />
      {/* The first encounter: the camera belongs to the person. */}
      <section className="rm-enc" aria-label={`${c.name}, ${e.room}`}>
        {Setting}
        {id === 'adaem' && <>{person && <img className="rm-fig" src={person} alt={alt} />}{Name}</>}
        {id === 'evae' && <>{person && <img className="rm-fig" src={person} alt={alt} />}<div className="rm-film" aria-hidden="true"><i /><i /><i /></div>{Name}</>}
        {id === 'lilith' && <>{person && <img className="rm-fig" src={person} alt={alt} />}{Name}</>}
        {id === 'lucael' && <Lamp>{person && <img className="rm-fig" src={person} alt={alt} />}{Name}</Lamp>}
        {id === 'kaein' && <>{clip ? <video className="rm-fig" src={clip} poster={person} autoPlay muted loop playsInline aria-label={`${c.name} in motion, AI-generated concept film`} /> : person && <img className="rm-fig" src={person} alt={alt} />}{Name}</>}
        {id === 'aebel' && <>{person && <div className="rm-aperture"><img src={person} alt={alt} /><i /><i /><i /></div>}<div className="rm-shaft" aria-hidden="true" />{Name}</>}
        {id === 'sophiae' && <>{Name}<p className="rm-busy">She is busy with something else.</p></>}
        {id === 'aenoch' && <>{Name}</>}
        {!person && !['sophiae', 'aenoch'].includes(id) && null}
        <p className="rm-cap">{e.room}{!room && ' · architectural drawing, not a photograph'}{!person && ' · not yet photographed'}{id === 'aebel' && !full && process.env.NODE_ENV !== 'production' && ' · [dev note] this portrait stands in for the planned photograph of an ordinary moment'}</p>
      </section>

      <section className="rm-body">
        <div className="rm-col">
          <p className="rm-epi">{c.epithet}</p>
          <p className="rm-why">{e.why}</p>
          <p className="rm-line">{PLACE(c.scene)}</p>
        </div>
        {clip && id !== 'kaein' && (
          <figure className="rm-reel"><video src={clip} poster={wide} controls muted playsInline preload="none" aria-label={`${c.name}, AI-generated concept film`} /><figcaption>AI-generated concept film. Not a recording of a real person.</figcaption></figure>
        )}
        <div className="rm-wear">
          <h2>What {c.name} wears</h2>
          <p>{c.wardrobeNote}</p>
          <ul>
            {c.wardrobe.map((w) => { const l = lookById(w); if (!l) return null; return (
              <li key={w}><a href={`/gallery/${w}`}><img src={`/renders/${w}.png`} alt={`Construction study of ${l.name} on a mannequin. A concept, not a finished garment.`} loading="lazy" /><span>{l.name}</span></a></li>); })}
          </ul>
          <p className="fine">Mannequin construction studies. The garments are concepts; none has been made.</p>
        </div>
        <div className="rm-rel">
          {c.relationships.map((r) => { const o = CAST.find((x) => x.name === r.with); return <p key={r.with}><a href={o ? `/genesis/${o.id}` : '#'}>{r.with}</a> {r.text}</p>; })}
        </div>
        <details className="rm-dossier"><summary>Character reference</summary>
          <dl>{([['Age', c.age], ['Height', c.height], ['Hair', c.hair], ['Eyes', c.eyes], ['Movement', c.movement], ['Voice', c.voice]] as [string, string][]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </details>
        <p className="fine">{c.name} is a fictional adult, AI-generated and not modelled on any real person. {e.room} is an invented place.</p>
      </section>

      <a className="rm-next" href={`/genesis/${next.id}`} style={{ '--nbg': nextEnv.bg, '--nink': nextEnv.ink } as React.CSSProperties}>
        <span className="fine">Next, along the ring</span><span className="rm-next-n">{next.name}</span><span className="fine">{nextEnv.room}</span>
      </a>
      <p className="rm-ring"><a href={`/genesis/${prev.id}`}>Back to {prev.name}, {prevEnv.room}</a><span>The eight rooms stand around one ring. Open the map from the top bar to see where you are.</span></p>
    </main>
  );
}
