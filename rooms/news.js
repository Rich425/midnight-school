/* 《明天的報紙》（校刊社）：故事、畫面、謎題都在這一份檔案 */
{
const E=window.Esc,$=i=>document.getElementById(i),KAI='font-family="LXGW WenKai TC,DFKai-SB,serif"';
const names={甲:'哲哲',乙:'晴晴',丙:'安安',丁:'鈴鈴',姜:'姜主任',凱:'KID 老師',師:'RICH 老師',萱:'小萱',樂:'阿樂',霖:'霖霖',謙:'謙謙',狗:'總編輯'};
const IMG={rich:'assets/rich.webp',kid:'assets/kid.webp',jiang:'assets/jiang.webp'};
const DOG=E.rooms.midnight.dogArt;

/* ========== 人物：四位上報的同學 ========== */
const LOOK={
 萱:['#e87a5d','#3a2a2a','<circle cx="20" cy="20" r="13" fill="#3a2a2a"/><circle cx="80" cy="20" r="13" fill="#3a2a2a"/><path d="M17 48Q14 10 50 10Q86 10 83 48Q70 26 50 27Q30 26 17 48Z" fill="#3a2a2a"/>'],
 樂:['#e6a92b','#5b3216','<path d="M16 46L12 22L26 26L30 6L44 18L56 4L64 19L80 10L78 28L90 30L84 46Q70 28 50 28Q30 28 16 46Z" fill="#5b3216"/>'],
 霖:['#3f9c98','#1f3340','<path d="M14 66V42Q14 8 50 8Q86 8 86 42V66H76V40Q50 28 24 40V66Z" fill="#1f3340"/><path d="M17 32Q50 14 83 32" fill="none" stroke="#7fd3e6" stroke-width="6"/>'],
 謙:['#6678c2','#2b2b33','<path d="M16 46Q12 8 52 9Q90 10 84 46Q78 30 58 26Q38 34 16 46Z" fill="#2b2b33"/>']};
const EYE='<circle cx="38" cy="50" r="4"/><circle cx="62" cy="50" r="4"/>';
const MOOD={
 calm:'<g fill="#22201a">'+EYE+'</g><path d="M42 65H58" stroke="#22201a" stroke-width="3" stroke-linecap="round"/>',
 happy:'<path d="M32 51Q38 43 44 51M56 51Q62 43 68 51" fill="none" stroke="#22201a" stroke-width="3.500" stroke-linecap="round"/><path d="M38 60Q50 78 62 60Z" fill="#a53417"/>',
 wow:'<g fill="#fff" stroke="#22201a" stroke-width="2.500"><circle cx="37" cy="48" r="9"/><circle cx="63" cy="48" r="9"/></g><circle cx="37" cy="48" r="3"/><circle cx="63" cy="48" r="3"/><ellipse cx="50" cy="68" rx="7" ry="9" fill="#a53417"/>',
 angry:'<g fill="#22201a">'+EYE+'</g><path d="M28 38L45 45M72 38L55 45" stroke="#22201a" stroke-width="4" stroke-linecap="round"/><path d="M40 69Q50 58 60 69" fill="none" stroke="#22201a" stroke-width="3.500" stroke-linecap="round"/>',
 ask:'<g fill="#22201a">'+EYE+'</g><path d="M29 36Q38 28 46 35M56 41H70" fill="none" stroke="#22201a" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="54" cy="66" rx="5" ry="6" fill="#a53417"/>',
 shy:'<g fill="#fff" stroke="#22201a" stroke-width="2"><circle cx="38" cy="49" r="7"/><circle cx="62" cy="49" r="7"/></g><circle cx="42" cy="50" r="3"/><circle cx="66" cy="50" r="3"/><path d="M40 66Q44 62 48 66T56 66T62 66" fill="none" stroke="#22201a" stroke-width="3"/><path d="M80 30Q86 40 80 44Q74 40 80 30Z" fill="#5fb7e8"/>'};
const GL='<g fill="none" stroke="#2b2b33" stroke-width="3"><circle cx="38" cy="50" r="10"/><circle cx="62" cy="50" r="10"/><path d="M48 50H52"/></g>';
const kid=(k,x,y,s,m,ex)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+(ex||'')+'<path d="M36 128H46V152H34ZM54 128H64L66 152H54Z" fill="#3b4a5c"/><path d="M24 134Q22 82 50 82Q78 82 76 134Z" fill="'+LOOK[k][0]+'"/><circle cx="50" cy="48" r="33" fill="#f7cfa6"/><path d="M50 81A33 33 0 0 0 83 48Q74 72 50 81Z" fill="#e5b083"/>'+LOOK[k][2]+MOOD[m]+(k==='謙'?GL:'')+'</g>';
/* 其他場景（深夜字食堂）也會用到這些畫法 */
const face={};for(const k in LOOK)face[k]='<svg viewBox="0 0 64 74" aria-hidden="true"><rect width="64" height="74" rx="10" fill="#e9dcc0"/>'+kid(k,2,6,.6,'calm')+'</svg>';

/* ========== 小劇場：每一刀切下去，明天會怎樣 ========== */
const mv=(v,d,t)=>'<animateTransform attributeName="transform" type="'+(t||'translate')+'" values="'+v+'" dur="'+d+'s" repeatCount="indefinite"/>';
const box=(bg,fl,c)=>'<svg viewBox="0 0 400 210" class="show" aria-hidden="true"><rect width="400" height="210" fill="'+bg+'"/><rect y="168" width="400" height="42" fill="'+fl+'"/>'+c+'</svg>';
const bottle=(x,y,c,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><rect x="6" width="12" height="8" rx="2" fill="#22292b"/><rect y="8" width="24" height="42" rx="6" fill="'+c+'"/><rect x="4" y="12" width="5" height="32" rx="2" fill="#fff" opacity=".4"/></g>';
const umb=(x,c,b,s)=>'<g>'+mv('0 -70;0 240',1.3+b%5*.17)+'<g transform="translate('+x+' '+-b*13+') scale('+(s||.8)+')"><path d="M-26 0A26 24 0 0 1 26 0Q17 -7 9 0Q0 -7 -9 0Q-17 -7 -26 0Z" fill="'+c+'"/><path d="M0 -24V24Q0 32 -8 30" fill="none" stroke="#5b3a26" stroke-width="3"/></g></g>';
const lunch=(m)=>'<rect x="-34" y="-24" width="68" height="48" rx="8" fill="#d95b43"/><rect x="-34" y="-24" width="68" height="13" rx="6" fill="#f08b6b"/>'+(m?'<path d="M-20 -8L-6 -2M20 -8L6 -2" stroke="#22201a" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="2" r="4"/><circle cx="12" cy="2" r="4"/><path d="M-9 15Q0 7 9 15" fill="none" stroke="#22201a" stroke-width="3"/><path d="M-34 2Q-52 4 -40 16M34 2Q52 4 40 16" fill="none" stroke="#d95b43" stroke-width="6"/>':'<path d="M-8 -30Q-14 -38 -6 -46M8 -30Q2 -38 10 -46" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>');
const fish=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-22 0L-40 -14V14Z" fill="#e5672c"/><ellipse rx="26" ry="16" fill="#f58a3c"/><circle cx="13" cy="-4" r="5" fill="#fff"/><circle cx="14" cy="-4" r="2.500"/><path d="M20 6Q14 9 10 5" fill="none" stroke="#7a2f10" stroke-width="2"/></g>';
const crumple='<path d="M150 60L178 44L206 56L238 46L256 76L246 104L260 130L226 142L198 134L166 146L148 118L158 90Z" fill="#f4ead0"/><path d="M178 44L188 78L158 90M206 56L212 84L246 104M188 78L212 84L198 134" fill="none" stroke="#b99a63" stroke-width="2.500"/><circle cx="188" cy="92" r="5"/><circle cx="218" cy="92" r="5"/><path d="M190 116Q203 104 216 116" fill="none" stroke="#22201a" stroke-width="4" stroke-linecap="round"/>';
const SHOW={
 lunch_ok:()=>box('#f6d79a','#c98a5f','<rect x="150" y="128" width="130" height="12" fill="#8f5a34"/><path d="M162 140V188M268 140V188" stroke="#8f5a34" stroke-width="8"/>'+kid('萱',60,42,.9,'happy')+'<g transform="translate(215 104)">'+lunch(0)+'</g>'+kid('樂',290,48,.85,'happy')),
 lunch_alt:()=>box('#ffb68a','#a8573c','<g>'+mv('0 0;14 -8;0 0;-8 -6;0 0',.5)+kid('萱',250,34,.95,'wow')+'</g><g>'+mv('0 0;24 -16;0 0',.45)+'<g transform="translate(130 118) scale(1.300)">'+lunch(1)+'</g></g><path d="M40 90H78M30 116H70M44 142H76" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
 fish_ok:()=>box('#bfe3dd','#7da79a',kid('樂',44,40,.95,'wow')+'<rect x="196" y="78" width="96" height="86" rx="6" fill="#9fdcf0"/><path d="M190 74V168H298V74" fill="none" stroke="#fff" stroke-width="7"/><g>'+mv('0 0;3 0;-3 0;0 0',.6)+fish(248,122,1.55)+'</g><text x="316" y="92" font-size="21" font-weight="700" fill="#1f3340" '+KAI+'>好擠！</text>'),
 fish_alt:()=>box('#cfe7a8','#7c9c56',kid('樂',52,40,.95,'happy')+'<path d="M118 122Q170 158 226 132" fill="none" stroke="#a53417" stroke-width="5"/><g>'+mv('0 0;10 -9;20 0;10 -9;0 0',1)+'<rect x="230" y="112" width="58" height="46" rx="6" fill="#9fdcf0" stroke="#fff" stroke-width="5"/><path d="M230 126H288" stroke="#a53417" stroke-width="7"/><circle cx="248" cy="142" r="4"/><circle cx="270" cy="142" r="4"/><path d="M238 160V172M280 160V172" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="300" y="116" font-size="24" font-weight="700" fill="#1f3340" '+KAI+'>汪？</text></g>'),
 ice_ok:()=>box('#f3e2bd','#b78f62','<rect x="230" y="26" width="104" height="144" rx="6" fill="#e9f3f2"/><rect x="242" y="38" width="80" height="120" fill="#a9cdd0"/><path d="M242 92H322" stroke="#fff" stroke-width="5"/><path d="M264 62H296" stroke="#5f8a88" stroke-width="3" stroke-dasharray="6 5"/><rect x="270" y="110" width="22" height="44" rx="6" fill="#e6b422"/><rect x="276" y="102" width="10" height="10" fill="#8f5a34"/>'+kid('謙',52,42,.92,'happy')+'<g>'+mv('0 0;0 -26;0 0',1)+'<ellipse cx="170" cy="118" rx="26" ry="9" fill="#fff"/><circle cx="170" cy="115" r="8" fill="#f7b52c"/></g><path d="M134 134H208L200 146H142ZM134 138H112" fill="#22292b" stroke="#22292b" stroke-width="6"/>'),
 ice_alt:()=>box('#f3e2bd','#b78f62','<rect x="262" y="20" width="118" height="150" rx="6" fill="#e9f3f2"/><rect x="274" y="32" width="94" height="126" fill="#7fb0b5"/><rect x="306" y="122" width="40" height="20" rx="3" fill="#ffe07a"/><text x="326" y="138" font-size="13" text-anchor="middle" font-weight="700" fill="#7a5b10" '+KAI+'>奶油</text>'+kid('謙',10,46,.88,'wow')+'<g>'+mv('60 0;40 -7;20 0;0 -7;0 0;0 0;0 0',3.6)+'<g transform="translate(120 58)"><rect x="24" y="34" width="86" height="50" rx="20" fill="#fff"/><path d="M44 36Q62 32 66 52Q50 62 44 36ZM84 56Q104 48 104 74Q88 82 84 56Z" fill="#22292b"/><path d="M38 82V108M52 82V108M86 82V108M100 82V108" stroke="#22292b" stroke-width="8"/><ellipse cx="22" cy="40" rx="21" ry="24" fill="#fff"/><ellipse cx="18" cy="54" rx="15" ry="10" fill="#f3b3ac"/><circle cx="13" cy="54" r="2.500"/><circle cx="23" cy="54" r="2.500"/><circle cx="14" cy="34" r="3.500"/><circle cx="29" cy="34" r="3.500"/><path d="M6 20L0 8M34 18L42 8" stroke="#d9c391" stroke-width="6" stroke-linecap="round"/><g>'+mv('0 40 40;-18 40 40;0 40 40',.6,'rotate')+'<path d="M36 62L60 40" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g><rect x="112" y="62" width="34" height="26" rx="4" fill="#a86a40"/><path d="M122 62V55H136V62" fill="none" stroke="#5b3a26" stroke-width="4"/></g></g><text x="118" y="40" font-size="22" font-weight="700" fill="#5b3a26" '+KAI+'>那我先走了。</text>'),
 rain_ok:()=>box('#8fb0c4','#5f7f8c','<g>'+mv('0 -20;-8 20',.4)+[...Array(26)].map((_,k)=>'<path d="M'+(k*53%400)+' '+(k*37%170)+'L'+(k*53%400-6)+' '+(k*37%170+18)+'" stroke="#dff3ff" stroke-width="3"/>').join('')+'</g><ellipse cx="200" cy="188" rx="86" ry="12" fill="#bfe3f2"/><g>'+mv('0 0;0 -22;0 0',.8)+kid('霖',152,34,.95,'happy')+'</g>'),
 rain_alt:()=>box('#a7bcd0','#66798c','<g>'+mv('0 0;-10 0;10 0;0 0',.5)+kid('霖',152,36,.95,'wow')+'</g>'+['#d9472f','#3f7f8c','#e6b422','#6678c2','#5a8f7b','#c9578a','#d9713d','#3f77c9','#8a5fb0','#2f7f6e','#ee6a4d','#4aa3a2'].map((c,k)=>umb(20+k*33,c,k*5%12,.6+k%3*.18)).join('')),
 jam:()=>box('#4b3b45','#2c2229','<rect x="92" y="150" width="216" height="26" rx="6" fill="#6d7f80"/><rect x="112" y="24" width="176" height="16" rx="8" fill="#8d9a98"/><g>'+mv('0 0;-5 2;5 -2;0 0',.35)+crumple+'</g>'),
 /* 分類廣告 */
 b_red:()=>box('#e9dcc0','#a8855a',[...Array(33)].map((_,k)=>bottle(6+k%11*36,14+(k/11|0)*54,['#3f77c9','#5a8f7b','#e6b422','#8a5fb0','#22292b','#4aa3a2'][k*7%6])).join('')+'<g>'+mv('0 0;0 -8;0 0',.7)+kid('霖',160,60,.8,'wow')+'</g>'),
 b_what:()=>box('#f2dcc8','#a8573c',kid('霖',16,44,.88,'wow')+'<circle cx="170" cy="142" r="24" fill="#d9472f"/><path d="M170 120Q172 106 182 104" stroke="#5b3a26" stroke-width="5" fill="none"/><path d="M214 100H242V136L276 146V164H214Z" fill="#c23f2c"/><rect x="296" y="66" width="40" height="98" rx="14" fill="#d9472f"/><rect x="308" y="50" width="16" height="18" fill="#22292b"/><g>'+mv('0 0;12 0;0 0',.6)+'<ellipse cx="236" cy="66" rx="28" ry="18" fill="#e5523a"/><circle cx="226" cy="46" r="5" fill="#fff"/><circle cx="246" cy="46" r="5" fill="#fff"/><circle cx="226" cy="46" r="2.500"/><circle cx="246" cy="46" r="2.500"/><path d="M208 64L190 50M264 64L282 50M214 78L200 90M258 78L272 90" stroke="#e5523a" stroke-width="6" stroke-linecap="round"/></g>'),
 b_who:()=>box('#cfe7a8','#7c9c56','<g>'+mv('0 0;22 -8;44 0;66 -8;88 0;110 -8;132 0',2.4)+kid('謙',120,38,.92,'happy')+bottle(196,96,'#d9472f',1)+'</g>'+kid('霖',10,56,.78,'wow')+'<text x="200" y="30" font-size="21" font-weight="700" fill="#3a5a1c" '+KAI+'>撿到寶了！</text>'),
 b_sell:()=>box('#f6d79a','#a8573c',bottle(178,72,'#d9472f',1.7)+'<g transform="rotate(-8 262 96)"><path d="M232 78H300V116H232L220 97Z" fill="#fff"/><text x="264" y="105" font-size="21" text-anchor="middle" font-weight="700" fill="#a53417" '+KAI+'>特價？</text></g>'+kid('樂',24,44,.9,'ask')+kid('萱',304,48,.86,'ask')),
 b_where:()=>box('#d8d3e8','#8b83a8','<path d="M210 168V96H300V168Z" fill="#fff"/><rect x="202" y="86" width="106" height="14" rx="6" fill="#dfe8e2"/><path d="M224 86V46H286V86Z" fill="#f4f7f6"/><g transform="rotate(168 252 92)">'+kid('樂',212,18,.8,'calm')+'</g>'+kid('謙',36,44,.9,'ask')+'<text x="120" y="38" font-size="21" font-weight="700" fill="#4a3f6b" '+KAI+'>這裡也沒有！</text>'),
 b_when:()=>box('#e8dfa8','#8a9a52','<g>'+mv('0 0;0 -8;0 0',1.1)+'<path d="M150 170V104Q150 66 192 66H214V34Q214 18 236 18H276Q290 20 288 38L262 54V110Q262 150 226 150V170H206V148H172V170Z" fill="#6a9a5a"/><circle cx="254" cy="32" r="4"/><path d="M150 130Q110 134 88 166Q124 168 156 158Z" fill="#6a9a5a"/><path d="M262 88L292 96" stroke="#6a9a5a" stroke-width="9" stroke-linecap="round"/></g>'+bottle(288,74,'#d9472f',.9)+'<text x="28" y="48" font-size="21" font-weight="700" fill="#3a5a1c" '+KAI+'>是我的嗎？</text>'),
 b_got:()=>box('#cfe0ea','#7f95a3',kid('萱',22,44,.86,'ask')+kid('樂',110,44,.86,'shy')+kid('謙',198,44,.86,'ask')+kid('霖',296,44,.86,'wow')),
 b_ok:()=>box('#f6d79a','#c98a5f',kid('謙',70,42,.92,'happy')+'<g>'+mv('0 0;14 -6;0 0',1)+bottle(188,92,'#d9472f',1)+'</g>'+kid('霖',236,42,.92,'happy'))};

E.art={kid,mv,box,face};

/* ========== 場景 ========== */
const defs=i=>'<defs><linearGradient id="nw'+i+'" x2="0" y2="1"><stop stop-color="#5b4334"/><stop offset="1" stop-color="#8a6243"/></linearGradient><radialGradient id="nl'+i+'"><stop stop-color="#ffdf8a" stop-opacity=".62"/><stop offset=".55" stop-color="#ffcf6a" stop-opacity=".2"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient><linearGradient id="nc'+i+'"><stop stop-color="#120a10" stop-opacity=".6"/><stop offset="1" stop-color="#120a10" stop-opacity="0"/></linearGradient></defs>';
const litter=i=>[...Array(7)].map((_,k)=>{const x=(k*173+i*91)%900+30,y=606+(k*37+i*13)%70;return '<path d="M'+x+' '+y+'l46 -8l10 20l-48 9Z" fill="#e4d6b4" opacity=".8"/><path d="M'+(x+9)+' '+(y+4)+'l30 -5M'+(x+12)+' '+(y+10)+'l30 -5" stroke="#8d7a55" stroke-width="2"/>'}).join('');
const base=i=>defs(i)+'<rect width="1000" height="700" fill="url(#nw'+i+')"/>'+[...Array(9)].map((_,k)=>'<rect x="'+(k*112-2)+'" width="3" height="420" fill="#3d2a20" opacity=".35"/>').join('')+'<rect y="410" width="1000" height="160" fill="#4a2f22"/><path d="M0 410H1000" stroke="#c08a55" stroke-width="7"/><rect y="560" width="1000" height="140" fill="#39313d"/><path d="M0 562H1000" stroke="#1e1720" stroke-width="10"/><path d="M0 610H1000M0 656H1000" stroke="#4a4150" stroke-width="3"/>'+litter(i);
const top_=(i,l)=>'<rect width="70" height="700" fill="url(#nc'+i+')"/><rect width="70" height="700" fill="url(#nc'+i+')" transform="translate(1000 0) scale(-1 1)"/><rect class="dim" width="1000" height="700" fill="#170c1a"/>'+l.map(c=>'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="url(#nl'+i+')" pointer-events="none"/>').join('');
const next=S=>[S.items.includes('knife')?'press':'knife','shutter','photos','board','press','exit'][S.step];
const hot=(o,label,body)=>'<g class="hot'+(E.S&&E.S.f.nud===o&&!E.S.done?' nud':'')+'" data-o="'+o+'" role="button" tabindex="0" aria-label="'+label+'">'+body+'</g>';
const clock=S=>{const t=[[11,50],[12,40],[1,50],[2,50],[4,10],[5,20]][S.step]||[5,20],a=t[1]*6*Math.PI/180,h=(t[0]*30+t[1]/2)*Math.PI/180;return '<g transform="translate(866 128)"><circle r="52" fill="#2c1a12"/><circle r="43" fill="#f4ead0"/>'+[...Array(12)].map((_,k)=>'<path d="M0 -38V-32" stroke="#22201a" stroke-width="4" transform="rotate('+k*30+')"/>').join('')+'<path d="M0 0L'+(19*Math.sin(h)).toFixed(1)+' '+(-19*Math.cos(h)).toFixed(1)+'" stroke="#22201a" stroke-width="7" stroke-linecap="round"/><path d="M0 0L'+(31*Math.sin(a)).toFixed(1)+' '+(-31*Math.cos(a)).toFixed(1)+'" stroke="#a53417" stroke-width="4" stroke-linecap="round"/></g>'};
const paperC=S=>S.f.coco?'#c9a071':'#f4ead0';
const wall0=S=>base(0)+hot('clock','時鐘',clock(S))
 +hot('weather','明天的氣象照片','<rect x="50" y="110" width="170" height="136" fill="#c08a55"/><rect x="62" y="122" width="146" height="112" fill="#9fc0d4"/>'+(S.f.rain||S.f.t_jiang?'<svg x="62" y="122" width="146" height="112"><image href="'+IMG.jiang+'" x="44" y="30" width="58" height="174"/><path d="M34 40A40 34 0 0 1 114 40Q74 26 34 40Z" fill="#d9472f"/><path d="M12 20l12 -8M122 16l12 8M20 66l10 -10M120 70l12 -6" stroke="#e6b422" stroke-width="7" stroke-linecap="round"/></svg>':'<path d="M62 234L108 170L140 206L170 176L208 234Z" fill="#7d99a8"/><path d="M80 140Q120 160 190 134" stroke="#dfeaf0" stroke-width="12" fill="none" opacity=".6"/>')+'<text x="135" y="276" font-size="22" font-weight="700" text-anchor="middle" fill="#f4ead0" '+KAI+'>明天的天氣</text>')
 +hot('press','印刷機','<ellipse cx="500" cy="604" rx="300" ry="16" fill="#0006"/><path d="M244 300H756V590H244Z" fill="#3f6362"/><path d="M244 300H300V590H244Z" fill="#5f8a88"/><rect x="226" y="276" width="548" height="34" rx="8" fill="#7ba3a0"/><rect x="330" y="196" width="340" height="86" rx="10" fill="#2f4c4c"/><g class="'+(S.step===0&&!S.f.in?'':'roll')+'"><circle cx="410" cy="240" r="32" fill="#c8a45a"/><circle cx="500" cy="240" r="32" fill="#c8a45a"/><circle cx="590" cy="240" r="32" fill="#c8a45a"/><path d="M410 214V266M500 214V266M590 214V266M384 240H436M474 240H526M564 240H616" stroke="#7a5b22" stroke-width="6"/></g><rect x="320" y="336" width="360" height="150" fill="#1d2f30"/><path d="M336 486L320 566H680L664 486Z" fill="'+paperC(S)+'"/><path d="M350 502H650M346 522H600M342 542H640" stroke="#8d7a55" stroke-width="5"/><text x="500" y="404" text-anchor="middle" font-size="40" font-weight="700" fill="#ffdf7a" '+KAI+'>'+(S.step>3?'頭版':'明日校刊')+'</text><text x="500" y="452" text-anchor="middle" font-size="24" fill="#c9f0e4" '+KAI+'>'+(S.step>3?'等一個標點':S.step?'等版面':S.items.includes('knife')?'還沒切開':'等一把刀')+'</text><rect x="694" y="344" width="34" height="34" rx="17" fill="#d9472f"/><rect x="694" y="396" width="34" height="34" rx="17" fill="#e6b422"/><path d="M768 330H812V420" fill="none" stroke="#8d9a98" stroke-width="14"/><circle cx="812" cy="330" r="17" fill="#d9472f"/>')
 +hot('ink','墨水桶','<ellipse cx="150" cy="622" rx="62" ry="10" fill="#0006"/><path d="M96 524H204L194 620H106Z" fill="#6d7f80"/><ellipse cx="150" cy="524" rx="54" ry="14" fill="#17191d"/><path d="M96 524Q150 460 204 524" fill="none" stroke="#c4d8d5" stroke-width="5"/>'+(S.f.ink?'<path d="M56 430q8 -30 14 0q4 -36 12 0q6 -34 13 2q8 -22 10 6q2 34 -24 36q-24 -2 -25 -44Z" fill="#17191d"/>':''))
 +(S.f.fur?'':hot('fur','地上的黑毛','<rect x="822" y="616" width="96" height="52" fill="#fff0"/><path d="M846 652Q850 626 860 648Q864 622 872 646Q882 626 884 650Q872 662 846 652Z" fill="#17191d"/>'))
 +top_(0,[[500,330,330]]);
const wall1=S=>base(1)
 +hot('photos','晾著的四張照片','<rect x="180" y="90" width="650" height="180" fill="#fff0"/><path d="M170 96Q500 132 830 96" fill="none" stroke="#2c1a12" stroke-width="5"/>'+['萱','謙','霖','樂'].map((k,i)=>'<g transform="translate('+(196+i*158)+' '+(108+[0,9,9,0][i])+') rotate('+[-3,2,-2,3][i]+')"><rect width="124" height="132" fill="#f4ead0"/><rect x="9" y="9" width="106" height="92" fill="'+['#cfe0ea','#f6d79a','#d8d3e8','#f2c8b0'][i]+'"/><svg x="9" y="9" width="106" height="92">'+(S.step>1?kid(k,14,4,.78,['calm','happy','ask','shy'][S.step>2?i:0]):'<rect width="106" height="92" fill="#6b5a66"/>')+'</svg><rect x="52" y="-10" width="20" height="22" rx="3" fill="#c08a55"/></g>').join(''))
 +'<ellipse cx="500" cy="636" rx="400" ry="16" fill="#0006"/><path d="M130 452H870L900 486H100Z" fill="#c08a55"/><rect x="100" y="486" width="800" height="22" fill="#8f5a34"/><path d="M130 508H170V632H130ZM830 508H870V632H830Z" fill="#6f4427"/>'
 +hot('board','版面格子板','<path d="M356 286H664L676 456H344Z" fill="#2f4c4c"/><path d="M370 300H650L660 442H360Z" fill="'+(S.step>3?paperC(S):'#e9f3f2')+'"/>'+(S.step>3?'<path d="M376 308H546V398H376Z" fill="#c9b88c"/><path d="M556 308H644V434H556Z" fill="#dcc99a"/><path d="M372 408H546V434H372Z" fill="#b9a878"/>':[1,2,3,4,5,6,7].map(k=>'<path d="M'+(370+k*35)+' 300L'+(360+k*37.5)+' 442" stroke="#7fa39f" stroke-width="2"/>').join('')+[1,2,3,4,5].map(k=>'<path d="M'+(370-k*1.7)+' '+(300+k*23.6)+'H'+(650+k*1.7)+'" stroke="#7fa39f" stroke-width="2"/>').join('')))
 +(S.items.includes('knife')||S.step?'':hot('knife','裁紙刀','<g transform="translate(28 4)"><rect x="196" y="420" width="124" height="56" fill="#fff0"/><path d="M200 462L272 442L282 454L206 474Z" fill="#dfe8e2"/><path d="M268 440L312 428L318 442L280 456Z" fill="#a53417"/></g>'))
 +(S.f.lens?'':hot('lens','放大鏡','<rect x="684" y="420" width="96" height="62" fill="#fff0"/><circle cx="716" cy="452" r="23" fill="#cfeef7" opacity=".85" stroke="#d9a441" stroke-width="7"/><path d="M733 468L766 480" stroke="#5b3a26" stroke-width="12" stroke-linecap="round"/>'))
 +hot('stapler','訂書機','<g transform="translate(-14 0)"><path d="M152 470H232L226 482H148Z" fill="#22292b"/><path d="M150 466L222 446Q236 446 234 458L160 474Z" fill="#3f77c9"/></g>')
 +(S.f.coca?'':hot('cocoa','半杯冷可可','<path d="M800 420H844L838 474H806Z" fill="#f4ead0"/><path d="M844 430Q866 432 862 448Q858 460 841 458" fill="none" stroke="#f4ead0" stroke-width="7"/><ellipse cx="822" cy="422" rx="21" ry="6" fill="#5b3216"/>'))
 +hot('lamp','檯燈','<path d="M90 452V330L150 270" fill="none" stroke="#22292b" stroke-width="10"/><path d="M128 238L196 274L166 318L98 282Z" fill="#d9a441"/><ellipse cx="92" cy="456" rx="38" ry="9" fill="#22292b"/>')
 +top_(1,[[180,360,260],[520,340,300]]);
const wall2=S=>{const op=S.f.shut;return base(2)
 +'<rect x="226" y="66" width="548" height="58" rx="6" fill="#a53417"/><text x="500" y="107" font-size="34" font-weight="700" text-anchor="middle" fill="#ffe89a" '+KAI+'>分類廣告　每字五元</text><rect x="236" y="134" width="528" height="312" fill="#2c1a12"/>'
 +hot('shutter',op?'廣告櫃臺':'櫃臺的鐵門',op?'<rect x="254" y="150" width="492" height="284" fill="#6b4a35"/><rect x="254" y="150" width="492" height="26" fill="#8d9a98"/><path d="M280 226H420V240H280ZM280 290H420V304H280Z" fill="#8f5a34"/>'+[0,1,2,3].map(k=>'<rect x="'+(290+k*30)+'" y="'+(194+k%2*4)+'" width="22" height="32" fill="'+['#c9583d','#3f7f8c','#e6b422','#6678c2'][k]+'"/><rect x="'+(290+k*30)+'" y="258" width="22" height="32" fill="'+['#5a8f7b','#f4ead0','#c9583d','#3f7f8c'][k]+'"/>').join('')+'<path d="M500 300H700L720 434H480Z" fill="#3f7f8c"/><rect x="528" y="246" width="144" height="58" rx="6" fill="#1d2f30"/><text x="600" y="287" text-anchor="middle" font-size="34" font-weight="700" fill="#7fe0a0" font-family="monospace">'+(S.step>1?'謝謝':'5 元')+'</text>'+[0,1,2,3,4,5,6,7,8].map(k=>'<rect x="'+(518+k%3*58)+'" y="'+(320+(k/3|0)*32)+'" width="44" height="22" rx="5" fill="#f4ead0"/>').join(''):'<rect x="254" y="150" width="492" height="284" fill="#8d9a98"/>'+[...Array(11)].map((_,k)=>'<path d="M254 '+(172+k*25)+'H746" stroke="#6d7f80" stroke-width="5"/>').join('')+'<rect x="420" y="250" width="160" height="92" rx="10" fill="#c8963c"/>'+[0,1,2,3].map(k=>'<rect x="'+(434+k*34)+'" y="268" width="28" height="56" rx="4" fill="#f3f0e4"/><text x="'+(448+k*34)+'" y="308" text-anchor="middle" font-size="30" font-weight="700" fill="#22201a" '+KAI+'>？</text>').join(''))
 +'<path d="M186 440H814L838 474H162Z" fill="#c08a55"/><rect x="162" y="474" width="676" height="132" fill="#7f4e2e"/><rect x="162" y="474" width="676" height="16" fill="#5f3a22"/>'
 +hot('phone','轉盤電話','<ellipse cx="96" cy="636" rx="70" ry="9" fill="#0006"/><rect x="36" y="430" width="120" height="202" fill="#fff0"/><path d="M40 500H152V518H40ZM56 518H70V632H56ZM122 518H136V632H122Z" fill="#6f4427"/><path d="M46 500Q50 448 96 448Q142 448 146 500Z" fill="#17191d"/><path d="M40 444Q96 410 152 444L146 462Q96 438 46 462Z" fill="#2c3338"/><circle cx="96" cy="478" r="18" fill="#f4ead0"/><circle cx="96" cy="478" r="7" fill="#17191d"/>')
 +hot('poster','尋人啟事','<g transform="rotate(3 900 240)"><rect x="826" y="130" width="140" height="206" fill="#f4ead0"/><text x="896" y="166" font-size="27" font-weight="700" text-anchor="middle" fill="#a53417" '+KAI+'>尋人啟事</text><rect x="844" y="178" width="104" height="96" fill="#9fc0d4"/>'+(S.f.t_kid?'<svg x="844" y="178" width="104" height="96"><image href="'+IMG.kid+'" x="14" y="6" width="76" height="246"/></svg>':'<path d="M862 274Q866 240 896 240Q928 240 930 274Z" fill="#17191d"/>')+'<path d="M848 292H944M848 308H926" stroke="#8d7a55" stroke-width="5"/></g>')
 +hot('trash','廢紙簍','<ellipse cx="902" cy="648" rx="58" ry="9" fill="#0006"/><path d="M850 548H954L942 646H862Z" fill="#8d6b4d"/><path d="M850 566H952M854 590H950M857 614H946" stroke="#5f452f" stroke-width="5"/><path d="M856 548l14 -26l22 10l20 -20l18 22l20 14Z" fill="#e4d6b4"/>')
 +top_(2,[[500,290,340]])};
const wall3=S=>base(3)
 +hot('oldnews','舊報紙牆','<rect x="30" y="80" width="316" height="326" fill="#3d2a20"/>'+[[46,96,136,140,'運動會'],[196,96,134,96,'校慶'],[196,204,134,186,'深夜驚魂'],[46,248,136,142,'大掃除']].map((n,k)=>'<rect x="'+n[0]+'" y="'+n[1]+'" width="'+n[2]+'" height="'+n[3]+'" fill="'+['#e4d6b4','#d9c79c','#efe3c4','#d3c194'][k]+'"/><text x="'+(n[0]+n[2]/2)+'" y="'+(n[1]+34)+'" text-anchor="middle" font-size="25" font-weight="700" fill="#22201a" '+KAI+'>'+n[4]+'</text>'+[0,1,2,3,4].filter(q=>62+q*16<n[3]-8).map(q=>'<path d="M'+(n[0]+12)+' '+(n[1]+56+q*16)+'H'+(n[0]+n[2]-12-q%2*20)+'" stroke="#9d8a63" stroke-width="4"/>').join('')).join('')+'<rect x="212" y="346" width="44" height="32" fill="#fff" stroke="#a53417" stroke-width="2"/>'+(S.f.t_rich?'<svg x="214" y="348" width="40" height="28"><image href="'+IMG.rich+'" x="2" y="0" width="36" height="94"/></svg>':'<circle cx="234" cy="362" r="4"/>'))
 +hot('tube','氣送管','<path d="M398 0V300" stroke="#8d9a98" stroke-width="44"/><path d="M386 0V300" stroke="#c4d8d5" stroke-width="7"/><rect x="368" y="110" width="60" height="16" fill="#c8963c"/><rect x="368" y="214" width="60" height="16" fill="#c8963c"/><path d="M362 296H434L444 372H352Z" fill="#c8963c"/><rect x="370" y="322" width="56" height="36" rx="5" fill="#2c1a12"/>'+(S.f.tube?'<rect x="378" y="334" width="40" height="24" fill="#f4ead0"/>':''))
 +hot('editor','總編輯室的門','<rect x="470" y="130" width="196" height="440" fill="#2c1a12"/><rect x="484" y="144" width="168" height="426" fill="#8f5a34"/><rect x="502" y="166" width="132" height="180" fill="'+(S.step>4?'#ffe9a0':'#d9b46a')+'"/><g opacity=".5"><path d="M540 346V268Q540 244 568 244Q596 244 596 268V346Z" fill="#3d2a20"/></g><text x="568" y="214" text-anchor="middle" font-size="28" font-weight="700" fill="#5b2f17" '+KAI+'>總編輯室</text><circle cx="634" cy="396" r="12" fill="#ffdf7a"/><rect x="506" y="372" width="96" height="150" fill="none" stroke="#6f4427" stroke-width="6"/>')
 +hot('exit','出口的門',S.done||S.f.open?'<rect x="736" y="120" width="216" height="450" fill="#2c1a12"/><rect x="750" y="134" width="188" height="436" fill="#ffeeb0"/><path d="M750 134L822 164V598L750 570Z" fill="#7f4e2e"/>':'<rect x="736" y="120" width="216" height="450" fill="#2c1a12"/><rect x="750" y="134" width="188" height="436" fill="#6f4427"/><path d="M750 134H770V570H750Z" fill="#8f5a34"/><rect x="784" y="166" width="126" height="86" fill="#f4ead0"/><text x="847" y="202" text-anchor="middle" font-size="24" font-weight="700" fill="#a53417" '+KAI+'>印好了</text><text x="847" y="234" text-anchor="middle" font-size="24" font-weight="700" fill="#a53417" '+KAI+'>才能走</text><rect x="784" y="290" width="126" height="230" fill="none" stroke="#4a2f22" stroke-width="7"/><circle cx="780" cy="400" r="13" fill="#d9a441"/>')
 +top_(3,[[568,260,230],[200,230,230]].concat(S.done||S.f.open?[[844,350,300]]:[]));

/* ========== 共用 ========== */
const paw=E.paws;
const quip=l=>E.talk(l);
let after=null;
const step=(n,note,lines,then)=>{const S=E.S;S.step=n;S.f.nud='';S.f.tube=0;S.f.idle=0;E.note(note[0],note[1]);E.snd('win');E.over('<div class="card"><p>'+note[0]+'</p><p class="big" style="font-size:clamp(30px,8vw,50px)">'+note[1]+'</p><button class="go" data-a="got">記進筆記本</button></div>');after=()=>{E.hideOver();E.close();E.redraw();E.talk(lines,then)}};
const log=t=>{const f=E.S.f;f.log=f.log||[];if(!f.log.includes(t))f.log.push(t);E.save()};
const many=n=>n>2?'　想不通的話，點上面的「氣送管」。':'';
const talkbox=t=>'<div class="ask"><b>大家討論</b>'+t+'</div>';
const np=(h,b,x)=>'<div class="np"><div class="mast"><span>明日校刊</span><small>'+(x||'明天出版')+'</small></div>'+(h?'<h3>'+h+'</h3>':'')+b+'</div>';

/* ---------- 一刀新聞 ---------- */
const NEWS=[
 {k:'lunch',w:'萱',time:'中午十二點',t:'小萱不吃午餐會生氣',ok:6,alt:4,ch:'午',ord:'我肚子一餓，脾氣就會變差。請提醒大家，中午別讓我餓肚子。',q:'生氣的是誰？',okT:'同學看到報紙，馬上把便當送過來。小萱笑了。',altT:'午餐生氣了！便當盒追著小萱跑：「你為什麼不吃我！」',pre:'便當盒會長出手來'},
 {k:'fish',w:'樂',time:'晚上八點',t:'阿樂想養金魚缸太小了',ok:6,alt:7,ch:'缸',ord:'我想養的，是會游泳的那一種。可是家裡的缸，連一隻都轉不了身。',q:'阿樂想養的東西，會不會游泳？',okT:'大家看完都懂了：要先換一個大一點的缸。',altT:'阿樂養了一個金魚缸。牽出去散步，還嫌它長得太小。',pre:'會有人牽著缸去散步'},
 {k:'ice',w:'謙',time:'早上七點',t:'冰箱裡沒有牛奶油還有一點',ok:7,alt:6,ch:'奶',ord:'我家的牛奶喝完了。我想用剩下的油，煎一顆荷包蛋。',q:'冰箱裡少了什麼？剩下什麼？',okT:'謙謙用剩下的油，煎了一顆漂亮的荷包蛋。',altT:'冰箱裡沒有牛了，因為牠剛剛提著行李走出來。奶油倒是還有一點。',pre:'會有一隻牛提著行李離開'},
 {k:'rain',w:'霖',time:'下午四點',t:'明天會下雨傘不用帶',ok:5,alt:6,ch:'傘',ord:'我想在雨裡散步，淋溼也沒關係。拜託不要叫我撐傘。',q:'天上會掉下什麼？',okT:'雨下得剛剛好。霖霖踩著水，一路跳回家。',altT:'天空下起了雨傘！幾百把一起掉下來，當然不用自己帶。',pre:'天空會掉下很硬的東西'}];
const cutT=(n,p)=>{const c=[...n.t];return c.slice(0,p).join('')+'，'+c.slice(p).join('')+'。'};
const BLADE='<svg viewBox="0 0 40 110"><path d="M20 0V70" stroke="#ee6a4d" stroke-width="4" stroke-dasharray="7 5"/><path d="M20 58L32 74V102Q20 114 8 102V74Z" fill="#d9472f"/><path d="M12 84H28M12 94H28" stroke="#fff" stroke-width="3"/></svg>';
const pNews=()=>{const S=E.S,P=S.p.news=S.p.news||{pos:[1,1,1,1],ok:[0,0,0,0],bad:[0,0,0,0],c:0,v:''};let run=0;
 const pz={aid:{
   jiang(){const n=NEWS[P.c];return P.ok[P.c]?0:'注意「'+n.ch+'」這個字。它要跟前面，還是跟後面？'},
   kid(){const n=NEWS[P.c];return P.ok[P.c]?0:'我先偷看了明天。有一刀切下去，'+n.pre+'，那不是'+names[n.w]+'要的。'},
   rich(){const n=NEWS[P.c],p=P.pos[P.c];return P.ok[P.c]||p===n.ok?0:p<n.ok?'刀子再往後面移一點。':'刀子再往前面移一點。'}},
  draw(){const i=P.c,n=NEWS[i],c=[...n.t],ok=P.ok[i],hint=P.bad[i]>3&&!ok;
   const show=run?'<div class="show run"><span>印刷中……</span></div>':P.v?SHOW[P.v==='jam'?'jam':n.k+'_'+P.v]():'<div class="ordr"><span>'+face[n.w]+'</span><p><b>'+names[n.w]+'的委託單</b>'+n.ord+'</p></div>';
   return ['<div class="chips">'+NEWS.map((m,k)=>'<button class="'+(k===i?'cur':'')+(P.ok[k]?' fin':'')+'" data-a="n:'+k+'">'+m.time+(P.ok[k]?'　印好了':'')+'</button>').join('')+'</div>'+show
    +(ok?'<div class="cut fin">'+c.map((x,k)=>'<span>'+x+(k===n.ok-1?'<em>，</em>':k===c.length-1?'<em>。</em>':'')+'</span>').join('')+'</div>'
     :'<div class="cut" id="cut" role="slider" tabindex="0" aria-label="裁紙刀的位置" aria-valuemin="1" aria-valuemax="'+(c.length-1)+'">'+c.map(x=>'<span>'+x+'</span>').join('')+'<div class="blade" id="bld">'+BLADE+'</div>'+(hint?[n.ok,n.alt].map(p=>'<u style="left:'+p/c.length*100+'%"></u>').join(''):'')+'</div>'),
    ok?(P.ok.every(v=>v)?'<button class="go" data-a="all">四則都印好了，收進夾子</button>':'<button class="go" data-a="nx">下一則新聞</button>')
     :P.v&&!run?'<button class="go" data-a="back">拉下拉桿，倒帶重來</button>'
     :talkbox(n.q+'先一起唸出來，再決定切在哪裡。')+'<p class="tip rd" id="rd"></p><button class="go" data-a="print">切下去，印印看</button>'+(hint?'<p class="tip" style="text-align:center;margin:0">黃色記號：只有這兩個地方唸得通。</p>':'')]},
  ready(){const el=$('cut');if(!el)return;const i=P.c,n=NEWS[i],L=[...n.t].length,sp=[...el.querySelectorAll('span')];let on=0;
   const upd=()=>{const p=P.pos[i];sp.forEach((s,k)=>s.classList.toggle('rt',k>=p));$('bld').style.left=p/L*100+'%';el.setAttribute('aria-valuenow',p);const c=[...n.t],r=$('rd');if(r)r.innerHTML='<span>'+c.slice(0,p).join('')+'</span><i>｜</i><span>'+c.slice(p).join('')+'</span>'};
   const set=p=>{p=Math.max(1,Math.min(L-1,p));if(p!==P.pos[i]){P.pos[i]=p;E.snd('tick');if(P.v){P.v='';E.draw();return}upd()}};
   const at=e=>{const r=el.getBoundingClientRect();set(Math.round((e.clientX-r.left)/r.width*L))};
   el.onpointerdown=e=>{on=1;try{el.setPointerCapture(e.pointerId)}catch(x){}at(e)};el.onpointermove=e=>{if(on)at(e)};el.onpointerup=el.onpointercancel=()=>on=0;
   el.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();set(P.pos[i]+d)}};upd()},
  act:{n(i){P.c=+i;P.v=P.ok[i]?'ok':'';E.snd('page');E.draw()},nx(){pz.act.n(P.ok.findIndex(v=>!v))},back(){P.v='';E.snd('rewind');E.draw('回到切之前。')},
   print(){const i=P.c,n=NEWS[i],p=P.pos[i],c=[...n.t],k=p===n.ok?'ok':p===n.alt?'alt':'jam';E.snd('cut');run=1;E.draw();E.later(()=>E.snd('press'),150);
    E.later(()=>{run=0;P.v=k;if(n.k==='rain'&&k!=='jam')S.f.rain=1;
     if(k==='ok'){P.ok[i]=1;E.snd('win');E.draw(n.okT);return}
     P.bad[i]++;
     if(k==='alt'){log(cutT(n,p));E.snd(n.k==='ice'?'moo':'boom');E.draw(n.altT+many(P.bad[i]));return}
     E.snd('no');const soft={lunch:2,fish:2,ice:3,rain:2}[n.k]===p;
     E.draw((soft?'切在這裡，後面那一長串還是有兩種意思，機器不知道要印哪一種。':'卡紙了！唸唸看：「'+c.slice(0,p).join('')+'」「'+c.slice(p).join('')+'」，哪一邊怪怪的？')+many(P.bad[i]))},1050)},
   all(){step(1,['明天的四則新聞','四刀都切好了'],[['乙','你們看，切的地方不一樣，明天就完全不一樣。'],['丙','所以那隻牛……現在還在冰箱裡嗎？'],['','「喀啦！」廣告櫃臺那邊傳來聲音，鐵門上亮起一個密碼鎖。'],['甲','走，過去看看！']])}}};return pz};

/* ---------- 櫃臺密碼 ---------- */
const pLock=()=>{const P=E.S.p.lock=E.S.p.lock||{d:[0,0,0,0],n:0};
 return {dial:P.d,aid:{jiang(){const j=P.d.findIndex((v,k)=>v!==+'7656'[k]);if(j<0)return 0;P.d[j]=+'7656'[j];E.draw();return '第 '+(j+1)+' 個數字，我幫你轉好了。'},kid:()=>'明天最早發生的，是早上七點的冰箱。',rich(){const n=P.d.filter((v,k)=>v===+'7656'[k]).length;return n===4?0:'四個數字，現在有 '+n+' 個對了。'}},
  draw:()=>['<p class="lead">鐵門上貼著一張紙：<br>「把明天從早排到晚。數一數，每一刀前面有幾個字？」</p><div class="clips">'+NEWS.map(n=>{const c=[...n.t];return '<div><small>'+n.time+'</small><b>'+c.slice(0,n.ok).join('')+'<em>，</em></b><span>'+c.slice(n.ok).join('')+'</span>'+(P.n>1?'<i>'+n.ok+' 個字</i>':'')+'</div>'}).join('')+'</div>','<p class="tip" style="text-align:center;margin:0">最早的放第一格。手指上下撥動。</p>'+E.wheels(P.d)+'<button class="go" data-a="turn">打開鐵門</button>'],
  act:{turn(){if(P.d.join('')==='7656'){E.S.f.shut=1;E.snd('door');E.note('廣告櫃臺的密碼','7656');E.close();E.redraw();E.talk([['','鐵門「嘩」一聲往上捲。櫃臺上放著一張好長好長的委託單。'],['霖','（紙上寫著）我的水壺不見了。我只有 90 元，請幫我登廣告。'],['甲','一個字五元……這張也太長了吧！']],()=>E.open(pAd(),'news'))}
   else{P.n++;E.shake('wheels',P.n>1?'字數幫你們標好了。只剩下順序：早上、中午、下午、晚上。':'門沒有動。先數逗號前面有幾個字，再照時間排。');if(P.n===2)E.later(()=>E.draw('字數幫你們標好了。只剩下順序：早上、中午、下午、晚上。'),500)}}}}};

/* ---------- 小氣廣告：0～8 遺失的事，9～14 拜託的事，15～18 客氣話 ---------- */
const AD=['我的','紅色','水壺','昨天','下午','在操場','不小心','遺失','了','如果','有人','拾獲','拜託','請還給','霖霖','真的','非常','謝謝','大家'];
const pAd=()=>{const S=E.S,P=S.p.ad=S.p.ad||{off:AD.map(()=>0),v:'',n:0};
 const has=w=>!P.off[AD.indexOf(w)],cnt=()=>AD.reduce((a,w,i)=>a+(P.off[i]?0:w.length),0);
 const text=()=>[[0,9],[9,15],[15,19]].map(r=>AD.slice(...r).filter((w,i)=>!P.off[r[0]+i]).join('')).filter(x=>x).join('，')+'。';
 const NEED=['水壺','紅色','請還給','霖霖','遺失','在操場','昨天'];
 const judge=()=>{
  if(!has('水壺'))return ['b_what','紅色的什麼？大家把蘋果、滅火器和螃蟹都送來了。'];
  if(!has('紅色'))return ['b_red','什麼樣子的水壺？櫃臺收到了三十三個。'];
  if(!has('霖霖')||!has('請還給'))return ['b_who',has('霖霖')?'霖霖怎麼了？看的人不知道要做什麼，開心地把水壺帶回家了。':'要還給誰？撿到的人開心地帶回家了。'];
  if(!has('遺失'))return ['b_sell','水壺怎麼了？大家以為要賣，一直來問價錢。'];
  if(!has('在操場'))return ['b_where','在哪裡不見的？大家從廁所開始找。'];
  if(!has('昨天'))return ['b_when',has('下午')?'哪一天的下午？恐龍說，也許是牠那個時候。':'什麼時候的事？恐龍說，也許是牠那個時候。'];
  if(!has('拾獲')&&(has('有人')||has('如果')))return ['b_got','「'+text()+'」唸唸看，中間是不是少了一個動作？'];
  if(!has('謝謝')&&(has('真的')||has('非常')||has('大家')))return ['b_got','「'+text()+'」最後幾個字，唸起來像話沒說完。'];
  return null};
 const pz={aid:{jiang(){const x=['真的','非常','大家','謝謝','不小心','拜託','如果','有人','我的','了','下午'].filter(has).slice(0,3);if(!x.length)return 0;x.forEach(w=>P.off[AD.indexOf(w)]=1);P.v='';E.draw();return '「'+x.join('」「')+'」拿掉，意思也不會變。'},kid(){const m=NEED.filter(w=>!has(w));return m.length?'明天會有人問：「'+m[0]+'」跑到哪裡去了？':0},rich(){const m=NEED.filter(w=>!has(w));if(!m.length)return 0;m.forEach(w=>P.off[AD.indexOf(w)]=0);P.v='';E.draw();return '「'+m.join('」「')+'」不能撕，我貼回去了。'}},
  draw(){const n=cnt();return [(P.v?SHOW[P.v]():'<div class="ordr"><span>'+face.霖+'</span><p><b>霖霖的委託單</b>我只有 90 元。請幫我把字變少，可是要讓撿到的人看得懂。</p></div>')
    +'<div class="ad">'+AD.map((w,i)=>'<button class="'+(P.off[i]?'off':'')+'" data-a="w:'+i+'" aria-pressed="'+!!P.off[i]+'">'+w+'</button>').join('')+'</div>',
    '<div class="reg"><span>'+n+' 個字 × 5 元</span><b class="'+(n*5>90?'':'good')+'">'+n*5+' 元</b><small>霖霖有 90 元</small></div>'+(P.v==='b_ok'?'':P.v?'<button class="go" data-a="back">拉下拉桿，倒帶重來</button>':talkbox('如果你是撿到水壺的人，一定要知道哪些事？')+'<p class="tip" style="margin:0;text-align:center">點一下撕掉，再點一下貼回去。</p><button class="go" data-a="pub">刊登廣告</button>')]},
  act:{w(i){P.off[i]=P.off[i]?0:1;P.v='';E.snd(P.off[i]?'cut':'drop');E.draw()},back(){P.v='';E.snd('rewind');E.draw('回到刊登之前。')},
   pub(){const n=cnt()*5;if(n>90){P.n++;E.shake('msg');E.msg('還差 '+(n-90)+' 元。霖霖翻遍口袋，只找到一顆鈕扣。'+(P.n>2?'　客氣話和重複的話，可以先撕掉。':''));return}
    const j=judge();E.snd('press');if(j){P.n++;P.v=j[0];log('廣告：'+text());E.draw(j[1]+many(P.n));return}
    P.v='b_ok';E.snd('ding');E.draw('登出來了：「'+text()+'」'+(n<90?'還剩 '+(90-n)+' 元！':'')+'水壺回到霖霖手上。');
    E.later(()=>step(2,['霖霖的廣告',cnt()+' 個字，'+n+' 元'],[['霖','（紙上寫著）謝謝你們！抽屜裡的東西，送給你們。'],['','收銀機「叮」一聲彈開，裡面有四顆小小的鉛字。']],()=>E.got('types',()=>E.talk([['乙','句號、問號、驚嘆號、刪節號……原來標點都在這裡！'],['丁','排版桌上面，好像晾著四張照片。']]))),2600)}}};return pz};

/* ---------- 標點換臉 ---------- */
const MK=['。','！','？','……'],FC={'。':'calm','！':'happy','？':'ask','……':'shy'};
const SHOT=[
 {w:'萱',a:'。',bg:'#cfe0ea',cap:'小萱是值日生，正在登記簿上寫紀錄。',no:{'！':'小萱在登記簿上大喊，紙都破了。','？':'小萱問登記簿，登記簿沒有回答。','……':'小萱寫到一半，睡著了。'}},
 {w:'謙',a:'！',bg:'#f6d79a',cap:'謙謙看到主任提著一大袋點心，跳了起來。',no:{'。':'謙謙面無表情，好像在唸公車站名。','？':'點心都到眼前了，謙謙還在懷疑。','……':'謙謙的聲音越來越小，點心被別人領走了。'}},
 {w:'霖',a:'？',bg:'#d8d3e8',cap:'霖霖聽到腳步聲，轉頭問旁邊的人。',no:{'。':'沒有人發現霖霖在問問題，所以沒有人回答。','！':'霖霖一喊，隔壁教室全部站了起來。','……':'旁邊的人等了三分鐘，還是不知道霖霖想問什麼。'}},
 {w:'樂',a:'……',bg:'#f2c8b0',cap:'阿樂正在偷吃餅乾，剛開口就發現主任就在後面，話嚇得卡在嘴邊說不下去。',no:{'。':'阿樂太冷靜了，可是嘴角都是餅乾屑。','！':'阿樂一喊，餅乾全部噴了出來。','？':'阿樂問得很大聲。後面的主任說：「對，我來了。」'}}];
const pPhoto=()=>{const P=E.S.p.shot=E.S.p.shot||{v:['','','',''],ok:[0,0,0,0],n:0};
 const pz={aid:{jiang(){const i=P.ok.findIndex(v=>!v);if(i<0)return 0;pz.drop(SHOT[i].a,i);return 1},kid:()=>'先看照片裡的人在做什麼：寫、跳、問，還是話說到一半卡住了？',rich:()=>0},
  draw:()=>['<p class="lead">四張照片，說的都是同一句話。標點不一樣，表情和聲音就不一樣。</p><div class="shots">'+SHOT.map((s,i)=>'<div class="pho '+(P.ok[i]?'fin':'')+'" id="ph'+i+'" '+(P.ok[i]?'':'data-drop="'+i+'"')+'><svg viewBox="0 0 160 112"><rect width="160" height="112" fill="'+s.bg+'"/>'+kid(s.w,34,4,.9,FC[P.v[i]]||'calm')+(i===3?'<circle cx="112" cy="86" r="11" fill="#d99a55" stroke="#8f5a34" stroke-width="2"/><circle cx="109" cy="83" r="1.8" fill="#5a2f17"/><circle cx="115" cy="88" r="1.8" fill="#5a2f17"/><circle cx="96" cy="70" r="2" fill="#d99a55"/><circle cx="100" cy="75" r="1.6" fill="#d99a55"/>':'')+(P.v[i]?'':'<rect width="160" height="112" fill="#3d2a3a" opacity=".45"/>')+'</svg><p>'+s.cap+'</p><strong>「姜主任來了<em>'+(P.v[i]||'□')+'</em>」</strong></div>').join('')+'</div>',talkbox('四個人輪流，用照片裡的語氣唸唸看。')+'<p class="tip" style="margin:0;text-align:center">點一下標點，再點照片（或直接拖過去）。</p><div class="pool mk">'+MK.filter(m=>!SHOT.some((s,i)=>P.ok[i]&&s.a===m)).map(m=>'<button class="tile" data-drag="'+m+'">'+m+'</button>').join('')+'</div>'],
  drop(v,i){i=+i;const s=SHOT[i];if(P.ok[i]||!MK.includes(v))return;P.v[i]=v;E.speak(v==='……'?'姜，主任，來了……':'姜主任來了'+v,FC[v]);
   if(v===s.a){P.ok[i]=1;P.n=0;E.snd('ok');E.draw('就是這個表情！');if(P.ok.every(x=>x))E.later(()=>step(3,['四張照片的標點','。　！　？　……'],[['','照片裡的四個人，一起從相框裡遞出稿子。'],['謙','（紙上寫著）報紙快印了，麻煩幫我們排進去。']],()=>E.got('drafts',()=>E.talk([['甲','四篇稿子，一張報紙……塞得下嗎？'],['乙','桌上有一塊格子板，算一算就知道。']]))),1300)}
   else{P.n++;E.snd('no');E.draw(s.no[v]+(P.n>3?'　想想看：這個人正在做什麼？':''))}}};return pz};

/* ---------- 塞滿版面 ---------- */
const MAP=['AAAAABBB','AAAAABBB','AAAAAABB','AAAAAABB','CAADDDBB','CCCCCDDD'];
const ART=[['A','頭版','整個版面的 1/2',24,'#e07a5f'],['B','廣告','整個版面的 1/4',12,'#3f9c98'],['C','天氣','整個版面的 1/8',6,'#e6b422'],['D','笑話','剩下的全部',6,'#7d8bd0']];
const norm=c=>{const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-x,p[1]-y])};
const CELL=ART.map(a=>{const c=[];MAP.forEach((r,y)=>[...r].forEach((v,x)=>{if(v===a[0])c.push([x,y])}));return c});
const shape=(i,r)=>{let c=norm(CELL[i]);for(let k=0;k<r%4;k++)c=norm(c.map(p=>[-p[1],p[0]]));return c};
const pBoard=()=>{const P=E.S.p.lay=E.S.p.lay||{num:[0,0,0,0],c:0,at:[0,0,0,0],r:[0,2,0,1],miss:0,lock:0};const U=44,X=24,Y=8,TY=296;
 const all=()=>P.num.every((v,i)=>v===ART[i][3]);
 const fits=(i,cx,cy,r)=>{const used=new Set();P.at.forEach((a,k)=>{if(a&&k!==i)shape(k,P.r[k]).forEach(p=>used.add((p[0]+a[0])+','+(p[1]+a[1])))});return shape(i,r).every(p=>{const x=p[0]+cx,y=p[1]+cy;return x>=0&&y>=0&&x<8&&y<6&&!used.has(x+','+y)})};
 /* 還沒放的稿子，縮小放進自己的位子，怎麼轉都不會疊在一起 */
 const SL=[[20,134],[162,76],[246,68],[322,70]],tray=i=>{const c=shape(i,P.r[i]),w=(Math.max(...c.map(p=>p[0]))+1)*U,h=(Math.max(...c.map(p=>p[1]))+1)*U,k=Math.min(SL[i][1]/w,120/h,.52);return [SL[i][0]+(SL[i][1]-w*k)/2,TY+(124-h*k)/2,k]};
 const tf=i=>{if(P.at[i])return 'translate('+(X+P.at[i][0]*U)+' '+(Y+P.at[i][1]*U)+')';const q=tray(i);return 'translate('+q[0]+' '+q[1]+') scale('+q[2]+')'};
 const piece=i=>{const c=shape(i,P.r[i]),has=(x,y)=>c.some(p=>p[0]===x&&p[1]===y),m=c.slice().sort((a,b)=>{const f=p=>c.reduce((s,q)=>s+Math.hypot(p[0]-q[0],p[1]-q[1]),0);return f(a)-f(b)})[0];return '<g class="pc2" data-p="'+i+'" transform="'+tf(i)+'">'+c.map(p=>'<rect x="'+(p[0]*U+.5)+'" y="'+(p[1]*U+.5)+'" width="'+(U-1+(has(p[0]+1,p[1])?1.5:0))+'" height="'+(U-1+(has(p[0],p[1]+1)?1.5:0))+'" fill="'+ART[i][4]+'"/>').join('')+'<text x="'+(m[0]*U+U/2)+'" y="'+(m[1]*U+30)+'" text-anchor="middle" font-size="'+(P.at[i]?24:30)+'" font-weight="700" fill="#fff" '+KAI+'>'+ART[i][1]+'</text></g>'};
 const win=()=>E.later(()=>step(4,['版面排好了','四十八格，一格不剩'],[['','機器「轟」地動了起來。頭版的位置，慢慢浮出一行字。'],['丁','那、那行字不是我們寫的……'],['甲','去印刷機那邊看！']]),1300);
 const pz={aid:{jiang(){if(!all()){const i=P.num.findIndex((v,k)=>v!==ART[k][3]);P.num[i]=ART[i][3];P.c=Math.max(0,P.num.findIndex(v=>!v));E.draw();return '「'+ART[i][1]+'」是 '+ART[i][3]+' 格，我幫你填好了。'}if(P.lock)return 0;pz.act.help();return '頭版最大，先放好它。'},kid:()=>all()?'廣告又高又瘦，站在右邊剛剛好。':'整個版面是 8 × 6 ＝ 48 格。',rich(){return all()?0:'分成 8 份拿 1 份，就是 48 ÷ 8。'}},
  draw(){if(!all())return ['<p class="lead">版面橫的 8 格、直的 6 格，一共 48 格。先算出每篇稿子要幾格。</p>'+ART.map((a,i)=>'<div class="row '+(P.c===i?'cur':'')+'" id="r'+i+'" data-a="row:'+i+'"><span class="dot2" style="background:'+a[4]+'"></span><div class="q" style="flex:1 1 90px">'+a[1]+'</div><span>'+a[2].replace('整個','')+'</span><button class="s '+(P.num[i]?'ok':'')+'" data-drop="'+i+'" data-a="row:'+i+'">'+(P.num[i]||'')+'</button><span>格</span></div>').join(''),talkbox('把 48 格切成 2 份、4 份、8 份，每一份是幾格？')+'<div class="pool">'+[4,6,8,12,16,24].map(v=>'<button class="tile num" data-drag="'+v+'">'+v+'</button>').join('')+'</div>'];
   return ['<svg class="lay" id="lay" viewBox="0 0 400 440"><rect x="'+(X-6)+'" y="'+(Y-6)+'" width="'+(8*U+12)+'" height="'+(6*U+12)+'" fill="#2c1a12"/><rect x="'+X+'" y="'+Y+'" width="'+8*U+'" height="'+6*U+'" fill="#f4ead0"/>'+[1,2,3,4,5,6,7].map(k=>'<path d="M'+(X+k*U)+' '+Y+'V'+(Y+6*U)+'" stroke="#c9b88c" stroke-width="1.500"/>').join('')+[1,2,3,4,5].map(k=>'<path d="M'+X+' '+(Y+k*U)+'H'+(X+8*U)+'" stroke="#c9b88c" stroke-width="1.500"/>').join('')+[0,1,2,3].map(piece).join('')+'</svg>','<p class="lead">把四篇稿子塞進版面，一格都不能剩。</p><p class="tip" style="margin:0">拖過去放好。點一下稿子，就會轉一個方向。</p>'+talkbox('最大的先放，還是最小的先放？為什麼？')+(P.miss>3&&!P.lock?'<button data-a="help">請頭版自己走過去</button>':'')+'<button data-a="clear">全部拿下來</button>']},
  tap(v){pz.drop(v,P.c)},
  drop(v,i){if(all())return;i=+i;v=+v;P.c=i;if(v===ART[i][3]){P.num[i]=v;E.snd('ok');const k=P.num.findIndex(z=>!z);if(k>=0)P.c=k;E.draw(k<0?'算好了！換排版面。':'對了，'+ART[i][1]+'是 '+v+' 格。')}else{P.miss++;E.shake('r'+i,i===3?'48 減掉頭版、廣告、天氣，還剩幾格？':'48 格要平分成 '+[2,4,8][i]+' 份，每一份是幾格？')}},
  ready(){const v=$('lay');if(!v)return;P.miss=P.miss0?P.miss:0;P.miss0=1;let d=null;const pt=e=>{const r=v.getBoundingClientRect(),s=Math.min(r.width/400,r.height/440);return [(e.clientX-r.left-(r.width-400*s)/2)/s,(e.clientY-r.top-(r.height-440*s)/2)/s]};
   v.onpointerdown=e=>{const g=e.target.closest('[data-p]');if(!g||d)return;const i=+g.dataset.p;if(P.lock&&i===0)return E.msg('頭版：「我站好了，不要推我。」');const [x,y]=pt(e),a=P.at[i],q=a?[X+a[0]*U,Y+a[1]*U,1]:tray(i),k=q[2],ox=q[0],oy=q[1];d={i,g,x,y,dx:(x-ox)/k,dy:(y-oy)/k,m:0,id:e.pointerId};v.append(g);try{v.setPointerCapture(e.pointerId)}catch(z){}};
   v.onpointermove=e=>{if(!d||e.pointerId!==d.id)return;const [x,y]=pt(e);if(!d.m&&Math.hypot(x-d.x,y-d.y)<7)return;d.m=1;d.px=x-d.dx;d.py=y-d.dy;d.g.setAttribute('transform','translate('+d.px+' '+d.py+')')};
   v.onpointerup=e=>{if(!d||e.pointerId!==d.id)return;const i=d.i,o=d;d=null;let t='';
    if(!o.m){const r=(P.r[i]+1)%4,a=P.at[i];P.r[i]=r;E.snd('tick');if(a&&!fits(i,a[0],a[1],r))P.at[i]=0}
    else{const cx=Math.round((o.px-X)/U),cy=Math.round((o.py-Y)/U);if(fits(i,cx,cy,P.r[i])){P.at[i]=[cx,cy];E.snd('drop')}else{if(o.py<Y+5*U){P.miss++;t=ART[i][1]+'：「'+['擠一下啦！','我的手還在外面！','踩到別人了！','換個方向試試看！'][P.miss%4]+'」';E.snd('no')}P.at[i]=0}}
    if(P.at.every(z=>z)){E.draw('塞滿了！');E.snd('win');win()}else E.draw(t)};v.onpointercancel=e=>{if(d&&e.pointerId===d.id){d=null;E.draw()}}},
  act:{row(i){P.c=+i;E.draw()},clear(){P.at=P.at.map((a,i)=>P.lock&&i===0?a:0);E.draw()},help(){P.at=[[0,0],0,0,0];P.r[0]=0;P.lock=1;E.snd('drop');E.draw('頭版：「借過借過，我最大，我先站。」')}}};return pz};

