'use client';
import {useState} from 'react';

export default function ServiceTrial({choices}:{choices:readonly (readonly [string,string])[]}){
  const [pick,change]=useState(0);
  return <div className="service-trial">
    <div role="group" aria-label="Compare scenarios">
      {choices.map(([title],i)=><button type="button" key={title} aria-pressed={pick===i} onClick={()=>change(i)}>{title}</button>)}
    </div>
    <div className="trial-answers" aria-live="polite" aria-atomic="true">
      {choices.map(([title,outcome],i)=><p key={title} aria-hidden={i!==pick}><b>{title}. </b>{outcome}</p>)}
    </div>
  </div>
}
