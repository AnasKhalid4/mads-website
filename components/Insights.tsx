'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { notes } from '../app/content';

export default function Insights(){
  const [active, setActive]=useState(0);
  const [previous, setPrevious]=useState<number|null>(null);
  const [open,setOpen]=useState<number|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const closeBtn=useRef<HTMLButtonElement>(null);

  function show(i:number){
    if(i===active) return;
    setPrevious(active);
    setActive(i);
  }
  function read(i:number|null){
    setOpen(i);
    if(i!==null) show(i);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0,0);
    closeBtn.current?.focus({preventScroll:true});
  }
  const n=open===null?null:notes[open];
  return <section id="insights" className="paper section-pad">
    <div className="wrap">
      <div className="notes-caption flex items-end justify-between">
        <h2>Insights</h2>
        <button className="plain" onClick={()=>read(null)}>All notes <span aria-hidden="true">→</span></button>
      </div>
      <div className="editorial">
        <div className="covers" aria-hidden="true">
          {notes.map((note,i)=><figure key={note.img} className={'cover '+(active===i?'on':previous===i?'prev':'')}>
            <Image src={'/art/'+note.img+'.webp'} alt="" width={560} height={700} sizes="(max-width:809px) 72px, (max-width:1440px) 32vw, 440px"/>
            <figcaption>{note.caption}</figcaption>
          </figure>)}
        </div>
        <ol>{notes.map((note,i)=><li key={note.img}>
          <button type="button" className="note" onPointerEnter={e=>{
            if(e.pointerType==='touch')return;
            const r=e.currentTarget.getBoundingClientRect();
            const dx=(e.clientX-r.left)/r.width;
            const dy=(e.clientY-r.top)/r.height;
            e.currentTarget.style.setProperty('--edge-in', Math.min(dx,1-dx)<Math.min(dy,1-dy)?(dx<.5?'0 100% 0 0':'0 0 0 100%'):(dy<.5?'0 0 100% 0':'100% 0 0 0'));
            show(i);
          }} onFocus={()=>show(i)} onClick={()=>read(i)}>
            <span className="note-text"><strong>{note.title}</strong><span>{note.summary}</span></span>
            <span className="note-details">{note.category} <span>Read <span aria-hidden="true">→</span></span></span>
            <Image className="thumb" src={'/art/'+note.img+'.webp'} width={72} height={72} alt=""/>
          </button>
        </li>)}</ol>
      </div>
    </div>
    <dialog ref={dialog} className="reader" aria-label={n?.title||'All notes'} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="read-inner">
        <div className="flex justify-between items-center gap-4">
          <span className="micro">MADS / Insights</span>
          <button ref={closeBtn} type="button" className="close" aria-label="Close reader" onClick={()=>dialog.current?.close()}>×</button>
        </div>
        {n?<article>
          <h2>{n.title}</h2>
          <p className="lead">{n.summary}</p>
          {n.text.map(line=><p key={line}>{line}</p>)}
          <div className="mt-9 flex justify-between gap-4">
            <button className="plain" onClick={()=>read(null)}>All notes</button>
            <button className="plain" onClick={()=>read(((open??0)+1)%notes.length)}>Next note <span aria-hidden="true">→</span></button>
          </div>
        </article>:<><h2>All notes</h2>{notes.map((note,i)=><button className="index-note" key={note.img} onClick={()=>read(i)}>
          <Image src={'/art/'+note.img+'.webp'} width={72} height={72} alt=""/><span>{note.title}</span>
        </button>)}</>}
      </div>
    </dialog>
    <noscript><style>{'.editorial,.notes-caption button{display:none}'}</style>
      {notes.map(note=><details className="faq-item" key={note.img}><summary>{note.title}</summary>{note.text.map(line=><p key={line}>{line}</p>)}</details>)}
    </noscript>
  </section>
}
