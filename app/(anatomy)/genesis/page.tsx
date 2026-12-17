import type { Metadata } from 'next';
import { CAST, CAMPAIGN } from '@/lib/genesis/cast';
import { summary } from '@/lib/genesis/registry';
import { GenesisMark } from '@/components/a2/GenesisMark';

export const metadata: Metadata = { title: 'GENESIS / 2100 — ÆTY ONE', description: 'The Genesis Cast: eight fictional adults in the year 2100 and the debut campaign.' };

export default function Genesis() {
  const s = summary();
  return (
    <div className="gen">
      <header className="gen-hero">
        <GenesisMark size={120} />
        <p className="a2-mono">ÆTY ONE · DEBUT CAMPAIGN</p>
        <h1>{CAMPAIGN.title}</h1>
        <p className="gen-sub">{CAMPAIGN.subtitle}</p>
        <p className="gen-lines">{CAMPAIGN.lines.map((l) => <span key={l}>{l}</span>)}<b>{CAMPAIGN.sign}</b></p>
        <p className="a2-warn">The Genesis Cast are original fictional adults, loosely inspired by ancient archetypes. They are not religious figures and not any real person. No portrait or film of them has been generated yet: what exists is the written identity of each, and the clothes they wear.</p>
      </header>
      <section aria-labelledby="cast">
        <h2 id="cast">THE GENESIS CAST</h2>
        <ul className="gen-cast">{CAST.map((c) => (
          <li key={c.id} className={c.hero ? 'muse' : ''} style={{ ['--ac' as string]: c.palette[2][1] }}>
            <a href={`/genesis/${c.id}`}>
              <span className="a2-mono">{c.hero ? 'CENTRAL MUSE' : `${c.age} · ${c.height}`}</span>
              <b>{c.name}</b><em>{c.epithet}</em>
              <small>{c.archetype}</small>
              <i aria-hidden="true">{c.palette.map(([n, h]) => <u key={n} style={{ background: h }} />)}</i>
            </a>
          </li>))}</ul>
      </section>
      <section aria-labelledby="emb">
        <h2 id="emb">THE EMBLEM</h2>
        <p>One axis with two paired blades sweeping out from a seed: one form that divides. It uses no wings, no gender symbols and no monogram, and it is built from strokes only so it holds at small sizes and in embroidery.</p>
        <div className="gen-mark">{[160, 64, 32, 16].map((z) => <figure key={z}><GenesisMark size={z} /><figcaption className="a2-mono">{z}px</figcaption></figure>)}
          <figure className="inv"><GenesisMark size={64} color="#F5F6F7" /><figcaption className="a2-mono">REVERSED</figcaption></figure></div>
        <p className="a2-mono">VECTOR ONLY. ANIMATED METAL, EMBROIDERY AND PACKAGING VERSIONS ARE NOT MADE YET.</p>
      </section>
      <section aria-labelledby="state">
        <h2 id="state">WHAT EXISTS</h2>
        <p>{s.exists} assets exist (the garment stills), {s.spec} are written specs, and {s.none} are not generated. <a href="/genesis/registry"><u>Read the asset registry</u></a>.</p>
      </section>
    </div>
  );
}
