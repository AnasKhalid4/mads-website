import Image from 'next/image';
import {PageFrame} from '../../components/SiteFrame';
import {ClosingLine,pageMeta} from '../../components/WorkFrame';
import ServiceDirectory from '../../components/ServiceDirectory';
import {directory} from './catalog';
import './services.css';

export const metadata=pageMeta('Services','Explore AI agents, workflow automation, APIs, SaaS, web and mobile development and product design from MADS.');

export default function Services(){
  return <PageFrame section="/services/">
    <section className="wrap catalog" id="services">
      <div className="collection-head">
        <h1>Services<span>.</span></h1>
        <p>We build software around the work your team does every day, from a single approval to an entire product.</p>
      </div>
      <ServiceDirectory>
        <div className="object-stage" aria-hidden="true">
          {directory.map(({art},i)=><picture key={art}>
            <source media="(max-width:767px)" srcSet={'/service-art/'+art+'-s.avif'}/>
            <Image className={i===0?'selected':''} unoptimized src={'/service-art/'+art+'.avif'} width={414} height={414} alt=""
              fetchPriority={i===0?'high':'low'} loading={i===0?'eager':'lazy'}/>
          </picture>)}
        </div>
        <nav className="service-links" aria-label="Service directory">
          {directory.map(({name,slug,summary,art,url},i)=>
            <a key={slug} id={slug} className={'service-row'+(i===0?' selected':'')} href={url} aria-labelledby={slug+'-name'}>
              <Image alt="" width={164} height={164} src={'/service-art/'+art+'-s.avif'} unoptimized className="service-thumb"/>
              <div>
                <h2 id={slug+'-name'}>{name}</h2>
                <p>{summary}</p>
              </div>
              <span aria-hidden="true">Explore</span>
            </a>)}
        </nav>
      </ServiceDirectory>
    </section>
    <ClosingLine/>
  </PageFrame>
}
