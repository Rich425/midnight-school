/* 《深夜字食堂》（地下室）：故事、畫面、謎題都在這一份檔案。人物的畫法借用 rooms/news.js 的 E.art */
{
const E=window.Esc,$=i=>document.getElementById(i),KAI='font-family="LXGW WenKai TC,DFKai-SB,serif"',{kid,mv,box,face}=E.art,DOG=E.rooms.midnight.dogArt;
const names={甲:'哲哲',乙:'晴晴',丙:'安安',丁:'鈴鈴',姜:'姜主任',凱:'KID 老師',師:'RICH 老師',萱:'小萱',樂:'阿樂',霖:'霖霖',謙:'謙謙',客:'布簾後的客人'};
const IMG={rich:'assets/rich.webp',kid:'assets/kid.webp',jiang:'assets/jiang.webp'};
const txt=(s,x,y,z,c,m)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-weight="700" fill="'+(c||'#22201a')+'" text-anchor="'+(m||'middle')+'" '+KAI+'>'+s+'</text>';

/* ========== 場景 ========== */
const defs=i=>'<defs><linearGradient id="fw'+i+'" x2="0" y2="1"><stop stop-color="#2a2747"/><stop offset="1" stop-color="#4b3a63"/></linearGradient><radialGradient id="fl'+i+'9"><stop stop-color="#ffb15c" stop-opacity=".66"/><stop offset=".55" stop-color="#ff8a3c" stop-opacity=".2"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient><linearGradient id="fc'+i+'"><stop stop-color="#0c0818" stop-opacity=".6"/><stop offset="1" stop-color="#0c0818" stop-opacity="0"/></linearGradient></defs>';
const base=i=>defs(i)+'<rect width="1000" height="700" fill="url(#fw'+i+')"/><rect y="0" width="1000" height="34" fill="#1a1730"/><path d="M0 26H1000" stroke="#6b4a35" stroke-width="10"/><rect y="390" width="1000" height="180" fill="#d9cdb4"/>'+[...Array(20)].map((_,k)=>'<path d="M'+k*52+' 390V570" stroke="#b7a88a" stroke-width="3"/>').join('')+'<path d="M0 450H1000M0 510H1000" stroke="#b7a88a" stroke-width="3"/><path d="M0 388H1000" stroke="#a53417" stroke-width="10"/><rect y="566" width="1000" height="134" fill="#3a2c3a"/><path d="M0 568H1000" stroke="#1a1220" stroke-width="10"/><path d="M0 622H1000M0 664H1000M130 570L60 700M370 570L340 700M630 570L660 700M870 570L940 700" stroke="#4d3c4d" stroke-width="3"/>';
const lantern=(x,y,s,c)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -60V-40" stroke="#22201a" stroke-width="5"/><ellipse rx="52" ry="42" fill="#d9402a"/><path d="M-26 -36Q-40 0 -26 36M26 -36Q40 0 26 36M0 -42V42" stroke="#a52a18" stroke-width="3" fill="none"/><rect x="-24" y="-48" width="48" height="10" fill="#d9a441"/><rect x="-24" y="38" width="48" height="10" fill="#d9a441"/><path d="M0 48V70M-8 50V64M8 50V64" stroke="#d9a441" stroke-width="4"/>'+(c?txt(c,0,18,50,'#ffe89a'):'')+'</g>';
const top_=(i,l)=>'<rect width="70" height="700" fill="url(#fc'+i+')"/><rect width="70" height="700" fill="url(#fc'+i+')" transform="translate(1000 0) scale(-1 1)"/><rect class="dim" width="1000" height="700" fill="#120a1e" fill-opacity=".6"/>'+l.map(c=>'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="url(#fl'+i+'9)" pointer-events="none"/>').join('');
const PART=['fire','few','sweet'],got=S=>PART.filter(p=>S.f[p]).length;
const next=S=>S.step===0?(!S.f.seen?'pot':!S.f.fire?'lamp':!S.f.few?'sec':!S.f.sweet?'orange':'pot'):[0,'steamer','scale','guests','booth'][S.step];
const hot=(o,label,body)=>'<g class="hot'+(E.S&&E.S.f.nud===o&&!E.S.done?' nud':'')+'" data-o="'+o+'" role="button" tabindex="0" aria-label="'+label+'">'+body+'</g>';
const clk=S=>['十二點','一點','兩點','三點','四點','五點'][S.step]||'五點';
const steam=(x,y)=>'<g class="steam" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5" pointer-events="none"><path d="M'+x+' '+y+'q-16 -22 0 -44t0 -44"/><path d="M'+(x+44)+' '+(y+6)+'q-16 -22 0 -44t0 -44"/><path d="M'+(x-44)+' '+(y+6)+'q-16 -22 0 -44t0 -44"/></g>';
const wall0=S=>base(0)
 +'<rect x="250" y="146" width="430" height="14" fill="#8f5a34"/><path d="M270 160V186M660 160V186" stroke="#6f4427" stroke-width="9"/>'+['羊','大','舌','湯','魚','水','口'].map((c,k)=>'<rect x="'+(262+k*59)+'" y="94" width="50" height="52" rx="8" fill="'+['#c9583d','#3f7f8c','#c9578a','#d9a441','#5a8f7b','#3f77c9','#8a5fb0'][k]+'"/><rect x="'+(268+k*59)+'" y="104" width="38" height="34" fill="#f4ead0"/>'+txt(c,287+k*59,131,27)).join('')
 +hot('sec','時鐘下面的牌子','<circle cx="866" cy="120" r="56" fill="#22201a"/><circle cx="866" cy="120" r="47" fill="#f4ead0"/>'+txt(clk(S),866,130,25)+'<rect x="790" y="196" width="152" height="60" rx="6" fill="#a53417"/>'+(S.f.few?txt('一禾都要快',866,235,25,'#ffe89a'):txt('一秒都要快',866,235,25,'#ffe89a')))
 +'<ellipse cx="500" cy="606" rx="300" ry="14" fill="#0006"/><path d="M214 440H786V598H214Z" fill="#6d7f80"/><path d="M214 440H786V462H214Z" fill="#a9b8b6"/><rect x="250" y="486" width="220" height="90" rx="8" fill="#22292b"/><path d="M270 566Q290 516 316 552Q330 500 356 548Q382 506 400 550Q428 520 446 566Z" fill="#ee7a2d"/><path d="M300 566Q316 536 336 560Q352 530 372 560Q392 540 410 566Z" fill="#ffdf7a"/><circle cx="520" cy="530" r="15" fill="#22292b"/><circle cx="570" cy="530" r="15" fill="#22292b"/>'
 +hot('pot','大鍋子','<rect x="276" y="300" width="250" height="142" fill="#fff0"/><path d="M296 348H506V400Q506 440 464 440H338Q296 440 296 400Z" fill="#3b444b"/><path d="M296 348H330V400Q332 436 352 440H338Q296 440 296 400Z" fill="#5c6970"/><ellipse cx="401" cy="348" rx="108" ry="22" fill="#22292b"/><ellipse cx="401" cy="350" rx="92" ry="15" fill="#e0a24a"/><path d="M296 372Q268 372 272 392Q276 408 298 402M506 372Q534 372 530 392Q526 408 504 402" fill="none" stroke="#3b444b" stroke-width="11"/><path d="M440 344L500 268" stroke="#8f5a34" stroke-width="13" stroke-linecap="round"/>')+steam(400,316)
 +hot('steamer','蒸籠','<rect x="580" y="300" width="190" height="142" fill="#fff0"/>'+[0,1,2].map(k=>'<rect x="590" y="'+(400-k*36)+'" width="170" height="36" rx="5" fill="'+['#d9a45c','#c9914a','#d9a45c'][k]+'"/><path d="M590 '+(412-k*36)+'H760M590 '+(424-k*36)+'H760" stroke="#a87432" stroke-width="3"/>').join('')+'<ellipse cx="675" cy="328" rx="86" ry="13" fill="#e8bd78"/><rect x="646" y="368" width="58" height="42" fill="#a53417"/>'+txt('包',675,400,32,'#ffe89a'))
 +hot('jar','大米缸','<ellipse cx="116" cy="628" rx="80" ry="12" fill="#0006"/><path d="M52 486H180Q206 560 168 626H64Q26 560 52 486Z" fill="#7a4a2c"/><path d="M52 486H84Q60 560 92 626H64Q26 560 52 486Z" fill="#9c6640"/><ellipse cx="116" cy="484" rx="72" ry="15" fill="#c08a55"/><rect x="88" y="528" width="58" height="58" fill="#a53417" transform="rotate(45 117 557)"/>'+txt('米',117,569,36,'#ffe89a'))
 +top_(0,[[401,340,300],[860,130,150]]);
const wall1=S=>base(1)
 +hot('lamp','門口的燈籠',lantern(112,190,1.35,S.f.fire?'登':'燈'))+'<g pointer-events="none">'+lantern(360,110,.72)+lantern(560,100,.72)+'</g>'
 +hot('frames','油油的相框','<rect x="716" y="84" width="196" height="146" fill="#8f5a34"/><rect x="730" y="98" width="168" height="118" fill="#9fc0d4"/>'+(S.f.t_rich?'<svg x="730" y="98" width="168" height="118"><image href="'+IMG.rich+'" x="38" y="4" width="92" height="240"/></svg>':'<path d="M790 216Q790 168 816 168Q842 168 842 216Z" fill="#3d2a3a"/><circle cx="816" cy="150" r="24" fill="#3d2a3a"/><rect x="730" y="98" width="168" height="118" fill="#a8803c" opacity=".78"/><path d="M746 112q20 60 6 90M800 104q14 50 -4 104M860 108q-12 50 8 98" stroke="#7a5a20" stroke-width="7" fill="none" opacity=".6"/>')+txt('本店常客',814,258,23,'#ffe89a'))
 +hot('guests','四位客人','<rect x="230" y="262" width="640" height="180" fill="#fff0"/>'+(S.step>3?[0,1,2,3].map(i=>'<path d="M'+(278+i*166)+' 390V300Q'+(284+i*166)+' 220 '+(336+i*166)+' 226Q'+(388+i*166)+' 232 '+(390+i*166)+' 390Z" fill="#120a1e" opacity=".55"/>').join(''):'')+['萱','樂','霖','謙'].map((k,i)=>kid(k,236+i*166,258,1.32,S.step>3?'happy':S.step>0?'calm':'shy')).join('')+(S.step>3?'':txt('Z z',372,268,24,'#c9d6ff')+txt('z Z',704,262,24,'#c9d6ff')))
 +'<path d="M180 432H930L960 470H150Z" fill="#c9824a"/><rect x="150" y="470" width="810" height="140" fill="#8f4f2c"/><rect x="150" y="470" width="810" height="16" fill="#6f3a1f"/>'+[0,1,2,3].map(i=>'<ellipse cx="'+(302+i*166)+'" cy="452" rx="40" ry="10" fill="#f4ead0"/><ellipse cx="'+(302+i*166)+'" cy="450" rx="26" ry="5" fill="'+(S.step>i?'#e0a24a':'#cfc3a4')+'"/>').join('')+'<g pointer-events="none">'+[0,1,2,3].map(i=>'<rect x="'+(264+i*166)+'" y="512" width="76" height="52" rx="5" fill="#f4ead0"/>'+txt((i+1)+' 號',302+i*166,547,26,'#a53417')).join('')+'</g>'
 +hot('ticket','號碼機','<rect x="44" y="420" width="92" height="196" rx="10" fill="#c23f2c"/><rect x="58" y="438" width="64" height="44" rx="4" fill="#1d2f30"/>'+txt('抽號',90,470,24,'#7fe0a0')+'<rect x="62" y="500" width="56" height="10" fill="#22201a"/><path d="M68 506H112V546H68Z" fill="#f4ead0"/>')
 +top_(1,[[112,190,250],[500,250,360]]);
const wall2=S=>base(2)
 +hot('fridge','大冰箱','<ellipse cx="178" cy="618" rx="130" ry="12" fill="#0006"/><rect x="62" y="110" width="232" height="504" rx="12" fill="#c4d8d5"/><rect x="62" y="110" width="40" height="504" rx="12" fill="#e9f3f2"/><path d="M62 286H294" stroke="#8fa9a8" stroke-width="7"/><rect x="262" y="170" width="13" height="82" rx="6" fill="#6d7f80"/><rect x="262" y="320" width="13" height="120" rx="6" fill="#6d7f80"/><rect x="118" y="330" width="116" height="84" fill="#f4ead0" transform="rotate(-3 176 372)"/>'+txt('隨手關門',176,366,24,'#a53417')+txt('不要亂躲',176,398,22))
 +'<rect x="700" y="196" width="250" height="14" fill="#8f5a34"/><path d="M720 210V236M930 210V236" stroke="#6f4427" stroke-width="9"/>'
 +hot('orange','蜜餞罐子','<rect x="722" y="96" width="96" height="100" rx="12" fill="#cfeef7" opacity=".85"/><rect x="730" y="84" width="80" height="17" rx="5" fill="#d9a441"/><g fill="#ee8a2d"><circle cx="744" cy="180" r="13"/><circle cx="770" cy="182" r="13"/><circle cx="797" cy="180" r="13"/><circle cx="756" cy="160" r="13"/><circle cx="784" cy="160" r="13"/></g><rect x="742" y="110" width="56" height="42" fill="#f4ead0"/>'+txt(S.f.sweet?'木':'柑',770,143,33,'#a53417'))
 +(S.f.soy?'':hot('soy','醬油瓶','<rect x="850" y="104" width="68" height="92" fill="#fff0"/><path d="M864 196V140Q864 126 876 122V108H894V122Q906 126 906 140V196Z" fill="#3a1f12"/><rect x="866" y="148" width="38" height="28" fill="#d9402a"/><rect x="874" y="98" width="22" height="12" fill="#d9402a"/>'))
 +'<ellipse cx="560" cy="628" rx="230" ry="12" fill="#0006"/><path d="M356 452H770L792 482H334Z" fill="#c9824a"/><path d="M334 482H792V500H334Z" fill="#8f4f2c"/><path d="M360 500H392V626H360ZM734 500H766V626H734Z" fill="#6f3a1f"/>'
 +hot('scale','老天平','<rect x="412" y="250" width="256" height="204" fill="#fff0"/><path d="M500 452H580L566 430H514Z" fill="#d9a441"/><path d="M540 434V278" stroke="#d9a441" stroke-width="12"/><path d="M438 290H642" stroke="#c8963c" stroke-width="10" stroke-linecap="round"/><circle cx="540" cy="282" r="13" fill="#ffdf7a"/><path d="M438 290L406 372M438 290L470 372M642 290L610 372M642 290L674 372" stroke="#8d7a55" stroke-width="3"/><path d="M398 372H478Q470 402 438 402Q406 402 398 372ZM602 372H682Q674 402 642 402Q610 402 602 372Z" fill="#e8bd58"/>')
 +(S.f.rag?'':hot('rag','抹布','<path d="M694 440Q716 428 742 442L752 474Q722 484 692 472Z" fill="#7fc79f"/><path d="M700 450L746 456M700 462L748 468" stroke="#5a9c78" stroke-width="4"/>'))
 +(S.f.stick?'':hot('stick','一根筷子','<rect x="850" y="600" width="116" height="44" fill="#fff0"/><path d="M856 634L958 610" stroke="#c9824a" stroke-width="9" stroke-linecap="round"/><path d="M930 617L958 610" stroke="#d9402a" stroke-width="9" stroke-linecap="round"/>'))
 +top_(2,[[540,330,280],[820,140,200]]);
const wall3=S=>{const op=S.f.open;return base(3)
 +hot('booth','拉著布簾的包廂','<rect x="60" y="86" width="400" height="500" fill="#2a1a22"/><rect x="60" y="86" width="400" height="22" fill="#8f5a34"/><rect x="78" y="108" width="364" height="478" fill="#ffcf7a"/>'+(op?'<path d="M78 500H442V586H78Z" fill="#8f4f2c"/><g transform="translate(-170 -112) scale(1.500)">'+DOG+'</g><path d="M78 108H150Q120 330 156 586H78ZM442 108H370Q400 330 364 586H442Z" fill="#a53417"/>':'<g fill="#3d1c22" opacity=".62"><path d="M136 586Q128 400 260 384Q392 400 384 586Z"/><ellipse cx="260" cy="316" rx="98" ry="88"/><path d="M172 280L158 176L236 236ZM348 280L362 176L284 236Z"/></g><path d="M78 108H442V586H78Z" fill="#c9402a" opacity=".5"/>'+[0,1,2,3,4,5,6].map(k=>'<path d="M'+(104+k*52)+' 108Q'+(92+k*52)+' 340 '+(108+k*52)+' 586" stroke="#8c2615" stroke-width="6" fill="none" opacity=".7"/>').join('')))
 +hot('menu','牆上的菜單','<rect x="500" y="100" width="190" height="262" fill="#8f5a34"/><rect x="512" y="112" width="166" height="238" fill="#22292b"/>'+txt('今日菜單',595,146,26,'#ffe89a')+txt('一 前菜',595,186,23,'#f4ead0')+txt('二 包子',595,220,23,'#f4ead0')+txt('三 主食',595,254,23,'#f4ead0')+txt('四 看著辦',595,288,23,'#f4ead0')+txt('五 ？？？',595,322,23,'#ee8a4d'))
 +hot('bowl','地上的小碗','<ellipse cx="596" cy="624" rx="56" ry="9" fill="#0006"/><path d="M548 584H644Q640 624 596 624Q552 624 548 584Z" fill="#3f7f8c"/><ellipse cx="596" cy="584" rx="48" ry="9" fill="#22292b"/>'+txt('默',596,613,22,'#c9f0e4'))
 +hot('exit','上樓的樓梯','<rect x="736" y="96" width="222" height="490" fill="#1a1220"/>'+(S.done?'<rect x="752" y="112" width="190" height="474" fill="#ffeeb0"/>'+[0,1,2,3,4,5].map(k=>'<path d="M'+(752+k*14)+' '+(586-k*58)+'H'+(942-k*14)+'V'+(544-k*58)+'H'+(752+k*14)+'Z" fill="'+['#d9b46a','#e6c480'][k%2]+'"/>').join(''):'<rect x="752" y="112" width="190" height="474" fill="#6d7f80"/>'+[...Array(13)].map((_,k)=>'<path d="M752 '+(142+k*34)+'H942" stroke="#4b5a5c" stroke-width="5"/>').join('')+'<rect x="780" y="290" width="134" height="84" fill="#f4ead0"/>'+txt('客人吃飽',847,324,25,'#a53417')+txt('才能打烊',847,358,25,'#a53417')))
 +top_(3,[[260,340,320]].concat(S.done?[[847,350,300]]:[]))};

/* ========== 共用 ========== */
const quip=l=>E.talk(l);let after=null,bye=null;
const step=(n,note,lines,then)=>{const S=E.S;S.step=n;S.f.nud='';S.f.idle=0;S.f.page=0;E.note(note[0],note[1]);E.snd('win');E.over('<div class="card"><p>'+note[0]+'</p><p class="big" style="font-size:clamp(30px,8vw,50px)">'+note[1]+'</p><button class="go" data-a="got">記進筆記本</button></div>');after=()=>{E.hideOver();E.close();E.redraw();E.talk(lines,then)}};
const talkbox=t=>'<div class="ask"><b>大家討論</b>'+t+'</div>';
const many=n=>n>2?'　想不通的話，翻翻上面的「老菜單」。':'';
const dishLog=(c,w)=>{const f=E.S.f;f.dish=f.dish||[];f.odd=f.odd||0;if(w)f.odd++;else if(!f.dish.includes(c))f.dish.push(c);E.save()};

/* ========== 拆字：把招牌上的字拆開，拿走需要的材料 ========== */
const SPLIT={
 fire:{c:'燈',a:'火',b:'登',svg:'#d9402a',ink:'#ffe89a',tip:'「燈」字晃來晃去，左半邊鬆鬆的。往左拉拉看。',dir:-1,say:[['丙','拿到「火」了！'],['丁','「燈」少了「火」，變成「登」。……燈怎麼還亮著？'],['甲','可能它還沒發現。']]},
 few:{c:'秒',a:'禾',b:'少',svg:'#a53417',ink:'#ffe89a',tip:'「秒」字的右半邊，好像可以拆下來。往右拉拉看。',dir:1,say:[['乙','「秒」拆掉「少」，剩下「禾」。'],['丙','一禾都要快……稻子要跑多快？']]},
 sweet:{c:'柑',a:'木',b:'甘',svg:'#d9a441',ink:'#5b2f17',tip:'罐子上寫著「柑」。右半邊的標籤，翹起來了。往右拉拉看。',dir:1,say:[['丙','「甘」！舔一下……是甜的。'],['乙','標籤只剩「木」了。這罐以後就叫木頭罐。']]}};
const TAKE={fire:'火',few:'少',sweet:'甘'};
const split=k=>{const s=SPLIT[k],half=(t,x,g)=>'<g '+(g?'id="gr" class="grab" role="button" tabindex="0" aria-label="'+t+'"':'')+'><rect x="'+x+'" y="60" width="120" height="180" rx="8" fill="'+s.svg+'" stroke="#0003" stroke-width="4"/><g transform="translate('+(x+60)+' 205) scale(.72 1.200)">'+txt(t,0,0,140,s.ink)+'</g></g>',l=s.dir<0;
 return E.pull({svg:'<rect width="400" height="300" fill="#2a2747"/><circle cx="200" cy="150" r="140" fill="#ffb15c" opacity=".16"/>'+(l?half(s.b,200)+half(s.a,80,1):half(s.a,80)+half(s.b,200,1)),axis:'x',dir:s.dir,dist:l?70:90,tip:s.tip,win:()=>{E.S.f[k]=1;E.close();E.redraw();E.got('part_'+k,()=>E.talk(s.say.concat(got(E.S)===3?[['甲','材料到齊了！回去煮！']]:[])))}})};

/* ========== 煮字 ========== */
const CB={};const cb=(p,c)=>CB[[...p].sort().join('')]=c;
[['火少','炒'],['羊大','美'],['舌甘','甜'],['湯火','燙'],['魚羊','鮮'],['水舌','活'],['水羊','洋'],['水少','沙'],['水大','汰'],['口羊','咩'],['口少','吵'],['水魚','漁'],['火羊','烊'],['火火','炎'],['口口','回'],['宀豕','家'],['宀女','安'],['宀牛','牢'],['宀木','宋'],['口犬','吠'],['口木','呆'],['口牛','告'],['女口','如'],['木木','林']].forEach(x=>cb(...x));
/* 每個字端上桌，會發生什麼事 */
const FX={
 鮮:['好鮮！魚和羊放在一起，香得大家都站了起來。可惜不是客人點的。',''],
 活:['菜活過來了！它從盤子裡跳出來，在桌上跑步。','run'],
 洋:['一大片海洋倒了出來，碗和筷子都在漂。','wave'],
 沙:['吃起來沙沙的，客人的牙齒「喀、喀、喀」。','sand'],
 汰:['「淘汰」的「汰」！鍋子搖搖頭，把不新鮮的字都淘汰掉了。',''],
 咩:['客人張開嘴，只說得出一個字：「咩——」','咩——'],
 吵:['這道菜好吵！一打開蓋子，它就開始唱歌。','啦啦啦！'],
 漁:['一張漁網飛出來，把客人和椅子一起網住了。','net'],
 烊:['「打烊」的「烊」！鐵門嘩啦啦掉下來。「等一下，還不能關門！」','shut'],
 炎:['兩個火疊在一起，整鍋都在冒火！客人的瀏海捲起來了。','fire'],
 回:['盤子自己轉了一圈，又回到廚房。（換個擺法，也可以變成「呂」。）','back'],
 安:['安安從鍋子旁邊探出頭：「有人叫我嗎？」',''],
 牢:['牛關在屋子裡，是「牢」。鍋子四周長出一排欄杆。','bars'],
 宋:['鍋子裡傳來一句：「在下姓宋。」端菜的人嚇了一跳。',''],
 吠:['「汪！」……是鍋子叫的，還是布簾後面叫的？','汪！'],
 呆:['這道菜呆呆的，看著你，一動也不動。（換個擺法，也可以變成「杏」。）',''],
 告:['一口咬掉牛尾巴，是「告」！布簾後面傳來一聲輕輕的「汪」，好像在跟你告狀。','汪！'],
 如:['「如」什麼？這道菜話說到一半，就不說了。','……'],
 林:['鍋子裡長出兩棵樹，小鳥飛來了。','tree']};
const fxArt=k=>({run:'',wave:'<g>'+mv('0 0;-40 0',1.2)+'<path d="M-40 160q20 -26 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V210H-40Z" fill="#3f77c9" opacity=".82"/></g>',sand:'<g>'+mv('0 -30;0 40',.7)+[...Array(40)].map((_,i)=>'<circle cx="'+i*67%400+'" cy="'+i*41%200+'" r="3" fill="#e6c480"/>').join('')+'</g>',net:'<g stroke="#f4ead0" stroke-width="3" fill="none">'+[...Array(17)].map((_,i)=>'<path d="M'+(i*24)+' 10L'+(i*24+70)+' 190M'+(i*24+30)+' 10L'+(i*24-40)+' 190"/>').join('')+'</g>',shut:'<g>'+mv('0 -210;0 -60;0 -60;0 -90;0 -60',1.8)+'<rect width="400" height="210" fill="#8d9a98"/>'+[...Array(8)].map((_,i)=>'<path d="M0 '+(20+i*26)+'H400" stroke="#6d7f80" stroke-width="5"/>').join('')+txt('打烊',200,196,44,'#a53417')+'</g>',fire:'<g>'+mv('0 0;0 -9;0 0',.3)+[0,1,2,3,4,5,6,7].map(i=>'<path d="M'+i*52+' 210Q'+(i*52+8)+' 140 '+(i*52+26)+' 110Q'+(i*52+48)+' 150 '+(i*52+54)+' 210Z" fill="'+['#ee5a2d','#ffb02d'][i%2]+'" opacity=".9"/>').join('')+'</g>',back:'',bars:'<g fill="#22292b">'+[...Array(9)].map((_,i)=>'<rect x="'+(18+i*45)+'" width="11" height="210"/>').join('')+'</g>',tree:'<path d="M196 88V40M296 88V40" stroke="#6f4427" stroke-width="9"/><circle cx="196" cy="34" r="25" fill="#5a8f7b"/><circle cx="296" cy="34" r="25" fill="#5a8f7b"/>'}[k]??(k?'<path d="M40 14H190Q202 14 202 26V52Q202 64 190 64H96L82 80V64H40Q28 64 28 52V26Q28 14 40 14Z" fill="#fffbe9"/>'+txt(k,115,49,28):''));
const oddGlyph=(a,b,x,y)=>'宀'===a||'宀'===b?txt('宀',x,y-26,58)+'<g transform="translate('+x+' '+(y+14)+') scale(1 .72)">'+txt(a==='宀'?b:a,0,0,62)+'</g>':'<g transform="translate('+(x-24)+' '+y+') scale(.56 1)">'+txt(a,0,0,78)+'</g><g transform="translate('+(x+24)+' '+y+') scale(.56 1)">'+txt(b,0,0,78)+'</g>';
const serve=(r,w)=>{const k=r.c&&FX[r.c]?FX[r.c][1]:'',ok=r.ok,anim=k==='run'?mv('0 0;30 -34;60 0;90 -34;60 0;30 -34;0 0',1.6):k==='back'?mv('0 0;0 0;150 -10;150 -10;0 0',2.4):r.c?'':mv('-4 0;4 0;-4 0',.4);
 return box(ok?'#ffd98a':r.c?'#d8cfe6':'#b9c4c0','#8f4f2c',(w?kid(w,40,34,1,ok?'happy':r.c==='鮮'?'happy':r.c?'wow':'shy'):'<g opacity=".7"><path d="M40 168Q36 96 96 90Q156 96 152 168Z" fill="#5a2a30"/><ellipse cx="96" cy="66" rx="42" ry="38" fill="#5a2a30"/><path d="M60 48L52 8L86 32ZM132 48L140 8L106 32Z" fill="#5a2a30"/></g><path d="M10 0H182V168H10Z" fill="#c9402a" opacity=".5"/>')+'<ellipse cx="262" cy="172" rx="96" ry="15" fill="#fff"/><ellipse cx="262" cy="169" rx="70" ry="8" fill="#e6ddc6"/><g>'+anim+(r.c?txt(r.c,262,158,100,ok?'#a53417':'#22201a'):oddGlyph(r.a,r.b,262,152))+'</g>'+(ok?'<g>'+mv('0 6;0 -8;0 6',1.4)+'<path d="M216 62q-9 -13 0 -26t0 -26M262 56q-9 -13 0 -26t0 -26M308 62q-9 -13 0 -26t0 -26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>':'')+fxArt(k))};
/* o：parts 材料、head 上方的點菜單、judge(字) 判斷、done 這道做完了沒 */
const cook=(P,o)=>{let turn=0,last=null;const NEED=9;
 const pz={aid:o.aid(P,()=>pz),
  draw(){const bar=o.bar?o.bar():'';if(P.res)return [bar+serve(P.res,o.who()),o.after()];
   const n=P.in.length;return [bar+o.head()+'<div class="potbox" data-drop="pot" id="pot" tabindex="0" role="button" aria-label="鍋子"><svg viewBox="0 0 400 220"><path d="M70 74H330V136Q330 206 262 206H138Q70 206 70 136Z" fill="#3b444b"/><path d="M70 74H112V136Q114 200 146 206H138Q70 206 70 136Z" fill="#5c6970"/><ellipse cx="200" cy="76" rx="134" ry="44" fill="#22292b"/><ellipse cx="200" cy="80" rx="116" ry="34" fill="'+(n?'#ee9a3c':'#e0b56a')+'"/><g id="swirl">'+P.in.map((c,i)=>'<g transform="translate('+(n>1?146+i*108:200)+' 100)"><circle cy="-18" r="31" fill="#fff" opacity=".9"/>'+txt(c,0,-4,42)+'</g>').join('')+'</g>'+(n>1?'<g id="lad"><path d="M200 82L268 -6" stroke="#8f5a34" stroke-width="13" stroke-linecap="round"/></g>':txt(n?'再放一樣':'放兩樣材料',200,n?180:182,25,'#ffe89a'))+(n>1?txt('手指在鍋子裡繞圈圈',200,180,25,'#ffe89a'):'')+'</svg><i id="pg"></i></div>',
    (o.ask?talkbox(o.ask()):'')+'<div class="pool prt">'+o.parts.map(c=>'<button class="tile" data-drag="'+c+'">'+c+'</button>').join('')+'</div>'+(n?'<button data-a="out">把材料撈出來</button>':'')+(o.tip?'<p class="tip" style="margin:0;text-align:center">'+o.tip+'</p>':'')]},
  ready(){const el=$('pot');if(!el)return;turn=0;last=null;let pid=null;const ang=e=>{const r=el.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height*.4,e.clientX-r.left-r.width/2)};
   const add=d=>{if(P.in.length<2||turn>=NEED)return;const b=turn;turn+=d;$('pg').style.width=Math.min(100,turn/NEED*100)+'%';$('swirl').setAttribute('transform','rotate('+turn*40+' 200 82)');const l=$('lad');if(l)l.setAttribute('transform','translate('+Math.cos(turn*1.4)*44+' '+Math.sin(turn*1.4)*14+')');if((b/1.6|0)!==(turn/1.6|0))E.snd('stir');if(turn>=NEED)fin()};
   el.onpointerdown=e=>{if(P.in.length<2||pid!==null)return;pid=e.pointerId;last=ang(e);add(.7);try{el.setPointerCapture(e.pointerId)}catch(x){}};
   el.onpointermove=e=>{if(last===null||e.pointerId!==pid)return;const a=ang(e);let d=Math.abs(a-last);if(d>Math.PI)d=2*Math.PI-d;last=a;add(d)};
   el.onpointerup=el.onpointercancel=e=>{if(e.pointerId===pid){last=null;pid=null}};el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();add(2)}}},
  tap(v){pz.drop(v)},drop(v){if(!o.parts.includes(v)||P.res)return;if(P.in.length>1)return E.msg('鍋子滿了，先攪一攪。');P.in.push(v);E.snd('drop');E.draw(P.in.length>1?'繞圈圈，攪一攪！':'')},
  act:Object.assign({out(){P.in=[];E.snd('tap');E.draw()},again(){P.in=[];P.res=null;E.draw()}},o.act||{})};
 const fin=()=>{const [a,b]=P.in,c=CB[[a,b].sort().join('')]||'';E.snd('puff');const r={c,a,b};const [ok,m]=o.judge(c,a,b);r.ok=ok;P.res=r;dishLog(c,!c);E.later(()=>{E.snd(ok?'win':c?'boing':'no');E.draw(m)},450)};
 return pz};
