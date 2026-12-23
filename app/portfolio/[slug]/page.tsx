import "../../diagram.css";
import "../../examples.css";
import Image from 'next/image';
import CaseExample from '../../../components/CaseExample';
import { notFound } from 'next/navigation';
import { PageFrame } from '../../../components/SiteFrame';
import { ClosingLine, pageMeta } from '../../../components/WorkFrame';
import Workflow from '../../../components/Workflow';
import { projects, projectUrl } from '../../projects';
import { flows } from '../../flows';

type Route = {params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}

async function findProject({params}:Route){
  const {slug}=await params;
  const project=projects.find(p=>p.slug===slug);
  if(!project)notFound();
  return project;
}
export async function generateMetadata(route:Route){
  const project=await findProject(route);
  return pageMeta(project.title+' · Case study',project.summary);
}

export default async function CasePage(route:Route){
  const item=await findProject(route);
  const next=projects[(projects.indexOf(item)+1)%projects.length];
  const flow=flows[item.scene];
  return <PageFrame section="/portfolio/" project={item.title}>
    <section id="case-study" className="wrap project-open">
      <div className="crumbs"><a href="/portfolio/#studies">All case studies</a><span>{item.type}</span></div>
      <div className="feature-opening">
        <div>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <div className="hero-contact">
            <a href="#story">Read the story</a>
            <a href="#walkthrough">See workflow</a>
          </div>
        </div>
        {item.focus?<CaseExample scene={item.scene}/>:
          <Image className="study-art" src={'/cases/'+item.scene+'.svg'} width={760} height={480}
            unoptimized alt={item.caption} fetchPriority="high" loading="eager"/>}
      </div>
    </section>
    <section id="story" className="graphite project-story">
      <div className="wrap">
        <div><h2>{item.headline}</h2>
          <ul aria-label="Technologies">{item.tools.map(tool=><li key={tool}>{tool}</li>)}</ul>
        </div>
        <div>
          <h3>The problem</h3><p>{item.problem}</p>
          {item.focus&&<><h3>Our contribution</h3><p>{item.focus}</p></>}
          <h3>How it works</h3><p>{item.approach}</p>
          <h3>{item.scene==='field'?'What the model contributes':'What AI contributes'}</h3>
          <p>{item.value}</p>
          <h3>Where people step in</h3><p>{item.handoff}</p>
        </div>
      </div>
    </section>
    <Workflow flow={flow} scene={item.scene} decision={item.decision}/>
    <div className="wrap next-project"><a href={projectUrl(next)}>
      <span>Next case study</span><strong>{next.title}</strong>
    </a></div>
    <ClosingLine/>
  </PageFrame>
}
