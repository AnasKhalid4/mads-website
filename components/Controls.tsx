'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function ReplayIntro(){
  useEffect(()=>{
    const root=document.documentElement;
    const stop=()=>{delete root.dataset.intro};
    const finish=(event:AnimationEvent)=>{if(event.animationName==='lift')stop()};
    window.addEventListener('pointerdown',stop);
    window.addEventListener('keydown',stop);
    window.addEventListener('wheel',stop,{passive:true});
    window.addEventListener('animationend',finish);
    return ()=>{
      window.removeEventListener('pointerdown',stop);
      window.removeEventListener('keydown',stop);
      window.removeEventListener('wheel',stop);
      window.removeEventListener('animationend',finish);
    };
  },[]);
  return <button type="button" className="intro-replay" onClick={()=>{
    window.scrollTo({top:0,behavior:'instant'});
    document.querySelector<HTMLElement>('header .brand')?.focus({preventScroll:true});
    document.documentElement.dataset.intro='play';
  }}>Replay intro</button>
}

export function Navigation({children}:{children:ReactNode}){
  const head=useRef<HTMLElement>(null);
  useEffect(()=>{
    const nav=head.current!;
    const menu=nav.querySelector('details')!;
    const trigger=nav.querySelector<HTMLElement>('.menu-trigger')!;
    const button=trigger.querySelector('button')!;
    const track=trigger.querySelector<HTMLElement>('nav')!;
    const first=track.querySelector('a')!;
    const sections=Array.from(document.querySelectorAll<HTMLElement>('main section[id], footer'));
    const links=Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const breakpoint=matchMedia('(min-width: 768px)');
    let frame=0;
    let threshold=0;
    let navHeight=0;
    let current: HTMLElement | undefined;
    let hover=false;
    let dismissed=false;
    let folded=false;
    let scrolled=false;
    function refresh(){
      const open=!folded || (!dismissed && (hover || track.contains(document.activeElement)));
      trigger.classList.toggle('collapsed',!open);
      track.inert=!open;
      button.tabIndex=open?-1:0;
      button.setAttribute('aria-expanded',String(open));
    }
    function update(){
      frame=0;
      const nextScrolled=window.scrollY>8;
      const collapse=window.scrollY>threshold;
      let active=sections[0];
      for(const section of sections){
        if(section.getBoundingClientRect().top<=navHeight)active=section;
      }
      if(scrolled!==nextScrolled){
        scrolled=nextScrolled;
        nav.classList.toggle('scrolled',scrolled);
      }
      if(collapse!==folded){
        folded=collapse;
        dismissed=false;
        refresh();
      }
      if(current===active)return;
      current=active;
      nav.classList.toggle('on-night',active.classList.contains('dark')||active.classList.contains('graphite'));
      nav.classList.toggle('on-contact',active.classList.contains('work-cta'));
      for(const link of links){
        if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }
    function measure(){
      navHeight=nav.offsetHeight;
      threshold=6.25*parseFloat(getComputedStyle(document.documentElement).fontSize);
      update();
    }
    const sync=()=>{if(!frame)frame=requestAnimationFrame(update)};
    function enter(e:PointerEvent){
      if(e.pointerType!=='mouse')return;
      hover=true;
      dismissed=false;
      refresh();
    }
    function leave(){hover=false;dismissed=false;refresh()}
    function expand(){
      dismissed=false;
      track.inert=false;
      trigger.classList.remove('collapsed');
      first.focus({preventScroll:true});
      refresh();
    }
    const focusChanged=()=>queueMicrotask(refresh);
    const close=()=>{menu.open=false;leave()};
    function escape(e:KeyboardEvent){
      if(e.key!=='Escape')return;
      if(menu.open){
        close();
        menu.querySelector('summary')?.focus();
      }else if(folded && (hover || trigger.contains(document.activeElement))){
        dismissed=true;
        const returnFocus=trigger.contains(document.activeElement);
        refresh();
        if(returnFocus)button.focus({preventScroll:true});
      }
    }
    measure();
    refresh();
    trigger.addEventListener('pointerenter',enter);
    trigger.addEventListener('pointerleave',leave);
    trigger.addEventListener('focusout',focusChanged);
    button.addEventListener('click',expand);
    breakpoint.addEventListener('change',close);
    document.addEventListener('keydown',escape);
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',measure);
    return ()=>{
      trigger.removeEventListener('pointerenter',enter);
      trigger.removeEventListener('pointerleave',leave);
      trigger.removeEventListener('focusout',focusChanged);
      button.removeEventListener('click',expand);
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',measure);
      document.removeEventListener('keydown',escape);
      breakpoint.removeEventListener('change',close);
      cancelAnimationFrame(frame);
    };
  },[]);
  return <header className="mast" ref={head} onClick={e=>{
    if((e.target as Element).closest('a'))e.currentTarget.querySelector('details')!.open=false;
  }} onBlur={e=>{if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))e.currentTarget.querySelector('details')!.open=false}}>
    {children}
  </header>
}