/* ---------- 頭版：最後一刀 ---------- */
const HEAD=[...'留下來陪我不可以走'];
const pFront=()=>{const S=E.S,P=S.p.front=S.p.front||{m:{},n:0,v:''};
 const str=()=>HEAD.map((c,i)=>c+(P.m[i+1]||'')).join('');
 const pz={aid:{jiang:()=>'「可以走」這三個字，不要拆開。',kid:()=>'「陪我」後面如果直接切斷，我明天就會在報紙上看到你們四個人。',rich:()=>'還記得第一張紙條嗎？「改得完不？」就是「改得完嗎？」'},
  draw:()=>['<p class="lead">頭版只有九個字，沒有標點。印什麼，就會發生什麼。</p>'+np('','<div class="hd" id="hd">'+HEAD.map((c,i)=>'<span>'+c+'</span><button class="'+(P.m[i+1]?'f':'')+'" data-drop="'+(i+1)+'" data-a="rm:'+(i+1)+'" aria-label="第 '+(i+1)+' 個字後面">'+(P.m[i+1]||'')+'</button>').join('')+'</div>'),
    talkbox('這句話，你們可以唸出幾種意思？')+'<div class="pool mk">'+['，','？','！','。'].map(m=>'<button class="tile" data-drag="'+m+'">'+m+'</button>').join('')+'</div><p class="tip" style="margin:0;text-align:center">拖到兩個字中間。點一下放好的標點，就能拿掉。</p><button class="go" data-a="print">印頭版</button>'],
  drop(v,k){P.m[k]=v;E.draw()},
  act:{rm(k){if(P.m[k]){delete P.m[k];E.snd('tap');E.draw()}},
   print(){const m=P.m,ks=Object.keys(m).map(Number),bad=ks.find(k=>[1,2,4,7,8].includes(k));
    if(!ks.some(k=>k<9)){E.shake('hd','機器一口氣唸完，差點沒氣。中間要有地方停下來。');return}
    if(bad){P.n++;E.shake('hd','卡紙了！「'+str()+'」，這樣唸得順嗎？'+many(P.n));return}
    if(!m[9]){E.shake('hd','最後一個字的後面，還少一個標點。');return}
    if((m[6]==='？'&&!m[5])||(m[5]==='？'&&m[6]&&m[6]!=='？')){E.S.f.head=str();E.snd('press');E.later(ending,900);return}
    P.n++;
    if(m[6]&&!m[5]){E.shake('hd','快對了！「留下來陪我不」是在命令人，還是在問人？');return}
    if(m[6]&&m[5]){E.shake('hd','快對了！再想想「留下來陪我」和「不」後面要放哪個標點？');return}
    if(!m[5]){E.shake('hd','後面那一長串，還是看不出來可不可以走。');return}
    log('頭版：'+str());trap(P.n)}}};return pz};
