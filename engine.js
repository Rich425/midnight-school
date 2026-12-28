/* 午夜校園：遊戲引擎。每間教室的故事、畫面和謎題放在 rooms 資料夾，這裡不用改。 */
{
const $=i=>document.getElementById(i);
const NUM='〇一二三四五六七八九十',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const E=window.Esc={rooms:{},NUM,calm};
let R=null,S=null,PZ=null,x=0,anim=0,timer=0,sel=null,sound=true;

/* ---------- 存檔 ---------- */
const get=k=>{try{return JSON.parse(localStorage.getItem('midnight:'+k))}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem('midnight:'+k,JSON.stringify(v))}catch(e){}};
const fresh=()=>({step:0,f:{},items:[],notes:[],hint:{},sec:0,p:{},done:0});
E.save=()=>{if(R)put('save:'+R.id,S)};
Object.defineProperty(E,'S',{get:()=>S});

/* ---------- 聲音 ---------- */
let ac=null;
/* 手機要在手指放開的那一刻啟動聲音；audioSession 讓 iPhone、iPad 開靜音時也聽得到 */
const ctx=()=>{if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}ac=new (window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();ac.m=ac.createGain();ac.m.gain.value=2.2;ac.m.connect(c).connect(ac.destination)}if(ac.state!=='running')ac.resume();return ac};
for(const n of['pointerup','touchend','keyup'])addEventListener(n,()=>{if(sound)try{ctx();if(R&&!$('game').hidden)startBgm(R.id)}catch(e){}},true);
document.addEventListener('visibilitychange',()=>{if(ac)try{document.hidden?ac.suspend():ac.resume()}catch(e){}});
const tone=(f,d,t,type,v)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.m);o.start(t);o.stop(t+d)};
const noise=(d,t,f,q,v)=>{const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=f;l.Q.value=q;g.gain.value=v;s.connect(l).connect(g).connect(ac.m);s.start(t)};
const SFX={tap:t=>tone(520,.05,t),drop:t=>noise(.07,t,900,1,.5),ok:t=>{tone(660,.1,t);tone(880,.2,t+.08)},no:t=>tone(170,.18,t,'square',.05),win:t=>[523,659,784,1047].forEach((f,i)=>tone(f,.35,t+i*.11)),chalk:t=>noise(.1,t,2600+Math.random()*900,3,.35),lock:t=>{noise(.05,t,1800,4,.9);noise(.09,t+.12,700,2,1)},tick:t=>noise(.02,t,2400,3,.7),slide:t=>noise(.45,t,380,1,.6),radio:t=>{noise(.9,t,1500,.6,.25);tone(410,.2,t+.2,'sine',.03)},door:t=>{noise(.8,t,220,1,1);tone(90,.7,t,'sawtooth',.05)},boom:t=>{noise(.7,t,120,.8,1.4);tone(58,.8,t,'sine',.5);tone(41,1,t,'sawtooth',.12)},lick:t=>{noise(.28,t,900,2,.7);tone(300,.25,t,'sine',.06)},hop:t=>tone(330+Math.random()*260,.09,t,'square',.05),pat:t=>{noise(.06,t,1400,1,.8);tone(190,.1,t,'triangle',.1)},knock:t=>[0,.28,.56].forEach(k=>noise(.07,t+k,260,3,1.6)),page:t=>noise(.22,t,3200,.7,.35),stir:t=>{noise(.16,t,520,1.2,.5);tone(240+Math.random()*80,.1,t,'sine',.04)},puff:t=>{noise(.5,t,700,.6,.9);tone(392,.2,t+.3,'triangle',.08)},boing:t=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(520,t+.12);o.frequency.exponentialRampToValueAtTime(150,t+.42);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g).connect(ac.m);o.start(t);o.stop(t+.46)},cut:t=>{noise(.12,t,4200,1.5,.8);noise(.05,t+.11,900,2,.9)},press:t=>{for(let k=0;k<4;k++){noise(.09,t+k*.21,180,1.2,1.6);noise(.05,t+k*.21+.1,1300,2,.5)}},type:t=>{noise(.03,t,1900,3,1);noise(.05,t+.03,400,2,.8)},ding:t=>{tone(1568,.7,t,'sine',.14);tone(2093,.6,t+.06,'sine',.09)},rewind:t=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(260,t);o.frequency.exponentialRampToValueAtTime(1500,t+.5);g.gain.setValueAtTime(.05,t);g.gain.linearRampToValueAtTime(.001,t+.55);o.connect(g).connect(ac.m);o.start(t);o.stop(t+.56)},moo:t=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(120,t);o.frequency.linearRampToValueAtTime(165,t+.3);o.frequency.linearRampToValueAtTime(105,t+1.1);l.type='lowpass';l.frequency.value=700;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.3,t+.15);g.gain.linearRampToValueAtTime(.001,t+1.15);o.connect(l).connect(g).connect(ac.m);o.start(t);o.stop(t+1.2)}};
/* 背景音樂：依教室切換曲風，說話或調廣播時自動壓低音量 */
let bgmT=0,bgmG=null,bgmId='',bgmStep=0,duckT=0;
const BGM={
 midnight:{ms:640,n:[293.7,349.2,440,523.3,587.3,440,392,349.2,293.7,329.6,392,440,523.3,440,349.2,329.6],b:[146.8,0,0,0,116.5,0,0,0,130.8,0,0,0,110,0,0,0],type:'sine',dur:.58,v:.18},
 food:{ms:300,n:[261.6,329.6,392,329.6,440,392,329.6,0,293.7,349.2,440,349.2,392,329.6,261.6,0],b:[130.8,0,0,0,110,0,0,0,146.8,0,0,0,98,0,130.8,0],type:'triangle',dur:.2,v:.15},
 news:{ms:360,n:[220,261.6,329.6,0,392,329.6,293.7,329.6,220,261.6,329.6,392,440,392,329.6,0],b:[110,0,130.8,0,146.8,0,164.8,130.8,110,0,130.8,0,146.8,0,164.8,0],type:'triangle',dur:.22,v:.16}
};
const duckBgm=(on,ms)=>{if(!bgmG||!ac)return;clearTimeout(duckT);try{bgmG.gain.setTargetAtTime(sound?(on?.025:.13):0,ac.currentTime,.08);if(on&&ms)duckT=setTimeout(()=>duckBgm(false),ms)}catch(e){}};
const stopBgm=()=>{clearInterval(bgmT);bgmT=0;bgmId='';if(bgmG&&ac)try{bgmG.gain.setTargetAtTime(0,ac.currentTime,.1)}catch(e){}};
const startBgm=id=>{if(!sound||calm)return;const tr=BGM[id]||BGM.midnight;if(bgmT&&bgmId===id){duckBgm(false);return}stopBgm();bgmId=id;bgmStep=0;try{ctx();if(!bgmG){bgmG=ac.createGain();bgmG.gain.value=0;bgmG.connect(ac.m)}bgmG.gain.setTargetAtTime(.13,ac.currentTime,.3)}catch(e){return}
 const tick=()=>{if(!sound||!ac||ac.state!=='running'||document.hidden||!R)return;const t=ac.currentTime+.02,i=bgmStep++%tr.n.length,f=tr.n[i],bf=tr.b[i];
  if(f){const o=ac.createOscillator(),g=ac.createGain();o.type=tr.type;o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(tr.v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+tr.dur);o.connect(g).connect(bgmG);o.start(t);o.stop(t+tr.dur+.02)}
  if(bf){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=bf;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.14,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+tr.ms/1000*2.4);o.connect(g).connect(bgmG);o.start(t);o.stop(t+tr.ms/1000*2.5)}};
 tick();bgmT=setInterval(tick,tr.ms)};
