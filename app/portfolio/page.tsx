import Image from 'next/image';
import { PageFrame } from '../../components/SiteFrame';
import { ClosingLine, pageMeta } from '../../components/WorkFrame';
import PortfolioView, { type WorkType } from '../../components/PortfolioView';
import type { Scene } from '../flows';
import { projects, projectUrl } from '../projects';
import './exhibition.css';

export const metadata=pageMeta('Portfolio','Explore eight case studies in AI agents, business software, mobile applications and machine learning.');
const sequence:Scene[]=['fleet','scan','meal','voice','campaign','field','search','agent'];
const catalog:Record<Scene,[WorkType,string,string]>={
  fleet:['Business apps','Fleet dispatch','Logistics'],
  scan:['Business apps','Tax firm management','Finance'],
  meal:['Mobile & data','Nutrition tracker','Health'],
  voice:['AI agents','Voice claims intake','Insurance'],
  campaign:['Business apps','Campaign performance','Advertising'],
  field:['Mobile & data','Crop yield forecasting','Agriculture'],
  search:['AI agents','Policy search','Knowledge management'],
  agent:['AI agents','Sales workflow builder','Sales operations']
};

function CaseArtwork({scene}:{scene:Scene}){
  if(scene==='fleet')return <picture>
    <source media="(max-width:700px)" srcSet="/work-assets/fleet-portrait.avif"/>
    <source srcSet="/work-assets/fleet-720.avif 720w, /work-assets/fleet-1152.avif 1152w, /work-assets/fleet-1680.avif 1680w" sizes="(max-width:1650px) 90vw, 1490px"/>
    <Image src="/work-assets/fleet-1152.avif" width={1152} height={461} unoptimized alt="" loading="eager" fetchPriority="high"/>
  </picture>
  return <Image src={'/work-assets/'+scene+'.avif'} width={scene==='voice'||scene==='field'||scene==='campaign'?766:623}
    height={scene==='voice'||scene==='field'||scene==='campaign'?510:623} unoptimized alt="" loading="lazy" fetchPriority="low"/>
}

function Snapshot({scene}:{scene:Scene}){
  switch(scene){
    case 'fleet':return <div className="locate"><i/><span>Pickup 62 <b>8 min</b></span></div>
    case 'scan':return <><div className="scan-optic"/><div className="excerpt"><small>Draft workpaper</small>Office supplies <b>$480</b></div></>
    case 'meal':return <><span className="meal-tag">Avocado</span><span className="meal-tag">Egg</span><div className="excerpt"><small>Breakfast</small>Avocado toast <b>320 kcal</b></div></>
    case 'voice':return <div className="sound-strip">
      <svg viewBox="0 0 380 90" fill="currentColor">{Array.from({length:76},(_,i)=>{
        const h=Math.round(4+Math.abs(Math.sin(i*1.9)*Math.sin(i*.17)*Math.sin(i*.28))*83);
        return <rect x={i*5} y={(90-h)/2} width="2.8" rx="1.4" height={h} key={i}/>
      })}</svg>
      <span>“Wind broke a window.”</span>
    </div>
    case 'campaign':return <div className="excerpt"><small>Click-through rate</small>
      {['Meta','Google Ads','TikTok'].map((name,i)=><div key={name}>{name}<i style={{width:[40,32,64][i]+'%'}}/>{['1.0%','0.8%','1.6%'][i]}</div>)}</div>
    case 'field':return <div className="plot-tag"><small>Plot 04</small>Yield forecast<svg viewBox="0 0 156 38"><path fill="none" stroke="currentColor" strokeWidth="2.5" d="M1 33 26 22 49 27 68 11 97 18"/><path stroke="#ff6223" strokeWidth="3" strokeDasharray="6 4" d="M97 18 154 3"/></svg></div>
    case 'search':return <div className="excerpt"><small>Travel policy · § 2</small>Attach your ticket and receipt.</div>
    case 'agent':return <div className="excerpt"><small>Reply awaiting approval</small>Which day works for you?</div>
  }
}

export default function Portfolio(){
  return <PageFrame section="/portfolio/">
    <link rel="preload" as="image" type="image/avif" media="(max-width:700px)" href="/work-assets/fleet-portrait.avif" fetchPriority="high"/>
    <PortfolioView>
      {sequence.map(scene=>{
        const item=projects.find(p=>p.scene===scene)!;
        const [kind,short,sector]=catalog[scene];
        const wide=scene==='fleet'||scene==='voice';
        return <a key={scene} href={projectUrl(item)} className={'folio-item '+(wide?'panorama ':'')+'art-'+scene} data-kind={kind} aria-labelledby={'study-'+scene}>
          <div className="folio-image" aria-hidden="true">
            <div className="shot"><CaseArtwork scene={scene}/></div>
            <Snapshot scene={scene}/>
          </div>
          <div className="folio-info">
            <span>{sector}</span>
            <h2 id={'study-'+scene}>{wide?item.title:short}</h2>
            <p>{item.caption}</p>
            <strong>View case study</strong>
          </div>
        </a>
      })}
    </PortfolioView>
    <ClosingLine/>
  </PageFrame>
}