const trap=n=>{const f=E.fx(np('留下來陪我，不可以走','<p>本報今天起多了四位記者：哲哲、晴晴、安安、鈴鈴。<br>四個人永遠不會下班。</p>')+'<p id="fg">門縫一條一條，全部不見了……</p>');f.className='trap';E.snd('boom');setTimeout(()=>{if(f.hidden)return;E.snd('rewind');$('fg').innerHTML='「等一下！倒帶！倒帶！」<br>（鈴鈴用全身的力氣拉下拉桿）';f.onclick=()=>{f.onclick=null;f.className='';E.fx('');E.draw(n>1?'門要能打開才行。哪三個字一定要連在一起？':'好險。這句話，還有沒有別的唸法？')}},2300)};

/* ========== 三位師長 ========== */
const T={jiang:['姜主任','明天的雨傘，品質很好。'],kid:['KID 老師','登我的尋人啟事？我又沒有不見！'],rich:['RICH 老師','我的廣告費，也是一個字五元。']};
const SAY={
 jiang:[['甲','姜主任！快救我們出去！'],['姜','我人在明天，現在過不去啊！'],['乙','那明天的天氣怎麼樣？'],['姜','那要看你們今天怎麼切。這張採訪證拿去用。'],['','一張採訪證從相框裡掉出來。']],
 kid:[['丙','KID 老師，有人登報在找您耶。'],['凱','找我？我沒有不見，我只是在明天。'],['丁','明天……有比較不可怕嗎？'],['凱','有，明天有早餐。這張給你們。']],
 rich:[['甲','RICH 老師，您的廣告怎麼這麼小？'],['師','一個字五元，我只買了七個字。'],['乙','上面寫著……「看得到的都很棒」。'],['師','明天見！寫錯沒關係，我會幫你們圈出來。']]};
