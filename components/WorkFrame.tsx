import type { Metadata } from 'next';
import { Action } from './SiteFrame';

export function pageMeta(name:string,description:string):Metadata {
  const title=name+' — MADS';
  return {title, description, openGraph:{type:'website', title, description},twitter:{card:'summary', title, description}};
}

export function ClosingLine(){
  return <section className="work-cta" id="contact">
    <div className="wrap"><h2>What would you <br/>like to build?</h2><div>
      <p>Tell us who will use the software and which task takes the most time today. One example is enough to get started.</p>
      <Action href="#brief">Work with us</Action>
    </div></div>
  </section>
}
