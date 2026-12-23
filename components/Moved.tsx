// Preserve bookmarks shared before the portfolio received its permanent address.
export function Moved({href}:{href:string}){
  return <main style={{background:'white',padding:32}}>
    <meta httpEquiv="refresh" content={'0;url='+href}/>
    <a href={href}>Continue to MADS</a>
  </main>
}
