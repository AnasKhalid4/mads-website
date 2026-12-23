import Image from 'next/image';
import {notFound} from 'next/navigation';
import {PageFrame} from '../../../components/SiteFrame';
import {ClosingLine,pageMeta} from '../../../components/WorkFrame';
import ServiceTrial from '../../../components/ServiceTrial';
import {projectUrl} from '../../projects';
import {directory} from '../catalog';
import '../services.css';

type Route={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return directory.map(({slug})=>({slug}))}
async function lookup({params}:Route){
  const {slug}=await params;
  const page=directory.find(s=>s.slug===slug);
  if(!page)notFound();
  return page;
}
export async function generateMetadata(props:Route){
  const service=await lookup(props);
  return pageMeta(service.name,service.lead)
}
export default async function ServicePage(props:Route){
  const service=await lookup(props);
  const {name,example,art,lead,scope,decision,choices,question,deliverable}=service;
  const next=directory[(directory.indexOf(service)+1)%directory.length];
  return <PageFrame section="/services/" service={name}>
    <section className="wrap service-hero" id="overview">
      <div>
        <div className="crumbs"><a href={'/services/#'+service.slug}>All services</a></div>
        <h1>{name}<span>.</span></h1>
        <p>{lead}</p>
        <div className="hero-contact"><a href="#scope">What we build</a><a href="#example">See an example</a></div>
      </div>
      <div className="object-stage">
        <Image className="selected" unoptimized src={'/service-art/'+art+'.avif'} width={414} height={414} loading="eager" fetchPriority="high" alt=""/>
      </div>
    </section>
    <section className="wrap scope-block" id="scope">
      <div><h2>What we build</h2><p>{service.copy}</p></div>
      <div className="scope-list">
        {scope.map(([title,copy],i)=><details key={title} className="faq-item" open={i===0}>
          <summary>{title}<span className="plus"/></summary><p>{copy}</p>
        </details>)}
      </div>
    </section>
    <section className="graphite service-example" id="example">
      <div className="wrap">
        <div className="example-caption"><span>Sample scenario</span><h2>{decision}</h2>
          <ServiceTrial choices={choices}/>
        </div>
        <a className="example-link" href={projectUrl(example)}>
          <div><Image src={'/cases/'+example.scene+'.svg'} width={760} height={480} alt="" unoptimized/></div>
          <span>{example.title}</span><strong>View case study</strong>
        </a>
      </div>
    </section>
    <section className="wrap scope-block" id="delivery">
      <div><h2>What you receive</h2><p>{deliverable}</p></div>
      <div className="scope-list"><h3>{question[0]}</h3><p>{question[1]}</p><a className="plain" href="#brief">Prepare a brief</a></div>
    </section>
    <div className="wrap next-project"><a href={next.url}><span>Next service</span><strong>{next.name}</strong></a></div>
    <ClosingLine/>
  </PageFrame>
}
