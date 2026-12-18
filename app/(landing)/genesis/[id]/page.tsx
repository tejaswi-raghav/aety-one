import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CAST, castById } from '@/lib/genesis/cast';
import { lookById, LEVELS } from '@/lib/anatomy/looks';
import { envById, ringStep } from '@/lib/world/environments';
import { has, firstOf } from '@/lib/world/assets';
import { Film } from '@/components/world/Film';
import { Exhibit, type Stand } from '@/components/world/Exhibit';
import { LandingNav } from '../../LandingNav';
import { Lamp } from './Lamp';

export function generateStaticParams() { return CAST.map((c) => ({ id: c.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = castById((await params).id); const e = c && envById(c.id);
  return { title: c && e ? `${c.name}, ${e.room}: ÆTY ONE` : 'Not found' };
}

const PLACE = (c: string) => c.replace(/^\d\d:\d\d · /, '');
const clip = (k: string) => ({ src: `/flow/${k.startsWith('plate') ? '' : 'clip-'}${k}.mp4`, poster: `/flow/poster-${k.replace('plate-', '')}.jpg` });
/** Which concept footage stands behind each person. Only the footage the project owns; no room is claimed to be filmed. */
const SET: Record<string, { set?: string; fig?: string; inter?: { k: string; pos?: string } }> = {
  adaem: { fig: 'adaem', inter: { k: 'plate-transition', pos: '50% 62%' } },
  evae: { set: 'plate-glasshouse', fig: 'evae' },
  lilith: { inter: { k: 'lilith', pos: '50% 36%' } },
  lucael: { fig: 'lucael', inter: { k: 'plate-dusk', pos: '50% 60%' } },
  kaein: { fig: 'kaein' },
  aebel: { set: 'plate-dawn' },
  sophiae: { set: 'plate-glasshouse' },
  aenoch: { set: 'plate-dawn' },
};

export default async function Room({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id; const c = castById(id); const e = envById(id); if (!c || !e) notFound();
  const S = SET[id];
  const crop = firstOf(`/flow/lp-${id}.webp`, id === 'lilith' ? '/flow/lp-hero-lilith.webp' : undefined);
  const wide = firstOf(`/flow/portrait-${id}.webp`);
  const full = firstOf(`/world/full-${id}.webp`);
  const person = full ?? crop ?? wide;
  const alt = `${c.name}, an AI-generated image of a fictional person`;
  const next = castById(ringStep(id, 1))!; const nextEnv = envById(next.id)!; const prev = castById(ringStep(id, -1))!; const prevEnv = envById(prev.id)!;
  const style = { '--rbg': e.bg, '--rink': e.ink, '--racc': e.accent, '--rhush': e.hush } as React.CSSProperties;
  const vt = { viewTransitionName: `n-${id}` } as React.CSSProperties;
  const Name = <h1 className="rm-name" style={vt}>{c.name}</h1>;
  const setFilm = S.set && has(clip(S.set).src) ? clip(S.set) : null;
  const figFilm = S.fig && has(clip(S.fig).src) ? clip(S.fig) : null;
  const inter = S.inter && has(clip(S.inter.k).src) ? { ...clip(S.inter.k), pos: S.inter.pos } : null;
  const stands: Stand[] = c.wardrobe.flatMap((w) => {
    const l = lookById(w); if (!l || !has(`/exhibit/${w}.webp`)) return [];
    return [{ id: w, name: l.name.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase()), kind: `${LEVELS[l.level].name.toLowerCase()} · concept`, concept: l.concept, materials: l.materials.slice(0, 2).join(', '), structure: l.structure[0] ?? l.seams[0] ?? '' }];
  });

  return (
    <main className={`rm rm-${id}`} style={style} data-room={id}>
      <style>{`html{background:${e.bg}}`}</style>
      <LandingNav film motion />
      <section className="rm-enc" aria-label={`${c.name}, ${e.room}`}>
        {setFilm && <div className="rm-set"><Film src={setFilm.src} poster={setFilm.poster} /><i className="rm-tint" aria-hidden="true" /></div>}
        {id === 'adaem' && figFilm && <div className="rm-set"><Film src={figFilm.src} poster={figFilm.poster} /><i className="rm-tint" aria-hidden="true" /></div>}
        {id === 'evae' && figFilm && <div className="rm-win"><Film src={figFilm.src} poster={figFilm.poster} /><div className="rm-film" aria-hidden="true"><i /><i /><i /></div></div>}
        {id === 'lilith' && person && <div className="rm-set"><img className="rm-fig" src={person} alt={alt} /><i className="rm-tint" aria-hidden="true" /></div>}
        {id === 'lucael' && figFilm && <Lamp><Film className="rm-fig" src={figFilm.src} poster={figFilm.poster} /></Lamp>}
        {id === 'kaein' && figFilm && <div className="rm-set"><Film className="rm-fig" src={figFilm.src} poster={figFilm.poster} /><i className="rm-tint" aria-hidden="true" /></div>}
        {id === 'aebel' && <>{person && <div className="rm-aperture"><img src={person} alt={alt} /><i /><i /><i /></div>}<div className="rm-shaft" aria-hidden="true" /></>}
        {id === 'sophiae' && <div className="rm-frags" aria-hidden="true">{stands.map((s) => <img key={s.id} src={`/exhibit/${s.id}.webp`} alt="" />)}{stands.slice(0, 2).map((s) => <img key={`l${s.id}`} className="l" src={`/exhibit/${s.id}-line.webp`} alt="" />)}</div>}
        <div className="rm-scrim" aria-hidden="true" />
        {Name}
        {id === 'sophiae' && <p className="rm-busy">She is busy with something else.</p>}
        <p className="rm-cap">{e.room}{(setFilm || figFilm) ? ' · AI-generated concept film, not a recording of a real place or person' : ''}{id === 'sophiae' ? ' · her archive: construction studies, not photographs' : ''}{id === 'aebel' && !full && process.env.NODE_ENV !== 'production' ? ' · [dev note] this portrait stands in for the planned photograph of an ordinary moment' : ''}</p>
      </section>

      <section className="rm-body">
        <div className="rm-col">
          <p className="rm-epi">{c.epithet}</p>
          <p className="rm-why">{e.why}</p>
          {!inter && <p className="rm-line">{PLACE(c.scene)}</p>}
        </div>
        {wide && !['lilith', 'aebel'].includes(id) && <figure className="rm-port"><img src={wide} alt={alt} loading="lazy" /></figure>}
      </section>

      {inter && (
        <figure className="rm-inter">
          <Film src={inter.src} poster={inter.poster} style={{ objectPosition: inter.pos }} />
          <i className="rm-tint" aria-hidden="true" />
          <blockquote>{PLACE(c.scene)}</blockquote>
          <figcaption>AI-generated concept film. Not a recording of a real place or person.</figcaption>
        </figure>
      )}

      {stands.length > 0 && <Exhibit label={id} title={`What ${c.name} wears`} lede={c.wardrobeNote} items={stands} />}

      <section className="rm-body rm-end">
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
