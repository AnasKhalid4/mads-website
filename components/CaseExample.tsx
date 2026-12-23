'use client';

import Image from 'next/image';
import {useState} from 'react';
import type {Scene} from '../app/flows';

function Workpaper(){
  const lines=[
    {name:'Office supplies',total:'$480',doc:'Receipts.pdf',page:'Page 3',description:'Amount paid'},
    {name:'Equipment hire',total:'$740',doc:'Rental.pdf',page:'Page 1',description:'Invoice total'}
  ];
  const [row,change]=useState(0);
  const data=lines[row];
  return <div className="paper-sample">
    <div className="ledger">
      <h3>Draft workpaper</h3>
      <p>Select an amount to trace its source.</p>
      {lines.map(({name,total},i)=><button type="button" key={name} onClick={()=>change(i)} aria-pressed={i===row}>
        {name}<b>{total}</b>
      </button>)}
    </div>
    <div className="receipt" aria-live="polite">
      <div key={row}>
        <span>{data.doc} · {data.page}</span>
        <div className="paper-lines" aria-hidden="true"/>
        <p>{data.description}<mark>{data.total}</mark></p>
      </div>
    </div>
  </div>
}

function Meal(){
  const [whole,setWhole]=useState(true);
  return <div className="meal-sample">
    <div className="photo">
      <Image src="/art/breakfast.webp" alt="Fried egg and avocado on a slice of toast" width={560} height={560} sizes="(max-width:767px) 46vw, 25vw" loading="eager"/>
      <svg aria-hidden="true" viewBox="0 0 100 100"><path d="M8 25V8H25M75 8H92V25M92 75V92H75M25 92H8V75"/></svg>
    </div>
    <div className="meal-editor">
      <span>Breakfast · 08:15</span>
      <h3>Avocado toast with egg</h3>
      <div aria-live="polite"><b>{whole?320:160}</b> kcal</div>
      <p>Serving size</p>
      <div role="group" aria-label="Serving size">
        <button type="button" aria-pressed={!whole} onClick={()=>setWhole(false)}>Half</button>
        <button type="button" aria-pressed={whole} onClick={()=>setWhole(true)}>Full</button>
      </div>
    </div>
  </div>
}

function Dispatch(){
  const [near,select]=useState(true);
  const routes=['M72 69H151V122H286V201H390V116H456','M339 245V201H390V116H456'];
  return <div className="dispatch-sample">
    <svg viewBox="0 0 550 296" role="img" aria-label={'Example route to pickup 62 for crew '+(near?'B':'A')}>
      <rect width="550" height="296" fill="#eae8e0"/>
      <path fill="#d5d8c4" d="M18 146h110v68H18zM302 8h76v92h-76zM468 193h82v80h-82z"/>
      <path fill="none" d="M-15 280Q90 299 180 203T231 85T224 -20" stroke="#c6d2d3" strokeWidth="33"/>
      <g stroke="#fffefa" fill="none" strokeWidth="4">
        <path d="M20 0v300M72 0v128M118 0v122M151 0v300M191 0v141M286 0v300M390 0v300M456 0v300M499 0v300M0 34h195m100 0h260M0 69h197m181 0h172M0 122h286M0 219h151M0 245h550M270 116h280M265 158h285M339 116v184M260 201h290"/>
        <path strokeWidth="10" d="M-6 69H151V122H286V201H390V116H560M339 300V201M390 0v300M-10 268L98 174H151M286 0v122"/>
      </g>
      {routes.map((route,i)=><path key={i} d={route} stroke="#a6a59f" strokeWidth="4" strokeDasharray="6 5" fill="none"/>)}
      <path key={String(near)} className="chosen-route" d={routes[near?1:0]} pathLength="1" stroke="#c33c14" strokeWidth="6" fill="none" strokeLinejoin="round"/>
      <g fill="#1c1c19" stroke="white" strokeWidth="4">
        <circle cx="72" cy="69" r="12"/><circle cx="339" cy="245" r="12"/>
        <circle cx="456" cy="116" r="13" fill="#d94819"/>
      </g>
      <g fill="#20201e" stroke="#faf9f6" strokeWidth="6" paintOrder="stroke" fontWeight="600" fontSize="22">
        <text x="37" y="43">Crew A</text><text x="294" y="282">Crew B</text><text x="396" y="88">Pickup 62</text>
      </g>
    </svg>
    <div className="route-options" role="group" aria-label="Compare pickup routes">
      <button type="button" onClick={()=>select(false)} aria-pressed={!near}>Crew A <b>24 min</b></button>
      <button type="button" onClick={()=>select(true)} aria-pressed={near}>Crew B <b>8 min</b></button>
    </div>
  </div>
}

export default function CaseExample({scene}:{scene:Scene}){
  return <figure className={'case-sample sample-'+scene}>
    {scene==='scan'?<Workpaper/>:scene==='fleet'?<Dispatch/>:<Meal/>}
    <figcaption>Interactive example · Sample data</figcaption>
  </figure>
}