const ORD=[
 {w:'萱',c:'美',p:'羊大',say:'我要一份拍起來最好看的。聽說要用很大隻的羊。',ok:'好美！小萱拍了三十張照片，才肯開始吃。'},
 {w:'樂',c:'炒',p:'火少',say:'火要開大，油放少一點，鍋子要一直翻，一直翻。',ok:'鍋子一翻，香味衝到天花板。阿樂連盤子都舔乾淨了。'},
 {w:'霖',c:'燙',p:'湯火',say:'我要一碗剛從火上端下來的湯。端的人要小心喔。',ok:'好燙！霖霖吹了二十下，一口一口喝光光。'},
 {w:'謙',c:'甜',p:'舌甘',say:'不要鹹的，不要辣的。舌頭一碰到，就會笑出來的那種。',ok:'甜的！謙謙的舌頭先笑，嘴巴才跟著笑。'}];
const oddSay=['我們四個都不認識這個字。它自己也不太確定。','這個字好像還沒長好，走路一跛一跛的。','客人看了看字，字也看了看客人。'];
const pCook=()=>{const S=E.S,P=S.p.cook=S.p.cook||{c:0,ok:[0,0,0,0],in:[],res:null,bad:0},cur=()=>ORD[P.c];
 return cook(P,{parts:['羊','火','口','大','湯','水','舌','少','魚','甘'],who:()=>cur().w,
  bar:()=>'<div class="chips">'+ORD.map((o,i)=>'<button class="'+(i===P.c?'cur':'')+(P.ok[i]?' fin':'')+'" data-a="o:'+i+'">'+names[o.w]+(P.ok[i]?'　'+o.c:'')+'</button>').join('')+'</div>',
  head:()=>'<div class="ordr"><span>'+face[cur().w]+'</span><p><b>'+names[cur().w]+'說</b>'+cur().say+'</p></div>',ask:()=>'客人的話裡，藏著哪兩樣材料？',tip:'煮錯也沒關係，端出去看看會怎樣。',
  after:()=>P.res.ok?(P.ok.every(v=>v)?'<button class="go" data-a="all">前菜都上完了</button>':'<button class="go" data-a="nx">下一位客人</button>'):'<button class="go" data-a="again">洗鍋子，再煮一次</button>',
  judge(c,a,b){if(c===cur().c){P.ok[P.c]=1;P.bad=0;return [1,cur().ok]}P.bad+=c?.5:1;const x=ORD.find(o=>o.c===c);if(x)return [0,'這是「'+c+'」！可是'+names[cur().w]+'說：「我沒有點這個。」'+(P.ok[ORD.indexOf(x)]?'':'也許是別人要的。')];return [0,(c?'「'+c+'」！'+FX[c][0]:'「'+a+'」加「'+b+'」……'+oddSay[Math.floor(P.bad)%3])+many(P.bad)]},
  act:{o(i){P.c=+i;P.in=[];P.res=P.ok[i]?{c:ORD[i].c,ok:1}:null;E.snd('page');E.draw()},nx(){P.c=P.ok.findIndex(v=>!v);P.in=[];P.res=null;E.draw()},
   all(){PART.forEach(p=>E.lose('part_'+p));step(1,['前菜全部上完了','美、炒、燙、甜'],[['萱','好好吃……可是只有一個字，吃不飽耶。'],['樂','下一道！下一道！'],['','蒸籠「噗噗噗」冒出白煙，蓋子上寫著一個大大的「包」。'],['丙','包子！我負責試吃！']])}},
  aid:(P,z)=>({jiang:()=>P.ok[P.c]||P.res?0:'這一道，一定要放「'+cur().p[0]+'」。',kid:()=>P.ok[P.c]||P.res?0:'我剛剛偷吃過了，裡面沒有「'+(P.c===3?'口':'水')+'」，也沒有「魚」。',rich(){const n=P.in.filter(c=>!cur().p.includes(c));if(!n.length||P.res)return 0;P.in=P.in.filter(c=>cur().p.includes(c));E.draw();return '「'+n.join('」「')+'」不是這道菜的材料，我撈出來了。'}})})};

