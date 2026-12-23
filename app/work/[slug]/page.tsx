import { projects } from '../../projects';
import { Moved } from '../../../components/Moved';
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
export default async function OldPage({params}:{params:Promise<{slug:string}>}){
  return <Moved href={'/portfolio/'+(await params).slug+'/'}/>
}
