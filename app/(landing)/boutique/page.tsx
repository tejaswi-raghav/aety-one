import type { Metadata } from 'next';
import { LOOKS, familyById } from '@/lib/anatomy/looks';
import { products, formatPrice } from '@/app/data';
import { InterestForm } from '@/components/a2/InterestForm';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'Boutique: ÆTY ONE', description: 'DROP 01 is a real range in the existing shop. The concept garments cannot be bought: you can register interest.' };

export default async function Boutique({ searchParams }: { searchParams: Promise<{ look?: string }> }) {
  const { look } = await searchParams;
  const l1 = LOOKS.filter((l) => l.level === 1);
  return (
    <main id="main" className="bq">
      <LandingNav />
      <header className="bq-intro">
        <h1>Two different things, kept apart.</h1>
        <p>DROP 01 is a real range you can put in a bag. The concept garments are proposals: you can register interest, nothing more.</p>
      </header>

      <section className="bq-sec" aria-labelledby="d1">
        <h2 id="d1">Drop 01. Available now.</h2>
        <ul className="bq-rail">
          {products.map((p) => (
            <li key={p.id}><a href={`/product/${p.slug}`}><img src={p.image} alt={`${p.name}, ${p.color}`} style={{ objectPosition: p.position }} loading="lazy" width={400} height={500} /><b>{p.name}</b><span>{p.color} · {formatPrice(p.price)}</span></a></li>
          ))}
        </ul>
        <p className="fine">Checkout is not connected to a payment provider yet. The bag works; proceeding shows a placeholder message and nothing is charged.</p>
        <p><a className="bq-link" href="/drop-01">Open the Drop 01 shop</a></p>
      </section>

      <section className="bq-sec" aria-labelledby="c1">
        <h2 id="c1">Concepts. Not for sale.</h2>
        <p className="bq-warn">These ready-to-wear proposals exist only as drawings and studies. There is no price, no stock and no delivery date. Registering interest tells us which ideas people want built. It does not place an order.</p>
        <ul className="bq-list">
          {l1.map((l) => <li key={l.id}><a href={`/gallery/${l.id}`}><span>{l.name.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</span><span className="fine">{familyById(l.family).name.toLowerCase()}</span></a></li>)}
        </ul>
        <h3>Register interest</h3>
        <InterestForm kind="interest" initialLook={look} />
      </section>

      <section className="bq-sec" aria-labelledby="c2">
        <h2 id="c2">Commissions</h2>
        <p>Experimental pieces would be made one at a time with advanced fabrication, and a prototype is needed before any could be offered. An enquiry starts a conversation about whether one is possible. It is not an order, and no price is implied.</p>
        <InterestForm kind="commission" initialLook={look} />
      </section>

      <section className="bq-sec" aria-labelledby="sz">
        <h2 id="sz">Size</h2>
        <p>There is no body scan, photo upload or avatar. For Drop 01, use the measurements on each product page. You can keep your own numbers in the <a className="bq-link" href="/atelier#measure">measurement notebook</a>; it stays in your browser.</p>
      </section>
    </main>
  );
}