/* ========== 包子：同一個「包」，換一個偏旁 ========== */
const BAO={火:'炮',手:'抱',足:'跑',水:'泡',食:'飽'};
const TALE=['客人等太久，肚子餓得像在放鞭',0,'。哲哲',1,'著一大疊碗，',2,'進廚房。晴晴',3,'好四杯熱茶，再端出剛蒸好的包子，讓每位客人都吃得好',4,'。'],TA=['火','手','足','水','食'];
const TW=[{手:'肚子不會抱人啦。',足:'肚子跑掉了，客人在後面追。',水:'肚子裡面一直冒泡泡。',食:'還沒吃就飽了？那可以下班了。'},{火:'碗「砰」一聲，全部炸飛了！',足:'碗自己跑掉了，哲哲在後面追。',水:'哲哲把碗泡進水裡，泡了三個小時。',食:'哲哲把一疊碗吃掉了！牙齒還好嗎？'},{火:'哲哲「咻」一聲飛進廚房，牆上多了一個洞。',手:'抱進廚房？是誰抱誰？',水:'廚房淹水了，哲哲游泳進去。',食:'哲哲飽到走不進廚房的門。'},{火:'茶杯爆炸了，晴晴的頭髮全部豎起來。',手:'晴晴抱著四杯熱茶，捨不得給客人。',足:'四杯茶排成一隊，跑出去了。',食:'茶喝飽了，躺在桌上不想動。'},{火:'客人吃得好像要爆炸了。',手:'大家吃完抱在一起，可是肚子還是空的。',足:'大家吃完就跑，沒有人付錢！',水:'大家的嘴巴一直冒泡泡，沒辦法說話。'}];
const pBao=()=>{const P=E.S.p.bao=E.S.p.bao||{v:['','','','',''],c:0,n:0};const mix=E.shuffle(TA),ok=i=>P.v[i]===TA[i];
 const pz={aid:{jiang(){const i=TA.findIndex((_,k)=>!ok(k));if(i<0)return 0;pz.drop(TA[i],i);return 1},kid:()=>'偏旁會偷偷告訴你意思：要用手的，要用腳的，要用水的……',rich:()=>0},
  draw:()=>['<div class="bao"><svg viewBox="0 0 400 120">'+[0,1,2,3,4].map(i=>'<g transform="translate('+(48+i*76)+' 66)"><path d="M-34 26Q-38 -20 0 -28Q38 -20 34 26Q0 36 -34 26Z" fill="'+(ok(i)?'#fff':'#e6ddc6')+'"/><path d="M-10 -22Q0 -36 10 -22M-20 -14Q-12 -22 -8 -8M20 -14Q12 -22 8 -8" fill="none" stroke="#b9a878" stroke-width="3"/>'+txt(ok(i)?BAO[TA[i]]:'包',0,20,30,ok(i)?'#a53417':'#8d7a55')+'</g>').join('')+'</svg></div><p class="tale" id="tale">'+TALE.map(x=>typeof x==='string'?x:'<button class="'+(ok(x)?'ok':P.c===x?'cur':'')+'" '+(ok(x)?'':'data-drop="'+x+'" data-a="sel:'+x+'"')+'>'+(P.v[x]?BAO[P.v[x]]:'包')+'</button>').join('')+'</p>',talkbox('這句話裡的動作，要用到什麼？')+'<div class="pool prt">'+mix.map(c=>'<button class="tile" data-drag="'+c+'"'+(TA.some((t,i)=>t===c&&ok(i))?' disabled style="opacity:.3"':'')+'>'+c+'</button>').join('')+'</div><p class="tip" style="margin:0;text-align:center">把餡料放進包子，它就會變成另一個字。</p>'],
  tap(v){pz.drop(v,P.c)},drop(v,i){i=+i;if(ok(i)||!BAO[v])return;P.v[i]=v;P.c=i;if(ok(i)){E.snd('ok');const n=TA.findIndex((_,k)=>!ok(k));if(n>=0)P.c=n;E.draw('「'+BAO[v]+'」！包子點點頭。');if(n<0)E.later(()=>step(2,['一籠包子，五種味道','炮、抱、跑、泡、飽'],[['霖','包子好好吃。可是……只有一口。'],['謙','我們還想吃紅豆包，要大顆的！'],['乙','紅豆包要自己做。冰箱旁邊有一臺天平，先把材料秤好。']]),1300);return}P.n++;E.snd('boing');E.draw(TW[i][v]+many(P.n));E.later(()=>{P.v[i]='';E.draw(TW[i][v]+many(P.n))},1500)},
  act:{sel(i){P.c=+i;E.draw()}}};return pz};

