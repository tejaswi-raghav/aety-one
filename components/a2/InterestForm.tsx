'use client';

import { useState } from 'react';
import { LOOKS } from '@/lib/anatomy/looks';

const KEY = 'aety-interest';
export function InterestForm({ kind, initialLook }: { kind: 'interest' | 'commission'; initialLook?: string }) {
  const L1 = LOOKS.filter((l) => l.level === 1); const L2 = LOOKS.filter((l) => l.level === 2);
  const opts = kind === 'interest' ? L1 : L2;
  const [look, setLook] = useState(opts.find((l) => l.id === initialLook)?.id ?? opts[0].id);
  const [email, setEmail] = useState(''); const [note, setNote] = useState(''); const [done, setDone] = useState(false);
  const l = LOOKS.find((x) => x.id === look)!;
  const body = `${kind === 'interest' ? 'Interest in' : 'Commission enquiry for'} ${l.code} ${l.name} (${l.level === 1 ? 'L01' : 'L02'} concept).\n\nReply-to: ${email}\n\n${note}`;
  const href = `mailto:system@aety.one?subject=${encodeURIComponent(`${kind === 'interest' ? 'Register interest' : 'Commission enquiry'}: ${l.code}`)}&body=${encodeURIComponent(body)}`;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try { const prev = JSON.parse(localStorage.getItem(KEY) || '[]'); localStorage.setItem(KEY, JSON.stringify([{ kind, look, email, note, at: new Date().toISOString() }, ...prev].slice(0, 30))); } catch { /* storage unavailable */ }
    setDone(true);
  };
  return (
    <form className="a2-form" onSubmit={submit} id={kind === 'interest' ? 'interest' : 'commission'}>
      <label>CONCEPT<select value={look} onChange={(e) => setLook(e.target.value)}>{opts.map((o) => <option key={o.id} value={o.id}>{o.code} {o.name}</option>)}</select></label>
      <label>EMAIL FOR A REPLY<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
      <label>NOTE (OPTIONAL)<textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <button className="a2-btn solid" type="submit">{kind === 'interest' ? 'NOTE MY INTEREST' : 'NOTE MY ENQUIRY'}</button>
      {done && <p role="status" className="a2-note">Noted in this browser only. Nothing has been sent. To tell us, <a href={href}><u>open it as an email</u></a>. No order, no payment and no promise to produce is made.</p>}
    </form>
  );
}
