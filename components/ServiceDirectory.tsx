'use client';
import {useEffect,useRef,type ReactNode} from 'react';

export default function ServiceDirectory({children}:{children:ReactNode}){
  const shell=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=shell.current!;
    const rows=Array.from(root.querySelectorAll<HTMLAnchorElement>('.service-row'));
    const images=Array.from(root.querySelectorAll<HTMLImageElement>('.object-stage img'));
    const desktop=matchMedia('(min-width: 768px)');
    let active=0,frame=0;
    const select=(i:number)=>{
      if(i<0||i===active)return;
      rows[active].classList.remove('selected');
      images[active].classList.remove('selected');
      active=i;
      rows[i].classList.add('selected');
      images[i].classList.add('selected');
    };
    const preview=(event:Event)=>{
      const item=(event.target as HTMLElement).closest<HTMLAnchorElement>('.service-row');
      if(item&&desktop.matches)select(rows.indexOf(item));
    };
    const update=()=>{
      frame=0;
      if(!desktop.matches)return;
      const focused=rows.findIndex(a=>a.matches(':focus-visible'));
      if(focused>=0){select(focused);return}
      const line=Math.min(innerHeight*.43,500);
      let i=0;
      for(const row of rows)if(row.getBoundingClientRect().top<line)i=rows.indexOf(row);
      select(i);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();
    root.addEventListener('pointerover',preview);
    root.addEventListener('focusin',preview);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return ()=>{
      cancelAnimationFrame(frame);
      root.removeEventListener('pointerover',preview);
      root.removeEventListener('focusin',preview);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
  },[]);
  return <div className="service-directory" ref={shell}>{children}</div>
}
