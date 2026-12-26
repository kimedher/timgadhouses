/* Is this a wall? An exercise in grading walls, on an invented block. */
(function(){
const host=document.getElementById('is-this-a-wall');if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>:host{display:block;color-scheme:light;--bg:#F9F4EB;--ink:#1F2933;--soft:#55606C;--field:#104A4D;--card:#FFFDF8;--line:#D9CDB9;--teal:#1B6B6F;--terra:#A65D40}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
.wrap{background:#FFFDF8;color:var(--ink);font:400 16px/1.55 Montserrat,system-ui,sans-serif;letter-spacing:0;text-align:left}
h3,h4,p{margin:0;text-wrap:pretty}h3{font-weight:700;font-size:clamp(28px,3.4vw,38px);line-height:1.08;letter-spacing:-.02em}
h4{font-weight:600;font-size:clamp(19px,2vw,23px);line-height:1.28;letter-spacing:-.01em;text-wrap:balance}
button{font:600 15px/1.25 Montserrat,system-ui,sans-serif;color:inherit;cursor:pointer}
:focus-visible{outline:3px solid #C77B5A;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}

.wrap{display:grid;grid-template-columns:minmax(0,1fr);overflow:hidden}
.stage{background:var(--field);color:#F9F4EB;padding:18px 16px 14px;display:grid;gap:12px;justify-items:center;align-content:center}
.pic{position:relative;width:min(100%,46svh,760px);min-width:min(100%,290px);aspect-ratio:1;background:#B29876;overflow:hidden;border-radius:4px}
.pic svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.fade{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;width:min(100%,46svh,760px);min-width:min(100%,290px);font-weight:500;font-size:14px}
input[type=range]{appearance:none;-webkit-appearance:none;width:100%;height:44px;margin:0;background:none;cursor:pointer}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#C9A878,#F9F4EB)}
input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#C9A878,#F9F4EB)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:#C77B5A;border:3px solid #F9F4EB}
input[type=range]::-moz-range-thumb{width:21px;height:21px;border-radius:50%;background:#C77B5A;border:3px solid #F9F4EB}
.key{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;font-weight:500;justify-content:center;min-height:44px;align-items:center}
.key svg{width:34px;height:8px;vertical-align:middle;margin-right:7px;overflow:visible}
.side{padding:20px 16px 36px;display:grid;gap:16px;align-content:start;max-width:620px;width:100%;margin:auto}
.lede{color:var(--soft)}
.dots{display:flex;gap:2px;margin-left:-15px}.dots button{width:40px;height:44px;border:0;background:none;padding:0;display:grid;place-items:center}
.dots i{width:12px;height:12px;border-radius:50%;border:2px solid var(--teal);display:block}
.dots .did i{background:var(--teal)}.dots .now i{background:#C77B5A;border-color:#C77B5A;transform:scale(1.35)}.dots button:disabled{cursor:default}.dots button:disabled i{opacity:.45}
.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.opts.three{grid-template-columns:minmax(0,1fr)}
.opts button{min-height:54px;padding:10px 12px;border:1.5px solid var(--line);background:var(--card);border-radius:4px}
.opts button:hover{border-color:var(--teal)}
.main{min-height:50px;padding:12px 22px;border:0;border-radius:4px;background:#1B6B6F;color:#fff;justify-self:start}.main:hover{background:#104A4D}
.row{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}
.plain{border:0;background:none;padding:12px 0;min-height:44px;color:var(--teal);text-decoration:underline;text-underline-offset:4px}
.verdict{font-weight:700;font-size:20px;line-height:1.3;color:var(--teal)}
.said{color:var(--soft);font-weight:500}
.big{font:italic 400 clamp(23px,3vw,31px)/1.25 Fraunces,Georgia,serif;color:var(--teal);text-wrap:balance}
.views{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.views button{min-height:48px;padding:8px;border:1.5px solid var(--line);border-radius:4px;background:var(--card)}
.views [aria-pressed=true]{background:#1B6B6F;border-color:#1B6B6F;color:#fff}
.count b{font-size:42px;line-height:1;font-weight:700;color:var(--terra);margin-right:2px}
.note{font-size:14px;color:var(--soft);border-top:1px solid var(--line);padding-top:14px}
@media(min-width:900px){.wrap{grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);border-radius:4px}.stage{padding:26px 26px 18px}.pic,.fade{width:min(100%,66vh,560px)}.side{align-content:center;padding:30px 36px;margin:0;max-width:none;min-height:640px}}</style>
<div class="wrap">
<section class="stage" aria-label="The block from above">
  <div class="pic"><svg id="map" role="img" aria-label="An invented ruined Roman block seen from above" preserveAspectRatio="xMidYMid slice"></svg></div>
  <label class="fade" id="fadeRow"><span>Ground</span><input id="fade" type="range" min="0" max="100" value="0" aria-label="Fade from the ground to the old plan"><span>Old plan</span></label>
  <div class="key" id="key" hidden></div>
</section>
<section class="side">
  <div id="intro" style="display:grid;gap:16px">
    <h3>Is this a&nbsp;wall?</h3>
    <p>Some of Timgad's walls are easy to spot from above, and others take a judgment call. Have a look at seven spots on this made-up block and decide what goes on the&nbsp;plan.</p>
    <p class="lede">Light lines are stone and dark bands are their shadows, which fall to the north and west here. You can slide the old plan over the ground to&nbsp;compare.</p>
    <button class="main" id="go">Start drawing</button>
  </div>
  <div id="play" style="display:grid;gap:16px" hidden>
    <nav class="dots" id="dots" aria-label="The seven spots"></nav>
    <h4 id="ask" tabindex="-1"></h4>
    <div class="opts" id="opts"></div>
    <div id="fb" style="display:grid;gap:10px" aria-live="polite"></div>
  </div>
  <div id="end" style="display:grid;gap:16px" hidden>
    <h4 id="score" tabindex="-1"></h4>
    <div class="views" id="views"></div>
    <div aria-live="polite" style="display:grid;gap:6px"><p class="count" id="count"></p><p id="viewText"></p></div>
    <p id="scoreText"></p>
    <div class="row"><button class="plain" id="again">Start over</button></div>
  </div>
  <p class="note">The block, the old plan and the view from above are all invented for this page. The way each line is graded follows the rules behind this project's own&nbsp;plans.</p>
</section>
</div>`;
const $=i=>root.getElementById(i),G={certain:'Certain',probable:'Probable',uncertain:'Uncertain'};
// Walls in metres: [x1,y1,x2,y2, door gaps along the wall, grade, on the old plan?, spot]
const W=[
 [0,.25,20,.25,[[8.4,9.8]],'certain',1],[0,19.75,20,19.75,[[11.5,12.7]],'certain',1],
 [.25,0,.25,20,[[17,18.2]],'certain',1],[19.75,0,19.75,20,[[16,17.2]],'certain',1],
 [6.5,.25,6.5,19.75,[[8,9.1],[11.8,12.9],[17.2,18.2]],'certain',1],[6.5,6.5,19.75,6.5,[[8.5,9.6]],'certain',1,0],
 [.25,5,6.5,5,[[3,4]],'certain',1],[.25,11,6.5,11,[],'probable',1,1],[.25,15.5,6.5,15.5,[],'uncertain',1,2],
 [11.5,.25,11.5,6.5,[[3,4]],'certain',1],[15.5,.25,15.5,6.5,[[3.4,4.4]],'certain',1],
 [14,6.5,14,19.75,[],'certain',1],[6.5,13.5,19.75,13.5,[[7.6,8.7],[15.6,16.7]],'certain',1,4],
 [10.4,13.5,10.4,19.75,[],'probable',0,5]];
const PATH='M23 8.2L20.4 9.1L18.2 10.2L16.9 11.4L16.1 13.4L15.7 15.6L15 17.6L13.4 19.6L11.6 21',PLANY=14.25;
const wallOpts=[['certain','Certain wall'],['probable','Probable wall'],['uncertain','Uncertain wall'],['no','Not a wall']];
const S=[
 {v:[13,6.5,11],box:[10,5.6,8,1.7],q:'What would you call this line?',o:wallOpts,a:'certain',
  t:"The light line runs the whole way with its shadow right beside it, and the old plan draws a wall in the same place. When the ground and a plan agree this clearly, the wall is&nbsp;certain."},
 {v:[3.6,10.4,8.6],box:[.6,10.2,5.6,1.5],q:'And this one?',o:wallOpts,a:'probable',
  t:"There's a line of stone here, but it's low, it breaks up, and it fades out before it reaches the next wall. The old plan draws it straight across, but the ground only backs up part of that, so probable is as far as I'd&nbsp;go."},
 {v:[3.6,15.3,8.6],box:[.6,14.7,5.6,1.5],q:'What about here? Try sliding the old plan over it.',o:wallOpts,a:'uncertain',
  t:"The old plan draws a wall across this room, but I can't see anything of it on the ground. It may have worn away since the excavators saw it, or they may have filled it in to finish the room, so it stays on the plan marked as uncertain rather than being left&nbsp;out."},
 {v:[17,11.6,10.5],box:[14.7,8.4,4.4,6.4],q:'This light line crosses two rooms. What is it?',o:wallOpts,a:'no',
  t:"It's a footpath. It's light like stone, but it throws no shadow, it bends, and it carries on over the outer wall and into the street. The old plan doesn't have it&nbsp;either."},
 {v:[11,13.5,7],lines:1,q:'The old plan and the ground disagree about where this wall goes. Which line would you follow?',o:[['A',"A, the old plan's line"],['B','B, the light stone'],['C','C, the dark band']],a:'B',
  t:"The ground comes first, because it's more likely that the plan was drawn a bit off than that the wall moved. The dark band is tempting, but that's the wall's shadow. What I'd keep from the plan is that the wall was straight, even where the stones have fallen out of&nbsp;line."},
 {v:[10.4,16.6,8],box:[9.6,14,1.6,5.4],q:'Look at the old plan here too. What would you do with this one?',o:wallOpts,a:'probable',
  t:"The line and its shadow are clear, but the old plan shows one open room here. I'd draw the wall because the ground comes first, and I'd stop at probable because no plan backs it up and it could be a later addition to the&nbsp;house."},
 {v:[14,10.1,7],box:[13.2,9.3,1.6,1.6],q:'The old plan leaves a gap for a doorway in this wall. Would you draw one?',o:[['certain','Certain doorway'],['probable','Probable doorway'],['uncertain','Uncertain doorway'],['no','No doorway']],a:'uncertain',
  t:"On the ground the wall seems to run straight on through the gap. The doorway could have been blocked up later, the stones could be its sill, or the plan could be wrong, so I'd keep the doorway and mark it as&nbsp;uncertain."}];
const VIEWS=[['mine','All the grades'],['yours','Your version'],['certain','Certain walls only'],['plan','Old plan only']];
let st={at:-1,ans:[],view:'mine'},vb=[-3,-3,26,26],raf=0;
// bring the picture back into view, below the site header, when the reader has scrolled past it
const toTop=()=>{const h=document.querySelector('.site-header'),pad=(h?h.offsetHeight:0)+8,t=host.getBoundingClientRect().top;if(t<pad-4||t>innerHeight*.4)scrollTo({top:scrollY+t-pad,behavior:calm.matches?'auto':'smooth'})};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const cut=(a,b,gs)=>{let r=[],p=a;for(const [x,y] of gs){r.push([p,x]);p=y}r.push([p,b]);return r};
const seg=(w,gs=w[4])=>{const h=w[1]===w[3];return cut(h?w[0]:w[1],h?w[2]:w[3],gs).map(([a,b])=>h?[a,w[1],b,w[1]]:[w[0],a,w[0],b])};
const ln=(s,at)=>`<line x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" ${at}/>`;
const LOOK={certain:'stroke="#104A4D" stroke-width=".5"',probable:'stroke="#C0653F" stroke-width=".42" stroke-dasharray=".95 .4"',uncertain:'stroke="#3F7F9A" stroke-width=".36" stroke-dasharray=".02 .62" stroke-linecap="round"'};
const DOOR={certain:'stroke="#6FA9BE" stroke-width=".2"',probable:'stroke="#C0653F" stroke-width=".22" stroke-dasharray=".3 .16"',uncertain:'stroke="#3F7F9A" stroke-width=".24" stroke-dasharray=".02 .3" stroke-linecap="round"'};
const doors=w=>{const h=w[1]===w[3];return w[4].map(([a,b])=>ln(h?[a,w[1],b,w[1]]:[w[0],a,w[0],b],DOOR.certain)).join('')};
const drawn=(w,g)=>seg(w).map(s=>ln(s,look[g])).join('');
const DW=[14,9.5,14,10.7];
function planInk(){ // the invented old plan: every line the same weight, one wall set too far south, one wall missing
  return W.filter(w=>w[6]).map(w=>{const y=w[7]===4?PLANY:0,u=y?[w[0],y,w[2],y,w[4]]:w,g=w[0]===14&&w[2]===14?[[9.5,10.7]]:u[4];return seg(u,g).map(s=>ln(s,'stroke="#1C1712" stroke-width=".46" stroke-linecap="square"')).join('')}).join('')
   +'<rect x="9" y="8.9" width="2.6" height="2.3" fill="none" stroke="#1C1712" stroke-width=".1"/>';}
function lineFor(i,a){ // what an answer puts on the drawing
  if(a==='no'||a==null)return'';
  if(i===3)return `<path d="${PATH}" fill="none" ${look[a]}/>`;
  if(i===6)return ln(DW,'stroke="#FFFDF8" stroke-width=".34"')+ln(DW,DOOR[a]);
  const w=W.find(w=>w[7]===i);
  if(i===4){const y={A:PLANY,B:13.5,C:12.98}[a];return drawn([w[0],y,w[2],y,w[4]],'certain')+doors([w[0],y,w[2],y,w[4]])}
  return drawn(w,a)+doors(w);}
const LOOKS={thin:{certain:'stroke="#104A4D" stroke-width=".24"',probable:'stroke="#B4532C" stroke-width=".24" stroke-dasharray=".7 .32"',uncertain:'stroke="#2F6F8A" stroke-width=".28" stroke-dasharray=".02 .52" stroke-linecap="round"'},full:LOOK};let look=LOOK;
const halo=s=>`<g style="filter:drop-shadow(0 0 .12px #fff) drop-shadow(0 0 .12px #fff)">${s}</g>`;
function box(b){const [x,y,w,h]=b,k=Math.min(.7,w/3,h/3),d=`M${x} ${y+k}V${y}H${x+k}M${x+w-k} ${y}H${x+w}V${y+k}M${x+w} ${y+h-k}V${y+h}H${x+w-k}M${x+k} ${y+h}H${x}V${y+h-k}`;
  return `<path d="${d}" fill="none" stroke="#0B2526" stroke-width=".3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width=".15" stroke-linecap="round"/>`;}
function abc(){return [['A',PLANY],['B',13.5],['C',12.98]].map(([k,y],n)=>{const x=8.15+n*.95;return `<line x1="7.6" x2="14.4" y1="${y}" y2="${y}" stroke="#0B2526" stroke-width=".11"/><line x1="7.6" x2="14.4" y1="${y}" y2="${y}" stroke="#fff" stroke-width=".06" stroke-dasharray=".22 .14"/><circle cx="${x+.5}" cy="${y}" r=".33" fill="#104A4D" stroke="#fff" stroke-width=".06"/><text x="${x+.5}" y="${y+.145}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size=".4">${k}</text>`}).join('')}
$('map').innerHTML='<image href="'+host.dataset.ground+'" x="-3" y="-3" width="26" height="26"/><rect id="paper" x="-9" y="-9" width="40" height="40" fill="#F7F0E2" opacity="0"/><g id="plan" opacity="0">'+planInk()+'</g><g id="ink"></g><g id="mark"></g>';
$('key').innerHTML=Object.keys(G).map(g=>`<span><svg viewBox="0 0 34 8">${ln([2,4,32,4],{certain:'stroke="#8FD0D0" stroke-width="6"',probable:'stroke="#EDA583" stroke-width="5" stroke-dasharray="9 4"',uncertain:'stroke="#B8D8E3" stroke-width="5" stroke-dasharray=".1 9" stroke-linecap="round"'}[g])}</svg>${G[g]}</span>`).join('');
const setVB=v=>{vb=v;$('map').setAttribute('viewBox',v.join(' '))};
function fly(t){cancelAnimationFrame(raf);if(calm.matches)return setVB(t);const f=vb,t0=performance.now();const go=n=>{let p=Math.min(1,(n-t0)/650);p=1-(1-p)**3;setVB(f.map((a,i)=>a+(t[i]-a)*p));if(p<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)}
function fade(v){$('fade').value=v;$('paper').setAttribute('opacity',v/100*.96);$('plan').setAttribute('opacity',Math.min(1,v/60));$('ink').setAttribute('opacity',1-v/100*.75)}
const label=(i,a)=>S[i].o.find(o=>o[0]===a)[1];
function count(){const a=st.ans;return 9+(a[1]!=='no')+(a[2]!=='no')+(a[5]!=='no')-(a[0]==='no'?4:0)}
function show(focus){
  look=LOOKS[st.at===7?'full':'thin'];
  const i=st.at,play=i>=0&&i<7,end=i===7;
  $('intro').hidden=i>=0;$('play').hidden=!play;$('end').hidden=!end;$('fadeRow').hidden=end;$('key').hidden=!end;
  if(i<0){fly([-3,-3,26,26]);fade(0);$('ink').innerHTML='';$('mark').innerHTML='';return}
  if(play){const s=S[i],a=st.ans[i],[x,y,w]=s.v;
    fly([x-w/2,y-w/2,w,w]);
    $('dots').innerHTML=S.map((_,n)=>`<button data-n="${n}" class="${n===i?'now':st.ans[n]!=null?'did':''}" ${n>st.ans.length||n>0&&st.ans[n-1]==null?'disabled':''} aria-label="Spot ${n+1}"${n===i?' aria-current="step"':''}><i></i></button>`).join('');
    $('ask').innerHTML=s.q;$('opts').className='opts'+(s.o.length===3?' three':'');$('opts').hidden=a!=null;
    $('opts').innerHTML=s.o.map(o=>`<button data-a="${o[0]}">${o[1]}</button>`).join('');
    $('mark').innerHTML=a!=null?'':s.lines?abc():box(s.box);
    $('ink').innerHTML=halo(S.map((q,n)=>n===i&&a==null||st.ans[n]==null?'':lineFor(n,q.a)).join(''));
    $('fb').innerHTML=a==null?'':`<p class="verdict">${a===s.a?'Same call as mine':i===3?"I'd say it isn't a wall":i===4?"I'd follow the light stone":"I'd call it "+s.a}</p>${a===s.a?'':`<p class="said">You said ${i===4?label(i,a):label(i,a).toLowerCase()}.</p>`}<p>${s.t}</p><div class="row"><button class="main" data-next>${i===6?'See the whole block':'Next spot'}</button><button class="plain" data-redo>Change my answer</button></div>`;
  }
  if(end){const n=S.filter((s,k)=>s.a===st.ans[k]).length;
    fly([-1.5,-1.5,23,23]);$('mark').innerHTML='';fade(0);$('paper').setAttribute('opacity',.9);
    $('score').innerHTML=n===7?'We made the same call on all seven':n===0?'We made a different call on every&nbsp;spot':`We made the same call on ${['','one','two','three','four','five','six'][n]} of&nbsp;seven`;
    $('scoreText').innerHTML=(n===7?'Someone else might not have, ':'There often isn\'t one right answer, ')+"which is why every wall on my plans carries a grade and a note saying what it's based on. Anyone who reads the plan later can see which walls to lean on and which ones to&nbsp;question.";
    $('views').innerHTML=VIEWS.map(v=>`<button data-v="${v[0]}" aria-pressed="${v[0]===st.view}">${v[1]}</button>`).join('');
    const v=st.view;let ink='';
    if(v==='plan')ink=planInk();
    else{for(const w of W){const k=w[7];if(v==='yours'&&k!=null)continue;if(v==='certain'&&w[5]!=='certain')continue;ink+=drawn(w,w[5])+doors(w)}
      if(v==='yours')S.forEach((_,k)=>ink+=lineFor(k,st.ans[k]));if(v==='mine')ink+=lineFor(6,'uncertain')}
    $('ink').innerHTML=ink;$('key').style.visibility=v==='plan'?'hidden':'visible';
    const c={mine:12,certain:9,plan:11,yours:count()}[v];$('count').innerHTML=`<b>${c}</b> spaces, counting the&nbsp;court`;
    $('viewText').innerHTML={mine:"Everything is here, and the line itself tells you how sure to be of&nbsp;it.",certain:"Leave out everything that isn't certain and three spaces disappear, so the house looks emptier and more open than it probably&nbsp;was.",plan:"The old plan misses one wall and draws another in the wrong place, and since every line looks the same, nothing on the page would tell&nbsp;you.",yours:st.ans[3]!=='no'?"This is the house your answers would leave behind, with a footpath drawn in as a&nbsp;wall.":"This is the house your answers would leave&nbsp;behind."}[v];
  }
  if(focus)(end?$('score'):$('ask')).focus({preventScroll:true});
}
const go=(n)=>{st.at=n;fade(0);show(true);toTop()};
$('go').onclick=()=>go(0);
$('fade').oninput=e=>fade(+e.target.value);
$('opts').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;st.ans[st.at]=b.dataset.a;fade(0);show();$('fb').querySelector('[data-next]').focus({preventScroll:true})};
$('fb').onclick=e=>{if(e.target.closest('[data-next]'))go(st.at+1);else if(e.target.closest('[data-redo]')){st.ans[st.at]=null;show(true)}};
$('dots').onclick=e=>{const b=e.target.closest('[data-n]');if(b&&!b.disabled)go(+b.dataset.n)};
$('views').onclick=e=>{const b=e.target.closest('[data-v]');if(b){st.view=b.dataset.v;show();$('views').querySelector(`[data-v=${st.view}]`).focus({preventScroll:true})}};
$('again').onclick=()=>{st={at:-1,ans:[],view:'mine'};show();toTop()};
setVB(vb);show();
})();