const tch=S=>['kid','jiang','rich'].filter(k=>S.f['t_'+k]).length;
let bye=null;
const meet=(k,f)=>{const S=E.S,nw=!S.f['t_'+k];S.f['t_'+k]=1;E.save();E.snd('win');E.over('<div class="card"><div class="who"><img src="'+IMG[k]+'" alt="'+T[k][0]+'"></div><h2>找到'+(k==='jiang'?'':' ')+T[k][0]+'了！</h2><p>「'+T[k][1]+'」</p><button class="go" data-a="bye">揮揮手</button></div>');
 bye=()=>{if(f)f();E.redraw();if(nw)E.talk(SAY[k],()=>E.got('c_'+k))}};

/* ========== 電話 ========== */
const CALL={'7656':[['','「喂？」電話裡是哲哲自己的聲音。'],['甲','你、你是誰？'],['','「我是明天的你。你昨天也打來過。」（喀）']],'8629':[['','電話通了。遠遠傳來粉筆寫字的聲音，還有四隻青蛙在開會。'],['乙','是國文教室……不對，青蛙不是只有三隻嗎？']],'0000':[['','「您撥的電話是空的，請吃飽再撥。」'],['丙','它懂我。']]};
const pPhone=()=>{let d='';const pz={draw:()=>['<p class="lead" style="text-align:center">轉盤電話，要撥四個數字。</p><div class="dial" id="dl">'+d.padEnd(4,'＿')+'</div>','<div class="keys">'+[1,2,3,4,5,6,7,8,9,0].map(k=>'<button data-a="k:'+k+'">'+k+'</button>').join('')+'</div>'+(d?'<button data-a="clr" style="margin-top:8px">重新撥號</button>':'')],act:{clr(){d='';E.snd('tap');E.draw()},k(v){if(d.length>=4)return;d+=v;E.snd('tick');E.draw();if(d.length<4)return;E.later(()=>{const c=d;E.close();E.S.f.call=(E.S.f.call||0)+1;E.talk(CALL[c]||[[['','「這裡是失物招領處，請問您掉的是金色的水壺，還是銀色的水壺？」'],['甲','都不是，我們掉的是標點。']],[['','「便當一個，不要生氣。」（喀）'],['乙','是誰在訂便當？']],[['','嘟——嘟——沒有人接。'],['丁','現在是半夜，有人接才可怕吧……']]][E.S.f.call%3])},500)}}};return pz};

