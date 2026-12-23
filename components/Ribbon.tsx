'use client';

import { memo, useEffect, useRef } from 'react';

// Cross sections of one folded form, viewed in orthographic projection.
// The same shape is available on first paint and between animated states.
type Fold = {
  roll: number; twist: number; depth: number; bend: number;
  taper: number; light: number; offset: number; angle: number;
};
const poses: readonly Fold[] = [
  {roll:-0.54, twist:0.84, depth:0.5, bend:-82, taper:0.19, light:-0.1, offset:0.018, angle:-0.56},
  {roll:-0.68, twist:0.79, depth:0.5, bend:80, taper:0.13, light:-0.22, offset:-0.08, angle:-0.56},
  {roll:0.35, twist:1.04, depth:0.47, bend:26, taper:0.07, light:0.08, offset:0.08, angle:-0.56},
  {roll:0.75, twist:-1.23, depth:0.43, bend:48, taper:0.15, light:-0.25, offset:0, angle:-0.56},
  {roll:-0.72, twist:-0.71, depth:0.53, bend:-75, taper:0.1, light:0.12, offset:0.1, angle:-0.56},
];

const pigments = [
 ['#181817','#4a3027','#b63210','#f24e1d','#fb7a44','#ffbf8d','#fff3db','#fda672','#f05d23','#bc3917','#502419','#1c1916'],
 ['#241a16','#762b19','#d94618','#fc6330','#fba071','#fed9b5','#fff4e3','#ffb377','#fe703d','#db4011','#89321b','#211c1a'],
 ['#131312','#292823','#55504a','#9f958d','#e5d6c4','#ffe3c6','#fff9f1','#ffa672','#fc6427','#c54517','#87361e','#2a1e19'],
 ['#171715','#4b2a1b','#ab3c15','#f4571d','#fb8141','#ffc286','#fff1dc','#eadbc9','#948178','#53453e','#362521','#161514'],
 ['#1e1d1a','#4b3933','#8a3b23','#da4117','#ff6025','#ffb87b','#fff5d8','#ffb684','#ff803f','#dd481a','#7f2912','#2b1c18']
];
export const formCount=poses.length;
const sections=Array.from({length:46},(_,i)=>i/45);
const precise=(n:number)=>Math.round(n*10000)/10000;

function project(t:number,shape:Fold){
  const {roll,twist,depth,bend,taper,light,offset,angle}=shape;
  const a=roll+Math.PI*twist*t;
  const scale=1-taper*Math.cos(2*Math.PI*t);
  const cos=Math.cos(a)*scale, sin=Math.sin(a)*scale;
  const u=Math.cos(angle),v=Math.sin(angle);
  const x=(t-.5)*510, y=bend*Math.sin(2*Math.PI*t);
  const matrix=[
    depth*cos*u-sin*v, depth*cos*v+sin*u,
    -depth*sin*u-cos*v, -depth*sin*v+cos*u,
    380+x*u-y*v, 350+x*v+y*u,
  ].map(precise);
  const l=precise((t-.5)*light+offset);
  return {plane:'matrix('+matrix.join(' ')+')',shine:'translate('+l+' '+(-l)+')'};
}
const initial=sections.map(t=>project(t,poses[0]));
const Model=memo(function Model({step}:{step:number}){
  const pigment=pigments[step];
  return <>
    <defs>
      <linearGradient id="fold-film" x1="-.03" y1="1.06" x2="1.03" y2="-.06">
        {pigment.map((color,i)=><stop offset={precise(i/(pigment.length-1))} stopColor={color} key={i}/>)}
      </linearGradient>
      {initial.map((frame,i)=><linearGradient key={i} id={'film-'+i} href="#fold-film" gradientTransform={frame.shine}/>)}
    </defs>
    <g stroke="#fff6ea" strokeWidth="1.4">
      {initial.map((frame,i)=><rect key={i} x="-130" y="-148" width="260" height="296" rx="18"
        transform={frame.plane} fill={'url(#film-'+i+')'} opacity=".8"/>)}
    </g>
  </>;
});

const axes=Object.keys(poses[0]) as Array<keyof Fold>;
export default function Ribbon({step,instant}:{step:number;instant:boolean}){
  const svg=useRef<SVGSVGElement>(null);
  const shape=useRef(poses[0]);
  useEffect(()=>{
    const target=poses[step], start=shape.current;
    if(target===start)return;
    const el=svg.current!;
    const planes=el.querySelectorAll('rect');
    const lights=el.querySelectorAll('linearGradient[href]');
    const next={...start};
    const begin=performance.now();
    let request=0;
    function draw(now:number){
      const t=instant ? 1 : Math.min(1,Math.max(0,(now-begin)/1700));
      const ease=t*t*t*(10+t*(-15+6*t));
      for(const key of axes)next[key]=start[key]+(target[key]-start[key])*ease;
      sections.forEach((at,i)=>{
        const {plane,shine}=project(at,next);
        planes[i].setAttribute('transform',plane);
        lights[i].setAttribute('gradientTransform',shine);
      });
      shape.current=t<1?next:target;
      if(t<1)request=requestAnimationFrame(draw);
    }
    draw(begin);
    return ()=>cancelAnimationFrame(request);
  },[step,instant]);
  return <svg ref={svg} className="ribbon" viewBox="0 0 760 700" aria-hidden="true">
    <Model step={step}/>
  </svg>
}
