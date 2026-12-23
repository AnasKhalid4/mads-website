import './intro.css';
import './sections.css';
import Image from 'next/image';

import Traces, { ServiceDrawing } from '../components/Traces';
import { Gallery, PageEvents } from '../components/Sections';
import { Entrance } from '../components/Logo';
import HeroArt from "../components/HeroArt";
import Insights from '../components/Insights';
import { services, offerings, newsroom } from './content';

import { Header, SiteFooter, Action, BriefPanel } from '../components/SiteFrame';
import { projects, projectUrl } from './projects';

function Hero(){
  return <section id="home" className="hero home-hero" aria-labelledby="headline">
    <div className="headline">
      <h1 id="headline"><span className="headline-row">AI workflows.</span> <span className="headline-row">Less busywork.</span></h1>
      <p>We build AI agents and custom software that read documents, draft replies and bring decisions back to your team.</p>
      <div className="hero-contact">
        <a href="/portfolio/">View portfolio</a>
        <a href="#brief">Work with us</a>
      </div>
    </div>
    <HeroArt/>
  </section>
}

function Foundation(){
  return <>
    <section className="graphite foundation" id="foundation">
      <div className="big-head">
        <p className="eyebrow">Workflow automation</p>
        <h2>Software for the work<br/><span>between systems</span></h2>
      </div>
      <div className="transfer">
        <Traces kind="foundation"/>
        <div className="transfer-copy">
          <h3>One customer question can mean opening three tabs.</h3>
          <p>When a customer asks about a delivery, an agent can match the email to the order, check the carrier’s latest scan and draft a reply. Your team reviews it in the inbox. If a scan is missing, the agent flags the order for a closer look.</p>
          <Action href="/portfolio/#studies">View case studies</Action>
        </div>
      </div>
    </section>
    <section className="graphite partners" id="tools">
      <h2>Tools we use</h2>
      <p>We use language models to interpret requests, Temporal to keep long-running tasks on track and web or mobile apps to put the results in front of your team.</p>
      <ul className="tools">
        {['React','Next.js','TypeScript','Temporal','OpenAI','Python','Claude','FastAPI'].map((label,i)=>
          <li key={label}>
            {i===0&&<svg viewBox="0 0 54 50" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="27" cy="25" r="4" fill="currentColor"/>{[0,60,120].map(a=><ellipse key={a} cx="27" cy="25" rx="25" ry="9" transform={'rotate('+a+' 27 25)'}/>)}</svg>}
            {i===2&&<b aria-hidden="true">TS</b>}
            <span>{label}</span>
          </li>)}
      </ul>
    </section>
  </>
}

const categories=['AI agents','Automation','Integration','SaaS','Web','Mobile','Design'];
function Services(){
  return <>
    <section id="services" className="dark products">
      <div className="suite">
        <h2>Our<br/>services</h2>
        <div><p>Show us where work piles up. We can connect the tools you already use, build an AI assistant or design a complete product around the task.</p>
        <Action href="/services/">All services</Action></div>
      </div>
      <Gallery labels={services.map(item=>item[0])}>
        {services.map(([name,description],i)=>
          <a className="service-card" key={name} href={'/services/'+offerings[i].slug+'/'}>
            <div className="card-top"><span>{categories[i]}</span><span aria-hidden="true">↗</span></div>
            <ServiceDrawing index={offerings[i].drawing}/>
            <div className="card-copy"><h3>{name}</h3><p>{description}</p></div>
          </a>
        )}
      </Gallery>
    </section>
    <section className="dark feature" id="company">
      <Image src="/art/architecture.webp" width={560} height={560} sizes="(max-width:767px) 100vw, 65vw" alt="Looking up between two glass towers"/>
      <div>
        <h2>From the first prototype to launch</h2>
        <div><p>We start with a real request, a sample file or a decision your team makes every day. Together we map the steps, test a working version and agree on the checks it needs before launch.</p>
        <Action href="/company/">About MADS</Action></div>
      </div>
    </section>
  </>
}
function Cases(){
  return <section className="graphite cases" id="examples">
    <h2>Selected<br/>workflows</h2>
    <div className="pathway">
      <Traces kind="cases"/>
      {projects.filter(p=>p.focus||p.scene==="agent").map(project=><a className="case" key={project.slug} href={projectUrl(project)}>
        <h3>{project.title}<span aria-hidden="true">↗</span></h3><p>{project.summary}</p>
      </a>)}
    </div>
  </section>
}
function Newsroom(){
  return <section id="newsroom" className="paper dispatch">
    <h2>Newsroom</h2>
    <div className="stories">{newsroom.map((post,i)=>
      <a key={post.img} href={'#post-'+i}>
        <div><Image src={'/art/'+post.img+'.webp'} width={560} height={560} sizes="(max-width:767px) 86vw, 32vw" alt={post.alt}/></div>
        <span>{post.type}</span>
        <h3>{post.title}</h3>
      </a>)}</div>
  </section>
}
function Closing(){
  return <section id="contact" className="paper closing">
    <div className="last-head">
      <p className="eyebrow">Let’s work</p>
      <div><h2>What would you <br/>like to build?</h2><Action href="#brief">Work with us</Action></div>
    </div>
    <div className="project-route">
      <Traces kind="contact"/>
      <Traces kind="compact"/>
      <ol className="route-labels" aria-label="Delivery stages">
        <li className="scoping">Scoping</li>
        <li className="design">Design</li>
        <li className="development">Development</li>
        <li className="release">Testing &amp; release</li>
      </ol>
    </div>
    <p>Tell us who will use the software and which task takes the most time today. A single example is enough to start.</p>
  </section>
}
export default function Home(){
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Entrance/><Header home/><PageEvents/>
    <main id="main">
      <Hero/><Foundation/><Services/><Cases/><Newsroom/><Insights/><Closing/>
    </main>
    <SiteFooter home/><BriefPanel/>
  </>
}