/* 廣播：雜訊大小、聽不清楚的說話聲、依語氣朗讀 */
let hs=null,twVoice=null;
const pickVoice=()=>{if(!window.speechSynthesis)return null;const vs=speechSynthesis.getVoices();twVoice=vs.find(v=>/zh[-_]TW/i.test(v.lang)&&/Google|Hsiao|Mei|Yating|Han/i.test(v.name))||vs.find(v=>/zh[-_]TW/i.test(v.lang))||vs.find(v=>/^zh/i.test(v.lang))||null;return twVoice};
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
E.hiss=v=>{if(!hs&&!v)return;duckBgm(v>.05);try{ctx();if(!hs){const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/900));const s=ac.createBufferSource(),l=ac.createBiquadFilter();s.buffer=b;s.loop=true;l.type='bandpass';l.frequency.value=1100;l.Q.value=.8;hs=ac.createGain();hs.gain.value=0;s.connect(l).connect(hs).connect(ac.m);s.start()}hs.gain.setTargetAtTime(sound?v*.055:0,ac.currentTime,.06)}catch(e){}};
E.mumble=n=>{if(!sound)return;duckBgm(true,n*280+500);try{ctx();let t=ac.currentTime+.1;for(let i=0;i<n;i++){const o=ac.createOscillator(),a=ac.createBiquadFilter(),b=ac.createBiquadFilter(),g=ac.createGain(),f=150+Math.random()*70;o.type='sawtooth';o.frequency.setValueAtTime(f*1.15,t);o.frequency.linearRampToValueAtTime(f*.85,t+.2);a.type='bandpass';a.Q.value=5;a.frequency.setValueAtTime(400+Math.random()*500,t);a.frequency.linearRampToValueAtTime(400+Math.random()*500,t+.2);b.type='lowpass';b.frequency.value=1100;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.5,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.23);o.connect(a).connect(b).connect(g).connect(ac.m);o.start(t);o.stop(t+.25);t+=.25}}catch(e){}};
const MOOD_V={happy:{rate:1.26,pitch:1.52},ask:{rate:.98,pitch:1.38},shy:{rate:.58,pitch:.68},calm:{rate:.88,pitch:.92},funny:{rate:1.18,pitch:1.35},radio_ok:{rate:1.06,pitch:1.14}};
const moodCue=m=>{try{ctx();const t=ac.currentTime;if(m==='happy'){tone(587,.09,t,'triangle',.09);tone(880,.14,t+.08,'triangle',.1)}else if(m==='ask'){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(340,t);o.frequency.exponentialRampToValueAtTime(620,t+.22);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g).connect(ac.m);o.start(t);o.stop(t+.25)}else if(m==='shy'){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(280,t);o.frequency.exponentialRampToValueAtTime(175,t+.32);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g).connect(ac.m);o.start(t);o.stop(t+.35)}}catch(e){}};
E.speak=(t,mood)=>{if(!sound||!window.speechSynthesis)return;if(mood)moodCue(mood);duckBgm(true,3800);try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=twVoice||pickVoice(),mv=MOOD_V[mood]||{rate:1.02,pitch:1.06};u.lang='zh-TW';if(v)u.voice=v;u.rate=mv.rate;u.pitch=mv.pitch;u.onend=u.onerror=()=>duckBgm(false);speechSynthesis.speak(u)}catch(e){}};
const shuffle=E.shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
E.snd=k=>{if(!sound)return;try{ctx();SFX[k](ac.currentTime)}catch(e){}};
const sndLabel=()=>{$('snd').textContent=$('mSnd').textContent=sound?'聲音開':'聲音關'};
$('snd').onclick=$('mSnd').onclick=()=>{sound=!sound;if(!sound){E.hiss(0);stopBgm();if(window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}}else if(R&&!$('game').hidden)startBgm(R.id);sndLabel();E.snd('tap')};sndLabel();