/* ========== 天平：半斤八兩 ========== */
const WT=[['半斤',8],['八兩',8],['四兩',4],['二兩',2],['一兩',1]],REC=[['麵粉','半斤',16,'#f4ead0'],['紅豆','三兩',6,'#8c2f39'],['糖','一兩',2,'#fff']];
const pScale=()=>{const P=E.S.p.scale=E.S.p.scale||{c:0,on:[0,0,0,0,0],ok:[0,0,0],n:0,v:''};const sum=()=>WT.reduce((a,w,i)=>a+(P.on[i]?w[1]:0),0),all=()=>P.ok.every(v=>v);
 const art=()=>{const t=sum(),a=Math.min(16,t)*.9,on=WT.filter((_,i)=>P.on[i]),r=REC[P.c],y=k=>k*Math.sin(a*Math.PI/180)*128;return '<svg viewBox="0 0 400 220" class="show"><rect width="400" height="220" fill="#4b3a63"/><path d="M150 214H250L232 186H168Z" fill="#d9a441"/><path d="M200 190V52" stroke="#d9a441" stroke-width="13"/><g transform="rotate('+a+' 200 56)"><path d="M72 56H328" stroke="#e8bd58" stroke-width="11" stroke-linecap="round"/></g><circle cx="200" cy="54" r="13" fill="#ffdf7a"/><g transform="translate(74 '+(56-y(1))+')"><path d="M0 0L-40 74M0 0L40 74" stroke="#d9c79c" stroke-width="3"/><path d="M-50 74H50Q40 100 0 100Q-40 100 -50 74Z" fill="#e8bd58"/>'+txt(r[0]+'？',0,68,20,'#c9f0e4')+'</g><g transform="translate(326 '+(56+y(1))+')"><path d="M0 0L-40 74M0 0L40 74" stroke="#d9c79c" stroke-width="3"/><path d="M-50 74H50Q40 100 0 100Q-40 100 -50 74Z" fill="#e8bd58"/>'+on.map((w,i)=>'<g transform="translate('+(-34+i*17+(5-on.length)*8.5)+' 74)"><rect x="-8" y="'+(-14-w[1]*3)+'" width="16" height="'+(14+w[1]*3)+'" rx="3" fill="#6d7f80"/></g>').join('')+txt(t+' 兩',0,95,16,'#3a2208')+'</g></svg>'};
 const big=k=>box('#f6d79a','#8f4f2c',k==='big'?'<g>'+mv('0 0;0 -4;0 0',.7)+'<path d="M96 178Q70 20 230 16Q390 20 372 178Z" fill="#fff"/><circle cx="200" cy="96" r="7"/><circle cx="268" cy="96" r="7"/><path d="M212 122Q234 142 256 122" fill="none" stroke="#22201a" stroke-width="5"/></g>'+kid('萱',6,44,.9,'wow'):k==='tiny'?kid('謙',36,40,.94,'ask')+'<g>'+mv('0 0;60 0;0 0',4)+'<path d="M230 166q0 -13 13 -13t13 13Z" fill="#fff"/><path d="M226 172h34" stroke="#22201a" stroke-width="4"/><circle cx="222" cy="170" r="5"/></g>'+txt('螞蟻搬走了',274,120,22):kid('萱',16,42,.86,'happy')+kid('樂',110,42,.86,'happy')+kid('霖',206,42,.86,'angry')+kid('謙',302,42,.86,'angry'));
 const pz={aid:{jiang(){if(all())return 0;return '「'+REC[P.c][0]+'」要秤 '+REC[P.c][2]+' 兩。'},kid:()=>'食譜寫的是兩人份，可是坐在外面的有四個人喔。',rich(){const d=sum()-REC[P.c][2];return !d||all()?0:d>0?'多了 '+d+' 兩。':'少了 '+-d+' 兩。'}},
  draw(){const r=REC[P.c],t=sum();return ['<div class="recipe"><b>紅豆包　兩人份</b>'+REC.map((x,i)=>'<span class="'+(P.ok[i]?'fin':i===P.c?'cur':'')+'">'+x[0]+' '+x[1]+(P.ok[i]?' ✓':'')+'</span>').join('')+'<em>天平上刻著：一斤＝十六兩</em></div>'+(P.v?big(P.v):art()),
   P.v?'<button class="go" data-a="back">倒掉重秤</button>':talkbox('外面坐了四位客人。'+r[0]+'要秤多少？')+'<p class="tip" style="margin:0;text-align:center;font-size:18px;color:var(--gold)">目前右盤：<b>'+t+' 兩</b></p><div class="pool wt">'+WT.map((w,i)=>'<button class="tile'+(P.on[i]?' on':'')+'" data-a="w:'+i+'" aria-pressed="'+!!P.on[i]+'">'+w[0]+'</button>').join('')+'</div><p class="tip" style="margin:0;text-align:center">先放砝碼，等一下再倒材料。再點一下，可以拿下來。</p><button class="go" data-a="put">'+r[0]+'秤好了</button>']},
  act:{w(i){P.on[i]=P.on[i]?0:1;E.snd('lock');E.draw()},back(){P.v='';P.on=[0,0,0,0,0];E.snd('tap');E.draw()},
   put(){const r=REC[P.c],t=sum(),d=t-r[2];if(!t)return E.shake('msg','天平上什麼都沒有。');if(!d){P.ok[P.c]=1;P.n=0;P.on=[0,0,0,0,0];E.snd('ok');const k=P.ok.findIndex(v=>!v);if(k>=0)P.c=k;E.draw(k<0?'三樣材料都秤好了！':r[0]+' '+(r[2]===16?'一斤，也就是 16 兩。半斤和八兩，一樣重！':r[2]+' 兩，剛剛好。'));if(k<0)E.later(()=>step(3,['四人份的紅豆包','麵粉一斤、紅豆六兩、糖二兩'],[['','四顆圓滾滾的紅豆包出爐了，上面還冒著煙。'],['丙','半斤和八兩一樣重……那我和哲哲也是半斤八兩嗎？'],['甲','我比較重。'],['','四位客人吃完紅豆包，突然一起嘆氣，好像有話想說。']]),1200);return}
    P.n++;if(t*2===r[2]){P.v='half';E.snd('boing');E.draw('只夠兩個人吃！另外兩位客人正瞪著你。');return}P.v=d>0?'big':'tiny';E.snd('boing');E.draw((d>0?'太多了！包子一直長大，快把小萱擠出門了。':'太少了，包子小到被螞蟻搬走。')+(P.n>1?'　提示：兩人份變四人份，要 × 2。':'')+many(P.n))}}};return pz};

