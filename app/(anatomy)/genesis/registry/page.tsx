import type { Metadata } from 'next';
import { ASSETS, summary } from '@/lib/genesis/registry';

export const metadata: Metadata = { title: 'Asset registry — GENESIS / 2100' };
export default function Registry() {
  const s = summary();
  return (
    <div className="gen">
      <header className="a2-page-head"><p className="a2-mono"><a href="/genesis">← GENESIS / 2100</a></p><h1>ASSET REGISTRY</h1>
        <p className="a2-lede">Every campaign asset, linked to its character, garment, material and how it was made. {s.exists} exist, {s.spec} are written specs and {s.none} are not generated. Nothing has cost money.</p></header>
      <div className="a2-scroll"><table className="a2-table">
        <thead><tr><th>ID</th><th>KIND</th><th>CHARACTER</th><th>GARMENT</th><th>MATERIAL (CANDIDATE)</th><th>STATUS</th><th>SOURCE / TOOL</th><th>LICENCE</th><th>COST</th></tr></thead>
        <tbody>{ASSETS.map((a) => <tr key={a.id}><td>{a.id}</td><th scope="row">{a.title}<br /><small>{a.note}</small></th><td>{a.character ?? ''}</td><td>{a.garment ?? ''}</td><td>{a.material ?? ''}</td><td><span className={`a2-cls ${a.status === 'EXISTS' ? 'ESTABLISHED' : a.status === 'SPEC ONLY' ? 'EXPERIMENTAL' : 'SPECULATIVE'}`}>{a.status}</span></td><td>{a.source}<br />{a.tool}</td><td>{a.licence}</td><td>${a.costUsd}</td></tr>)}</tbody>
      </table></div>
    </div>
  );
}
