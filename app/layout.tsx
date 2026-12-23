import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const display = localFont({ src:'./fonts/space-grotesk.woff2', variable:'--display', weight:'300 700', display:'swap' });
const text = localFont({ src:'./fonts/plex-sans.woff2', variable:'--text', weight:'100 700', preload:false, display:'swap' });
const mono = localFont({ src:'./fonts/plex-mono.woff2', variable:'--mono', weight:'400', preload:false, display:'swap' });
const title = 'MADS — AI workflows and custom software';
const description = 'See how MADS builds AI agents, voice intake, document workflows and custom web and mobile software.';
export const metadata: Metadata = {
  title, description, robots:{ index:false, follow:false },
  openGraph:{type:'website', title, description},
  twitter:{card:'summary', title, description},
};
// Run before first paint. Blocked storage or JS leaves the homepage immediately visible.
const firstVisit = `(function(){
  try{
    if(navigator.connection?.saveData){document.documentElement.dataset.saveData='';return}
    if(/^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType) ||
       matchMedia('(prefers-reduced-data:reduce)').matches)return;
    if(location.pathname!=='/' || location.hash ||
       matchMedia('(prefers-reduced-motion:reduce)').matches ||
       localStorage.getItem('mads-intro-1')) return;
    localStorage.setItem('mads-intro-1','seen');
    document.documentElement.dataset.intro='play';
    const cancel=()=>{delete document.documentElement.dataset.intro};
    for(const name of ['pointerdown','keydown','wheel','touchstart']){
      window.addEventListener(name,cancel,{once:true,passive:true});
    }
  }catch{}
})();`;

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning className={[display.variable,text.variable,mono.variable].join(' ')}>
    <head><script dangerouslySetInnerHTML={{__html:firstVisit}} /></head>
    <body>{children}</body>
  </html>;
}