/* ========== 看著辦：吃的不是食物 ========== */
const EAT=[
 {w:'萱',a:'香',say:'分組的時候，每一組都搶著要我。',m:'happy'},
 {w:'樂',a:'虧',say:'我拿十張卡片，只跟人家換到一張。',m:'angry'},
 {w:'霖',a:'驚',say:'門一打開，全班跳出來大喊生日快樂！',m:'wow'},
 {w:'謙',a:'力',say:'三十本課本，一個人搬上五樓，腿一直抖。',m:'shy'}];
const DISH=['香','虧','驚','力','醋','苦'],MEAN={香:'「吃香」是很受歡迎，大家都想要。',虧:'「吃虧」是付出很多，得到很少。',驚:'「吃驚」是突然嚇了一跳。',力:'「吃力」是很費力氣，做起來很辛苦。',醋:'「吃醋」是看到別人更得寵，心裡酸酸的。',苦:'「吃苦」是忍受辛苦的日子。'};
const LIT={香:'客人聞了聞盤子，什麼都沒有。',虧:'盤子裡少了一塊，客人更不開心了。',驚:'蓋子一掀，跳出一隻彈簧青蛙！',力:'盤子重到桌腳都彎了。',醋:'客人喝了一大口醋，臉皺成一顆梅子。',苦:'是苦瓜！客人的眉毛打結了。'};
const pEat=()=>{const P=E.S.p.eat=E.S.p.eat||{v:['','','',''],ok:[0,0,0,0],n:0};const mix=E.shuffle(DISH);
 const pz={aid:{jiang(){const i=P.ok.findIndex(v=>!v);if(i<0)return 0;pz.drop(EAT[i].a,i);return 1},kid:()=>'有兩盤是多的：「醋」和「苦」，今天沒有人點。',rich:()=>0},
  draw:()=>['<p class="lead">聽聽客人的心事。他們今天「吃」了什麼？</p><div class="shots">'+EAT.map((g,i)=>'<div class="pho '+(P.ok[i]?'fin':'')+'" '+(P.ok[i]?'':'data-drop="'+i+'"')+'><svg viewBox="0 0 160 104"><rect width="160" height="104" fill="'+['#f2c8b0','#f6d79a','#cfe0ea','#d8d3e8'][i]+'"/>'+kid(g.w,34,2,.86,P.ok[i]?g.m:'calm')+'</svg><p>「'+g.say+'」</p><strong>'+names[g.w]+'吃<em>'+(P.v[i]||'□')+'</em></strong></div>').join('')+'</div>',talkbox('你們有沒有遇過一樣的事？')+'<p class="tip" style="margin:0;text-align:center">點一下下面的字，再點客人（或直接拖過去）。</p><div class="pool prt">'+mix.filter(d=>!EAT.some((g,i)=>P.ok[i]&&g.a===d)).map(d=>'<button class="tile" data-drag="'+d+'">'+d+'</button>').join('')+'</div>'],
  drop(v,i){i=+i;const g=EAT[i];if(P.ok[i]||!DISH.includes(v))return;P.v[i]=v;const md=v===g.a?({happy:'happy',wow:'ask',shy:'shy',angry:'calm'}[g.m]||'radio_ok'):'funny';E.speak(names[g.w]+'吃'+v,md);if(v===g.a){P.ok[i]=1;P.n=0;E.snd('ok');E.draw(MEAN[v]);if(P.ok.every(x=>x))E.later(()=>step(4,['四位客人的心事','吃香、吃虧、吃驚、吃力'],[['霖','說出來，肚子就不脹了。'],['樂','我飽了！'],['','四位客人的背後，慢慢長出了影子。'],['丁','他們本來沒有影子……是因為他們在作夢？'],['乙','那布簾後面那一位呢？他從一開始，就有影子。']]),1700);return}P.n++;E.snd('boing');E.draw(LIT[v]+'　'+MEAN[v]+'跟這位客人說的一樣嗎？')}};return pz};

