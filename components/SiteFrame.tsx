import type { ReactNode } from 'react';
import { services, offerings, newsroom } from '../app/content';
import Logo from './Logo';
import { Navigation, Brief, ReplayIntro } from './Controls';
import { PageEvents } from './Sections';

const primary = [
  ['Portfolio','/portfolio/'], ['Services','/services/'], ['Company','/company/'], ['Insights','#insights']
];
const secondary = [
  ['Technologies','#tools'], ['Case studies','/portfolio/#studies'], ['Contact us','#contact']
];

export function Wordmark({home=false}:{home?:boolean}){
  return <a href={home?"#home":"/"} className="brand" aria-label="MADS home">
    <Logo/>
  </a>
}

function ProjectLink(){
  return <a href="#brief" className="nav-cta">Work with us
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
      <path d="M2 2v11h15m-5-5 5 5-5 5"/>
    </svg>
  </a>
}

function MenuIcon(){
  return <span className="menu-icon" aria-hidden="true"><i/><i/><i/></span>
}

type Section='/portfolio/'|'/services/'|'/company/';
export function Header({home=false,section,nested=false}:{home?:boolean;section?:Section;nested?:boolean}){
  const href=(key:string)=>!home&&key.startsWith('#')?'/'+key:key;
  const items=primary.map(([caption,key])=><a href={href(key)} className="nav-item" key={key} aria-current={key===section?(nested?"location":"page"):undefined}>{caption}</a>);
  return <Navigation>
    <Wordmark home={home}/>
    <div className="navbox">
      <div className="menu-trigger">
        <button type="button" className="fold" aria-label="Open menu" aria-controls="primary" aria-expanded="false"><MenuIcon/></button>
        <nav id="primary" className="menu-track" aria-label="Primary">
          <div className="menu-mask"><div className="menu-items">{items}</div></div>
        </nav>
      </div>
      <ProjectLink/>
    </div>
    <details className="mobile-menu">
      <summary><span className="sr-only closed">Menu</span><span className="sr-only opened">Close menu</span><MenuIcon/></summary>
      <nav aria-label="Mobile navigation">
        <div className="mobile-list">
          <a href={home?"#home":"/"} className="nav-item" aria-current={home?"page":undefined}>Home</a>
          {items}
        </div>
        <div className="mobile-extra">
          {secondary.map(([caption,key])=><a key={key} href={href(key)}>{caption}</a>)}
        </div>
        <ProjectLink/>
      </nav>
    </details>
  </Navigation>
}

export function Action({href,children}:{href:string;children:ReactNode}){
  return <a href={href} className="action">{children}
    <span className="arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 14 14 2M3 2H14V13"/></svg>
    </span>
  </a>
}

export function Panel({name,title,children}:{name:string;title:string;children:ReactNode}){
  return <dialog id={name} className="reader panel" aria-labelledby={name+'-title'}>
    <div className="read-inner">
      <div className="flex justify-between items-start gap-4">
        <h2 id={name+'-title'}>{title}</h2>
        <form method="dialog"><button className="close" aria-label="Close">×</button></form>
      </div>
      {children}
    </div>
  </dialog>
}


export function BriefPanel({project,service}:{project?:string;service?:string}){
  return <Panel name="brief" title="Your brief">
    <Brief project={project} service={service}/>
    <noscript><p>Include the task, who will use the software and your timeline and budget. This preview does not send inquiries.</p></noscript>
  </Panel>
}

export function SiteFooter({home=false}:{home?:boolean}){
  const base=home?'':'/';
  return <>
    <footer className="dark">
      <div className="foot-grid">
        <div className="footer-feature">
          <h3>From the newsroom</h3>
          <a href="#post-0">{newsroom[0].title}</a>
        </div>
        <nav aria-label="Company links">
          <h3>Company</h3><a href={home?"#home":"/"}>Home</a><a href="/company/">About MADS</a>
          <a href={base+"#tools"}>Technologies</a><a href="/company/#process">Process</a><a href="/company/#faq">FAQ</a>
        </nav>
        <nav aria-label="Services links">
          <h3><a href="/services/">Services</a></h3>
          {services.map(([title],i)=><a key={title} href={'/services/'+offerings[i].slug+'/'}>{title}</a>)}
        </nav>
        <nav aria-label="Explore">
          <h3>Explore</h3><a href="/portfolio/">Portfolio</a><a href="/portfolio/#studies">Case studies</a>
          <a href={base+"#newsroom"}>Newsroom</a><a href={base+"#insights"}>Insights</a>
        </nav>
        <nav aria-label="Get in touch"><h3>Get in touch</h3><a href="#brief">Work with us</a></nav>
      </div>
      <div className="signoff">
        <Wordmark home={home}/><span>© 2026 MADS</span><a href="#preview-info">Privacy &amp; storage</a>
        {home&&<ReplayIntro/>}<a href={home?"#home":"#main"}>Back to top ↑</a>
      </div>
    </footer>
    {(home?newsroom:newsroom.slice(0,1)).map((post,i)=><Panel name={'post-'+i} title={post.title} key={post.img}>
      {post.text.map(text=><p key={text}>{text}</p>)}
    </Panel>)}
    <Panel name="preview-info" title="Privacy &amp; storage">
      <p>Your brief stays on your device. You can copy it or save it as a text file. The form does not send your details to MADS.</p>
      <p>Your browser remembers that you’ve seen the opening animation. You can replay it from the homepage footer.</p>
    </Panel>
  </>
}

export function PageFrame({children,section,project,service}:{children:ReactNode;section?:Section;project?:string;service?:string}){
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header section={section} nested={Boolean(project||service)}/><PageEvents/>
    <main className="paper interior" id="main">{children}</main>
    <SiteFooter/>
    <BriefPanel project={project} service={service}/>
  </>
}
