// Each drawing uses two offset tracks with a traveling stroke on the leading edge.
const routes = {
  foundation: {
    box:'0 0 1903 830',
    paths:['M-20 790H600Q620 790 620 770V359Q620 339 640 339H901Q921 339 921 319V104Q921 84 941 84H1539Q1559 84 1559 104V202Q1559 222 1579 222H1700Q1720 222 1720 202V-28'],
  },
  cases:{
    box:'0 0 1440 1890',
    paths:[
      'M1500 4H1150Q1132 4 1132 22V170Q1132 188 1114 188H640Q622 188 622 206V600Q622 618 604 618H150Q132 618 132 636V950Q132 968 150 968H448Q466 968 466 986V1298Q466 1316 484 1316H1200Q1218 1316 1218 1334V1570Q1218 1588 1200 1588H831Q813 1588 813 1606V1920',
      'M-10 480H325Q343 480 343 462V390Q343 372 361 372H562Q580 372 580 390V554Q580 572 598 572H1250Q1268 572 1268 590V923Q1268 941 1286 941H1490',
      'M-20 1254H132Q150 1254 150 1272V1670Q150 1688 168 1688H661Q679 1688 679 1706V1910'
    ],
  },
  compact:{
    box:'0 0 360 292',
    paths:[
      'M-12 8H56Q66 8 66 18V40Q66 50 76 50H135Q145 50 145 60V128Q145 138 155 138H198Q208 138 208 128V97Q208 87 218 87H323Q333 87 333 97V175Q333 185 343 185H380',
      'M-12 96H92Q102 96 102 106V194Q102 204 112 204H127Q137 204 137 194V165Q137 155 147 155H163Q173 155 173 165V237Q173 247 183 247H307Q317 247 317 257V270Q317 280 327 280H380'
    ],
  },
  contact:{
    box:'0 0 1440 740',
    paths:[
      'M-28 12H182Q198 12 198 28V154Q198 170 214 170H407Q423 170 423 186V345Q423 361 439 361H886Q902 361 902 345V271Q902 255 918 255H1116Q1132 255 1132 271V502Q1132 518 1148 518H1490',
      'M-20 236H293Q309 236 309 252V478Q309 494 325 494H494Q510 494 510 478V406Q510 390 526 390H887Q903 390 903 406V564Q903 580 919 580H1117Q1133 580 1133 596V685Q1133 701 1149 701H1500'
    ],
  },
};
export default function Traces({kind}:{kind:keyof typeof routes}){
  const {box,paths}=routes[kind];
  const offset=kind==='foundation'?'translate(30 -16)':kind==='compact'?'translate(5 5)':'translate(15 15)';
  return <svg aria-hidden="true" className={'traces '+kind+'-lines'} viewBox={box} preserveAspectRatio="none" stroke="currentColor" fill="none">
    {paths.map((d,i)=><g key={d}>
      <path d={d} opacity=".26"/>
      <path d={d} opacity=".14" transform={offset}/>
      <path d={d} className="runner" style={{animationDelay:(-1.9-i*3)+'s'}} pathLength={100} strokeDasharray="14 86"/>
    </g>)}
  </svg>
}

const loop=Array.from({length:8},(_,i)=>i);
export function ServiceDrawing({index}:{index:number}){
  const tilt=[0,90,180,270];
  return <svg aria-hidden="true" viewBox="0 0 400 274" className="art-lines" stroke="currentColor" fill="none">
    <g strokeWidth=".9">
    {index===0&&<>
      <rect pathLength="1" x="150" y="87" width="100" height="100"/>
      {tilt.map(angle=><g key={angle} transform={'rotate('+angle+' 200 137)'}>{loop.map(i=><path pathLength="1" key={i} d={`M${165+i*10} 87V${49-i*3}l${(i-3.5)*9} -12V-76`}/>)}</g>)}
    </>}
    {index===1&&<>
      {loop.map(i=><path pathLength="1" key={i} d={`M-2 ${105+i*9}H${90+i*6}V${46+i*6}l14 -14H${295-i*6}V${224-i*6}H${93+i*6}V${119+i*8}H402`}/>)}
      {[[72,132],[305,138],[295,32],[89,222]].map(([x,y])=><rect pathLength="1" key={x} x={x-10} y={y-10} width="20" height="20" fill="var(--card)"/>)}
    </>}
    {index===2&&<>
      {loop.map(i=><rect pathLength="1" key={i} x={127+i*5} y={30+i*5} width={146-i*10} height={214-i*10} rx={19-i*2}/>)}
      <path pathLength="1" d="M0 135H162M0 139H162M238 135H400M238 139H400"/>
    </>}
    {index===3&&<>
      {loop.map(i=><ellipse pathLength="1" key={i} cx="200" cy="137" rx="127" ry="52" transform={'rotate('+i*22.5+' 200 137)'}/>)}
      <circle pathLength="1" cx="200" cy="137" r="19"/>
    </>}
    {index===4&&<>
      {loop.map(i=><path pathLength="1" key={i} d={`M${85+i*7} -2V${44+i*7}H${315-i*7}V${150-i*6}H${115+i*7}V${235-i*7}H${305+i*7}V280`}/>)}
      {[[104,61],[202,128],[306,215]].map(([x,y])=><rect pathLength="1" key={x} x={x-17} y={y-17} width="34" height="34" fill="var(--card)"/>)}
    </>}
    {index===5&&[0,180].map(angle=><g key={angle} transform={'rotate('+angle+' 200 137)'}>
      {loop.map(i=><path pathLength="1" key={i} d={`M-8 ${142+i*8}H${85+i*6}l49 -49V${35+i*6}H${253-i*6}V122`}/>)}
      <rect pathLength="1" x="204" y="104" width="56" height="38" fill="var(--card)"/>
    </g>)}
    {index===6&&loop.map(i=><rect pathLength="1" key={i} x="120" y="57" width="160" height="160" transform={'rotate('+(i*6)+' 200 137)'}/>)}
    </g>
  </svg>
}

