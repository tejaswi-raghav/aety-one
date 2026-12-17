import type { Metadata } from 'next';
import { CAST, CAMPAIGN } from '@/lib/genesis/cast';
import { summary } from '@/lib/genesis/registry';
import { GenesisMark } from '@/components/a2/GenesisMark';

export const metadata: Metadata = { title: 'GENESIS / 2100 — ÆTY ONE', description: 'The Genesis Cast: eight fictional adults in the year 2100 and the debut campaign.' };

const PORT = ['adaem', 'aebel', 'evae', 'kaein', 'lilith', 'lucael'];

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
        <p className="a2-warn">The Genesis Cast are original fictional adults, AI-generated, not any real person and not religious figures. Portraits exist for six of the eight and films for five; the rest are still to come.</p>
      </header>
      <section aria-labelledby="cast">
        <h2 id="cast">THE GENESIS CAST</h2>
        <ul className="gen-cast">{CAST.map((c) => (
          <li key={c.id} className={c.hero ? 'muse' : ''} style={{ ['--ac' as string]: c.palette[2][1] }}>
            <a href={`/genesis/${c.id}`}>
              {PORT.includes(c.id) && <img className="gen-face" src={`/flow/portrait-${c.id}.webp`} alt={`${c.name}, AI-generated concept portrait of a fictional person`} width={400} height={225} loading="lazy" />}
              <span className="a2-mono">{c.hero ? 'CENTRAL MUSE' : `${c.age} · ${c.height}`}</span>
              <b>{c.name}</b><em>{c.epithet}</em>
              <small>{c.archetype}</small>
              <i aria-hidden="true">{c.palette.map(([n, h]) => <u key={n} style={{ background: h }} />)}</i>
            </a>
          </li>))}</ul>
      </section>
      <section aria-labelledby="emb" className="gen-emblem">
        <h2 id="emb">THE EMBLEM</h2>
        <img src="/brand/emblem-master.webp" alt="ÆTY ONE Genesis emblem: a liquid-chrome spire with two swept, pierced arcs, over the wordmark and GENESIS / 2100" width={1280} height={853} loading="lazy" />
        <p className="a2-mono">FOUNDER ARTWORK, SHOWN AS SUPPLIED. NOT REDRAWN. A FLAT VECTOR MASTER AND AN EMBROIDERY VERSION ARE NOT MADE YET.</p>
      </section>
      <section aria-labelledby="state">
        <h2 id="state">WHAT EXISTS</h2>
        <p>{s.exists} assets exist (the garment stills), {s.spec} are written specs, and {s.none} are not generated. <a href="/genesis/registry"><u>Read the asset registry</u></a>.</p>
      </section>
    </div>
  );
}
