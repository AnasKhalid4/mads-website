import type {Task, SymbolName} from '../app/flows';
import {brands} from '../app/flows';

const symbols:Record<SymbolName,string>={
 camera:'M3 6h4l2-3h6l2 3h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6',
 edit:'M4 17L17 4l3 3L7 20l-4 1zM12 20h9',
 review:'M4 2h16v20H4zM8 7h8m-8 4h4m-4 5 2 2 5-5',
 send:'M22 2 2 10 10 14 14 22 22 2ZM10 14 22 2',
 stop:'M4 4h16v16H4zM9 9v6m6-6v6',
 merge:'M3 5h3q5 0 5 7t6 7h4M3 19h3q5 0 5-7t6-7h4M18 2l3 3-3 3m0 8 3 3-3 3',
 filter:'M3 4h18L14 13v6l-4 2v-8z',
 record:'M3 4h18v16H3zM3 10h18m-12 0v10m-6-5h18',
 phone:'M4 3h4l2 6-3 2q2 5 6 6l2-3 6 2v4C9 25-1 10 4 3Z',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0Z',
 mail:'M2 5h20v14H2z M2 5l10 8L22 5',
 boundary:'M4 2L21 6 17 21 2 17zM12 9v6m-3-3h6',
 pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 sensor:'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16',
 router:'M4 6h2q6 0 6 6v2q0 4 6 4h2m-4-4 4 4-4 4M12 12Q12 6 18 6h2m-4-4 4 4-4 4',
 querybox:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6M7 10h6',
 history:'M21 12a9 9 0 1 1-9-9q6 0 9 5M21 3v5h-5M12 7v5l4 2',
 reply:'M2 4h20v13H10l-6 4v-4H2zM7 9h10M7 13h6',
 crop:'M6 2v16h16M2 6h16v16',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 voice:'M2 11v2m4-6v10m4-14v18m4-15v12m4-10v8m4-5v2'
};

export default function FlowIcon({icon}:{icon:Task['icon']}){
  if(icon in brands)return <svg className="flow-icon" aria-hidden="true" viewBox="0 0 40 40">
    <image href={'/tools/'+icon+'.svg'} width="40" height="40"/>
  </svg>
  return <svg className="flow-icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor"
    strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" fill="none">
    <path d={symbols[icon as SymbolName]}/>
  </svg>
}
