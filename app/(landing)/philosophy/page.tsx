import type { Metadata } from 'next';
import { LandingNav } from '../LandingNav';

export const metadata: Metadata = { title: 'Philosophy: ÆTY ONE', description: 'What the house believes.' };

export default function Philosophy() {
  return (
    <>
      <LandingNav />
      <main id="main" className="phi">
        <section className="phi-s s1"><h1>No permanent<br />form<i>.</i></h1></section>
        <section className="phi-s s2"><p>A garment is a decision made on the day.</p></section>
        <section className="phi-s s3"><p>Structure can be a kind of tenderness.</p></section>
        <section className="phi-s s4"><p>Every garment here is a proposal.<br /><span>None has been made.</span></p></section>
        <section className="phi-s s5">
          <p>Look at who is wearing it.</p>
          <a className="lp-arrow" href="/genesis">Meet the eight</a>
          <p className="fine">The people are fictional. Images and films are AI-generated. The garments are concepts.</p>
        </section>
      </main>
    </>
  );
}