/* ---------- 角色 ---------- */
const FACE={
 甲:['#dce9e3','#d9472f','#3f7f8c',
  '<path d="M9 32L7 13L19 18L24 4L33 15L44 4L46 18L57 13L55 32Q44 21 32 21Q20 21 9 32Z" fill="#b83b24"/><path d="M12 28L10 15L20 19L25 7L33 17L43 7L45 19L54 15L52 28Q32 17 12 28Z" fill="#d9472f"/>',
  '<path d="M18 31L27 33M46 31L37 33" stroke="#7a2617" stroke-width="2.4" stroke-linecap="round"/><path d="M24 48Q32 56 40 48" fill="none" stroke="#22201a" stroke-width="2.6" stroke-linecap="round"/><path d="M27 50Q32 54 37 50Z" fill="#fff"/>'],
 乙:['#dde7f0','#23364a','#4d6b8a',
  '<path d="M10 24Q-1 30 3 52Q13 48 14 33ZM54 24Q65 30 61 52Q51 48 50 33Z" fill="#23364a"/><path d="M9 34Q6 7 32 7Q58 7 55 34Q48 21 34 19Q20 20 9 34Z" fill="#23364a"/><path d="M18 17Q30 11 45 16" fill="none" stroke="#48637d" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="27" r="4.2" fill="#ee6a4d"/><circle cx="55" cy="27" r="4.2" fill="#ee6a4d"/>',
  '<path d="M18 30Q23 28 27 30M37 30Q41 28 46 30" fill="none" stroke="#23364a" stroke-width="2" stroke-linecap="round"/><g fill="none" stroke="#23364a" stroke-width="2.3"><circle cx="22" cy="38" r="7.2" fill="#ffffff33"/><circle cx="42" cy="38" r="7.2" fill="#ffffff33"/><path d="M29.2 38H34.8"/></g><path d="M26 49Q32 53 38 49" fill="none" stroke="#22201a" stroke-width="2.3" stroke-linecap="round"/>'],
 丙:['#f5e5cf','#5b3216','#d48238',
  '<path d="M9 30Q11 7 32 7Q53 7 55 30Q32 19 9 30Z" fill="#5b3216"/><path d="M26 9Q32 4 38 9" fill="none" stroke="#5b3216" stroke-width="3" stroke-linecap="round"/>',
  '<circle cx="15" cy="44" r="5" fill="#f08b6b" opacity=".65"/><circle cx="49" cy="44" r="5" fill="#f08b6b" opacity=".65"/><path d="M18 32Q23 30 27 32M37 32Q41 30 46 32" fill="none" stroke="#5b3216" stroke-width="2" stroke-linecap="round"/><path d="M24 48Q32 57 40 48" fill="#d95b43" stroke="#22201a" stroke-width="2.2" stroke-linecap="round"/>'],
 丁:['#d8ece7','#245c50','#5a8f7b',
  '<path d="M7 56V30Q7 6 32 6Q57 6 57 30V56H49V27Q32 21 15 27V56Z" fill="#245c50"/><path d="M16 20L24 22" stroke="#ffdf7a" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M18 32L27 29M46 32L37 29" stroke="#245c50" stroke-width="2.2" stroke-linecap="round"/><path d="M52 13Q57 21 52 24Q47 21 52 13Z" fill="#5fb7e8"/><path d="M26 51Q32 47 38 51" fill="none" stroke="#22201a" stroke-width="2.4" stroke-linecap="round"/>'],
 師:['#dce5ef','#4a4a55','#a53417',
  '<path d="M10 30Q10 6 34 8Q56 8 54 30Q46 16 28 18Q16 20 10 30Z" fill="#4a4a55"/>',
  '<path d="M25 49Q32 55 39 49" fill="none" stroke="#22201a" stroke-width="2.5" stroke-linecap="round"/>']
};
const DOG_FACE='<svg viewBox="0 0 64 74" aria-hidden="true"><rect width="64" height="74" rx="10" fill="#173842"/><circle cx="32" cy="36" r="26" fill="#24505a" opacity=".5"/><path d="M12 74Q14 55 32 55Q50 55 52 74Z" fill="#17191d"/><path d="M14 34L10 10L27 24ZM50 34L54 10L37 24Z" fill="#17191d"/><path d="M15 31L13 16L23 24ZM49 31L51 16L41 24Z" fill="#5a4048"/><ellipse cx="32" cy="39" rx="21" ry="19" fill="#17191d"/><ellipse cx="32" cy="46" rx="11" ry="8" fill="#30353d"/><ellipse cx="32" cy="42" rx="4" ry="2.6" fill="#000"/><circle cx="24" cy="35" r="4.4" fill="#ffdf7a"/><circle cx="40" cy="35" r="4.4" fill="#ffdf7a"/><circle cx="24.5" cy="35" r="2.1" fill="#111"/><circle cx="39.5" cy="35" r="2.1" fill="#111"/><circle cx="25.5" cy="33.8" r="1" fill="#fff"/><circle cx="40.5" cy="33.8" r="1" fill="#fff"/><path d="M18 57Q32 64 46 57" stroke="#ee6a4d" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="32" cy="63" r="4.5" fill="#ffdf7a"/></svg>';
const face=k=>{if(R&&R.face&&R.face[k])return R.face[k];if(k==='狗')return DOG_FACE;if(R&&R.photo&&R.photo[k])return '<svg viewBox="0 0 64 74" aria-hidden="true"><rect width="64" height="74" rx="10" fill="#9fd0cc"/><image href="'+R.photo[k]+'" x="-11" y="3" width="86" height="224"/></svg>';const h=FACE[k];return h?'<svg viewBox="0 0 64 74" aria-hidden="true"><rect width="64" height="74" rx="10" fill="'+h[0]+'"/><path d="M7 74Q10 56 32 56Q54 56 57 74Z" fill="'+h[2]+'"/><path d="M24 57L32 65L40 57" fill="none" stroke="#f6f3e4" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="37" r="22" fill="#f7cfa6"/><path d="M32 59A22 22 0 0 0 54 37Q48 53 32 59Z" fill="#e5b083"/><circle cx="23" cy="38" r="3.1" fill="#22201a"/><circle cx="41" cy="38" r="3.1" fill="#22201a"/><circle cx="24" cy="36.8" r="1" fill="#fff"/><circle cx="42" cy="36.8" r="1" fill="#fff"/>'+h[3]+h[4]+'</svg>':''};
const nm=t=>t.replace(/\{(.)\}/g,(m,k)=>R.names[k]);

/* ---------- 對話 ---------- */
let q=[],cb=null,full='',typed=0,tt=0;
const typing=(el,t)=>{clearInterval(tt);full=t;typed=calm?t.length:0;el.textContent=calm?t:'';if(!calm)tt=setInterval(()=>{typed++;el.textContent=full.slice(0,typed);if(typed>=full.length)clearInterval(tt)},32)};
const finish=el=>{if(typed>=full.length)return false;clearInterval(tt);typed=full.length;el.textContent=full;return true};
const line=()=>{const l=q.shift();$('tface').innerHTML=face(l[0]);$('tname').textContent=R.names[l[0]]||'';typing($('ttext'),nm(l[1]));$('tskip').hidden=!q.length};
E.talk=(ls,f)=>{q=ls.slice();cb=f||null;$('talk').hidden=false;line()};
const end=()=>{$('talk').hidden=true;clearInterval(tt);const f=cb;cb=null;q=[];if(f)f()};
$('talk').onclick=()=>{if(finish($('ttext')))return;if(q.length){E.snd('tap');line()}else end()};
$('tskip').onclick=e=>{e.stopPropagation();end()};
E.black=(ls,f)=>{const a=ls.slice();$('black').hidden=false;typing($('btext'),nm(a.shift()));$('black').onclick=()=>{if(finish($('btext')))return;if(a.length)typing($('btext'),nm(a.shift()));else{$('black').hidden=true;f()}}};
/* 睜開眼睛：眼皮張開，畫面由模糊變清楚，月光慢慢透進來 */
E.wake=f=>{const s=$('stage');s.classList.add('waking','blurry');s.style.setProperty('--dim','.86');$('lids').hidden=false;
 setTimeout(()=>s.classList.remove('blurry'),calm?0:1900);
 setTimeout(()=>{$('lids').hidden=true;s.classList.remove('waking');s.style.setProperty('--dim','');setTimeout(f,calm?0:1500)},calm?0:3300)};