/* ========== 最後一位客人 ========== */
const pLast=()=>{const S=E.S,P=S.p.last=S.p.last||{in:[],res:null,n:0};
 return cook(P,{parts:['女','豕','口','宀','牛','木','犬'],who:()=>null,
  head:()=>'<div class="ordr"><span>'+'<svg viewBox="0 0 64 74"><rect width="64" height="74" rx="10" fill="#c9402a"/><path d="M12 74Q12 48 32 46Q52 48 52 74Z" fill="#3d1c22"/><ellipse cx="32" cy="36" rx="17" ry="15" fill="#3d1c22"/><path d="M18 28L14 10L28 22ZM46 28L50 10L36 22Z" fill="#3d1c22"/></svg></span><p><b>布簾下面遞出來的紙條</b>我想吃一道很久沒吃到的菜。它有屋頂，下雨也不會淋溼。天黑了，大家都會回去找它。</p></div>',
  ask:()=>'天黑了，你最想回去哪裡？',tip:'「宀」是屋頂。「豕」就是豬。',
  after:()=>P.res.ok?'<button class="go" data-a="give">端到布簾前面</button>':'<button class="go" data-a="again">洗鍋子，再煮一次</button>',
  judge(c,a,b){if(c==='家')return [1,'「家」。鍋子裡沒有香味，只有一點點暖。'];P.n++;const s=[a,b].sort().join('');if(s===['宀','犬'].sort().join(''))return [0,'屋頂下面，坐著一隻狗。我們都沒看過這個字。……可是布簾後面，安靜了好久好久。'];return [0,(c?'「'+c+'」！'+FX[c][0]:'「'+a+'」加「'+b+'」……'+oddSay[P.n%3])+(P.n>1&&!P.in.includes('宀')?'　紙條上說，它有屋頂。':'')+many(P.n)]},
  act:{give(){ending()}},
  aid:P=>({jiang:()=>P.res?0:'一定要有屋頂，也就是「宀」。',kid:()=>P.res?0:'古早時候，屋子裡養著豬，就知道裡面有人住。',rich(){const n=P.in.filter(c=>!'宀豕'.includes(c));if(!n.length||P.res)return 0;P.in=P.in.filter(c=>'宀豕'.includes(c));E.draw();return '「'+n.join('」「')+'」我撈出來了。'}})})};

/* ========== 師長：他們也在作夢 ========== */
const T={jiang:['姜主任','我來檢查，冰箱的門有沒有關好。'],kid:['KID 老師','噓！米缸裡面最暖和。'],rich:['RICH 老師','本店常客，吃到相片都掛上去了。']};
const SAY={
 jiang:[['甲','姜主任！帶我們出去！'],['姜','我在家裡睡覺啊。你們是我夢到的，要怎麼帶？'],['丁','所以是我們在您的夢裡，還是您在我們的夢裡？'],['姜','這個問題太難了。試吃券給你們，先吃再想。']],
 kid:[['丙','KID 老師，您怎麼躲在米缸裡？'],['凱','作夢還要躲主任，我也很累。'],['乙','主任就在旁邊的冰箱喔。'],['凱','……試吃券拿去，你們沒看到我。']],
 rich:[['乙','RICH 老師，您常常來這裡吃飯？'],['師','每次改作業改到睡著，就會來。'],['甲','那您知道怎麼出去嗎？'],['師','吃飽就會醒啊。這張給你們。']]};
const tch=S=>['kid','jiang','rich'].filter(k=>S.f['t_'+k]).length;
const meet=(k,f)=>{const S=E.S,nw=!S.f['t_'+k];S.f['t_'+k]=1;E.save();E.snd('win');E.over('<div class="card"><div class="who"><img src="'+IMG[k]+'" alt="'+T[k][0]+'"></div><h2>找到'+(k==='jiang'?'':' ')+T[k][0]+'了！</h2><p>「'+T[k][1]+'」</p><button class="go" data-a="bye">揮揮手</button></div>');bye=()=>{if(f)f();E.redraw();if(nw)E.talk(SAY[k],()=>E.got('c_'+k))}};
const pFridge=()=>E.pull({svg:'<rect width="400" height="300" fill="#6d7f80"/><rect x="70" y="10" width="260" height="284" fill="#7fb0b5"/><path d="M70 100H330" stroke="#fff" stroke-width="6"/><svg x="70" y="10" width="260" height="284"><image href="'+IMG.jiang+'" x="82" y="20" width="106" height="330"/></svg><g id="gr" class="grab" role="button" tabindex="0" aria-label="冰箱門"><rect x="62" y="2" width="276" height="298" rx="8" fill="#c4d8d5"/><rect x="300" y="90" width="15" height="120" rx="7" fill="#6d7f80"/>'+txt('隨手關門',180,150,34,'#a53417')+'</g>',axis:'x',dir:-1,dist:130,tip:'冰箱裡有腳步聲。抓住把手，往左拉開。',win:()=>meet('jiang',()=>E.close())});
const pJar=()=>E.pull({svg:'<rect width="400" height="300" fill="#4b3a63"/><svg x="110" y="30" width="180" height="150"><image href="'+IMG.kid+'" x="34" y="8" width="112" height="352"/></svg><path d="M80 170H320Q352 250 310 300H90Q48 250 80 170Z" fill="#7a4a2c"/>'+txt('米',200,264,64,'#ffe89a')+'<g id="gr" class="grab" role="button" tabindex="0" aria-label="米缸的蓋子"><path d="M66 178V60Q66 34 92 34H308Q334 34 334 60V178Z" fill="#c08a55"/><rect x="170" y="18" width="60" height="22" rx="8" fill="#8f5a34"/>'+txt('蓋子',200,122,34,'#6f4427')+'</g>',axis:'y',dir:-1,dist:120,tip:'米缸裡有人在打呼。把蓋子往上拉。',win:()=>meet('kid',()=>E.close())});

/* ========== 結局 ========== */
const LINE=['黑狗的家，營業中。','肚子餓的時候，記得回來。','今天也辛苦了，多吃一點。'];
const ending=()=>{const S=E.S,w1=E.won('midnight'),w2=E.won('news'),who=w1&&w2?'竟然是國文教室和校刊社那隻小小的黑狗——<b>默</b>！':w1?'竟然是國文教室那隻小小的黑狗——<b>默</b>！':w2?'竟然是校刊社那隻小小的黑狗<b>總編輯</b>！':'是一隻小小的<b>黑狗</b>。',btn=w1&&w2?'默、總編輯，又是你！':w1?'默，原來是你！':w2?'總編輯，原來是你！':'原來是你！';E.close();E.look(3);E.redraw();E.talk([['','一碗熱熱的「家」，推進布簾底下。'],['','影子低下頭。喀滋、喀滋、喀滋。'],['丁','那個影子……耳朵尖尖的。'],['','布簾自己慢慢拉開了。']],()=>{S.f.open=1;E.redraw();E.snd('door');E.over('<div class="card">'+boxDog(0)+'<p>巨大的影子，是蠟燭照出來的。坐在後面的，'+who+'</p><button class="go" data-a="end:1">'+btn+'</button></div>')})};
const boxDog=n=>'<svg viewBox="0 0 400 230" class="show"><rect width="400" height="230" fill="#ffcf7a"/><path d="M0 0H70Q44 120 78 230H0ZM400 0H330Q356 120 322 230H400Z" fill="#a53417"/><rect y="186" width="400" height="44" fill="#8f4f2c"/><g transform="translate(-172 -352) scale(1.250)">'+DOG+'</g><path d="M250 172H330Q326 206 290 206Q254 206 250 172Z" fill="#3f7f8c"/>'+(n?'':txt('家',290,166,46,'#a53417'))+'</svg>';
const END={1(){E.over('<div class="card">'+boxDog(1)+'<p>碗空了。黑狗沒有走。牠看看碗，再看看你們。</p><p>「我們煮的『家』，好像不夠吃。」</p><p>安安蹲下來，把地上那個小碗擦乾淨，放在爐子旁邊最暖的地方。</p><button class="go" data-a="end:2">「以後，這裡就是你的家。」</button></div>');E.snd('lick')},
 2(){E.hideOver();E.talk([['','「鈴鈴鈴——」是鬧鐘的聲音。'],['丁','不是我！'],['萱','啊，要起床了。明天學校見！'],['','四位客人一個一個變淡，最後只剩下四個空空的盤子。'],['甲','鐵門開了！'],['乙','等一下。招牌翻過來，後面還是空白的。']],()=>END[3]())},
 3(){E.over('<div class="card"><h2>幫食堂的招牌寫一句話</h2><p>大家一起選。明天晚上，客人會看到。</p>'+LINE.map((l,i)=>'<button data-a="last:'+i+'">'+l+'</button>').join('')+'</div>')},
 4(){E.win();E.redraw();result()}};