/* ========== 舊報紙、印刷機的小玩笑 ========== */
const old=()=>E.over('<div class="card">'+np('深夜驚魂','<p>四名學生受困國文教室，天亮前平安走出。</p><p>據說，角落一直坐著一隻黑狗。牠一聲也沒有吭。</p><p class="ads">（右下角有一則廣告，字小得像螞蟻。）</p>','很久以前出版')+'<button class="go" data-a="hide">放回去</button></div>');

/* ========== 結局 ========== */
const LINE=['明天晚上，我們還會來。','總編輯，記得準時吃飯！','有你陪我們，真好。'];
const PAWS='<g fill="#5a4048"><ellipse cx="0" cy="8" rx="13" ry="10"/><circle cx="-14" cy="-6" r="6"/><circle cx="-5" cy="-13" r="6"/><circle cx="6" cy="-13" r="6"/><circle cx="15" cy="-6" r="6"/></g>';
const desk=t=>'<svg viewBox="0 0 400 270" class="show"><rect width="400" height="270" fill="#6b4a35"/><circle cx="200" cy="110" r="150" fill="#ffdf8a" opacity=".25"/><path d="M128 200V76Q128 30 200 30Q272 30 272 76V200Z" fill="#a53417"/><g transform="translate(-206 -418) scale(1.420)">'+DOG+'</g><path d="M20 206H380V270H20Z" fill="#8f5a34"/><path d="M20 206H380V216H20Z" fill="#c08a55"/><path d="M118 182H282L296 224H104Z" fill="#22292b"/><rect x="140" y="'+(t?120:146)+'" width="120" height="'+(t?66:40)+'" fill="#f4ead0"/>'+(t?'<text x="200" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#22201a" '+KAI+'>'+t.slice(0,8)+'</text><text x="200" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#22201a" '+KAI+'>'+t.slice(8)+'</text>':'')+[...Array(18)].map((_,k)=>'<circle cx="'+(130+k%9*17.5)+'" cy="'+(196+(k/9|0)*14)+'" r="5" fill="#f4ead0"/>').join('')+'</svg>';
const ending=()=>{const S=E.S;S.f.open=1;E.close();E.look(3);E.redraw();E.snd('door');
 E.talk([['','機器吐出頭版：「'+S.f.head+'」'],['','「喀噠。」出口的門，自己打開了。'],['甲','開了！快走！'],['丙','……等一下。'],['丙','「留下來陪我不？」所以，是有人想要我們陪他，才問的嗎？'],['','四個人停在門口，一起回頭看。總編輯室的燈，亮了起來。'],['丁','我、我不怕。……大家一起開門，好不好？']],()=>{E.snd('knock');
  E.over('<div class="card">'+desk('')+'<p>'+(E.won('midnight')?'椅子慢慢轉過來。坐在上面的，竟然是國文教室那隻黑狗——<b>默</b>！':'椅子慢慢轉過來。坐在上面的，是一隻<b>黑狗</b>。')+'</p><button class="go" data-a="end:1">'+(E.won('midnight')?'總編輯原來是你！':'是你！')+'</button></div>')})};