/* ---------- 轉身：四面牆接成一圈 ---------- */
const place=()=>{if(!R)return;const h=$('stage').clientHeight,W=h/.7,n=R.walls.length,T=W*n;x=((x%T)+T)%T;[...$('pano').children].forEach((d,i)=>{let p=((i*W-x)%T+T)%T;if(p>T-W)p-=T;d.style.transform='translate3d('+p.toFixed(1)+'px,0,0)'})};
const W=()=>$('stage').clientHeight/.7;
E.view=()=>Math.round(((x+$('stage').clientWidth/2)/W()-.5)+R.walls.length)%R.walls.length;
const glide=to=>{cancelAnimationFrame(anim);const a=x,t0=performance.now(),d=calm?1:480;const f=t=>{const k=Math.min(1,(t-t0)/d);x=a+(to-a)*(1-(1-k)**3);if(k<1)anim=requestAnimationFrame(f);else S.v=E.view();place()};anim=requestAnimationFrame(f)};
E.look=(i,now)=>{const n=R.walls.length,T=W()*n,to=(i+.5)*W()-$('stage').clientWidth/2;let d=((to-x)%T+T)%T;if(d>T/2)d-=T;if(now){x+=d;S.v=i;place()}else glide(x+d)};
/* 鏡頭跟著某一點走（u 是牆面上 0～1000 的位置） */
E.follow=(i,u)=>{const vw=$('stage').clientWidth;if(vw>W()*.95)return;const T=W()*R.walls.length,k=Math.max(vw/2/W(),Math.min(1-vw/2/W(),u/1000));let d=(((i+k)*W()-vw/2-x)%T+T)%T;if(d>T/2)d-=T;x+=d*.07;place()};
const turn=k=>E.look((E.view()+k+R.walls.length)%R.walls.length);
$('tl').onclick=()=>{E.snd('tap');turn(-1)};$('tr').onclick=()=>{E.snd('tap');turn(1)};
addEventListener('resize',()=>{if(R&&!$('game').hidden)E.look(S.v||0,true)});
let pan=null;
$('stage').addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);pan={x:e.clientX,o:x,m:0,v:0,l:e.clientX}});
addEventListener('pointermove',e=>{if(!pan)return;const d=e.clientX-pan.x;if(Math.abs(d)>8)pan.m=1;if(pan.m){pan.v=e.clientX-pan.l;pan.l=e.clientX;x=pan.o-d;place()}});
const drop=()=>{if(!pan)return;const p=pan;pan=null;if(p.m){glide(x-Math.max(-110,Math.min(110,p.v*7)));block=true;setTimeout(()=>block=false,60)}};
let block=false;
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
$('stage').addEventListener('click',e=>{if(block||E.busy||!$('talk').hidden||!$('black').hidden||!$('lids').hidden||!$('fx').hidden||!$('over').hidden||!$('panel').hidden)return;const h=e.target.closest('.hot');if(h)hit(h)});
addEventListener('keydown',e=>{if($('game').hidden||!$('panel').hidden||!$('over').hidden)return;if(!$('talk').hidden){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('talk').click()}return}if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1);const h=e.target.closest&&e.target.closest('.hot');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hit(h)}});
const hit=h=>{if(E.busy||!$('talk').hidden||!$('black').hidden||!$('lids').hidden)return;const o=h.dataset.o;if(sel&&S.items.includes(sel)){const i=sel;sel=null;items();if(!R.use(i,o))E.talk(R.nope(i));return}E.snd('tap');last=h;R.touch(o)};
let last=null;
/* 鏡頭推近後才打開近景 */
const zoom=f=>{const s=$('stage');if(!last||calm||!last.isConnected||!$('panel').hidden){f();return}const b=last.getBoundingClientRect(),c=s.getBoundingClientRect();s.style.transformOrigin=(b.left+b.width/2-c.left)+'px '+(b.top+b.height/2-c.top)+'px';s.style.transform='scale(2.1)';setTimeout(f,430)};
E.redraw=()=>{R.walls.forEach((w,i)=>{const d=$('pano').children[i];d.innerHTML='<svg viewBox="0 0 1000 700">'+w(S)+'</svg>'});const g=R.goal?R.goal(S):'';$('goal').textContent=g;$('goal').hidden=!g||!S.f.in;place()};

/* ---------- 身上的東西 ---------- */
const pairOf=i=>i==='torch'&&S.items.includes('battery')?'battery':i==='battery'&&S.items.includes('torch')?'torch':null;
const showTip=()=>{const t=$('itip');if(!t)return;if(!sel||!R||!R.items[sel]){t.hidden=true;return}const it=R.items[sel],p=pairOf(sel);$('itip-text').innerHTML='<b>'+it.name+'</b>：'+it.tip+(p?'　<span style="color:var(--gold)">（點發光的道具即可組合）</span>':'');t.hidden=false};
if($('itip-x'))$('itip-x').onclick=()=>{sel=null;items();E.snd('tap')};
const items=()=>{const pr=sel?pairOf(sel):null;$('items').innerHTML=S.items.map(i=>'<button data-drag="item:'+i+'" class="'+(sel===i?'sel':pr===i?'pair':'')+'" aria-label="'+R.items[i].name+'"><svg viewBox="0 0 60 60">'+R.items[i].svg+'</svg></button>').join('');$('bar').classList.toggle('many',S.items.length>6);const syncH=()=>{const h=$('bar').offsetHeight;$('game').style.setProperty('--bar',h+'px');if(h!==barH){barH=h;if(!$('game').hidden)E.look(S.v||0,true)}};syncH();requestAnimationFrame(syncH);showTip()};
let barH=0;
E.give=i=>{if(!S.items.includes(i))S.items.push(i);items();E.save()};
/* 跳出「獲得物品」，每樣都一樣慎重，不透露有沒有用 */
let gotCb=null;
E.got=(i,f)=>{E.give(i);const t=R.items[i];E.snd('win');gotCb=f||null;over('<div class="card"><p>獲得物品</p><div class="thing"><svg viewBox="0 0 60 60">'+t.svg+'</svg></div><h2>'+t.name+'</h2><p>'+t.tip+'</p><button class="go" data-a="take">收進物品欄</button></div>')};
E.lose=i=>{S.items=S.items.filter(k=>k!==i);if(sel===i)sel=null;items();E.save()};
E.note=(t,big)=>{S.notes.push([t,big]);$('dot').hidden=false;E.save()};
const over=h=>{$('oin').innerHTML=h;$('over').hidden=false;$('over').scrollTop=0};E.over=over;
E.fx=h=>{const f=$('fx');f.innerHTML=h;f.hidden=!h;return f};
const hideOver=()=>{$('over').hidden=true;$('oin').innerHTML='';clearInterval(timer)};E.hideOver=hideOver;
const book=()=>{$('dot').hidden=true;over('<div class="card"><h2>筆記本</h2>'+(S.notes.length?'<div class="pages">'+S.notes.map(n=>'<div>'+n[0]+'<strong>'+n[1]+'</strong></div>').join('')+'</div>':'<p>還是空白的。找到線索就會寫在這裡。</p>')+'<button class="go" data-a="hide">闔上</button></div>')};
$('book').onclick=()=>{E.snd('tap');book()};

