import React, { useEffect, useState } from 'react';
import { GUIDE_UPDATED, cannabinoids, terpenes, questions, reminders } from './guideData';
import './MedicalCannabisGuide.css';

const STORAGE_KEY = 'usroute420:dispensary-visits:v1';
const makeVisit = () => ({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, date: new Date().toLocaleDateString('en-CA'), goals: '', notes: '', product: '', experience: '' });
function loadVisits() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(v => v && typeof v.id === 'string') : [];
  } catch { return []; }
}
export default function MedicalCannabisGuide() {
  const [visits, setVisits] = useState(loadVisits);
  const [activeId, setActiveId] = useState(null);
  const [printBlank, setPrintBlank] = useState(false);
  const [storageError, setStorageError] = useState('');
  const active = visits.find(v => v.id === activeId) || null;
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(visits)); setStorageError(''); }
    catch { setStorageError('Your browser blocked local saving. Print or save your notes before leaving.'); }
  }, [visits]);
  const newVisit = () => { const v = makeVisit(); setVisits(old => [v, ...old]); setActiveId(v.id); };
  const update = (field, value) => {
    if (!active) return;
    setVisits(old => old.map(v => v.id === active.id ? { ...v, [field]: value } : v));
  };
  const removeVisit = () => {
    if (!active || !window.confirm('Delete this saved visit from this browser?')) return;
    setVisits(old => old.filter(v => v.id !== active.id)); setActiveId(null);
  };
  const print = (blank) => {
    setPrintBlank(blank);
    // Flush state before opening print dialog so blank fields appear on paper.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => window.print()));
  };
  useEffect(() => {
    const clear = () => setPrintBlank(false);
    window.addEventListener('afterprint', clear);
    return () => window.removeEventListener('afterprint', clear);
  }, []);
  const display = printBlank ? null : active;
  return <main className="route-guide">
    <nav className="route-guide__toolbar" aria-label="Guide options">
      <button type="button" onClick={newVisit}>+ New dispensary visit</button>
      <label>Saved visits <select aria-label="Choose saved visit" value={activeId || ''} onChange={e => setActiveId(e.target.value || null)}><option value="">Blank guide</option>{visits.map(v => <option value={v.id} key={v.id}>{v.date || 'Undated'} — {(v.product || v.goals || 'Visit').slice(0, 35)}</option>)}</select></label>
      <button type="button" onClick={() => print(false)}>Print / Save completed PDF</button>
      <button type="button" onClick={() => print(true)}>Print blank guide</button>
      {active && <button className="route-guide__delete" type="button" onClick={removeVisit}>Delete selected visit</button>}
    </nav>
    <p className="route-guide__privacy">Your visit notes stay in this browser on this device. They are not sent to US Route 420. Local browser data can be cleared or accessed by others using this device. For sensitive notes, consider printing and deleting the visit.</p>
    {storageError && <p role="alert">{storageError}</p>}
    <header className="route-guide__header"><img src="/assets/aistudio/usrt420rwb_bb8681e1.jpg" alt="US Route 420 Official Shield Logo" className="route-guide__shield" style={{ width: '64px', height: '64px', objectFit: 'contain', background: 'transparent', border: 'none', boxShadow: 'none' }} /><h1>Medical Cannabis <em>Dispensary Quick Guide</em></h1></header>
    <section className="route-guide__notes route-guide__panel"><div className="route-guide__section-heading"><h2>📝 MY NOTES</h2><label>Date: <input type="date" aria-label="Visit date" value={display?.date || ''} disabled={!active || printBlank} onChange={e => update('date', e.target.value)}/></label></div>
      <div className="route-guide__note-grid"><label>◎ What symptoms or wellness goal am I discussing?<textarea aria-label="Wellness goals" value={display?.goals || ''} disabled={!active || printBlank} onChange={e => update('goals', e.target.value)} placeholder={active && !printBlank ? 'Write your goals here' : ''}/></label><label>▤ Other notes / questions:<textarea aria-label="Other notes" value={display?.notes || ''} disabled={!active || printBlank} onChange={e => update('notes', e.target.value)} placeholder={active && !printBlank ? 'Write your questions here' : ''}/></label></div>
      {active && !printBlank && <div className="route-guide__visit-extra"><label>Product or format tried <input value={active.product} onChange={e => update('product', e.target.value)} /></label><label>What worked / what would I change? <input value={active.experience} onChange={e => update('experience', e.target.value)} /></label></div>}
    </section>
    <div className="route-guide__two-col"><section className="route-guide__panel route-guide__questions"><h2>📋 QUESTIONS TO ASK BEFORE YOU BUY</h2><p>A few simple questions can help you find the right product.</p><ul>{questions.map(q => <li key={q}>{q}</li>)}</ul></section><section className="route-guide__panel route-guide__reminders"><h2>🛡 IMPORTANT REMINDERS</h2><ul>{reminders.map(r => <li key={r}>{r}</li>)}</ul><div className="route-guide__motto">Slow and Low <small>IT'S A JOURNEY, NOT A RACE.</small></div></section></div>
    <div className="route-guide__two-col route-guide__references"><section className="route-guide__panel"><div className="route-guide__darkhead"><h2>MAIN CANNABINOIDS</h2><p>Natural compounds found in cannabis. Effects and evidence vary.</p></div><div className="route-guide__entries">{cannabinoids.map(([short,name,desc],i) => <div className="route-guide__entry" key={short}><span className={'route-guide__pill route-guide__pill--'+i}>{short}</span><div><strong>{name}</strong><p>{desc}</p></div></div>)}</div></section><section className="route-guide__panel"><div className="route-guide__darkhead"><h2>MAIN TERPENES</h2><p>Aromatic compounds that contribute to smell and flavor. Effects are not reliably predictable from terpene content alone.</p></div><div className="route-guide__entries">{terpenes.map(([name,aroma,source],i) => <div className="route-guide__entry route-guide__terpene" key={name}><span className="route-guide__terpene-num">{i+1}.</span><div><strong>{name}</strong><p>{aroma}</p><small>Also found in: {source}</small></div></div>)}</div></section></div>
    <footer className="route-guide__footer"><span>US ROUTE 420</span><b>●</b><span>YOUR WELLNESS. YOUR JOURNEY.</span><b>●</b><span>USroute420.com</span></footer>
    <p className="route-guide__disclaimer">Last updated: {GUIDE_UPDATED}. Educational information only, not medical advice. Consult a qualified clinician about personal medical questions and interactions.</p>
  </main>;
}