const END={1(){E.over('<div class="card">'+desk('我不會叫所以我印報紙')+'<p>牠抬起腳掌，一個字一個字，慢慢敲。</p><button class="go" data-a="end:2">為什麼沒有標點？</button></div>');[0,300,600,900,1200].forEach(m=>setTimeout(()=>E.snd('type'),m))},
 2(){E.over('<div class="card"><svg viewBox="0 0 400 210" class="show"><rect width="400" height="210" fill="#22292b"/>'+['，','。','？','！'].map((c,k)=>'<circle cx="'+(74+k*84)+'" cy="146" r="15" fill="#f4ead0"/><text x="'+(74+k*84)+'" y="153" text-anchor="middle" font-size="18" font-weight="700" '+KAI+'>'+c+'</text>').join('')+'<g>'+mv('0 -46;0 0;0 0;0 -46',1.8)+'<ellipse cx="200" cy="92" rx="104" ry="74" fill="#17191d" stroke="#3b444b" stroke-width="4"/><g transform="translate(200 100) scale(3.300)">'+PAWS+'</g></g></svg><p>標點鍵太小了。牠的腳掌，一次會按到四個。</p><p>「原來標點不是被偷走，是<b>按不到</b>啊！」</p><button class="go" data-a="end:3">幫牠印最後一句</button></div>');E.snd('type')},
 3(){E.over('<div class="card"><h2>明天的報紙，還有一格空白</h2><p>要印什麼給總編輯？大家一起選。</p>'+LINE.map((l,i)=>'<button data-a="last:'+i+'">'+l+'</button>').join('')+'</div>')},
 4(){E.win();E.redraw();result()}};