export function Brief({project,service}:{project?:string;service?:string}){
  const [draft,setDraft]=useState('');
  const [status,setStatus]=useState('');
  const [visible,setVisible]=useState(false);
  const area=useRef<HTMLTextAreaElement>(null);
  const [download, setDownload]=useState('');
  useEffect(()=>{
    if(!visible)return;
    const url=URL.createObjectURL(new Blob([draft],{type:'text/plain;charset=utf-8'}));
    setDownload(url);
    return ()=>URL.revokeObjectURL(url);
  },[visible,draft]);
  async function copy(){
    try {await navigator.clipboard.writeText(draft);setStatus('Copied to clipboard.')}
    catch{area.current?.select();setStatus('Your brief is selected. Use the copy command on your device.')}
  }
  return <div className="contact-box">
    <p>{service?service+' · Tell us about the task and the people who do it.':project?'Inspired by '+project+'? Tell us what you’d change for your team.':'Describe a product you want to launch or a task your team keeps repeating.'}</p>
    <form hidden={visible} onSubmit={e=>{
      e.preventDefault();
      const data=new FormData(e.currentTarget);
      const body=String(data.get('brief')).trim();
      if(!body){setStatus('Add a few details about your project.');return}
      setDraft('MADS — Project brief\n\n'+(service?'Service: '+service+'\n\n':project?'Reference workflow: '+project+'\n\n':'')+body+'\n\nName: '+data.get('name')+'\nEmail: '+data.get('email')+'\nBudget: '+(data.get('budget')||'Undecided')+'\nTimeline: '+(data.get('time')||'Flexible'));
      setStatus('Your brief is ready. Nothing has been sent.');
      setVisible(true);
      requestAnimationFrame(()=>area.current?.focus());
    }}>
      <div className="fields">
        <label>Your name<input name="name" autoComplete="name" required maxLength={90} pattern=".*\S.*"/></label>
        <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={180}/></label>
      </div>
      <label>What would you like to build or improve?<textarea name="brief" required rows={4} maxLength={4000} placeholder="Our sales team copies each inquiry into three tools…"/></label>
      <div className="fields">
        <label>Budget (optional)<input name="budget" maxLength={80} placeholder="Undecided"/></label>
        <label>Timeline (optional)<input name="time" maxLength={80} placeholder="Flexible"/></label>
      </div>
      <p className="local">You can copy or download your brief. It stays on this device and won’t be sent to MADS.</p>
      <button type="submit" className="action">Prepare brief <span className="arrow" aria-hidden="true">↗</span></button>
    </form>
    {visible&&<div className="draft">
      <label>Project brief<textarea ref={area} value={draft} rows={8} onChange={e=>{setDraft(e.target.value);setStatus('')}}/></label>
      <div className="flex flex-wrap items-center gap-5">
        <button className="small-btn" type="button" onClick={copy}>Copy brief</button>
        <a className="plain" download="MADS-Project-Brief.txt" href={download||undefined}>Download .txt</a>
        <button type="button" className="plain" onClick={()=>{setVisible(false);setStatus('');requestAnimationFrame(()=>document.querySelector<HTMLInputElement>('.contact-box input')?.focus())}}>Edit details</button>
      </div>
    </div>}
    <div role="status" className="status">{status}</div>
  </div>
}
