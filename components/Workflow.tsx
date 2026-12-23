'use client';

import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import type {Flow, Scene, Task} from '../app/flows';
import {flowLabels} from '../app/flowLabels';
import Diagram from './Diagram';
import FlowIcon from './FlowIcon';

type Inspection={task:Task;anchor:HTMLButtonElement};

export default function Workflow({flow,scene,decision}:{flow:Flow;scene:Scene;decision:string}){
  const root=useRef<HTMLElement>(null);
  const map=useRef<HTMLDivElement>(null);
  const detail=useRef<HTMLDivElement>(null);
  const [open,show]=useState<Inspection>();
  const [route,setRoute]=useState(0);
  function choose(index:number){
    map.current?.setAttribute("data-choice","");
    setRoute(index);
  }

  useEffect(()=>{
    const element=map.current!;
    const media=matchMedia('(prefers-reduced-motion:reduce),(prefers-reduced-data:reduce)');
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    let visible=false;
    const update=()=>element.toggleAttribute('data-running',
      visible&&!document.hidden&&!media.matches&&!connection?.saveData);
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      update();
    },{threshold:.12});
    observer.observe(element);
    media.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      observer.disconnect();
      media.removeEventListener('change',update);
      document.removeEventListener('visibilitychange',update);
    };
  },[]);

  // Measure the actual copy so longer explanations remain inside the viewport.
  useLayoutEffect(()=>{
    if(!open||!detail.current)return;
    const panel=detail.current;
    const box=map.current!.getBoundingClientRect();
    const anchor=open.anchor.getBoundingClientRect();
    const half=panel.offsetWidth/2;
    const left=Math.min(box.width-half,Math.max(half,anchor.left+anchor.width/2-box.left));
    const height=panel.offsetHeight;
    const above=anchor.top-height-16;
    const below=anchor.bottom+16;
    const bottomLimit=innerHeight-height-12;
    const preferred=above>=84?above:below;
    panel.style.left=(left-half)+'px';
    panel.style.top=(Math.max(80,Math.min(preferred,bottomLimit))-box.top)+'px';
  },[open]);

  useEffect(()=>{
    if(!open)return;
    const dismiss=()=>show(undefined);
    const width=window.innerWidth;
    const resized=()=>{if(width!==window.innerWidth)dismiss()};
    const outside=(event:Event)=>{
      const target=event.target as Node;
      if(!open.anchor.contains(target)&&!root.current?.querySelector('#flow-detail')?.contains(target))dismiss();
    };
    const escape=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){dismiss();open.anchor.focus({preventScroll:true})}
    };
    window.addEventListener('resize',resized);
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    return ()=>{
      window.removeEventListener('resize',resized);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
      document.removeEventListener('keydown',escape);
    };
  },[open]);

  function inspect(task:Task,anchor:HTMLButtonElement){
    if(open?.task===task){show(undefined);return}
    const outcome=flow.outcomes.indexOf(task);
    if(outcome!==-1)choose(outcome);
    show({task,anchor});
  }
  return <section id="walkthrough" className="wrap case-flow" ref={root} aria-labelledby="flow-title">
    <div className="flow-heading">
      <h2 id="flow-title">{flowLabels[scene].heading}<span>.</span></h2>
      <p>Select a step to inspect the sample data.</p>
    </div>
    <div className="flow-map" ref={map}>
      <Diagram flow={flow} scene={scene} route={route} selected={open?.task} onInspect={inspect}/>
      <div id="flow-detail" role="status" aria-atomic="true">
        {open&&<div className="step-detail" ref={detail} key={open.task.title}>
          <div className="detail-title">
            <FlowIcon icon={open.task.icon}/>
            <div><strong>{open.task.title}</strong><span>{open.task.source}</span></div>
            <button aria-label="Close step details" onClick={()=>{show(undefined);open.anchor.focus({preventScroll:true})}}>
              <svg aria-hidden="true" viewBox="0 0 20 20"><path stroke="currentColor" strokeWidth="1.4" d="M3 3l14 14m0-14L3 17"/></svg>
            </button>
          </div>
          <p>{open.task.explain}</p>
          <dl>
            <div><dt>Input</dt><dd>{open.task.input}</dd></div>
            <div><dt>Output</dt><dd>{open.task.result}</dd></div>
          </dl>
        </div>}
      </div>
    </div>
    <div id="outcomes" className="flow-decision">
      <h3>{decision}</h3>
      <div>
        <div role="group" aria-label="Compare outcomes">
          {flow.routes.map((label,i)=>
            <button key={label} aria-pressed={route===i} onClick={()=>choose(i)}>{label}</button>)}
        </div>
        <div className="decision-copy" aria-live="polite" aria-atomic="true">
          {flow.outcomes.map(({title,explain},i)=>
            <p key={title} aria-hidden={route!==i}><b>{title}. </b>{explain}</p>)}
        </div>
      </div>
    </div>
  </section>
}
