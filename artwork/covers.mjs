import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';

// All records below are illustrative and match the walkthroughs in app/flows.ts.
// Render self-contained SVGs at build time. Opening a study reuses its cached cover.
const dir = new URL('../public/cases/',import.meta.url)
mkdirSync(dir,{recursive:true})
const ink='#20201e', muted='#635f59', paper='#fffef9', signal='#da4819',orange='#ff6a32'
const rect=(x,y,w,h,fill,r=0,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" ${more}/>`
const path=(d,stroke,w,attrs='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" ${attrs}/>`
const dot=(x,y,r,c,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attrs}/>`
const type=(x,y,t,size=24,c=ink,weight=400,attrs='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="${weight}" ${attrs}>${t}</text>`
const tag=(x,y,t,c=muted,size=18)=>type(x,y,t,size,c,400,'font-family="monospace" letter-spacing="1.1"')
const right=(x,y,t,size=23,c=ink,w=500)=>type(x,y,t,size,c,w,'text-anchor="end"')
const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const line=(x,y,w,c='#dad7d2')=>path(`M${x} ${y}h${w}`,c,1.5)
const image=(scene,x=0,y=0,w=760,h=480)=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="data:image/webp;base64,${readFileSync(new URL(scene+'.webp',import.meta.url)).toString('base64')}"/>`
const shade=`<defs><filter id="shade" x="-50%" y="-45%" width="210%" height="210%"><feDropShadow dx="2" dy="11" stdDeviation="13" flood-color="#190c04" flood-opacity=".17"/></filter></defs>`
const shadow='filter="url(#shade)"'
function cover(name,title,bg,art){
 const content=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="480" viewBox="0 0 760 480" font-family="Arial,Helvetica,sans-serif"><title>${title}</title>${art.includes('url(#shade)')?shade:''}${rect(0,0,760,480,bg)}${art}</svg>`
 writeFileSync(new URL(name+'.svg',dir),content)
}

// Trace one amount between the source receipt and a draft tax workpaper.
cover('scan','Receipt matching in the draft workpaper','#e7e1d8',
  `<g transform="rotate(-7 222 252)">`+
  rect(64,69,298,382,'#beb2a0',2,shadow)+rect(74,57,292,385,'#d3cbbb',3)+
  `<path fill="${paper}" d="M52 48H356V424${'l-8 -7 -8 7'.repeat(19)}Z"/>`+
  tag(77,96,'RECEIPTS.PDF  /  03')+line(77,119,255)+
  type(77,167,'Office supplies',28,ink,600)+
  tag(77,215,'Paper',muted,20)+right(328,215,'$320',21)+tag(77,250,'Ink',muted,20)+right(328,250,'$160',21)+
  path('M76 270H330','#9e9c96',1.5,'stroke-dasharray="6 4"')+
  tag(77,312,'TOTAL',ink,20)+rect(215,279,118,48,'#ffcca8',3,'stroke="#db4b19" stroke-width="2"')+right(321,313,'$480',31,ink,600)+
  series(46,i=>rect(81+5*i,357,1+(i*i+3*i)%5,28,'#393936'))+'</g>'+
  rect(369,88,346,294,paper,13,shadow)+
  type(398,141,'Draft workpaper',31,ink,600)+
  tag(398,182,'EXPENSES')+line(396,201,293)+
  rect(383,215,318,63,'#ffeadb',5)+type(397,255,'Office supplies',23)+right(686,255,'$480',26,'#ac300b',600)+
  type(397,316,'Equipment hire',23)+right(686,316,'$740',23)+
  path('M337 286C375 286 344 246 384 246',signal,3.5)+dot(337,286,5,signal)+dot(384,246,5,signal)
)

// A two-route comparison, with the shorter route marked in vermilion.
const blocks='M0 106H330M0 147H283M0 186H298M0 285H258M0 350H216M0 414H180M65 0V510M115 0V510M172 0V510M226 0V256M262 0V285M298 0V188M390 0V190M456 0V230M556 0V508M615 0V510M664 0V510M710 0V510M350 70H770M350 128H770M357 190H770M280 257H780M235 301H770M203 358H760M186 415H760M344 310V485M404 245V490M470 239V520M505 0V510M-50 406L217 158M401 420L530 300H761M588 302L800 80M640 2L780 144'
const arterials='M0 348L115 233H405V190H585V128H773M0 64H226V147H300M470 500V358H556V190M370 233V358H261V510M665 0V513M0 416H773M172 0V233'
cover('fleet','Comparing estimated arrival times to pickup 62','#242727',
  path('M83 510C226 401 345 369 328 235S400 67 339 -30','#454744',63)+
  path('M83 510C226 401 345 369 328 235S400 67 339 -30','#14191a',57)+
  path(blocks,'#474946',2)+path(arterials,'#60625f',7)+
  path('M115 106V233H405V190H585V128','#e5e3d9',4,'stroke-dasharray="8 8"')+
  path('M470 358H556V190H585V128',orange,7,'stroke-linejoin="round"')+
  dot(115,106,12,paper,'stroke="#181916" stroke-width="5"')+dot(470,358,29,'#ff5e253b')+
  dot(470,358,13,orange,'stroke="#fff" stroke-width="4"')+
  rect(54,135,225,58,paper,8)+type(72,172,'Crew A',24)+right(260,172,'24 min',24,ink,600)+
  rect(218,329,225,58,orange,8)+type(240,366,'Crew B',24,'#151515')+right(423,366,'8 min',25,'#151515',600)+
  `<path fill="${paper}" d="M585 130Q554 92 554 78a31 31 0 0 1 62 0Q616 92 585 130"/>`+dot(585,78,12,signal)+
  rect(403,54,139,46,ink,6)+type(417,84,'Pickup 62',23,paper,600)
)

cover('meal','Photo recognition and serving review','#3b2517',
  image('meal')+
  path('M45 144V64H125M340 64H420V144M420 325V405H340M125 405H45V325',paper,4)+
  dot(259,182,13,'#fff4')+dot(259,182,7,paper)+path('M260 182H350L395 137H449',paper,2.5)+
  rect(437,63,278,354,paper,13,shadow)+tag(461,107,'BREAKFAST',signal)+
  type(461,160,'320',52,ink,600)+type(561,160,'kcal',27,muted)+
  line(462,188,228)+
  ['Egg','Avocado','Toast'].map((food,i)=>type(461,232+i*59,food,25)+right(689,232+i*59,['1','½','1 slice'][i],23,muted)+
    (i<2?line(462,252+i*59,228):'')).join('')
)

const wave=[7,12,4,10,17,28,17,34,47,23,12,15,20,38,21,8,7,5,8,17,19,12,19,27,44,34,12,10,18,13,6,5,10,21,35,39,18,33,41,26,17,9,5,11,19,12,6,4,7]
cover('voice','A voice transcript becomes a property claim','#191919',
  image('voice')+
  `<defs><linearGradient id="fade"><stop stop-color="#111113" stop-opacity=".85"/><stop offset=".51" stop-color="#191714" stop-opacity=".54"/><stop offset=".82" stop-color="#161514" stop-opacity="0"/></linearGradient></defs>`+
  rect(0,0,760,480,'url(#fade)')+
  tag(54,76,'CALL TRANSCRIPT','#ffd0b6',19)+
  wave.map((a,i)=>rect(55+8*i,149-a,4,a*2,i<39?'#ff8553':'#bbb8af',2)).join('')+
  type(52,239,'“Wind broke a window.”',36,paper,500)+
  rect(52,280,403,142,paper,10)+tag(75,320,'CLAIM DRAFT','#a83311')+
  line(76,340,354)+type(76,382,'Wind damage',25,ink,600)+right(427,382,'1 window',23,muted)
)

cover('campaign','One ad compared across three accounts','#c53c11',
  `<g transform="rotate(-8 211 245)">`+rect(69,67,276,342,'#ffb080',10,shadow)+
  rect(49,62,280,348,paper,10)+image('campaign',63,76,252,254)+
  tag(77,377,'CREATIVE A',ink,22)+`</g>`+
  rect(322,83,380,314,ink,13,shadow)+type(353,135,'Click-through rate',31,paper,500)+
  line(353,159,314,'#464443')+
  ['Meta','Google Ads','TikTok'].map((name,i)=>type(353,213+i*65,name,23,paper)+rect(496,195+i*65,107,18,'#45413e',3)+
    rect(496,195+i*65,[66.875,53.5,107][i],18,'#ff8042',3)+right(676,213+65*i,['1.0%','0.8%','1.6%'][i],22,paper)).join('')
)

cover('field','Satellite readings and forecast for plot 04','#273020',
  image('field')+
  `<path d="M115 1L461 106 350 464 10 373Z" fill="#fcaf2114" stroke="#ffefb0" stroke-width="3"/>`+
  dot(220,219,29,'#fff5')+dot(220,219,10,orange,'stroke="white" stroke-width="4"')+
  path('M230 219H328L382 162H440',paper,2.5)+
  rect(429,93,286,294,paper,11,shadow)+tag(454,138,'PLOT 04',muted,20)+type(454,188,'Yield forecast',31,ink,600)+
  series(3,i=>line(454,222+i*39,232))+
  path('M454 284L490 263 531 273 570 232 607 243',ink,4)+
  `<path d="M607 243L686 196V259Z" fill="#ffe0c7"/>`+
  path('M607 243L686 217',signal,4,'stroke-dasharray="8 6"')+
  dot(607,243,7,signal)+tag(454,343,'06 JUN',ink,17)+right(688,343,'Estimate',19,'#ad310e')
)

cover('search','A cited answer from section 2 of the travel policy','#e7dfd3',
  `<g transform="translate(36 0) rotate(5 432 258)">`+
  rect(313,50,391,498,'#d3c9b6',3,shadow)+rect(295,39,391,510,paper,5,shadow)+
  tag(327,91,'EMPLOYEE HANDBOOK')+line(327,115,323)+type(327,168,'2. Rail travel',36,ink,600)+
  series(3,i=>rect(327,199+i*22,[319,294,211][i],7,'#e3ded4'))+
  rect(322,280,331,41,'#ffc08f',2)+type(331,308,'Attach ticket and receipt.',24,ink,500)+
  series(4,i=>rect(327,355+i*22,[302,321,229,268][i],7,'#e3ded4'))+`</g>`+
  rect(33,126,292,235,ink,11,shadow)+
  dot(70,170,12,'none','stroke="#ff8a56" stroke-width="3"')+path('M79 180l11 11','#ff8a56',4)+type(108,179,'Train expenses',25,paper,500)+
  line(58,210,241,'#504e49')+type(58,258,'What do I attach?',26,paper)+
  tag(58,317,'SOURCE  § 2','#ffaa7d',21)+
  path('M222 309H287C339 309 315 292 355 292',orange,3)+dot(355,292,7,orange)
)

const node=(x,y,title,icon,fill=paper,text=ink)=>
  rect(x,y,194,82,fill,11,shadow)+`<g transform="translate(${x+17} ${y+24})" stroke="${text}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none">${icon}</g>`+type(x+62,y+49,title,23,text,500)
const envelope='<rect x="1" y="5" width="33" height="24" rx="3"/><path d="M2 7l15 12L33 7"/>'
const pen='<path d="M3 31l3-10L25 2l7 7-19 19zM20 7l7 7M2 33h30"/>'
const check='<circle cx="17" cy="17" r="15"/><path d="M10 17l5 5 10-11"/>'
cover('agent','Sales follow-up with a human approval step','#232422',
  path('M-30 164H820M-30 315H820M134 0V480M379 0V480M626 0V480','#323331',1.5,'stroke-dasharray="4 7"')+
  path('M196 164H293M461 164H557M379 196V262','#ff8b52',3)+
  dot(257,164,6,orange)+dot(501,164,6,orange)+
  node(37,123,'Inquiry',envelope)+node(282,123,'AI draft',pen,'#ff7943','#201b17')+node(528,123,'Review',check)+
  rect(146,266,468,148,paper,12,shadow)+tag(173,308,'REPLY DRAFT',muted,18)+
  right(583,308,'Unsent',20,'#ae310d',500)+line(172,327,412)+
  type(172,376,'Which day works for you?',31,ink)
)

