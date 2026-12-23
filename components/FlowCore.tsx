import {Mark} from './Logo';

// Each layer has a polished rim, a top surface and a cut edge. Animating the
// three groups independently keeps the mark aligned on every screen size.
export default function FlowCore(){
  return <svg viewBox="0 0 240 224" className="flow-core" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="glass-edge">
        <stop stopColor="#aaa49d"/><stop offset=".025" stopColor="#fff"/><stop offset=".06" stopColor="#d9d5cf"/>
        <stop offset=".42" stopColor="#c3bdb5"/><stop offset=".48" stopColor="#fff"/>
        <stop offset=".51" stopColor="#c6c1ba"/><stop offset=".56" stopColor="#a59c94"/>
        <stop offset=".9" stopColor="#ece7e3"/><stop offset=".973" stopColor="#fff"/><stop offset="1" stopColor="#908780"/>
      </linearGradient>
      <linearGradient id="glass-top" x2="0.64" y2="1">
        <stop stopColor="#fffdf7"/><stop offset=".39" stopColor="#fff5ed"/><stop offset=".66" stopColor="#f6ad83"/>
        <stop offset=".87" stopColor="#fff8ed"/><stop offset="1" stopColor="#e3dcd5"/>
      </linearGradient>
      <linearGradient id="copper-edge">
        <stop stopColor="#982103"/><stop offset=".023" stopColor="#ff7945"/><stop offset=".054" stopColor="#e43d06"/>
        <stop offset=".41" stopColor="#ff701f"/><stop offset=".47" stopColor="#ffb960"/>
        <stop offset=".51" stopColor="#ff6620"/><stop offset=".55" stopColor="#bd2d04"/>
        <stop offset=".87" stopColor="#a42504"/><stop offset=".965" stopColor="#ff5c13"/><stop offset=".99" stopColor="#ff9a36"/>
        <stop offset="1" stopColor="#bf2d00"/>
      </linearGradient>
      <linearGradient id="copper-top" x1=".16" x2=".8" y2="1">
        <stop stopColor="#ffb77e"/><stop offset=".18" stopColor="#ff8045"/>
        <stop offset=".4" stopColor="#ff5c1a"/><stop offset=".78" stopColor="#e83f07"/><stop offset=".99" stopColor="#ff832f"/>
      </linearGradient>
      <linearGradient id="glass-light" x1="0" y1=".7" x2="1" y2=".25">
        <stop stopColor="white" stopOpacity=".38"/><stop offset=".35" stopColor="white" stopOpacity=".06"/>
        <stop offset=".72" stopColor="white" stopOpacity="0"/><stop offset="1" stopColor="white" stopOpacity=".6"/>
      </linearGradient>
      <path id="face" d="M15 58 103 9Q120 0 137 9L225 58Q241 67 225 76L137 125Q120 134 103 125L15 76Q-1 67 15 58Z"/>
      <path id="edge" d="M7 67V81Q7 85 15 90L103 139Q120 148 137 139L225 90Q233 85 233 81V67L120 121Z"/>
      <path id="lip" d="M8 80Q8 84 16 89L104 138Q120 146 136 138L224 89Q232 84 232 80"/>
    </defs>
    <g className="layer-lower">
      <use href="#edge" fill="url(#glass-edge)" stroke="#afa699"/>
      <use href="#face" fill="url(#glass-top)" stroke="#cdc3b8" strokeWidth="1.5"/>
      <use href="#face" transform="translate(6 3) scale(.95)" fill="url(#glass-light)" stroke="white" strokeWidth="1.7"/>
      <use href="#lip" stroke="#fff" strokeOpacity=".87"/>
    </g>
    <g className="layer-middle">
      <use href="#edge" fill="url(#copper-edge)" opacity=".87"/>
      <use href="#lip" stroke="#ffa961" strokeWidth="1.6"/>
      <use href="#face" fill="url(#copper-top)" stroke="#f06332"/>
      <use href="#face" transform="translate(7 4) scale(.94)" stroke="#ffd0a4" strokeWidth="1.2"/>
      <use href="#face" transform="translate(14 8) scale(.88)" fill="#c22e00" opacity=".5"/>
    </g>
    <g className="layer-upper">
      <use href="#edge" fill="url(#copper-edge)" stroke="#d44211"/>
      <use href="#lip" stroke="#ff9c50" strokeWidth=".9"/>
      <use href="#face" fill="url(#copper-top)" stroke="#ffac75" strokeWidth="1.5"/>
      <use href="#face" transform="translate(5 2.8) scale(.958)" fill="url(#glass-light)" stroke="#ffe6cd" strokeOpacity=".7"/>
      <g transform="matrix(.143 .08 -.143 .08 110 38)" fill="#fff9f1"><Mark/></g>
    </g>
  </svg>
}
