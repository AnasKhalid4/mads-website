import Image from 'next/image';
import { PageFrame } from '../../components/SiteFrame';
import { ClosingLine, pageMeta } from '../../components/WorkFrame';
import { steps,faq } from '../content';

export const metadata=pageMeta('Company','How MADS plans, prototypes and delivers custom software and AI workflows, including approvals, testing and handover.');

export default function Company(){
  return <PageFrame section="/company/">
    <section id="company" className="wrap company-intro">
      <div className="title-line"><h1>About MADS<span>.</span></h1>
        <p>We build custom software for teams whose work crosses inboxes, spreadsheets and business systems. We start with one recurring task and follow it all the way to the person who signs it off.</p>
      </div>
      <div className="company-spread">
        <Image src="/art/architecture.webp" width={560} height={560} sizes="(max-width:760px) 92vw, 45vw" loading="eager" alt="Glass office towers seen from below"/>
        <div><h2>Where does AI help?</h2>
          <p>A model can read a sentence, find a matching policy or draft a reply. A simple rule can tell whether a machine has crossed a site boundary. We choose the method that fits the decision.</p>
          <p>For actions that affect a customer, a budget or an account, we agree with you on who can approve the change and what happens when information is missing.</p>
          <a href="/portfolio/" className="plain">Explore our portfolio</a>
        </div>
      </div>
    </section>
    <section className="graphite process-band" id="process">
      <div className="wrap section-heading"><h2>How we work</h2>
        <ol>{steps.map(([title,copy])=><li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </div>
    </section>
    <section className="wrap company-faq" id="faq">
      <div className="section-heading"><h2>Before we start</h2>
        <div>{faq.map(([q,a],i)=><details name="questions" className="faq-item" key={q} open={i===0}>
          <summary>{q}<span className="plus"/></summary><p>{a}</p>
        </details>)}</div>
      </div>
    </section>
    <ClosingLine/>
  </PageFrame>
}