/* ---------- 叫黑狗：安靜 10 秒換一個提示 ---------- */
const PAW='<svg viewBox="0 0 32 32"><ellipse cx="16" cy="21" rx="7" ry="6"/><ellipse cx="6" cy="14" rx="3" ry="4"/><ellipse cx="12" cy="8" rx="3" ry="4"/><ellipse cx="20" cy="8" rx="3" ry="4"/><ellipse cx="26" cy="14" rx="3" ry="4"/></svg>';
E.paws=t=>'<div class="paws">'+[...t].map((c,i)=>'<span style="animation-delay:'+i*.25+'s">'+PAW+c+'</span>').join('')+'</div>';
const hints=()=>{if(R.ask)return R.ask();const h=R.hints(S),n=S.hint[h.id]||0;
 over('<div class="card"><svg viewBox="238 296 110 150" style="height:170px;margin:auto">'+R.dogArt+'</svg>'+h.list.slice(0,n).map(t=>Array.isArray(t)?'<p>黑狗留下一排腳印。（'+t[1]+'）</p>'+E.paws(t[0]):'<p>'+t+'</p>').join('')
 +(n<h.list.length?'<p>'+(n?'還是想不通？再安靜 10 秒，牠會多說一點。':'黑狗從來不叫。全組學牠安靜 10 秒，牠就會幫忙。')+'</p><button class="go" data-a="quiet">開始安靜</button>':'<p>黑狗知道的都告訴你們了。</p>')+'<button data-a="hide">回去</button></div>')};
$('dog').onclick=()=>{E.snd('tap');hints()};
const quiet=()=>{let n=10;const h=R.hints(S);over('<div class="card"><p class="big" id="cd">10</p><p>噓……一聲也不要吭。</p><button data-a="hide">不換了</button></div>');clearInterval(timer);timer=setInterval(()=>{n--;$('cd').textContent=n;if(!n){clearInterval(timer);S.hint[h.id]=(S.hint[h.id]||0)+1;E.save();E.snd('ok');hints()}},1000)};
E.wait=(html,f)=>{let n=10;over('<div class="card">'+html+'<p class="big" id="cd">10</p></div>');clearInterval(timer);timer=setInterval(()=>{n--;$('cd').textContent=n;if(!n){hideOver();if(f)f()}},1000)};

/* ---------- 近景面板 ---------- */
E.open=(pz,skin)=>zoom(()=>{if(!$('talk').hidden||!$('black').hidden)return;clearDrag();PZ=pz;sel=null;items();$('panel').className=skin||'';$('panel').hidden=false;E.draw();$('panel').scrollTop=0;requestAnimationFrame(()=>{$('panel').scrollTop=0})});
E.draw=m=>{if(!PZ)return;clearDrag();const p=PZ.draw();$('pin').innerHTML='<div class="ph"><span class="pclk" id="pclk"><i class="lamp2"></i>'+fmtClk(remSec())+'</span><span></span><button data-a="book">筆記本</button><button data-a="dog">'+(R.helper?R.helper.name:'叫黑狗')+'</button>'+(PZ.aid&&S.items.some(i=>i[1]==='_')?'<button data-a="cards">'+(R.card||'求救卡')+'</button>':'')+'<button data-a="close">退後</button></div><div class="pb"><div class="main">'+p[0]+'</div><div class="side"><p class="msg" id="msg" aria-live="polite">'+(m||'')+'</p>'+(p[1]||'')+'</div></div>';showClk();if(PZ.ready)PZ.ready();E.save()};
E.close=()=>{clearDrag();$('panel').hidden=true;$('pin').innerHTML='';if(PZ&&PZ.leave)PZ.leave();PZ=null;$('stage').style.transform='';};
E.msg=t=>{const m=$('msg');if(m)m.textContent=t};
E.shake=(id,t)=>{E.snd('no');const e=$(id);if(e){e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}if(t)E.msg(t)};
let busy=false;
E.later=(f,ms)=>{busy=true;setTimeout(()=>{busy=false;f()},ms)};
const cards=t=>over('<div class="card"><h2>要用哪張'+(R.card||'求救卡')+'？</h2>'+(t?'<p class="msg">'+t+'</p>':'')+S.items.filter(i=>i[1]==='_').map(i=>'<button class="help" data-a="aid:'+i+'"><svg viewBox="0 0 60 60">'+R.items[i].svg+'</svg><span><b>'+R.items[i].name+'</b><br>'+R.items[i].tip.split('。')[0]+'</span></button>').join('')+'<button data-a="hide">先不用</button></div>');
const aid=i=>{const r=PZ&&PZ.aid&&PZ.aid[i.slice(2)]();if(!r)return cards('這裡現在用不上，卡片先留著。');hideOver();E.lose(i);E.snd('ok');E.msg(R.items[i].name.replace(/ ?的(求救卡|採訪證|試吃券)/,'')+'：「'+(r===1?'這一格我幫你！':r)+'」');const b=document.querySelector('[data-a=cards]');if(b&&!S.items.some(i=>i[1]==='_'))b.remove()};
/* 收下的東西飛進物品欄 */
const flyIn=()=>{const s=document.querySelector('.thing svg'),b=$('items').lastElementChild;if(!s||!b||calm)return;const p=s.getBoundingClientRect(),z=b.getBoundingClientRect(),g=s.cloneNode(true);g.classList.add('flyin');Object.assign(g.style,{left:p.left+'px',top:p.top+'px',width:p.width+'px',height:p.height+'px'});document.body.append(g);requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.transform='translate('+(z.left+z.width/2-p.left-p.width/2)+'px,'+(z.top+z.height/2-p.top-p.height/2)+'px) scale(.25)'));setTimeout(()=>g.remove(),520)};
const act={cards:()=>cards(),aid,take(){flyIn();hideOver();const f=gotCb;gotCb=null;if(f)f()},hide:hideOver,book,dog:hints,quiet,close:()=>E.close()};
const click=e=>{const b=e.target.closest('[data-a]');if(!b||busy)return;const [k,...a]=b.dataset.a.split(':');if(act[k])act[k](...a);else if(R&&R.act&&R.act[k])R.act[k](...a);else if(PZ&&PZ.act&&PZ.act[k])PZ.act[k](...a)};
$('panel').addEventListener('click',e=>{const d=e.target.closest('[data-drop]');if(d&&PZ&&PZ.sel&&!busy){const v=PZ.sel;PZ.sel=null;PZ.drop(v,d.dataset.drop);return}click(e)});
$('over').addEventListener('click',click);

