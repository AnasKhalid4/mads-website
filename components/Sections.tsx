'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// Run each scroll reveal once. The opening type treatment is CSS-only.
// Content remains in normal flow and fully visible if scripts or motion are disabled.
function observeReveals(){
  const media=window.matchMedia('(prefers-reduced-motion:reduce),(prefers-reduced-data:reduce)');
  if(media.matches||document.documentElement.hasAttribute('data-save-data'))return;
  // Never replay an entrance over content already being read on a slow connection.
  let skipVisible=performance.now()>900;
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      if(!skipVisible)entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
    skipVisible=false;
  },{rootMargin:'0px 0px 10px 0px'});
  const elements=document.querySelectorAll([
    'main h2:not(.sr-only,dialog *,.folio-info h2,.service-row h2)','.transfer-copy','.case','.stories>a',
    '.tools','.feature>img','.process-band li','.service-row',
    '.company-spread img','.project-story h3','.case-flow',
    '.next-project','.notes-caption + .editorial','.route-labels','.company-faq .faq-item'
  ].join(','));
  for(const el of elements)observer.observe(el);
  const stop=()=>observer.disconnect();
  media.addEventListener('change',stop,{once:true});
  return ()=>{
    observer.disconnect();
    media.removeEventListener('change',stop);
  };
}

// Keep the artwork still off screen. The anchor remains a usable fallback without scripting.
export function PageEvents(){
  useEffect(()=>{
    const clearReveals=observeReveals();
    const tracks=Array.from(document.querySelectorAll('.traces'));
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)entry.target.classList.toggle('running',entry.isIntersecting);
    });
    tracks.forEach(t=>observer.observe(t));
    // A native hash link may have been followed before hydration on a slow network.
    const requested=document.getElementById(location.hash.slice(1));
    if(requested instanceof HTMLDialogElement&&!requested.open)requested.showModal();
    const handle=(e:MouseEvent)=>{
      const link=(e.target as Element)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
      const dest=document.getElementById(link.hash.slice(1));
      if(dest instanceof HTMLDialogElement){
        e.preventDefault();
        if(!dest.open)dest.showModal();
        dest.scrollTo(0,0);
      }else if(link.closest('dialog')){
        link.closest('dialog')?.close();
      }
    };
    const close=(e:MouseEvent)=>{
      const target=e.target;
      if(target instanceof HTMLDialogElement)target.close();
    };
    document.addEventListener('click',handle);
    document.addEventListener('click',close);
    return ()=>{
      document.removeEventListener('click',handle);
      document.removeEventListener('click',close);
      observer.disconnect();
      clearReveals?.();
    };
  },[]);
  return null;
}

export function Gallery({children,labels}:{children:ReactNode;labels:string[]}){
  const outer=useRef<HTMLDivElement>(null);
  const belt=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const parent=outer.current!, el=belt.current!;
    const items=Array.from(el.children) as HTMLElement[];
    const enable=window.matchMedia('(min-width:992px) and (min-height:590px) and (prefers-reduced-motion:no-preference)');
    let frame=0;
    let visible=true;
    const clamp=(n:number)=>Math.max(0,Math.min(n,1));
    const update=()=>{
      frame=0;
      if(!visible)return;
      if(!enable.matches){
        setActive(Math.min(items.length-1,Math.round(el.scrollLeft/(items[1].offsetLeft-items[0].offsetLeft))));
        return;
      }
      const progress=clamp(-parent.getBoundingClientRect().top/(parent.offsetHeight-window.innerHeight));
      const width=el.clientWidth;
      const origin=items[2].offsetLeft+items[2].offsetWidth-width+18;
      const end=items.at(-1)!.offsetLeft+items[0].offsetWidth-width*.84;
      const offset=origin+(end-origin)*progress;
      el.style.setProperty('--shift',-offset+'px');
      const centers=items.map(card=>card.offsetLeft+card.offsetWidth*.5);
      items.forEach((card,i)=>{
        card.style.setProperty('--zoom',String(.72+.28*clamp(1.25-(centers[i]-offset)/width)));
      });
      setActive(Math.round(progress*(items.length-1)));
    };
    const request=()=>{if(!frame&&visible)frame=requestAnimationFrame(update)};
    const observe=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()},{rootMargin:'180px'});
    observe.observe(parent);
    window.addEventListener('scroll',request,{passive:true});
    window.addEventListener('resize',request);
    el.addEventListener('scroll',request,{passive:true});
    enable.addEventListener('change',request);
    request();
    return ()=>{
      observe.disconnect();
      window.removeEventListener('scroll',request);
      window.removeEventListener('resize',request);
      el.removeEventListener('scroll',request);
      enable.removeEventListener('change',request);
      cancelAnimationFrame(frame);
    }
  },[]);
  function seek(i:number){
    const el=belt.current!,parent=outer.current!;
    const item=el.children[i] as HTMLElement;
    if(parent.offsetHeight>window.innerHeight*1.45 && getComputedStyle(el).overflowX==='visible'){
      const top=parent.getBoundingClientRect().top+window.scrollY;
      window.scrollTo({top:top+(parent.offsetHeight-window.innerHeight)*i/(labels.length-1)});
    }else el.scrollTo({left:item.offsetLeft-(el.clientWidth-item.offsetWidth)/2});
  }
  return <div className="journey" ref={outer}>
    <div className="pin">
      <div ref={belt} className="belt" onFocus={e=>{
        if(!e.target.matches(':focus-visible'))return;
        const i=Array.from(belt.current!.children).indexOf(e.target);
        if(i>=0)seek(i);
      }}>{children}</div>
      <div className="rail-nav">
        <div>{labels.map((label,i)=><button aria-label={'Show '+label} type="button" className="dot" aria-pressed={i===active} key={label} onClick={()=>seek(i)}/>)}</div>
        <div><button type="button" aria-label="Previous service" onClick={()=>seek(active===0?labels.length-1:active-1)}>←</button>
        <button type="button" aria-label="Next service" onClick={()=>seek((active+1)%labels.length)}>→</button></div>
      </div>
    </div>
  </div>
}
