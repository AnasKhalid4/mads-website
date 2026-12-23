'use client';

import { useEffect, useRef, useState } from 'react';
import Ribbon, {formCount} from './Ribbon';

const cadence = 3000;

export default function HeroArt(){
  const art=useRef<HTMLDivElement>(null);
  const [step,setStep]=useState(0);
  const [motion,setMotion]=useState(false);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const reduce=matchMedia('(prefers-reduced-motion:reduce),(prefers-reduced-data:reduce)');
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    const checkMotion=()=>setMotion(!reduce.matches&&!connection?.saveData);
    let seen=false;
    const checkVisibility=()=>setVisible(seen&&!document.hidden);
    const observer=new IntersectionObserver(([entry])=>{
      seen=entry.isIntersecting;
      checkVisibility();
    });
    observer.observe(art.current!);
    checkMotion();
    reduce.addEventListener('change',checkMotion);
    document.addEventListener('visibilitychange',checkVisibility);
    return ()=>{
      observer.disconnect();
      reduce.removeEventListener('change',checkMotion);
      document.removeEventListener('visibilitychange',checkVisibility);
    };
  },[]);
  const running=motion&&visible&&!paused;
  useEffect(()=>{
    if(!running)return;
    const timer=setInterval(()=>setStep(index=>(index+1)%formCount),cadence);
    return ()=>clearInterval(timer);
  },[running]);
  return <div className="sculpture" ref={art}>
    <Ribbon step={step} instant={!running}/>
    {motion&&<button type="button" className="art-toggle" onClick={()=>setPaused(p=>!p)}
      aria-label={paused?'Play animation':'Pause animation'}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d={paused?'M7 4L20 12L7 20Z':'M6 5h4v14H6zm8 0h4v14h-4z'}/>
      </svg>
    </button>}
  </div>
}