const result=()=>{const S=E.S,t=E.stats(),d=S.f.dish||[],pn=Math.max(t.hints,S.f.pcnt||0);E.over('<div class="card"><div class="mcard"><h2>深夜字食堂</h2><p>今晚煮出來的字</p><div class="dishes">'+d.map(c=>'<span>'+c+'</span>').join('')+'</div><p class="ads">'+(d.length>13?'整本菜單都快被你們煮完了！':'還有很多字沒煮過，下次再來試。')+(S.f.odd?'<br>煮出沒有人認識的字：'+S.f.odd+' 次':'')+'</p>'+(tch(S)>2?'<div class="who all sm"><img src="'+IMG.kid+'" alt="KID 老師"><img src="'+IMG.rich+'" alt="RICH 老師"><img src="'+IMG.jiang+'" alt="姜主任"></div><p class="ads">三位師長早上起床，都說昨晚吃得好飽。</p>':'')+'<p class="sign">'+LINE[S.f.last||0]+'</p><p class="ads">今晚的廚師：哲哲、晴晴、安安、鈴鈴<br>花了 '+t.min+' 分 '+t.sec+' 秒，翻了 '+pn+' 頁老菜單，<span style="white-space:nowrap">找到 '+tch(S)+'／3 位師長</span></p></div><button class="go" data-a="leave">回到走廊</button></div>')};

/* ========== 老菜單：字被醬油弄糊，拆成兩半，要拼回去才看得懂 ========== */
const hints=S=>{const s=S.step;return [
 S.f.fire&&S.f.few&&S.f.sweet?{id:'f1',list:[['客人〔言＋兌〕的話，每句都〔艹＋臧〕著材料','客人說的話，每句都藏著材料。'],['小〔艹＋宣〕要大的羊，阿樂要火大油少','小萱要大隻的羊（羊＋大），阿樂要火大油少（火＋少）。'],['霖霖要〔氵＋昜〕放在火上，謙謙要〔舌＋甘〕','霖霖要湯放在火上（湯＋火），謙謙要「舌」加「甘」。']]}:{id:'f0',list:[['少了三樣〔木＋才〕〔米＋斗〕','少了三樣材料：火、少、甘。'],['有些字〔扌＋斥〕開，就有材料','有些字拆開，就有材料。看看招牌和標籤。'],['〔火＋登〕籠、時〔金＋童〕下面、〔缶＋雚〕子','燈籠、時鐘下面、罐子。']]},
 {id:'f2',list:[['看〔亻＋扁〕旁，就知道〔音＋心〕思','看偏旁，就知道意思。'],['用手〔扌＋包〕，用腳〔足＋包〕','用手抱，用腳跑。'],['放鞭〔火＋包〕，〔氵＋包〕茶，吃〔食＋包〕','放鞭炮，泡茶，吃飽。']]},
 {id:'f3',list:[['食〔言＋普〕是兩人份，客人有四個','食譜是兩人份，客人有四個，所以要 × 2。'],['半斤和八兩一〔木＋羕〕重，一斤是十六兩','半斤就是八兩，一斤就是十六兩。'],['麵〔米＋分〕十六、〔糸＋工〕豆六、糖二','麵粉 16 兩、紅豆 6 兩、糖 2 兩。']]},
 {id:'f4',list:[['不是〔亻＋故〕菜，是客人的心事','不是做菜，是客人的心事。'],['大家〔扌＋倉〕著要，叫吃香','大家搶著要，叫吃香。拿到很少，叫吃虧。'],['〔口＋赫〕一跳是吃驚，很累是吃力','嚇一跳是吃驚，很累是吃力。']]},
 {id:'f5',list:[['天黑了，大家都會〔囗＋口〕去的地方','天黑了，大家都會回去的地方。'],['屋〔丁＋頁〕是宀，下面養著〔豕＋者〕','屋頂是「宀」，下面養著豬。'],['宀加豕，就是我們的〔宀＋豕〕','「宀」加「豕」，就是我們的「家」。']]}][s]};
const smear=t=>t.replace(/〔(.+?)〕/g,(m,x)=>'<i class="sp">'+x.replace('＋','</i><i class="sp">')+'</i>');
const ask=()=>{const S=E.S,h=hints(S),n=S.hint[h.id]||0,m=h.list[n];E.over('<div class="card"><h2>老菜單</h2>'+h.list.slice(0,n).map(x=>'<div class="memo ok">'+x[1]+'</div>').join('')+(S.f.page===h.id&&m?'<div class="memo">'+smear(m[0])+'</div><p>有些字被醬油弄糊，裂成兩半了。全組一起拼回去，唸唸看！</p><button class="go" data-a="readt">拼出來了</button>':m?'<p>'+(n?'後面還有一頁，黏黏的。':'這本菜單好舊，封面都是油。')+'</p><button class="go" data-a="pullt">翻一頁</button>':'<p>後面都黏在一起，翻不開了。</p>')+'<button data-a="hide">回去</button></div>')};

