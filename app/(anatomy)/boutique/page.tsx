import type { Metadata } from 'next';
import { LOOKS, familyById } from '@/lib/anatomy/looks';
import { products, formatPrice } from '@/app/data';
import { InterestForm } from '@/components/a2/InterestForm';

export const metadata: Metadata = { title: 'Boutique — ÆTY ONE', description: 'DROP 01 is on sale through the existing shop. ANATOMY 2100 concepts are not for sale: register interest, no 3D required.' };

export default async function Boutique({ searchParams }: { searchParams: Promise<{ look?: string }> }) {
  const { look } = await searchParams;
  const l1 = LOOKS.filter((l) => l.level === 1);
  return (
    <div className="a2-bq">
      <header className="a2-page-head">
        <p className="a2-mono">BOUTIQUE · PLAIN PAGES · NO 3D NEEDED TO BUY ANYTHING</p>
        <h1>BOUTIQUE</h1>
        <p className="a2-lede">Two different things live here, and they are kept apart. DROP 01 is a real range you can add to a bag. ANATOMY 2100 is a set of concepts you can only register interest in.</p>
      </header>
      <section aria-labelledby="d1" className="a2-bq-sec">
        <h2 id="d1">DROP 01 · AVAILABLE THROUGH THE SHOP</h2>
        <ul className="a2-bq-grid">
          {products.map((p) => (
            <li key={p.id}><a href={`/product/${p.slug}`}><img src={p.image} alt={`${p.name}, ${p.color}`} style={{ objectPosition: p.position }} loading="lazy" width={400} height={500} /><b>{p.name}</b><span className="a2-mono">{p.color} · {formatPrice(p.price)}</span></a></li>
          ))}
        </ul>
        <p className="a2-mono">Checkout is not connected to a payment provider yet. The bag works; PROCEED shows a placeholder message. Nothing is charged.</p>
        <a className="a2-btn" href="/drop-01">OPEN DROP 01 SHOP →</a>
      </section>
      <section aria-labelledby="c1" className="a2-bq-sec">
        <h2 id="c1">ANATOMY 2100 · CONCEPTS, NOT FOR SALE</h2>
        <p className="a2-warn">These are L01 ready-to-wear concepts. None exists as a garment. There is no price, no stock and no delivery date. Registering interest tells us which ideas people want built. It does not place an order.</p>
        <ul className="a2-bq-concepts">
          {l1.map((l) => <li key={l.id}><img src={`/renders/${l.id}.png`} alt={`Render still: ${l.name}`} loading="lazy" width={200} height={200} /><div><span className="a2-mono">{l.code} · {familyById(l.family).name} · CONCEPT</span><b>{l.name}</b><a href={`/look/${l.id}`}>Read the dossier →</a></div></li>)}
        </ul>
        <h3>REGISTER INTEREST</h3>
        <InterestForm kind="interest" initialLook={look} />
      </section>
      <section aria-labelledby="c2" className="a2-bq-sec">
        <h2 id="c2">L02 ATELIER · COMMISSION ENQUIRY</h2>
        <p>L02 pieces would be made one at a time with advanced fabrication. A prototype is needed before any can be offered. An enquiry starts a conversation about whether one is possible. It is not an order and no price is implied.</p>
        <InterestForm kind="commission" initialLook={look} />
      </section>
      <section aria-labelledby="sz" className="a2-bq-sec">
        <h2 id="sz">SIZE GUIDANCE</h2>
        <p>There is no body scan, photo upload or avatar here. For DROP 01, use the measurements on each product page. You can keep your own numbers in the <a href="/atelier#measure"><u>measurement notebook</u></a>, which stays in your browser. There is no fit simulation. If a garment is wrong we cannot tell from a render.</p>
      </section>
    </div>
  );
}
