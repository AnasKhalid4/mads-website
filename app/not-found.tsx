import {PageFrame} from '../components/SiteFrame';
export default function NotFound(){
  return <PageFrame>
    <section id="unavailable" className="wrap company-intro">
      <div className="title-line">
        <h1>Page unavailable</h1>
        <p>Looking for a case study? <a className="plain" href="/portfolio/#studies">Browse the portfolio</a></p>
      </div>
    </section>
  </PageFrame>
}
