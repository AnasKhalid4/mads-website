import type {CSSProperties} from 'react';
import type {Flow, Scene, Task} from '../app/flows';
import {brands} from '../app/flows';
import {flowLabels} from '../app/flowLabels';
import FlowCore from './FlowCore';
import FlowIcon from './FlowIcon';

type Point=readonly [number,number];
type Layout={wide:Point; narrow:Point};
type Phase='input'|'prepare'|'model'|'tool'|'review'|'outcome';
type Step=Layout & {task:Task; phase:Phase; note:string; index:number};
type DiagramProps={
  flow:Flow;scene:Scene;route:number;selected?:Task;
  onInspect:(step:Task,el:HTMLButtonElement)=>void;
};

// Use a single set of accessible HTML controls over two SVG wiring layouts.
// Coordinates share the same aspect ratios as .flow-drawing.
const wide=[1200,458], narrow=[360,720];
function steps(flow:Flow,scene:Scene){
  const copy=flowLabels[scene];
  const nodes:Step[]=[];
  function add(task:Task,phase:Phase,wide:Point,narrow:Point,note=task.source,index=0){
    nodes.push({task,phase,wide,narrow,note,index});
  }
  flow.sources.forEach((task,i)=>{
    const offset=i-(flow.sources.length-1)/2;
    add(task,'input',[102,168+offset*(flow.sources.length===3?121:166)],
      [180+offset*(flow.sources.length===3?124:188),58],copy.sources[i],i);
  });
  add(flow.prepare,'prepare',[342,168],[180,187]);
  flow.tools.forEach((task,i)=>add(task,'tool',[413+374*i,404],[42+276*i,330],copy.tools[i],i));
  add(flow.agent,'model',[600,158],[180,338]);
  add(flow.check,'review',[858,168],[180,522]);
  flow.outcomes.forEach((task,i)=>add(task,'outcome',[1098,85+i*166],[86+i*188,660],copy.results[i],i));
  return nodes;
}

function position(node:Step):CSSProperties{
  return {
    '--x':node.wide[0]/wide[0]*100+'%','--y':node.wide[1]/wide[1]*100+'%',
    '--nx':node.narrow[0]/narrow[0]*100+'%','--ny':node.narrow[1]/narrow[1]*100+'%'
  } as CSSProperties;
}

function Wires({items,vertical,route}:{items:Step[];vertical:boolean;route:number}){
  const [width,height]=vertical?narrow:wide;
  const wires:{d:string;phase:Phase;index?:number}[]=[];
  function join(d:string,phase:Phase,index?:number){wires.push({d,phase,index})}
  for(const step of items){
    if(step.phase!=='input')continue;
    const [x,y]=vertical?step.narrow:step.wide;
    join(vertical?`M${x} 100 C${x} 149 180 119 180 167`:`M195 ${y} C255 ${y} 243 168 313 168`,'input');
  }
  join(vertical?'M180 208 V288':'M375 168 H543','prepare');
  for(const i of [0,1]){
    const side=i===0?-1:1;
    const start=600+187*side, turn=600+115*side, port=600+77*side;
    join(vertical?`M${42+276*i} 330 H${180+48*side}`:
      `M${start} 376 V328 Q${start} 308 ${start-20*side} 308 H${turn+20*side} Q${turn} 308 ${turn} 288 V258 C${turn} 234 ${port} 236 ${port} 193`,'tool');
  }
  join(vertical?'M180 396 V510':'M652 168 H829','model');
  for(const i of [0,1]){
    join(vertical?`M180 542 C180 586 ${86+188*i} 566 ${86+188*i} 619`:
      `M890 168 C960 168 945 ${85+i*166} 1009 ${85+i*166}`,'outcome',i);
  }
  const arrows=vertical?'M175 241l5 5 5-5M175 470l5 5 5-5':'M440 162l6 6-6 6M755 162l6 6-6 6';
  return <svg className={'flow-lines '+(vertical?'vertical':'horizontal')} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true">
    {wires.map(({d,phase,index},i)=>
      <g key={i} className={'wire path-'+phase+(index===undefined?'':index===route?' taken':' standby')}>
        <path d={d} className="track"/>
        <path d={d} pathLength="100" className="charge"/>
        <path d={d} pathLength="100" className="particle"/>
      </g>)}
    <path d={arrows} stroke="#958a80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

export default function Diagram({flow,scene,route,selected,onInspect}:DiagramProps){
  const items=steps(flow,scene);
  return <div className="flow-drawing" role="group" aria-label="Workflow steps" data-sources={flow.sources.length}>
    <Wires items={items} route={route} vertical={false}/>
    <Wires items={items} route={route} vertical/>
    {items.map(node=>{
      const {task,phase,note,index}=node;
      const active=phase==='outcome'&&index===route;
      const model=phase==='model';
      return <button type="button" key={phase+index} style={position(node)}
        className={'station step-'+phase+(active?' taken':'')} aria-expanded={task===selected}
        aria-controls="flow-detail" aria-label={task.title+', '+note+(active?', selected outcome':'')}
        onClick={e=>onInspect(task,e.currentTarget)}>
        {model?<FlowCore/>:<span className="node-art"><FlowIcon icon={task.icon}/></span>}
        <span className="node-copy">
          <strong>{task.title}</strong>
          <span>{model&&task.icon in brands&&<FlowIcon icon={task.icon}/>}{note}</span>
        </span>
        {active&&<svg className="path-check" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="10"/><path d="m5.6 10.1 3.1 3 5.9-6.2" fill="none" stroke="white" strokeWidth="1.8"/>
        </svg>}
      </button>
    })}
  </div>
}