/* ---------- 拖曳：字卡、碎紙、道具共用 ---------- */
let dg=null;
const clearDrag=()=>{if(dg){if(dg.g)dg.g.remove();if(dg.el)dg.el.classList.remove('held');dg=null}document.querySelectorAll('.ghost').forEach(g=>g.remove())};
addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('[data-drag]');if(!el||busy||dg)return;document.querySelectorAll('.ghost').forEach(g=>g.remove());dg={id:e.pointerId,el,v:el.dataset.drag,x:e.clientX,y:e.clientY,g:null}});
addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;if(!dg.g){if(Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<7)return;const r=dg.el.getBoundingClientRect(),g=dg.el.cloneNode(true);g.className+=' ghost';g.style.width=r.width+'px';g.style.height=r.height+'px';document.body.append(g);dg.g=g;dg.el.classList.add('held')}dg.g.style.left=e.clientX+'px';dg.g.style.top=e.clientY+'px'});
const up=e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;clearDrag();if(!d.g){if(e.type==='pointerup')tapDrag(d.v);return}if(e.type!=='pointerup')return;
 const t=document.elementFromPoint(e.clientX,e.clientY);if(!t)return;
 if(d.v.startsWith('item:')){const i=d.v.slice(5),o=t.closest('[data-drag^="item:"]'),h=t.closest('.hot');if(o&&o.dataset.drag!==d.v)mix(i,o.dataset.drag.slice(5));else if(h){sel=null;last=h;if(!R.use(i,h.dataset.o))E.talk(R.nope(i))}return}
 const z=t.closest('[data-drop]');if(z&&PZ){E.snd('drop');PZ.drop(d.v,z.dataset.drop)}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('blur',clearDrag);
addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('[data-drag]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tapDrag(el.dataset.drag)}});
const mix=(a,b)=>{if(!R.mix(a,b))E.talk([['','這兩樣東西裝不起來。']])};
const tapDrag=v=>{E.snd('tap');if(v.startsWith('item:')){const i=v.slice(5);if(sel&&sel!==i){const a=sel;sel=null;items();mix(a,i);return}sel=sel===i?null:i;if(sel&&R.items[i].open){sel=null;items();R.items[i].open();return}items();return}if(PZ&&PZ.tap)PZ.tap(v);else if(PZ){PZ.sel=PZ.sel===v?null:v;document.querySelectorAll('[data-drag]').forEach(b=>b.classList.toggle('sel',b.dataset.drag===PZ.sel))}};

/* ---------- 共用謎題元件 ---------- */
E.tiles=(list,gone)=>'<div class="pool">'+[...list].map(c=>'<button class="tile '+(gone&&gone.has(c)?'gone':'')+'" data-drag="'+c+'">'+c+'</button>').join('')+'</div>';
E.nums=n=>E.tiles(NUM.slice(1,n+1));
/* 拼字：rows=[{q,a,give:[已給的位置],z:注音,star,sc}]，pool=字卡 */
E.words=o=>{const P=S.p[o.id]=S.p[o.id]||{f:o.rows.map(()=>[0,0,0,0,0,0]),ok:o.rows.map(()=>0),got:o.rows.map(()=>0),c:0};
 let pool=shuffle(o.rows[P.c]&&o.rows[P.c].pool||o.pool);const deal=()=>{few=0;pool=shuffle(o.rows[P.c].pool||o.pool)},n=r=>[...r.a].length,given=(r,j)=>r.give&&r.give.includes(j);
 let few=0;const pz={aid:{jiang(){const i=P.c,r=o.rows[i];if(P.ok[i])return 0;const j=[...r.a].findIndex((c,k)=>!given(r,k)&&P.f[i][k]!==c);if(j<0)return 0;pz.put([...r.a][j],i,j);return 1},kid(){const r=o.rows[P.c];if(P.ok[P.c]||few)return 0;few=1;P.f[P.c]=P.f[P.c].map(c=>[...r.a].includes(c)?c:0);pool=shuffle(r.a);E.draw();return '多餘的字都拿掉了。'},rich(){const i=P.c,r=o.rows[i];if(P.ok[i])return 0;let n=0;P.f[i]=P.f[i].map((c,k)=>c&&c!==[...r.a][k]?(n++,0):c);if(!n)return 0;E.draw();return '有 '+n+' 個字放錯，幫你擦掉了。'}},
  draw(){const gone=new Set();o.rows.forEach((r,i)=>[...r.a].forEach((c,j)=>{if(given(r,j)||(r.pool&&i!==P.c))return;if(P.ok[i])gone.add(c);else if(P.f[i][j])gone.add(P.f[i][j])}));
   const all=P.ok.every(v=>v);
   return ['<p class="lead">'+o.lead+'</p>'+o.rows.map((r,i)=>'<div class="row '+(!P.ok[i]&&P.c===i?'cur':'')+'" id="r'+i+'"'+(P.ok[i]?'':' data-a="row:'+i+'"')+'>'+(r.sc?'<div class="sc">'+nm(r.sc)+'</div>':'')+(r.q?'<div class="q">'+r.q+'</div>':'')+'<div class="sl">'+[...r.a].map((c,j)=>{const ok=P.ok[i],g=given(r,j),v=ok||g?c:P.f[i][j]||'',st=r.star===j;return '<div>'+(r.z?'<small>'+r.z[j]+'</small>':'')+'<button class="s '+(ok?'ok '+(st&&(!o.pick||P.got[i])?'star':''):g?'fix':(v?'f':'')+(st&&r.z?' star':''))+'" '+(ok&&o.pick?'data-a="pick:'+i+':'+j+'"':ok||g?'':'data-drop="'+i+':'+j+'" data-a="rm:'+i+':'+j+'"')+'>'+v+'</button></div>'}).join('')+(r.end?'<span style="font-size:20px">'+r.end+'</span>':'')+'</div>'+(o.pick&&!P.got[i]?'<span class="tip">'+(P.ok[i]?'圈出第 '+(r.star+1)+' 個字':'')+'</span>':'')+'</div>').join(''),all?(o.pick?'<p class="lead" style="text-align:center">點一下，圈出指定的字</p>':''):E.tiles(pool,gone)]},
  tap(v){const i=P.c,r=o.rows[i];if(P.ok[i])return;for(let j=0;j<n(r);j++)if(!given(r,j)&&!P.f[i][j])return pz.put(v,i,j)},
  drop(v,t){const [i,j]=t.split(':').map(Number);if(o.rows[i].pool&&i!==P.c){pz.act.row(i);return}pz.put(v,i,j)},
  put(v,i,j){const r=o.rows[i];if(P.ok[i])return;P.c=i;P.f[i][j]=v;const full=[...r.a].every((c,k)=>given(r,k)||P.f[i][k]);
   if(!full){E.draw();return}
   if([...r.a].every((c,k)=>given(r,k)||P.f[i][k]===c)){P.ok[i]=1;const k=P.ok.findIndex(z=>!z);if(k>=0){P.c=k;deal()}E.snd('ok');E.draw(r.win||(k>=0?'拼對了！字卡全部換了一批。':'全部拼對了！'));if(k<0&&!o.pick)E.later(o.win,900)}
   else{E.draw();E.shake('r'+i,'這句不太對，再想想。');E.later(()=>{P.f[i]=P.f[i].map((c,k)=>c===[...r.a][k]?c:0);if(PZ===pz)E.draw('放對的字留著，其他的再想想。')},700)}},
  act:{row(i){if(P.c===+i)return;P.c=+i;deal();E.snd('page');E.draw(o.rows[i].pool?'換一題，字卡也換了。':'')},rm(i,j){if(P.c!==+i)return pz.act.row(i);P.f[i][j]=0;E.draw()},pick(i,j){if(P.got[i])return;if(+j===o.rows[i].star){P.got[i]=1;E.snd('chalk');E.draw();if(P.got.every(v=>v))E.later(o.win,800)}else E.shake('r'+i,'要圈的是第 '+(o.rows[i].star+1)+' 個字。')}}};
 return pz};
/* 轉盤鎖：手指上下撥 */
E.wheels=d=>'<div class="wheels" id="wheels">'+d.map((v,i)=>'<button class="wheel" data-w="'+i+'" aria-label="第 '+(i+1)+' 個轉盤，目前 '+v+'">'+wh(v)+'</button>').join('')+'</div>';
const wh=v=>'<span><i>'+(v+9)%10+'</i><b>'+v+'</b><i>'+(v+1)%10+'</i></span>';
let wd=null;
const spin=(el,k)=>{const d=PZ.dial,i=el.dataset.w;d[i]=(d[i]+k+10)%10;el.innerHTML=wh(d[i]);el.setAttribute('aria-label','第 '+(+i+1)+' 個轉盤，目前 '+d[i]);E.snd('tick')};
$('panel').addEventListener('pointerdown',e=>{const w=e.target.closest('.wheel');if(w)wd={w,y:e.clientY,m:0}});
addEventListener('pointermove',e=>{if(!wd)return;const d=e.clientY-wd.y;if(Math.abs(d)>26){spin(wd.w,d<0?1:-1);wd.y=e.clientY;wd.m=1}});
addEventListener('pointerup',e=>{if(wd){if(!wd.m){const r=wd.w.getBoundingClientRect();spin(wd.w,e.clientY<r.top+r.height/2?-1:1)}wd=null}});
$('panel').addEventListener('keydown',e=>{const w=e.target.closest('.wheel');if(w&&/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();spin(w,e.key==='ArrowUp'?1:-1)}});
/* 拉開：抽屜、拉鍊、櫃門。o={svg,axis,dist,tip,win}，svg 內用 id="gr" 標出要拉的部分 */
E.pull=o=>({draw:()=>['<div class="pull"><svg viewBox="0 0 400 300">'+o.svg+'</svg></div>','<p class="lead" style="text-align:center">'+o.tip+'</p>'],
 ready(){const g=$('gr');let s=null,d=0,done=false;const q=o.dir||1;const u=()=>400/g.ownerSVGElement.getBoundingClientRect().width;const set=()=>{g.setAttribute('transform',o.axis==='x'?'translate('+d*q+' 0)':'translate(0 '+d*q+')');if(o.move)o.move(d/o.dist)};
  const fin=()=>{if(done)return;done=true;d=o.dist;set();E.snd('slide');E.later(o.win,500)};
  g.onpointerdown=e=>{s=(o.axis==='x'?e.clientX:e.clientY)-d*q/u();try{g.setPointerCapture(e.pointerId)}catch(x){}};
  g.onpointermove=e=>{if(s===null||done)return;d=Math.max(0,Math.min(o.dist,((o.axis==='x'?e.clientX:e.clientY)-s)*u()*q));set();if(d>=o.dist*.92)fin()};
  g.onpointerup=()=>{if(s===null)return;s=null;if(done)return;if(d<6)fin();else E.msg('再用力拉一點！')};
  g.onkeydown=e=>{if(e.key==='Enter')fin()}}});

/* ---------- 進出教室 ---------- */
const fmtClk=n=>String(n/60|0).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const remSec=()=>S?Math.max(0,((R&&R.limit)||1800)+(S.ext||0)-S.sec):1800;
const showClk=()=>{if(!S)return;const r=remSec(),t='<i class="lamp2"></i>'+fmtClk(r),w=!S.done&&r<=300&&r>120,c=!S.done&&r<=120;
 for(const id of['clk','pclk']){const el=$(id);if(!el)continue;el.innerHTML=t;el.classList.toggle('warn',w);el.classList.toggle('crit',c)}
 $('game').classList.toggle('crit',c);$('panel').classList.toggle('crit',c)};
setInterval(()=>{if(R&&!$('game').hidden&&!document.hidden&&!S.done&&!S.f.toShown){S.sec++;showClk();if(S.sec%10===0)E.save();if(remSec()<=0){S.f.toShown=1;E.save();E.snd('boom');over('<div class="card"><h2>時間到了！</h2><p>30 分鐘已經過了，離逃出教室只差一點點！</p><button class="go" data-a="ext5">加時 5 分鐘繼續挑戰</button><button data-a="leave">先回到走廊</button></div>');return}if(S.sec%60===0&&R.minute)R.minute()}},1000);
const DOGBTN={name:'叫黑狗',svg:$('dog').querySelector('svg').outerHTML};
E.won=id=>!!(get('won')||{})[id];
E.enter=(id,s)=>{R=E.rooms[id];S=s||fresh();$('menu').hidden=true;$('teach').hidden=true;$('game').hidden=false;$('dot').hidden=true;sel=null;const hp=R.helper||DOGBTN;$('dog').innerHTML=hp.svg+hp.name;const ts=$('toast');if(ts)ts.hidden=true;$('stage').style.setProperty('--dim','');E.close();hideOver();showClk();startBgm(id);
 $('pano').innerHTML=R.walls.map(()=>'<div class="wall"></div>').join('');E.redraw();items();E.look(S.v||0,true);if(s&&s.f.in)R.resume();else R.start()};
E.leave=()=>{cancelAnimationFrame(anim);clearDrag();stopBgm();$('game').classList.remove('crit');$('panel').classList.remove('crit');E.save();E.close();hideOver();$('talk').hidden=$('black').hidden=$('lids').hidden=true;E.fx('');cb=null;clearInterval(tt);$('game').hidden=true;$('menu').hidden=false;R=null;E.menu()};
$('exit').onclick=()=>over('<div class="card"><h2>先離開教室？</h2><p>進度會留在這台裝置上，下次可以接著玩。</p><button class="go" data-a="leave">回到走廊</button><button data-a="hide">繼續玩</button></div>');
act.leave=()=>E.leave();
act.ext5=()=>{if(!S)return;S.ext=(S.ext||0)+300;S.f.toShown=0;E.save();hideOver();showClk();E.snd('ok')};
E.win=()=>{const w=get('won')||{};w[R.id]=1;put('won',w);S.done=1;showClk();E.save()};
E.stats=()=>({min:S.sec/60|0,sec:S.sec%60,hints:Object.values(S.hint).reduce((a,b)=>a+b,0)});

/* ---------- 走廊 ---------- */
const door=(r,i,won,saved)=>{const o=!!r.id;return '<svg viewBox="0 0 260 560" class="'+(o?'open':'')+'" '+(o?'role="button" tabindex="0" data-r="'+r.id+'"':'')+' aria-label="'+(o?r.name:'還沒開放的教室')+'">'
 +'<rect width="260" height="560" fill="#1d4a55"/><rect y="250" width="260" height="222" fill="#143842"/><path d="M0 250H260" stroke="#0d2932" stroke-width="5"/><path d="M0 472H260V560H0Z" fill="#0c222b"/><path d="M0 472H260" stroke="#08171d" stroke-width="10"/>'
 +'<path d="M150 0H250L190 472H60Z" fill="#8fe0d8" opacity=".08"/>'
 +'<rect x="38" y="128" width="184" height="346" fill="#0b1f26"/><rect x="46" y="136" width="168" height="338" fill="'+(o?'#9a5c36':'#3b4a4c')+'"/><path d="M46 136H64V474H46Z" fill="'+(o?'#b87647':'#4a5b5d')+'"/>'
 +'<rect x="76" y="158" width="120" height="112" fill="'+(o?(won?'#ffe9a0':r.glow||'#17424d'):'#122a31')+'"/><path d="M136 158V270M76 214H196" stroke="'+(o?'#7d4727':'#2c393b')+'" stroke-width="6"/>'
 +'<rect x="76" y="300" width="120" height="146" fill="none" stroke="'+(o?'#7d4727':'#2c393b')+'" stroke-width="6"/><circle cx="72" cy="318" r="9" fill="'+(o?'#ffdf7a':'#6d7f80')+'"/>'
 +'<rect x="58" y="62" width="144" height="46" rx="4" fill="'+(o?'#f4ead0':'#5f7274')+'"/><text x="130" y="93" text-anchor="middle" font-size="25" font-weight="700" font-family="LXGW WenKai TC,DFKai-SB,serif" fill="#22201a">'+r.sub+'</text>'
 +(o?'':'<path d="M60 230L200 390M200 230L60 390" stroke="#c9a03c" stroke-width="15"/><rect x="104" y="288" width="52" height="42" rx="6" fill="#8d9a98"/><path d="M114 288V274A16 16 0 0 1 146 274V288" fill="none" stroke="#8d9a98" stroke-width="7"/>')
 +(o&&!won&&!r.glow?'<g class="ceye"><circle cx="112" cy="196" r="4" fill="#ffdf7a"/><circle cx="128" cy="196" r="4" fill="#ffdf7a"/></g>':'')
 +'<text x="130" y="518" text-anchor="middle" font-size="22" font-weight="700" font-family="LXGW WenKai TC,DFKai-SB,serif" fill="'+(o?'#ffdf7a':'#8fa9a8')+'">'+(o?r.name:'還沒開放')+'</text>'+(o?'<text x="130" y="546" text-anchor="middle" font-size="16" font-family="Noto Sans TC,sans-serif" fill="#c9f0e4">'+(won?r.done||'已經逃出來了':saved?'裡面還有人……':r.tease||'門縫裡有一雙眼睛')+'</text>':'')+'</svg>'};
E.menu=()=>{const w=get('won')||{};$('mNote').textContent=w.midnight&&w.news&&!w.food?'樓梯底下，飄來一陣好香的味道……':w.midnight&&!w.news?'校刊社的燈亮了，裡面好像有印刷機的聲音……':w.news&&!w.midnight?'國文教室的門縫裡，好像還有一雙眼睛在看著你……':'左右滑動，看看其他教室';$('hall').innerHTML=E.list.map((r,i)=>{const s=r.id&&get('save:'+r.id);return door(r,i,r.id&&w[r.id],s&&s.f.in&&!s.done)}).join('')};
const pickDoor=id=>{const s=get('save:'+id);E.snd('door');if(s&&s.f.in&&!s.done){over('<div class="card"><h2>'+E.list.find(r=>r.id===id).name+'</h2><p>上次還沒逃出來。</p><button class="go" data-a="cont:'+id+'">接著玩</button><button data-a="new:'+id+'">從頭開始</button><button data-a="hide">先不進去</button></div>')}else E.enter(id)};
act.cont=id=>E.enter(id,get('save:'+id));act.new=id=>E.enter(id);
let taps=0;
$('hall').onclick=e=>{const d=e.target.closest('[data-r]');if(d)pickDoor(d.dataset.r);else if(e.target.closest('svg'))$('mNote').textContent='這扇門還鎖著，推不動。'};
$('hall').onkeydown=e=>{const d=e.target.closest('[data-r]');if(d&&(e.key==='Enter'||e.key===' '))pickDoor(d.dataset.r)};
/* 老師模式：連點標題 5 下 */
document.querySelector('#menu h1').onclick=()=>{if(++taps<5)return;taps=0;const t=$('teach');t.hidden=false;t.innerHTML='<p><b>老師模式</b>　請輸入四位數密碼</p><input id="pin4" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="四位數密碼"><button data-j="">關閉</button>';$('pin4').focus();$('pin4').oninput=e=>{const v=e.target.value;if(v.length<4)return;if(+v*7919%10007!==LOCK){e.target.value='';E.snd('no');return}teach()}};
const LOCK=6817;
const teach=()=>{const t=$('teach');t.innerHTML=E.list.filter(r=>r.id).map(r=>'<p><b>老師模式：'+r.name+'</b></p>'+E.rooms[r.id].jump.map((j,i)=>'<button data-j="'+r.id+':'+i+'">'+j[0]+'</button>').join('')+E.rooms[r.id].key.map(k=>'<p>'+k+'</p>').join('')).join('')+'<button data-j="">關閉</button>'};
$('teach').onclick=e=>{const j=e.target.dataset.j;if(j===undefined)return;if(!j){$('teach').hidden=true;return}const [id,i]=j.split(':');const s=fresh();s.f.in=1;E.rooms[id].jump[i][1](s);E.enter(id,s)};

const hot=window.claude&&window.claude.hot;
E.boot=()=>{E.menu();const go=d=>{if(d&&d.id&&E.rooms[d.id]&&d.S&&d.S.f.in&&!d.S.done)E.enter(d.id,d.S)};if(hot&&hot.snapshot)hot.snapshot(()=>R?{id:R.id,S}:{});if(hot&&hot.ready)hot.ready(go);else go(hot&&hot.data);
 if('serviceWorker'in navigator&&/github\.io$|^localhost$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})};
}