/* ========== 場景設定 ========== */
const chip=(c,k)=>'<rect x="8" y="8" width="44" height="44" rx="8" fill="'+k+'"/><rect x="13" y="13" width="34" height="34" fill="#f4ead0"/>'+txt(c,30,40,28);
const card=(k,c)=>'<path d="M6 14H54V22A6 6 0 0 0 54 38V46H6V38A6 6 0 0 0 6 22Z" fill="'+c+'"/><rect x="13" y="17" width="34" height="26" fill="#fff"/><svg x="13" y="17" width="34" height="26" viewBox="0 0 34 26"><image href="'+IMG[k]+'" x="0" y="1" width="34" height="90"/></svg>';
let toastT=0;const toast=(k,t)=>{let d=$('toast');if(!d){d=document.createElement('div');d.id='toast';$('game').append(d)}d.innerHTML='<b>'+names[k]+'</b>'+t;d.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>d.hidden=true,7000)};
const NUD={lamp:['乙','門口那個燈籠的字，是不是有「火」？'],sec:['丁','時鐘下面的牌子，好像有一個字鬆掉了。'],orange:['丙','架子上有一罐蜜餞，標籤翹翹的……'],pot:['甲','材料都在爐子那邊，去煮煮看！'],steamer:['丙','蒸籠在冒煙，再不去就蒸過頭了！'],scale:['乙','冰箱旁邊有天平，要秤紅豆包的材料。'],guests:['丁','客人好像有心事，去聽聽看吧。'],booth:['甲','只剩布簾後面那一位了。']};
E.rooms.food={id:'food',names,face,photo:{師:IMG.rich,姜:IMG.jiang,凱:IMG.kid},walls:[wall0,wall1,wall2,wall3],card:'試吃券',
 helper:{name:'老菜單',svg:'<svg viewBox="0 0 32 32"><path d="M6 3H26V29H6Z" fill="#a53417"/><path d="M10 7H22V25H10Z" fill="#f4ead0"/><path d="M12 11H20M12 15H20M12 19H17" stroke="#8d7a55" stroke-width="2"/></svg>'},ask,hints,
 goal:S=>S.done?'':S.step===0?(!S.f.seen?'看看爐子上的大鍋子':got(S)<3?'拆開招牌上的字，找材料 '+got(S)+'／3':'照客人的話，煮出四道前菜'):['','幫包子加上對的偏旁','秤出四人份的紅豆包','聽聽客人的心事','煮出最後一道菜'][S.step],
 items:{
  part_fire:{name:'火',tip:'從「燈」拆下來的，熱熱的。',svg:chip('火','#d9402a')},part_few:{name:'少',tip:'從「秒」拆下來的，輕輕的。',svg:chip('少','#3f7f8c')},part_sweet:{name:'甘',tip:'從「柑」拆下來的，黏黏的。',svg:chip('甘','#d9a441')},
  rag:{name:'抹布',tip:'再厚的油都擦得掉。',svg:'<path d="M8 16Q28 6 52 16L54 46Q30 56 6 46Z" fill="#7fc79f"/><path d="M12 24Q30 16 50 24M11 34Q30 26 51 34" stroke="#5a9c78" stroke-width="3" fill="none"/>'},
  stick:{name:'一根筷子',tip:'只有一根。另一根不知道跟誰走了。',svg:'<path d="M10 52L50 8" stroke="#c9824a" stroke-width="7" stroke-linecap="round"/><path d="M42 17L50 8" stroke="#d9402a" stroke-width="7" stroke-linecap="round"/>'},
  soy:{name:'空醬油瓶',tip:'一滴都不剩，搖起來有回音。',svg:'<path d="M18 54V28Q18 20 25 17V8H35V17Q42 20 42 28V54Z" fill="#5b3216"/><rect x="20" y="32" width="20" height="13" fill="#d9402a"/>'},
  zero:{name:'零號的號碼牌',tip:'「零號客人，請耐心等候。」',svg:'<path d="M12 6H48V54L42 50L36 54L30 50L24 54L18 50L12 54Z" fill="#f4ead0"/>'+txt('0',30,40,32,'#a53417')},
  c_jiang:{name:'姜主任的試吃券',tip:'告訴你一定要放什麼。只能用一次。解題的時候，點上面的「試吃券」。',svg:card('jiang','#c23f2c')},
  c_kid:{name:'KID 老師的試吃券',tip:'先偷吃一口，告訴你線索。只能用一次。解題的時候，點上面的「試吃券」。',svg:card('kid','#2f7f8c')},
  c_rich:{name:'RICH 老師的試吃券',tip:'找出錯在哪裡。只能用一次。解題的時候，點上面的「試吃券」。',svg:card('rich','#20479a')}},
 nope(i){return i[1]==='_'&&i[0]==='c'?[['','試吃券要在解題的時候用。點上面的「試吃券」。']]:i[0]==='p'?[['乙','這是煮菜的材料，放進鍋子裡吧。']]:[{rag:['丁','這裡很乾淨，不用擦。'],stick:['丙','一根筷子，只能吃熱狗。'],soy:['乙','空的啦，倒不出東西。'],zero:['丁','零號……是誰？為什麼排在一號前面？']}[i]]},
 act:{bye(){const f=bye;bye=null;E.hideOver();if(f)f()},got(){const f=after;after=null;if(f)f()},
  pullt(){const S=E.S;S.f.page=hints(S).id;S.f.pcnt=(S.f.pcnt||0)+1;E.snd('page');E.save();ask()},readt(){const S=E.S,h=hints(S);S.hint[h.id]=(S.hint[h.id]||0)+1;S.f.page=0;E.snd('ok');E.save();ask()},
  end(n){E.snd('tap');END[n]()},last(i){E.S.f.last=+i;E.save();E.snd('win');E.over('<div class="card">'+boxDog(1)+'<p class="sign">'+LINE[i]+'</p><p>黑狗趴在招牌下面，打了一個好大的哈欠。</p><button class="go" data-a="end:4">天亮了，上樓吧</button></div>')}},
 start(){E.look(1,true);const s=$('stage');s.style.setProperty('--dim','.95');E.black(['「好香……你們有沒有聞到？」','「安安，學校地下室哪有賣吃的？」','「可是，樓下的燈亮著。」'],()=>{E.snd('ding');s.style.setProperty('--dim','');
  setTimeout(()=>E.talk([['','樓梯底下，掛著一排紅燈籠。招牌寫著：「深夜字食堂」。'],['','跑在最前面的是{丙}。後面跟著{甲}、{乙}，還有抓著大家衣服的{丁}。'],['丙','有客人耶！咦，是小萱他們！'],['萱','我們等好久了……好餓喔……'],['丁','你、你們看地上。他們……沒有影子。'],['','身後的鐵門「嘩啦」一聲關上。門上貼著：「客人吃飽，才能打烊。」'],['甲','廚師呢？'],['乙','鍋子上有一張紙條，過去看看。']],()=>{E.S.f.in=1;E.note('奇怪的事','客人沒有影子');E.save();E.redraw()}),E.calm?0:1400)})},
 resume(){E.talk([['','鍋子還在冒煙。客人敲著盤子：「好了沒？」']])},
 minute(){const S=E.S,n=next(S),k=n+JSON.stringify(S.p).length;if(!$('panel').hidden||!$('talk').hidden||!$('over').hidden||!$('fx').hidden||!S.f.in||S.f.open)return;if(S.f.idle===k){S.f.nud=n;toast(...NUD[n])}S.f.idle=k;E.redraw()},
 touch(o){const S=E.S,s=S.step,has=i=>S.items.includes(i);if(S.done)return result();if(S.f.open)return ending();
  if(o==='pot'){if(s===4)return E.open(pLast(),'food');if(s)return quip([['甲','前菜煮完了，鍋子休息一下。']]);if(!S.f.seen){S.f.seen=1;E.redraw();return quip([['乙','（紙條）「廚師請假。這裡的菜，是用字煮的。把兩樣材料放進鍋子，攪一攪，就會變成一個字。」'],['丙','用字煮？那吃起來是什麼味道？'],['乙','下面還有一行：「火、少、甘，用完了。請自己去拆。」'],['甲','拆？拆哪裡？'],['乙','這間店到處都是字。有「火」的字、有「少」的字、有「甘」的字……找找看！']])}return got(S)<3?quip([['乙','還少 '+(3-got(S))+' 樣：'+PART.filter(p=>!S.f[p]).map(p=>'「'+TAKE[p]+'」').join('、')+'。去找招牌和標籤，把字拆開。']]):E.open(pCook(),'food')}
  if(o==='lamp')return S.f.fire?quip([['丁','「登」……登山的登。燈籠好像想去爬山。']]):!S.f.seen?quip([['丙','燈籠上寫著「燈」。怕你不知道它是燈。']]):E.open(split('fire'),'food');
  if(o==='sec')return S.f.few?quip([['乙','現在是半夜'+clk(S)+'。一禾都要快。']]):!S.f.seen?quip([['乙','「一秒都要快」。廚師好像很兇。']]):E.open(split('few'),'food');
  if(o==='orange')return S.f.sweet?quip([['丙','木頭罐子裡裝著橘子。']]):!S.f.seen?quip([['丙','蜜餞！……我只是看看。']]):E.open(split('sweet'),'food');
  if(o==='steamer')return s===1?E.open(pBao(),'food'):quip([s?['丙','包子都吃完了。我只聞到味道。']:['丙','蓋子好燙！先煮前菜好了。']]);
  if(o==='scale')return s===2?E.open(pScale(),'food'):quip([s<2?['乙','老天平。上面刻著「一斤＝十六兩」。先記起來。']:['甲','半斤八兩，一樣重！']]);
  if(o==='guests')return s===3?E.open(pEat(),'food'):quip([[['樂','好了沒——好餓——'],['萱','我要最好看的那一道！']],[['霖','包子呢……包子呢……']],[['謙','紅豆包……要大顆的……']],0,[['萱','我們飽了。你們快去看看布簾後面那一位。']]][s]);
  if(o==='booth')return s===4?E.open(pLast(),'food'):quip([[['丁','布簾後面有一個好、好大的影子！'],['乙','等一下。外面的客人都沒有影子，為什麼他有？']],[['','布簾後面傳來「咚、咚、咚」，好像有東西在拍地板。'],['丁','他是不是生氣了？'],['丙','我覺得，那是開心的聲音。']]][(S.f.bt=(S.f.bt||0)+1)%2?0:1]);
  if(o==='menu')return quip([['乙','五道菜。最後一道寫著問號。'],['丙','問號好吃嗎？']]);
  if(o==='bowl')return quip([['乙',E.won('midnight')?'小碗上寫著「默」……這個字，好像在哪裡看過。':'小碗上寫著「默」。裡面空空的，擦得很乾淨。']]);
  if(o==='exit')return quip([['甲','鐵門拉不動。要讓客人都吃飽才行。']]);
  if(o==='ticket'){if(!S.f.zero){S.f.zero=1;return E.got('zero',()=>E.talk([['甲','零號？外面坐的是一號到四號啊。'],['丁','那……零號坐在哪裡？']]))}return quip([['','「嗶——今天的號碼發完了。」']])}
  if(o==='fridge')return S.f.t_jiang?quip([['姜','（冰箱裡）門要關好，冷氣才不會跑掉。']]):E.open(pFridge(),'food');
  if(o==='jar')return S.f.t_kid?quip([['凱','（米缸裡）呼……呼……']]):E.open(pJar(),'food');
  if(o==='frames')return S.f.t_rich?quip([['師','（相框裡）今天的紅豆包，多加一點糖。']]):quip([['乙','「本店常客」。可是油太厚了，看不出來是誰。要是有東西可以擦就好了。']]);
  if(['rag','stick','soy'].includes(o)){S.f[o]=1;E.redraw();return E.got(o,()=>E.talk({rag:[['丁','溼溼的……是剛剛才用過的。']],stick:[['丙','只有一根，怎麼吃麵？'],['甲','用叉的。']],soy:[['乙','空瓶子。老菜單上那些黑黑的印子，原來是它。']]}[o]))}},
 use(i,o){const S=E.S;if(i[0]==='p'&&o==='pot'){this.touch(o);return true}
  if(i==='rag'&&o==='frames'){if(S.f.t_rich)quip([['師','（相框裡）夠亮了，會反光。']]);else meet('rich');return true}
  const j={'rag:booth':[['','布簾被擦得好乾淨。影子歪著頭，看著你。']],'rag:lamp':[['丙','燈籠變亮了，還笑了一下。……我看錯了嗎？']],'rag:guests':[['樂','那條抹布擦過地板耶……']],'stick:guests':[['謙','我也只有一根！我們可以湊一雙！'],['丙','長短不一樣，夾起來會歪。']],'stick:booth':[['','筷子伸進布簾，被輕輕咬了一下。'],['丁','他咬筷子！']],'stick:pot':[['甲','用一根筷子攪？攪到天亮也攪不完。']],'soy:pot':[['乙','裡面是空的，倒了也是白倒。']],'soy:booth':[['','瓶子滾進布簾，又滾了出來。看來他不喜歡。']],'zero:booth':[['','布簾下面伸出一隻黑黑的腳掌，把號碼牌按住。'],['丁','他就是零號！'],['乙','比一號還早來，所以他等得最久。']],'zero:guests':[['萱','我是一號。零號一直坐在裡面，從來沒出來過。']],'zero:exit':[['甲','號碼牌打不開鐵門啦。']]}[i+':'+o];if(j){E.talk(j);return true}return false},
 mix(a,b){const j={'soy,stick':[['丙','用一根筷子敲醬油瓶……叮！可以組樂團了。']],'rag,soy':[['乙','擦乾淨了，還是空的。']],'part_few,part_fire':[['甲','「火」加「少」……拿去鍋子裡試試看！']]}[[a,b].sort().join()];if(!j)return false;E.talk(j);return true},
 jump:[['從開場看',s=>{s.f={}}],['找材料',s=>pre(s,0,0)],['煮字',s=>pre(s,0,1)],['包子',s=>pre(s,1,1)],['秤重',s=>pre(s,2,1)],['客人的心事',s=>pre(s,3,1)],['最後一道菜',s=>pre(s,4,1)]],
 key:['找材料：燈籠「燈」拆出火、時鐘下的「秒」拆出少、蜜餞罐「柑」拆出甘','煮字：小萱「美」（羊＋大）、阿樂「炒」（火＋少）、霖霖「燙」（湯＋火）、謙謙「甜」（舌＋甘）','其他煮得出來的字：鮮、活、洋、沙、咩、吵、漁、烊、炎、回；最後一關還有安、牢、宋、吠、呆、如、林','包子：放鞭炮、抱著碗、跑進廚房、泡好茶、吃得好飽','秤重（四人份）：麵粉一斤（半斤＋八兩）、紅豆六兩（四兩＋二兩）、糖二兩','客人的心事：小萱吃香、阿樂吃虧、霖霖吃驚、謙謙吃力；「醋」和「苦」是多的','最後一道菜：家（宀＋豕）','師長：姜主任（打開冰箱）、KID 老師（拉開米缸的蓋子）、RICH 老師（用抹布擦油油的相框）','沒有用但好玩：一根筷子、空醬油瓶、零號的號碼牌（拿去布簾那邊）']};
const pre=(s,n,p)=>{s.step=n;s.f.seen=1;if(p){s.f.fire=s.f.few=s.f.sweet=1;s.items=n?[]:['part_fire','part_few','part_sweet']}s.v=[0,0,2,1,3][n];s.notes=[['奇怪的事','客人沒有影子']]};
}