const result=()=>{const S=E.S,t=E.stats(),l=S.f.log||[],hn=Math.max(t.hints,S.f.tcnt||0);E.over('<div class="card">'+np('號外！更正啟事','<p>本報昨夜印錯 '+l.length+' 次，已全部倒帶更正：</p>'+(l.length?'<ol>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'<p>一次都沒有印錯。總編輯有一點失望，因為牠很想看牛。</p>')+(tch(S)>2?'<div class="who all sm"><img src="'+IMG.kid+'" alt="KID 老師"><img src="'+IMG.rich+'" alt="RICH 老師"><img src="'+IMG.jiang+'" alt="姜主任"></div><p class="ads">姜主任、KID 老師和 RICH 老師今天早上準時出現，說昨晚做了一個夢。</p>':'')+'<p class="lastl">'+LINE[S.f.last||0]+'</p><p class="ads">值夜記者：哲哲、晴晴、安安、鈴鈴<br>花了 '+t.min+' 分 '+t.sec+' 秒，收到 '+hn+' 張紙條，找到 '+tch(S)+'／3 位老師</p>','今天出版')+'<button class="go" data-a="leave">回到走廊</button></div>')};

/* ========== 氣送管：沒有標點的提示，全組唸通才看得懂 ========== */
const hints=S=>{const s=S.step;return [
 S.items.includes('knife')?{id:'n0',list:[['先看委託單再想委託人要什麼','先看委託單，再想委託人要什麼。'],['一起唸出來會打結的地方就不要切','一起唸出來。會打結的地方，就不要切。'],['冰箱切在奶後面下雨切在雨後面','冰箱切在「奶」後面，下雨切在「雨」後面。'],['午餐切在餐後面金魚切在魚後面','午餐切在「餐」後面，金魚切在「魚」後面。']]}:{id:'n1',list:[['排版桌上有一把刀拿來再說','排版桌上有一把刀，拿來再說。']]},
 S.f.shut?{id:'n3',list:[['九十元可以買幾個字自己算','90 元可以買幾個字？自己算。（90 ÷ 5 ＝ 18）'],['東西樣子時間地點還給誰缺一個都不行','東西、樣子、時間、地點、還給誰，缺一個都不行。'],['客氣話先撕重複的話也撕','客氣話先撕，重複的話也撕。'],['留下紅色水壺昨天在操場遺失拾獲請還給霖霖','留下：「紅色水壺昨天在操場遺失，拾獲請還給霖霖。」']]}:{id:'n2',list:[['逗號前面有幾個字用手指數一數','逗號前面有幾個字？用手指數一數。'],['早上中午下午晚上照這樣排','早上、中午、下午、晚上，照這樣排。'],['七六五六不要告訴別人','七、六、五、六。不要告訴別人。']]},
 {id:'n4',list:[['看他在做什麼就知道他的語氣','看他在做什麼，就知道他的語氣。'],['寫紀錄很平靜看到點心很興奮','寫紀錄很平靜，看到點心很興奮。'],['轉頭問人用問號話沒說完用刪節號','轉頭問人用問號，話沒說完用刪節號。']]},
 {id:'n5',list:[['四十八分成兩份一份是二十四','48 分成兩份，一份是 24。'],['二十四十二六六加起來剛剛好','24、12、6、6，加起來剛剛好。'],['頭版站左上角廣告站在右邊','頭版站左上角，廣告站在右邊。'],['天氣躺在左下角笑話補右下角','天氣躺在左下角，笑話補右下角。']]},
 {id:'n6',list:[['可以走三個字要連在一起','「可以走」三個字要連在一起。'],['第一張紙條寫改得完不還記得不','第一張紙條寫：「改得完不？」還記得不？'],['不字後面放問號最後放句號','「不」字後面放問號，最後放句號。']]},
 {id:'n7',list:[['門開了','門開了。']]}][s]};
const ask=()=>{const S=E.S,h=hints(S),n=S.hint[h.id]||0,m=h.list[n];
 E.over('<div class="card"><h2>氣送管</h2>'+h.list.slice(0,n).map(x=>'<div class="memo ok">'+x[1]+'</div>').join('')+(S.f.tube===h.id&&m?'<div class="memo">'+m[0]+'</div><p>又沒有標點！全組一起唸，試試看哪裡要停。</p><button class="go" data-a="readt">唸通了</button>':m?'<p>'+(n?'拉一下，還會有紙條掉下來。':'拉一下，會有人從管子另一頭丟紙條過來。')+'</p><button class="go" data-a="pullt">拉一下</button>':'<p>管子裡傳來一聲鼻息，沒有紙條了。</p>')+'<button data-a="hide">回去</button></div>')};

/* ========== 場景設定 ========== */
const C='<rect x="9" y="6" width="42" height="50" rx="5" fill="',card=(k,c)=>C+c+'"/><path d="M24 6V0H36V6" fill="none" stroke="#f4ead0" stroke-width="3"/><rect x="14" y="12" width="32" height="28" fill="#fff"/><svg x="14" y="12" width="32" height="28" viewBox="0 0 34 28"><image href="'+IMG[k]+'" x="-1" y="1" width="36" height="94"/></svg><path d="M17 47H43" stroke="#fff" stroke-width="4"/>';
let toastT=0;const toast=(k,t)=>{let d=$('toast');if(!d){d=document.createElement('div');d.id='toast';$('game').append(d)}d.innerHTML='<b>'+names[k]+'</b>'+t;d.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>d.hidden=true,7000)};
const NUD={knife:['乙','要切東西的話，排版桌上好像有一把刀。'],press:['甲','印刷機還在等我們，過去看看吧！'],shutter:['乙','廣告櫃臺那邊，好像還沒弄完。'],photos:['丁','排版桌上面晾著照片，要不要拿標點去試試？'],board:['甲','桌上那塊格子板，可以把稿子排上去！']};
E.rooms.news={id:'news',names,face,photo:{師:IMG.rich,姜:IMG.jiang,凱:IMG.kid},walls:[wall0,wall1,wall2,wall3],card:'採訪證',
 helper:{name:'氣送管',svg:'<svg viewBox="0 0 32 32"><path d="M11 0H21V16H11Z" fill="#c4d8d5"/><path d="M8 14H24L27 28H5Z" fill="#d9a441"/><rect x="10" y="19" width="12" height="7" fill="#2c1a12"/></svg>'},ask,hints,
 goal:S=>S.done?'':S.f.open?'總編輯室的燈亮了':[S.items.includes('knife')?'用裁紙刀，把明天的新聞切對':'找一把可以切開句子的刀',S.f.shut?'幫霖霖把廣告縮到 90 元':'打開廣告櫃臺的鐵門','幫四張照片放上標點','把四篇稿子塞進版面','決定頭版要怎麼唸','打開總編輯室的門'][S.step],
 items:{
  knife:{name:'裁紙刀',tip:'可以把句子切成兩段。拿去印刷機試試看。',svg:'<path d="M6 44L36 24L42 32L10 50Z" fill="#dfe8e2"/><path d="M34 22L52 10L58 20L42 34Z" fill="#a53417"/>'},
  lens:{name:'放大鏡',tip:'再小的字都看得到。',svg:'<circle cx="25" cy="25" r="17" fill="#cfeef7" stroke="#d9a441" stroke-width="5"/><path d="M38 38L54 54" stroke="#8f5a34" stroke-width="8" stroke-linecap="round"/>'},
  types:{name:'四顆標點鉛字',tip:'。！？……，摸起來冰冰的。',svg:'<g fill="#8d9a98"><rect x="6" y="8" width="22" height="22" rx="3"/><rect x="32" y="8" width="22" height="22" rx="3"/><rect x="6" y="33" width="22" height="22" rx="3"/><rect x="32" y="33" width="22" height="22" rx="3"/></g><g font-size="18" font-weight="700" fill="#17191d" text-anchor="middle"><text x="17" y="25">。</text><text x="43" y="25">！</text><text x="17" y="50">？</text><text x="43" y="48">…</text></g>'},
  drafts:{name:'四篇稿子',tip:'頭版、廣告、天氣、笑話，都等著上報。',svg:'<rect x="16" y="6" width="34" height="42" fill="#d9c79c"/><rect x="10" y="12" width="34" height="42" fill="#f4ead0"/><path d="M16 21H38M16 29H38M16 37H32" stroke="#8d7a55" stroke-width="3"/>'},
  fur:{name:'一撮黑毛',tip:'軟軟的，還有一點溫度。',svg:'<circle cx="30" cy="31" r="25" fill="#e4d6b4"/><path d="M12 42Q18 8 26 36Q32 4 36 34Q46 12 48 42Q32 54 12 42Z" fill="#17191d"/><path d="M22 38Q24 26 26 38M36 38Q38 28 40 38" stroke="#4b535a" stroke-width="2" fill="none"/>'},
  coupon:{name:'雞排折價券',tip:'三年前就過期了。安安說還能用。',svg:'<path d="M6 16H54V44H6Z" fill="#ffdf7a"/><path d="M40 16V44" stroke="#a53417" stroke-width="2" stroke-dasharray="4 3"/><path d="M12 30Q14 20 24 22Q36 22 34 32Q28 40 18 38Q10 38 12 30Z" fill="#c07f3c"/><text x="47" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#a53417">折</text>'},
  cocoa:{name:'半杯冷可可',tip:'冷掉了，上面有一圈毛茸茸的印子。',svg:'<path d="M12 16H42L38 50H16Z" fill="#f4ead0"/><path d="M42 22Q56 24 52 34Q50 42 39 40" fill="none" stroke="#f4ead0" stroke-width="5"/><ellipse cx="27" cy="17" rx="14" ry="4" fill="#5b3216"/>'},
  c_jiang:{name:'姜主任的採訪證',tip:'告訴你要注意哪裡。只能用一次。解題的時候，點上面的「採訪證」。',svg:card('jiang','#c23f2c')},
  c_kid:{name:'KID 老師的採訪證',tip:'偷看一點點明天。只能用一次。解題的時候，點上面的「採訪證」。',svg:card('kid','#2f7f8c')},
  c_rich:{name:'RICH 老師的採訪證',tip:'圈出錯的地方。只能用一次。解題的時候，點上面的「採訪證」。',svg:card('rich','#20479a')}},
 nope(i){return i[1]==='_'?[['','採訪證要在解題的時候用。點上面的「採訪證」。']]:[{knife:['丁','不要拿刀亂揮啦！'],lens:['乙','放大了，還是看不出什麼。'],types:['甲','標點不能亂丟，會踩到。'],drafts:['乙','稿子要排在格子板上。'],fur:['丁','它……它剛剛是不是動了一下？'],coupon:['丙','這張很珍貴，不可以亂用。'],cocoa:['丙','冷可可也是可可。']}[i]]},
 act:{bye(){const f=bye;bye=null;E.hideOver();if(f)f()},got(){const f=after;after=null;if(f)f()},
  pullt(){const S=E.S;S.f.tube=hints(S).id;S.f.tcnt=(S.f.tcnt||0)+1;E.snd('slide');E.save();E.redraw();ask()},readt(){const S=E.S,h=hints(S);S.hint[h.id]=(S.hint[h.id]||0)+1;S.f.tube=0;E.snd('ok');E.save();E.redraw();ask()},
  end(n){E.snd('tap');END[n]()},last(i){E.S.f.last=+i;E.save();E.snd('win');E.over('<div class="card">'+desk(LINE[i].replace(/[，。！]/g,''))+'<p class="big" style="font-size:clamp(26px,6vw,40px)">'+LINE[i]+'</p><p>黑狗看了好久好久。然後，尾巴搖得整張椅子都在轉。</p><button class="go" data-a="end:4">天亮了，拿號外</button></div>')},
  sneeze(){E.hideOver();E.snd('tick');E.talk([['','時鐘「滴答」一聲，剛好走到十一點五十分。'],['丁','哈……哈……哈啾！'],['','沒有人說話。'],['乙','印什麼，就會發生什麼。'],['丙','那……可以印雞排嗎？'],['','背後的門「喀」一聲鎖上了。牆上的管子「咚」地掉下一張紙條。']],()=>{E.snd('knock');E.over('<div class="card"><div class="memo">天亮以前改得完不</div><button class="go" data-a="memo">這是什麼意思？</button></div>')})},
  memo(){E.hideOver();E.note('紙條上的古早問法','改得完不？＝改得完嗎？');E.talk([['甲','「改得完不」？話只講一半？'],['乙','不是。「不」放在最後面，就是在問人。「改得完不？」就是「改得完嗎？」'],['丁','那個人……為什麼不打標點？'],['甲','先不管！印刷機旁邊有四則明天的新聞，也都沒有標點。要找東西把它們切開！']],()=>{E.S.f.in=1;E.save();E.redraw()})}},
 start(){E.look(0,true);const s=$('stage');s.style.setProperty('--dim','.93');E.black(['「轟隆、轟隆、轟隆……」','「你們聽，是校刊社的印刷機。」','「可是……校刊社不是早就沒有人了嗎？」'],()=>{E.snd('press');s.style.setProperty('--dim','');
  setTimeout(()=>E.talk([['','校刊社裡一個人也沒有，機器卻自己在動。地上都是還沒乾的報紙。'],['','什麼都敢衝的{甲}、算數最快的{乙}、肚子永遠在叫的{丙}，還有最膽小的{丁}，全都擠在門口。'],['甲','有一張剛剛印出來的，還熱熱的！']],()=>{E.snd('press');E.over('<div class="card">'+np('今晚的小事','<p>今晚十一點五十分，鈴鈴打噴嚏。</p>','日期：明天')+'<button class="go" data-a="sneeze">日期……是明天？</button></div>')}),E.calm?0:1500)})},
 resume(){E.talk([['','機器還在轉。明天的報紙，還沒有印完。']])},
 minute(){const S=E.S,k=next(S)+(S.f.shut?1:0)+JSON.stringify(S.p).length;if(!$('panel').hidden||!$('talk').hidden||!$('over').hidden||!$('fx').hidden||!S.f.in)return;if(S.f.idle===k||S.step===0&&S.sec<70){const n=next(S);S.f.nud=n;if(NUD[n])toast(...NUD[n])}S.f.idle=k;E.redraw()},
 touch(o){const S=E.S,s=S.step,has=i=>S.items.includes(i);if(S.done)return result();if(S.f.open)return ending();
  if(o==='press'){if(s===0)return has('knife')?E.open(pNews(),'news'):quip([['甲','四則新聞都在這裡，全部黏成一長串，看不懂！'],['乙','要有東西把它們切開。轉身看看別的地方吧。']]);return s===4?E.open(pFront(),'news'):quip([['乙',['','新聞切好了，先去看廣告櫃臺。','機器在等照片。','機器在等版面。'][s]]])}
  if(o==='knife')return E.got('knife',()=>{E.redraw();E.talk([['甲','裁紙刀！拿去切那些句子！'],['丁','小、小心手……']])});
  if(o==='shutter')return s===0?quip([['丙','鐵門關著。上面有四個問號，還不會動。']]):s===1?E.open(S.f.shut?pAd():pLock(),S.f.shut?'news':'news'):quip([['霖','（櫃臺上貼著紙條）水壺找到了，謝謝大家。這次不用錢，所以可以寫很長很長很長。']]);
  if(o==='photos')return s<2?quip([['丁','照片黑黑的，看不清楚。好像還在等什麼東西。']]):s===2?E.open(pPhoto(),'news'):quip([['丙','每個人的表情都不一樣，好好笑。']]);
  if(o==='board')return s<3?quip([['乙','一塊格子板，橫的 8 格、直的 6 格。等有稿子再來排。']]):s===3?E.open(pBoard(),'news'):quip([['乙','四十八格，一格不剩。']]);
  if(o==='lens'){S.f.lens=1;E.redraw();return E.got('lens',()=>E.talk([['乙','是放大鏡。哪裡有很小很小的字呢？']]))}
  if(o==='fur'){S.f.fur=1;E.redraw();return E.got('fur',()=>E.talk([['丁',E.won('midnight')?'黑、黑色的毛……怎麼有點眼熟？':'黑、黑色的毛……是誰的？'],['丙','不是我的，我的頭髮還在。']]))}
  if(o==='cocoa'){S.f.coca=1;E.redraw();return E.got('cocoa',()=>E.talk([['丙','還有半杯！'],['乙','不准喝。杯子邊邊有毛。']]))}
  if(o==='trash'){S.f.bin=(S.f.bin||0)+1;E.snd('page');E.save();return S.f.bin===1?E.got('coupon',()=>E.talk([['丙','雞排折價券！我就知道今天會有好事！']])):quip([[['丙','裡面還有一張：「明天的雞排全部賣完。」……我不要看了。'],['乙','都是寫錯的句子。原來總編輯也常常寫錯。'],['甲','翻夠了啦。']][Math.min(S.f.bin-2,2)]])}
  if(o==='weather')return S.f.t_jiang?quip([['姜','（照片裡）還在下。快幫我把那一刀切好！']]):S.f.rain?meet('jiang'):quip([['乙','照片霧霧的。明天的天氣還沒決定，要等新聞印出來。']]);
  if(o==='poster')return S.f.t_kid?quip([['凱','（海報裡）我真的沒有不見。']]):E.open(E.pull({svg:'<rect width="400" height="300" fill="#7f5a3e"/><rect x="90" y="20" width="180" height="264" fill="#9fc0d4"/><svg x="90" y="20" width="180" height="264"><image href="'+IMG.kid+'" x="38" y="22" width="104" height="337"/></svg><g id="gr" class="grab" role="button" tabindex="0" aria-label="海報"><rect x="82" y="12" width="196" height="280" fill="#f4ead0"/><text x="180" y="60" font-size="38" font-weight="700" text-anchor="middle" fill="#a53417" '+KAI+'>尋人啟事</text><rect x="110" y="78" width="140" height="120" fill="#9fc0d4"/><path d="M136 198Q140 152 180 152Q222 152 226 198Z" fill="#17191d"/><text x="180" y="232" font-size="20" text-anchor="middle" fill="#22201a" '+KAI+'>特徵：頭髮很黑</text><text x="180" y="262" font-size="20" text-anchor="middle" fill="#22201a" '+KAI+'>最後出現：明天</text></g>',axis:'x',dist:120,tip:'海報只用一顆圖釘固定。往右撥開看看。',win:()=>meet('kid',()=>E.close())}),'news');
  if(o==='oldnews')return old();
  if(o==='tube')return ask();
  if(o==='phone')return E.open(pPhone(),'news');
  if(o==='editor'){S.f.ed=(S.f.ed||0)+1;E.snd('type');return quip([[['','門裡面傳來「答、答、答」的打字聲。敲得很慢，每一下都很大聲。'],['甲','總編輯！請開門！'],['','打字聲停了。過了一會兒，又「答、答、答」。']],[['','從毛玻璃看進去，只有一張椅子的背影。'],['乙','椅子上……好像有兩個尖尖的東西。']],[['','門縫底下，吹出一股暖暖的風。'],['丙','是鼻息嗎？']]][(S.f.ed-1)%3])}
  if(o==='exit')return quip([['甲','拉不開。上面寫著：「印好了才能走。」']]);
  if(o==='ink'){S.f.ink=1;E.save();E.redraw();return quip([['甲','我只是摸一下……'],['乙','牆壁上那個手印，現在是你的簽名了。']])}
  if(o==='stapler'){S.f.st=(S.f.st||0)+1;E.snd('lock');return quip([[['','喀。訂好了。']],[['','喀。訂好了。'],['丙','那是我的袖子。']],[['','喀。訂好了。'],['丁','空、空氣也可以訂嗎？']]][Math.min(S.f.st-1,2)])}
  if(o==='lamp'){S.f.lm=!S.f.lm;$('stage').style.setProperty('--dim',S.f.lm?'.62':'');E.snd('tap');return}
  if(o==='clock')return quip([['丁','天亮以前要印完……']])},
 use(i,o){const S=E.S,s=S.step;
  if(i==='knife'&&o==='press'||i==='types'&&o==='photos'||i==='drafts'&&o==='board'){this.touch(o);return true}
  if(i==='lens'&&o==='oldnews'){if(S.f.t_rich)quip([['師','（廣告裡）看得到的都很棒！']]);else meet('rich');return true}
  if(i==='coupon'&&o==='press'){E.lose('coupon');E.snd('press');E.talk([['丙','拜託，印出雞排，拜託……'],['','機器轉了三圈，吐出一小張報紙：「明天的雞排全部賣完。」'],['丙','……把我的折價券還來。']]);log('小廣告：明天的雞排全部賣完。');return true}
  if(i==='cocoa'&&o==='press'){E.lose('cocoa');S.f.coco=1;E.save();E.snd('lick');E.redraw();E.talk([['','可可全部倒了進去。報紙變成咖啡色，聞起來好香。'],['丙','這是我看過最好吃的報紙。']]);return true}
  const j={'fur:editor':[['','門裡的椅子「嘎」地轉了半圈。'],['丁','它……它認得這撮毛！']],'fur:press':[['丁','不可以把毛放進去，會印出一隻毛茸茸的報紙。']],'cocoa:editor':[['','門裡傳來「咕嚕」一聲。'],['丙','原來總編輯也餓了。']],'coupon:shutter':[['','（櫃臺上的牌子）本店不賣雞排。']],'coupon:editor':[['','折價券從門縫被推了出來，上面多了一個溼溼的印子。']],'lens:fur':[['乙','每一根都油油亮亮的，吃得很好。']],'lens:weather':[['乙','角落有一行小字：「明天的天氣，今天決定。」']],'lens:poster':[['乙','最下面寫著：「拾獲請還給明天。」']],'lens:editor':[['乙','門把上……有腳印？']],'knife:editor':[['乙','不可以。那是門，不是句子。']],'knife:photos':[['丁','不可以切照片裡的人！']]}[i+':'+o];if(j){E.talk(j);return true}return false},
 mix(a,b){const k=[a,b].sort().join();const j={'cocoa,coupon':[['丙','可可配雞排……我的完美早餐。可惜都不能吃。']],'fur,lens':[['乙','每一根都油油亮亮的。這是狗毛嗎？']],'coupon,lens':[['乙','有效日期……三年前。'],['丙','三年前也是日期！']]}[k];if(!j)return false;E.talk(j);return true},
 jump:[['從開場看',s=>{s.f={}}],['一刀新聞',s=>pre(s,0)],['櫃臺密碼',s=>pre(s,1)],['小氣廣告',s=>{pre(s,1);s.f.shut=1}],['標點換臉',s=>pre(s,2)],['塞滿版面',s=>pre(s,3)],['頭版',s=>pre(s,4)]],
 key:['一刀新聞：小萱不吃午餐，會生氣／阿樂想養金魚，缸太小了／冰箱裡沒有牛奶，油還有一點／明天會下雨，傘不用帶','櫃臺密碼：照早、中、下午、晚排，逗號前的字數是 7、6、5、6 → 7656','小氣廣告：紅色水壺昨天在操場遺失，拾獲請還給霖霖（18 字，90 元）。只要東西、樣子、時間、地點、還給誰都在，而且不超過 90 元，都算對','標點：小萱「。」　謙謙「！」　霖霖「？」　阿樂「……」','版面：頭版 24、廣告 12、天氣 6、笑話 6。頭版放左上，廣告站右邊，天氣在左下，笑話在右下；其他塞得滿的排法也算對','頭版：「留下來陪我不？可以走。」或「留下來陪我？不，可以走。」；「留下來陪我，不可以走。」會被關住再倒帶','老師：姜主任（雨傘那則印過以後，看明天的氣象照片）、KID 老師（撥開尋人啟事）、RICH 老師（用放大鏡看舊報紙牆）','沒有用但好玩：黑毛、雞排折價券（廢紙簍）、冷可可（倒進印刷機）；電話可以撥 7656、8629、0000']};
const pre=(s,n)=>{s.f.rain=n>0;s.f.lens=0;s.step=n;s.items=['knife'];s.v=[0,2,1,1,0][n];if(n>1){s.f.shut=1;s.items.push('types')}if(n>2)s.items.push('drafts');s.notes=[['紙條上的古早問法','改得完不？＝改得完嗎？']]};
}
