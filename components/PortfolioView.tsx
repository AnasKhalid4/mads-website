'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';

const types=['All work','AI agents','Business apps','Mobile & data'] as const;
export type WorkType=typeof types[number];

export default function PortfolioView({children}:{children:ReactNode}){
  const [view,setView]=useState<'gallery'|'index'>('gallery');
  const [filter,setFilter]=useState<WorkType>('All work');
  const list=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  useEffect(()=>{
    const deck=list.current!;
    const reduced=matchMedia('(prefers-reduced-motion:reduce),(prefers-reduced-data:reduce)');
    const items=Array.from(deck.querySelectorAll<HTMLElement>('.folio-item'));
    const shown=items.filter(a=>filter==='All work'||a.dataset.kind===filter);
    for(const item of items)item.hidden=!shown.includes(item);
    if(reduced.matches||document.documentElement.hasAttribute('data-save-data'))return;
    const firstPaint=performance.now();
    const reveal=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        if(firstPaint<800||entry.time-firstPaint>120)entry.target.classList.add('unfolded');
        reveal.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px 35px'});
    for(const el of shown)reveal.observe(el);
    return ()=>reveal.disconnect();
  },[filter,view]);
  return <section className="wrap exhibition" id="portfolio" data-display={view} data-filtered={filter!=='All work'}>
    <div className="collection-head" id="studies">
      <h1>Portfolio<span>.</span></h1>
      <div className="view-tools" data-pending={!ready}>
        <label className="filter-choice">
          <span aria-hidden="true">{filter}</span>
          <svg width="13" height="10" viewBox="0 0 14 10" aria-hidden="true"><path d="m1 2 6 6 6-6" stroke="currentColor" fill="none" strokeWidth="1.6"/></svg>
          <select aria-label="Filter case studies" value={filter} onChange={e=>setFilter(e.target.value as WorkType)}>
            {types.map(t=><option key={t}>{t}</option>)}
          </select>
        </label>
        <div role="group" aria-label="Portfolio view">
          <button aria-pressed={view==='gallery'} onClick={()=>setView('gallery')}>
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/></svg>
            Gallery
          </button>
          <button aria-pressed={view==='index'} onClick={()=>setView('index')}>
            <svg viewBox="0 0 16 16" aria-hidden="true" stroke="currentColor" strokeWidth="1.8"><path d="M0 2H16M0 8H16M0 14H16"/></svg>
            Index
          </button>
        </div>
      </div>
    </div>
    <div ref={list} id="workflows" className="folio-list" aria-label="Case studies">{children}</div>
    <p className="case-credit">Selected client work and independent builds. Illustrations use sample data to protect client privacy.</p>
  </section>
}
