/* What does a house leave behind? An example house to furnish and empty. It isn't a house from the catalog. */
(function(){
const host=document.getElementById('house-leaves-behind');if(!host||!host.attachShadow)return;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>:host{display:block;color-scheme:light;--bg:#104A4D;--ink:#FBF6EC;--soft:#C6DAD8;--card:#0C3D40;--line:#3B7174;--paper:#F9F4EB;--stay:#1B6B6F;--gone:#C77B5A;--pale:#F0B79C}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
.wrap{background:var(--bg);color:var(--ink);font:400 16px/1.55 Montserrat,system-ui,sans-serif;letter-spacing:0;text-align:left}
h3,h4,h5,p{margin:0;text-wrap:pretty}h3{font-weight:700;font-size:clamp(26px,2.7vw,34px);line-height:1.1;letter-spacing:-.02em;text-wrap:balance}
h4{font-weight:700;font-size:clamp(20px,2vw,25px);line-height:1.25}
button{font:600 15px/1.25 Montserrat,system-ui,sans-serif;color:inherit;cursor:pointer}
:focus-visible{outline:3px solid #F0B79C;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}

.wrap{display:grid;grid-template-columns:minmax(0,1fr);overflow:hidden}
.stage{background:var(--paper);color:#1F2933;position:relative;padding-bottom:14px}
.pic{position:relative;width:100%;height:min(94vw,54svh);min-height:290px;overflow:hidden;touch-action:pan-y;cursor:grab}
.pic canvas{display:block;width:100%;height:100%}
.dot{position:absolute;left:0;top:0;width:40px;height:40px;margin:-20px 0 0 -20px;border:0;background:none;padding:0;display:grid;place-items:center}
.dot i{width:15px;height:15px;border-radius:50%;background:#FFFDF8;border:4px solid #33434A;box-shadow:0 1px 5px #104a4d66;transition:.3s}
.empty .dot.stay i{border-color:var(--stay)}.empty .dot.gone i{border-color:var(--gone);background:var(--gone)}.empty .dot.moved i{border-color:#C9962F}
.dot.on{z-index:3}.dot.on i{width:24px;height:24px;border-width:6px}
.dot b{display:none;position:absolute;bottom:37px;white-space:nowrap;background:#FFFDF8;color:#104A4D;border-radius:5px;padding:5px 10px;font:600 14px/1.3 Montserrat,sans-serif;box-shadow:0 2px 10px #104a4d44}
.dot.on b{display:block}
.switch{display:grid;grid-template-columns:1fr 1fr;width:min(calc(100% - 32px),440px);margin:0 auto;border:2px solid #104A4D;border-radius:6px;overflow:hidden}
.switch button{min-height:48px;border:0;background:none;padding:6px 8px;color:#104A4D}.switch [aria-pressed=true]{background:#104A4D;color:#fff}.switch button:focus-visible{outline-offset:-5px}
.side{padding:20px 16px 36px;display:grid;gap:20px;align-content:start;width:100%;max-width:660px;margin:auto}
#card{display:grid;gap:11px}
.tag{font-weight:600;font-size:15px;display:flex;gap:9px;align-items:center;color:var(--soft)}.tag i{width:13px;height:13px;border-radius:50%;flex:none;background:#8FD0D0}.tag.gone i{background:var(--pale)}.tag.moved i{background:#E9BD62}.tag.unsure i{background:none;border:2.5px solid #C6DAD8}
.src{font-size:14px;color:var(--soft);border-left:0;padding-top:2px}
.quote{font:italic 400 clamp(23px,2.4vw,29px)/1.25 Fraunces,Georgia,serif;color:var(--pale)}
.nav{display:flex;gap:10px;flex-wrap:wrap}.nav button,.chips button{min-height:44px;padding:8px 14px;border-radius:5px;border:1.5px solid var(--line);background:var(--card)}
.nav button:hover,.chips button:hover{border-color:var(--pale)}
.lists{display:grid;gap:14px;border-top:1px solid var(--line);padding-top:18px}.lists h5{margin:0 0 8px;font-weight:600;font-size:15px;color:var(--soft)}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{font-weight:500}.chips [aria-pressed=true]{background:#FBF6EC;color:#104A4D;border-color:#FBF6EC}
.note{font-size:14px;color:var(--soft)}
@media(max-width:899px){#card .nav{order:-1;flex-wrap:nowrap;margin-bottom:6px}.nav button{flex:1;padding:8px 6px}}
@media(min-width:900px){.wrap{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);border-radius:4px}.stage{padding-bottom:22px;display:grid;grid-template-rows:minmax(0,1fr) auto;min-height:620px}.pic{height:auto;min-height:0}.side{display:contents}#card{padding:32px 34px;align-content:center}.lists,.note{grid-column:1/-1;margin:0 34px}.lists{border-top:0;padding-top:28px}.lists.two{grid-template-columns:1fr 1fr;gap:18px 34px}.note{padding:16px 0 26px}}</style>
<div class="wrap">
<section class="stage" id="stage" aria-label="The house">
  <div class="pic" id="pic"><canvas id="c" role="img" aria-label="An invented house at Timgad seen from above with its roof off, full of people, furniture and work"></canvas><div id="dots"></div></div>
  <div class="switch" role="group" aria-label="What to show"><button id="full">Furnished</button><button id="bare">Only what's recorded</button></div>
</section>
<section class="side">
  <div id="card" aria-live="polite"></div>
  <div class="lists" id="lists"></div>
  <p class="note">This is an example house, not one from the catalog. Drag it sideways to turn&nbsp;it.</p>
</section>
</div>`;
// ---------- shared engine ----------
let W=300,H=300;const cv=root.getElementById('c');
let X=cv.getContext('2d');
const C={bg:'#F9F4EB',soft:'#F4EFE5',text:'#1F2933',muted:'#6B7380',teal:'#1B6B6F',tealD:'#104A4D',bb:'#B8D8E3',bbm:'#8FBDCF',bbs:'#E4F0F4',bbd:'#4F8AA0',
  ter:'#C77B5A',terS:'#E8C4AE',terD:'#A65D40',hair:'#E3D9C9'};
const SHD='#5C4238';
const D2R=Math.PI/180;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, outC=t=>1-Math.pow(1-t,3), ss=t=>t*t*(3-2*t);
const outB=t=>{const c=1.2;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const win=(t,a,b,f=.6)=>ss(seg(t,a,a+f))*(1-ss(seg(t,b-f,b)));
function rng(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const _hx={};function rgb(h){return _hx[h]||(_hx[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)))}
function mix(a,b,t){if(t<=0&&typeof a==='string')return a;const A=typeof a==='string'?(a[0]=='#'?rgb(a):a.match(/\d+/g).map(Number)):a,B=typeof b==='string'?(b[0]=='#'?rgb(b):b.match(/\d+/g).map(Number)):b;t=clamp(t);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).slice(0,3).join(',')})`}

// ---------- camera: orthographic, plan view at pitch 90 ----------
const cam={x:0,y:0,s:1,yaw:0,pitch:90,ox:W/2,oy:H/2};let _c=1,_s=0,_sp=1,_cp=0;
function setCam(o){Object.assign(cam,o);_c=Math.cos(cam.yaw*D2R);_s=Math.sin(cam.yaw*D2R);_sp=Math.sin(cam.pitch*D2R);_cp=Math.cos(cam.pitch*D2R)}
const dep=(x,y)=>-(x-cam.x)*_s+(y-cam.y)*_c;
function pr(x,y,z=0){const dx=x-cam.x,dy=y-cam.y;return[cam.ox+cam.s*(dx*_c+dy*_s),cam.oy-cam.s*((-dx*_s+dy*_c)*_sp+z*_cp)]}
// affine: draw 2D content on the plane z, in world coordinates
function onPlane(z,fn,L){X.save();const f=L||((u,v)=>[u,v]);const p=(u,v)=>{const w=f(u,v);return pr(w[0],w[1],z)};const o=p(0,0),a=p(1,0),b=p(0,1);X.transform(a[0]-o[0],a[1]-o[1],b[0]-o[0],b[1]-o[1],o[0],o[1]);fn();X.restore()}

// ---------- primitives ----------
function poly(pts,fill,stroke,lw=1){X.beginPath();for(let i=0;i<pts.length;i++)i?X.lineTo(pts[i][0],pts[i][1]):X.moveTo(pts[i][0],pts[i][1]);X.closePath();if(fill){X.fillStyle=fill;X.fill()}if(stroke){X.strokeStyle=stroke;X.lineWidth=lw;X.stroke()}}
const area=q=>{let a=0;for(let i=0;i<q.length;i++){const p=q[i],n=q[(i+1)%q.length];a+=p[0]*n[1]-n[0]*p[1]}return a/2};
// prism: b={p:[[x,y]..] ccw, z,h, roof, wall, gable}
function prism(p,z,h,roof,wall,gable=0,edge){const n=p.length,top=p.map(q=>pr(q[0],q[1],z+h)),bot=p.map(q=>pr(q[0],q[1],z));
  if(h>.02&&_cp>.01)for(let i=0;i<n;i++){const j=(i+1)%n;const ex=p[j][0]-p[i][0],ey=p[j][1]-p[i][1],l=Math.hypot(ex,ey)||1;const nx=ey/l,ny=-ex/l;const ry=-nx*_s+ny*_c,rx=nx*_c+ny*_s;if(ry>=-.001)continue;
    const k=.13+.16*(rx+1)/2*1.6;const c=mix(wall,SHD,k*1.15);poly([bot[i],bot[j],top[j],top[i]],c,c,.7)}
  if(gable&&n==4&&h>.5){const l1=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),l2=Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]);const o=l1>=l2?0:1,g=i=>p[(i+o)%4],gt=i=>top[(i+o)%4];
    const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const A=m(g(3),g(0)),B=m(g(1),g(2)),zr=z+h+gable;const a=pr(...A,zr),b=pr(...B,zr);
    const f=[[[gt(0),gt(1),b,a],g(0),g(1)],[[gt(2),gt(3),a,b],g(2),g(3)]];
    const F=f.map(q=>{const ex=q[2][0]-q[1][0],ey=q[2][1]-q[1][1],l=Math.hypot(ex,ey)||1,nx=ey/l,ny=-ex/l;return{q:q[0],rx:nx*_c+ny*_s,ry:-nx*_s+ny*_c}}).sort((u,v)=>v.ry-u.ry);
    for(const u of F){const k=.02+.15*(u.rx+1)/2+(u.ry<0?.03:0);const c=mix(roof,C.tealD,k);poly(u.q,c,c,.6)}
    for(const[e1,e2,r]of[[1,2,b],[3,0,a]]){const P=g(e1),Q=g(e2);const ex=Q[0]-P[0],ey=Q[1]-P[1],l=Math.hypot(ex,ey)||1;const ry=-(ey/l)*_s-(ex/l)*_c;if(ry<0){const rx=(ey/l)*_c-(ex/l)*_s;const c=mix(wall,SHD,1.15*(.13+.128*(rx+1)));poly([gt(e1),gt(e2),r],c,c,.6)}}
  }else poly(top,roof,edge||roof,edge?1:.7)}
// soft ground shadows, one path so they never double up
const SH=[.42,-.30];
function shadowOf(P,p,z,h){if(h<.05)return;const k=h;const a=p.map(q=>pr(q[0],q[1],z)),b=p.map(q=>pr(q[0]+SH[0]*k,q[1]+SH[1]*k,z));
  const add=q=>{if(area(q)<0)q=q.slice().reverse();P.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)P.lineTo(q[i][0],q[i][1]);P.closePath()};
  add(b);for(let i=0;i<p.length;i++){const j=(i+1)%p.length;add([a[i],a[j],b[j],b[i]])}}
function column(x,y,z,h,r,c='#FBF5EA'){const a=pr(x,y,z),b=pr(x,y,z+h),w=Math.max(.8,r*cam.s),e=w*_sp;
  if(cam.s<9){X.strokeStyle=mix(c,C.tealD,.12);X.lineWidth=Math.max(1,w*2);X.beginPath();X.moveTo(...a);X.lineTo(...b);X.stroke();return}
  const g=X.createLinearGradient(a[0]-w,0,a[0]+w,0);g.addColorStop(0,mix(c,C.tealD,.05));g.addColorStop(.45,c);g.addColorStop(1,mix(c,C.tealD,.42));
  X.fillStyle=g;X.beginPath();X.ellipse(a[0],a[1],w,e,0,0,Math.PI);X.lineTo(b[0]-w,b[1]);X.ellipse(b[0],b[1],w,e,0,Math.PI,0);X.closePath();X.fill();
  X.fillStyle='#fffaf0';X.beginPath();X.ellipse(b[0],b[1],w*1.28,e*1.28,0,0,7);X.fill();X.strokeStyle=C.tealD;X.globalAlpha*=.55;X.lineWidth=1.6;X.stroke();X.globalAlpha/=.55}

// ---------- people ----------
const SK=['#8A5A3C','#A9714B','#6E4630','#BD8A62','#7B4E35'],HR=['#2A211C','#3A2B22','#1F1A18','#57483d'];
function person(x,y,o){const k=(o.k||1)*1.18,mv=o.mv||0,ph=o.ph||0,bob=Math.abs(Math.sin(ph))*.05*mv+(o.bob||0);const s=cam.s*k;const z0=o.z0||0;const P=(dx,dy,z)=>{const p=pr(x,y,(z+z0+(z>.3?bob:0))*k);return[p[0]+dx*s,p[1]-dy*s*_sp]};
  X.lineCap='round';X.lineJoin='round';const f=o.f||1;
  if(!z0){ // shadow
    const p=pr(x+.3,y-.2,.0);X.fillStyle='rgba(16,74,77,.17)';X.beginPath();X.ellipse(p[0],p[1],.42*s,.24*s*Math.max(.5,_sp),.2,0,7);X.fill()}
  const sw=Math.sin(ph)*.17*mv,sk=SK[o.sk||0];X.strokeStyle=sk;X.lineWidth=.12*s;
  const hem=o.long?.14:.5;
  if(!o.sit){for(const d of[-1,1]){const a=P(d*.1,0,hem+.05),b=P(d*.1+d*sw*f,0,.05+Math.max(0,d*sw)*.4);X.beginPath();X.moveTo(...a);X.lineTo(...b);X.stroke()}}
  const c=o.c,ry=.17*_sp;const sh=P(0,0,1.3),hm=P(0,0,o.sit?.35:hem),wS=.23*s,wH=(o.long?.31:.29)*s;
  // far arm
  const arm=(d,hand)=>{const a=P(d*.21,0,1.24),b=P(hand[0],0,hand[1]);X.strokeStyle=c;X.lineWidth=.13*s;X.beginPath();X.moveTo(...a);X.lineTo(lerp(a[0],b[0],.45),lerp(a[1],b[1],.45));X.stroke();X.strokeStyle=sk;X.lineWidth=.095*s;X.beginPath();X.moveTo(lerp(a[0],b[0],.45),lerp(a[1],b[1],.45));X.lineTo(...b);X.stroke()};
  const A=o.arms||[[-.3-sw*.7,.72],[.3-sw*.7,.72]];arm(-1,A[0]);arm(1,A[1]);
  const g=X.createLinearGradient(sh[0]-wH,0,sh[0]+wH,0);g.addColorStop(0,c);g.addColorStop(.55,c);g.addColorStop(1,mix(c,'#16343a',.24));X.fillStyle=g;
  X.beginPath();X.moveTo(sh[0]-wS,sh[1]);X.ellipse(sh[0],sh[1],wS,.14*s,0,Math.PI,0);X.lineTo(hm[0]+wH,hm[1]);X.ellipse(hm[0],hm[1],wH,Math.max(.05,ry)*s*.6,0,0,Math.PI);X.closePath();X.fill();
  const b1=P(0,0,.86);X.strokeStyle=o.belt||mix(c,'#16343a',.42);X.lineWidth=.05*s;X.beginPath();X.ellipse(b1[0],b1[1],.262*s,.07*s*_sp+1,0,0,Math.PI);X.stroke();
  const hd=P(.02*f,0,1.56),r=.185*s;
  X.fillStyle=sk;X.beginPath();X.arc(hd[0],hd[1],r,0,7);X.fill();
  X.fillStyle=o.veil||HR[o.hr||0];X.beginPath();
  if(o.veil){X.arc(hd[0],hd[1],r*1.12,Math.PI*.80,Math.PI*2.2);X.lineTo(hd[0]+r*.72,hd[1]-r*.15);X.quadraticCurveTo(hd[0],hd[1]-r*.75,hd[0]-r*.72,hd[1]-r*.1);X.closePath();X.fill();X.beginPath();X.moveTo(hd[0]-r*1.08,hd[1]);X.lineTo(hd[0]-r*1.25,hd[1]+r*1.9);X.lineTo(hd[0]-r*.45,hd[1]+r*1.5);X.closePath();X.fill()}
  else{X.arc(hd[0]-f*.02*s,hd[1]-.012*s,r*1.06,Math.PI*(f>0?.86:1.02),Math.PI*(f>0?1.98:2.14));X.closePath();X.fill();if(o.bun){X.beginPath();X.arc(hd[0]-f*r*.95,hd[1]-r*.35,r*.42,0,7);X.fill()}}
  if(o.carry)o.carry(P,s)}
// walk along points; returns pos + motion
function walk(t,t0,v,pts,loop){let L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const T=L[L.length-1];let d=(t-t0)*v;const on=t>=t0;if(loop&&on)d%=T;const mv=on&&d<T?1:0;d=clamp(d,0,T);let i=1;while(i<L.length-1&&d>L[i])i++;const u=(d-L[i-1])/(L[i]-L[i-1]||1);const x=lerp(pts[i-1][0],pts[i][0],u),y=lerp(pts[i-1][1],pts[i][1],u);
  return{x,y,mv,ph:d*4.6,f:pts[i][0]>=pts[i-1][0]?1:-1,d,done:d>=T}}
const jar=(c='#B5684A')=>(P,s)=>{const p=P(.0,0,1.98);X.fillStyle=c;X.beginPath();X.ellipse(p[0],p[1],.15*s,.2*s,0,0,7);X.fill();X.fillRect(p[0]-.05*s,p[1]-.3*s,.1*s,.14*s)};
const cloth=c=>(P,s)=>{const p=P(.0,0,1.02);X.fillStyle=c;X.beginPath();X.roundRect(p[0]-.27*s,p[1]-.12*s,.54*s,.26*s,.07*s);X.fill();X.strokeStyle='rgba(16,74,77,.35)';X.lineWidth=.02*s;X.beginPath();X.moveTo(p[0]-.27*s,p[1]);X.lineTo(p[0]+.27*s,p[1]);X.stroke()};


// ---------- the illustrated courtyard house (invented, not a catalog house) ----------
const GA=5.6*D2R,GC=Math.cos(GA),GS=Math.sin(GA);let HO=[0,0];
const L2=(u,v)=>[HO[0]+u*GC-v*GS,HO[1]+u*GS+v*GC];
const hp=(u,v,z=0)=>{const w=L2(u,v);return pr(w[0],w[1],z)};
const rect=(a,b,c,d)=>[L2(a,b),L2(c,b),L2(c,d),L2(a,d)];
const TH=.5,WH=2.05;
const WALLS=[[0,0,20,0,[[1.9,3.5],[6.9,8.4],[10.3,11.7],[15.4,17]]],[20,0,20,20,[]],[20,20,0,20,[[6.6,7.8],[17.2,18.4]]],[0,20,0,0,[[9.2,10.7]]],
 [5.6,0,5.6,5.6,[]],[9.6,0,9.6,5.6,[]],[12.4,0,12.4,12.4,[[6.7,8.2]]],[0,5.6,20,5.6,[[2.4,3.6],[10.3,11.7],[17.2,18.4]]],[7.2,5.6,7.2,14.2,[[7,8.2]]],[7.2,9.4,12.4,9.4,[[8.4,9.6]]],
 [7.2,12.4,20,12.4,[[8.2,9.4],[14.4,16.6]]],[0,14.2,10.6,14.2,[[8.2,9.4]]],[4.8,14.2,4.8,20,[[15.4,16.5]]],[10.6,12.4,10.6,20,[]],[10.6,17,20,17,[[11,12.1]]],[15.6,17,15.6,20,[]]];
const COLS=[]; // an ordinary Timgad house has no colonnade
const ROOMS={vest:[7.2,5.6,12.4,9.4],pass:[9.6,0,12.4,5.6],shop1:[0,0,5.6,5.6],shop3:[5.6,0,9.6,5.6],shop2:[12.4,0,20,5.6],court:[12.4,5.6,20,12.4],work:[0,5.6,7.2,14.2],e1:[7.2,9.4,12.4,12.4],e2:[7.2,12.4,10.6,14.2],kit:[4.8,14.2,10.6,20],bed:[0,14.2,4.8,20],rec:[10.6,12.4,20,17],n1:[10.6,17,15.6,20],n2:[15.6,17,20,20]};
const PIECES=[];let WT=0;
(function(){for(const[x1,y1,x2,y2,g]of WALLS){const ho=y1==y2,a=ho?x1:y1,b=ho?x2:y2,n=Math.round(Math.abs(b-a)/.5),d=Math.sign(b-a);const lo=Math.min(a,b),hi=Math.max(a,b);
  for(let i=0;i<=n;i++){const c=clamp(a+d*i*.5,lo,hi);let gap=false;for(const[p,q]of g)if(c>p+.1&&c<q-.1)gap=true;WT+=.5;if(gap)continue;PIECES.push({x:ho?c:x1,y:ho?y1:c,o:WT,ho,e:false})}}
  const seen=new Set();for(let i=0;i<PIECES.length;i++){const k=PIECES[i].x.toFixed(2)+','+PIECES[i].y.toFixed(2);if(seen.has(k)){PIECES.splice(i--,1)}else seen.add(k)}})();
const MO={k:'#45423E',w:'#F8F2E5',r:'#B65A40',y:'#DDAE55',g:'#93A48F'};
function mosaic(a){X.save();X.globalAlpha*=a;onPlane(.02,()=>{X.fillStyle=MO.w;X.fillRect(12.15,12.7,6.7,4);X.lineWidth=.09;X.strokeStyle=MO.k;X.strokeRect(12.3,12.85,6.4,3.72);
  const x0=13.75,y0=12.85,x1=17.25,y1=15.55;X.fillStyle=MO.k;X.fillRect(x0,y0,x1-x0,y1-y0);X.fillStyle=MO.w;X.fillRect(x0+.12,y0+.12,x1-x0-.24,y1-y0-.24);
  const b=.32,n=26;for(let i=0;i<n;i++){const u=i/n,P=2*(x1-x0-b)+2*(y1-y0-b),q=u*P,wX=x1-x0-b,wY=y1-y0-b;let x,y;if(q<wX){x=x0+b/2+q;y=y0+b/2}else if(q<wX+wY){x=x1-b/2;y=y0+b/2+q-wX}else if(q<2*wX+wY){x=x1-b/2-(q-wX-wY);y=y1-b/2}else{x=x0+b/2;y=y1-b/2-(q-2*wX-wY)}X.fillStyle=i%2?MO.r:MO.y;X.beginPath();X.arc(x+.02,y+.02,.085,0,7);X.fill()}
  const X0=x0+.4,Y0=y0+.4,nx=5,ny=4,w=(x1-x0-.8)/nx,h=(y1-y0-.8)/ny;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const cx=X0+w*(i+.5),cy=Y0+h*(j+.5);X.fillStyle=MO.k;X.fillRect(cx-w/2+.02,cy-h/2+.02,w-.04,h-.04);X.fillStyle=MO.w;X.fillRect(cx-w/2+.06,cy-h/2+.06,w-.12,h-.12);
    if((i+j)%2){X.fillStyle=j%2?MO.r:MO.y;X.beginPath();X.moveTo(cx-w*.36,cy);X.lineTo(cx,cy-h*.36);X.lineTo(cx+w*.36,cy);X.lineTo(cx,cy+h*.36);X.fill();X.fillStyle=MO.w;X.fillRect(cx-.06,cy-.06,.12,.12)}
    else{X.fillStyle=MO.g;X.fillRect(cx-w*.28,cy-h*.28,w*.56,h*.56);X.fillStyle=MO.w;X.fillRect(cx-w*.17,cy-h*.17,w*.34,h*.34);X.fillStyle=MO.k;X.fillRect(cx-w*.08,cy-h*.08,w*.16,h*.16)}}},L2);X.restore()}
// flagstones, as recorded in courts and in the fulleries
const FLAGS=(function(){const r=rng('flags'),o=[];for(const[x0,y0,x1,y1]of[[12.4,5.6,20,12.4],[0,5.6,7.2,14.2]]){let y=y0;while(y<y1-.05){const h=Math.min(y1-y,.75+r()*.45);let x=x0;while(x<x1-.05){const w=Math.min(x1-x,.8+r()*1.1);o.push([x,y,w,h,r()]);x+=w}y+=h}}return o})();
function flags(a){X.save();X.globalAlpha*=a;onPlane(0,()=>{for(const[x,y,w,h,k]of FLAGS){X.fillStyle=k<.5?'rgba(255,252,244,.42)':'rgba(214,198,170,.20)';X.fillRect(x+.04,y+.04,w-.08,h-.08)}X.strokeStyle='rgba(120,104,80,.26)';X.lineWidth=.055;X.beginPath();for(const[x,y,w,h]of FLAGS)X.rect(x,y,w,h);X.stroke()},L2);X.restore()}
// round terracotta fulling tubs set in the paved floor of low stone compartments (Amraoui 2020; Wilson 2001)
const TUBS=[[.95,13.0,1],[3.05,13.0,0],[.95,6.85,1]];
function tubs(a,t,wet=1){X.save();X.globalAlpha*=a;for(const[u,v]of TUBS){const p=hp(u,v,.02),s=cam.s;const E=(k,c)=>{X.fillStyle=c;X.beginPath();X.ellipse(p[0],p[1],s*k,s*k*_sp,0,0,7);X.fill()};E(.47,'#8E4F38');E(.44,'#C77B5A');E(.36,'#7A4632');E(.345,mix('#9A5B43','#D9D8CC',wet));
   X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=1.6;const w=(t*.5+u)%1;X.save();X.globalAlpha*=(1-w)*wet;X.beginPath();X.ellipse(p[0],p[1],s*.32*w,s*.32*w*_sp,0,0,7);X.stroke();X.restore()}
  const p=hp(3.05,13.0,.03),s=cam.s;X.globalAlpha*=wet;X.fillStyle='#F7F1E4';X.beginPath();X.ellipse(p[0]-s*.03,p[1],s*.22,s*.15*_sp,.4,0,7);X.fill();X.restore()}
// streets paved with the joints on a diagonal (Ballu 1897: 102, nearly every street at Timgad), with wheel ruts 1.45 m apart (Ballu 1905; BCB 1905)
const STREETS=[[-13,-5.6,33,-.4],[-13,20.4,33,25.6],[-5.6,-.4,-.4,20.4],[20.4,-.4,25.6,20.4]];
const PAVE=(function(){const r=rng('pave2'),o=[],c=Math.SQRT1_2;for(let b=-32;b<34;b+=.98){let a=-14;while(a<44){const l=1.15+r()*1.0,m=a+l/2,n=b+.49,x=(m-n)*c,y=(m+n)*c;
   if(STREETS.some(q=>x>q[0]-.2&&x<q[2]+.2&&y>q[1]-1.1&&y<q[3]+1.1))o.push([a,b,l,r()]);a+=l}}return o})();
function paving(a){if(a<=.003)return;X.save();X.globalAlpha*=a;onPlane(0,()=>{X.save();X.beginPath();for(const[x0,y0,x1,y1]of STREETS)x1-x0>20?X.rect(x0-1.2,y0,x1-x0+2.4,y1-y0):X.rect(x0,y0-.02,x1-x0,y1-y0+.04);X.clip();
   X.save();X.rotate(Math.PI/4);X.fillStyle='#EEE5D4';X.beginPath();for(const[u,v,l]of PAVE)X.rect(u-.02,v-.02,l+.04,1.02);X.fill();
   for(let k=0;k<3;k++){X.fillStyle=['#F8F1E4','#F3EADA','#FBF5EA'][k];X.beginPath();for(const[u,v,l,q]of PAVE)if((q*3|0)==k)X.rect(u+.04,v+.04,l-.08,.90);X.fill()}X.restore();
   X.strokeStyle='rgba(140,118,86,.17)';X.lineCap='butt';X.lineWidth=.2;X.beginPath();for(const d of[-.725,.725]){X.moveTo(-12.4,-2.6+d);X.lineTo(32.4,-2.6+d);X.moveTo(-3+d,-.4);X.lineTo(-3+d,20.4)}X.stroke();X.restore()},L2);X.restore()}
function vase(u,v,h,c){const p=hp(u,v,0),s=cam.s*h,q=_cp;const cy=p[1]-s*.5*q;X.fillStyle='rgba(16,74,77,.14)';X.beginPath();X.ellipse(p[0]+s*.18,p[1]+s*.05,s*.38,s*.2*_sp,0,0,7);X.fill();
  const g=X.createLinearGradient(p[0]-s*.3,0,p[0]+s*.3,0);g.addColorStop(0,c);g.addColorStop(1,mix(c,C.tealD,.38));X.fillStyle=g;X.beginPath();X.ellipse(p[0],cy,s*.29,s*.3+s*.14*q,0,0,7);X.fill();
  X.fillRect(p[0]-s*.09,cy-s*.62*q-s*.12,s*.18,s*.3);X.beginPath();X.ellipse(p[0],cy-s*.62*q-s*.12,s*.15,s*.07,0,0,7);X.fill();X.fillStyle=mix(c,'#1b2a2c',.6);X.beginPath();X.ellipse(p[0],cy-s*.62*q-s*.125,s*.1,s*.04,0,0,7);X.fill()}
const ST1='#E9DDC6',ST2='#CDBC9E',WD='#C99C72',WDs='#B98B60';
const slab=(a,b,c,d,h=.4)=>({b:[a,b,c,d],h,c:ST1,w:ST2});
const FURN=[
 // three compartments, four low slabs each
 ...[[.28,12.0,2.05,13.92],[2.05,12.0,4.05,13.92],[.28,5.88,2.05,7.85]].flatMap(([a,b,c,d])=>[slab(a,d-.14,c,d),slab(a,b+.14,a+.14,d-.14),slab(c-.14,b+.14,c,d-.14),slab(a,b,c,b+.14,.3)]),
 // the well, in its own kerb of slabs, in the middle of the workshop
 slab(3.3,10.16,4.8,10.3,.5),slab(3.3,8.94,3.44,10.16,.5),slab(4.66,8.94,4.8,10.16,.5),slab(3.3,8.8,4.8,8.94,.5),
 {b:[8.7,18.5,10.3,19.7],h:.7,c:'#D9A58A',w:'#D2997C',fire:1},{b:[5.25,17.4,6.35,18.7],h:.7,c:WD,w:WDs},
 {b:[13.8,15.62,17.2,16.68],h:.42,c:C.teal,w:'#D2B492',cush:1},{b:[12.55,13.3,13.62,15.5],h:.42,c:C.ter,w:'#D2B492',cush:2},{b:[17.38,13.3,18.45,15.5],h:.42,c:C.ter,w:'#D2B492',cush:2},{b:[15.15,14.3,15.85,15.0],h:.45,c:WD,w:WDs},
 {b:[.5,17.2,1.8,19.5],h:.5,c:C.bbm,w:'#D2B492',cush:3},{b:[3.0,19.0,4.3,19.65],h:.55,c:WD,w:WDs},
 {b:[1.6,2.7,3.8,3.4],h:.85,c:ST1,w:ST2,bolts:1},{b:[.35,1.7,1.0,5.1],h:.95,c:WD,w:WDs,bolts2:1},
 {b:[15.0,2.7,17.2,3.4],h:.85,c:ST1,w:ST2,bread:1},{b:[5.95,1.6,6.65,5.1],h:.75,c:WD,w:WDs,pots:1},
 {b:[15.3,8.2,17.1,10.2],h:.42,c:ST1,w:ST2,water:'#8CC0D0',basin:1}];
const VASES=[[5.3,19.4,1.0,'#B5684A'],[5.95,19.45,.85,'#C77B5A'],[6.35,16.0,.0,'#A65D40'],[8.6,5.0,1.0,'#B5684A'],[9.1,4.3,.85,'#C77B5A'],[13.0,5.0,1.1,'#A65D40'],[13.75,5.05,1.0,'#C77B5A'],[14.5,5.0,1.1,'#B5684A'],
 [11.4,19.4,1.2,'#C77B5A'],[12.4,19.4,1.3,'#B5684A'],[13.4,19.4,1.2,'#A65D40'],[14.4,19.4,1.3,'#C77B5A'],[14.9,18.3,1.2,'#B5684A'],[.75,8.45,1.0,'#C77B5A'],[7.75,11.9,.95,'#B5684A'],[19.4,6.2,1.0,'#C77B5A']].filter(v=>v[2]);
function furn(f,a,t){const[x0,y0,x1,y1]=f.b,h=f.h*a;prism(rect(x0,y0,x1,y1),0,h,f.c,f.w);
  if(f.water){const i=.17,w=rect(x0+i,y0+i,x1-i,y1-i).map(p=>pr(p[0],p[1],h));poly(w,f.water);X.strokeStyle='rgba(16,74,77,.3)';X.lineWidth=1.4;X.stroke();
    const c=hp((x0+x1)/2,(y0+y1)/2,h);X.strokeStyle='rgba(255,255,255,.65)';X.lineWidth=2;for(let k=0;k<2;k++){const u=((t*.45+k*.5+x0)%1);if((f.wet??1)<.05)break;X.globalAlpha*=1-u;X.beginPath();X.ellipse(c[0],c[1],cam.s*.55*u,cam.s*.55*u*_sp,0,0,7);X.stroke();X.globalAlpha/=(1-u)||1}}
  if(f.fire){const s=cam.s;for(const[u,v,pt]of[[(x0+x1)/2-.38,(y0+y1)/2,1],[(x0+x1)/2+.38,(y0+y1)/2,0]]){const c=hp(u,v,h);X.fillStyle='#6B4334';X.beginPath();X.ellipse(c[0],c[1],s*.3,s*.27*_sp,0,0,7);X.fill();X.fillStyle='#E08A4A';X.globalAlpha*=.82+.18*Math.sin(t*6+u);X.beginPath();X.ellipse(c[0],c[1],s*.22,s*.19*_sp,0,0,7);X.fill();X.globalAlpha/=.82+.18*Math.sin(t*6+u);
    if(!pt)for(const[k,col]of[[.3,'#E08A4A'],[.18,'#F6C667']]){const fl=1+.14*Math.sin(t*11+k*9)+.08*Math.sin(t*17);X.fillStyle=col;X.beginPath();X.moveTo(c[0]-s*k*.5,c[1]);X.quadraticCurveTo(c[0]-s*k*.45,c[1]-s*k*.7*fl,c[0]+Math.sin(t*7)*s*.04,c[1]-s*k*1.45*fl);X.quadraticCurveTo(c[0]+s*k*.45,c[1]-s*k*.7*fl,c[0]+s*k*.5,c[1]);X.ellipse(c[0],c[1],s*k*.5,s*k*.2,0,0,Math.PI);X.fill()}
    else{const q=hp(u,v,h+.24);X.fillStyle='#8A4A34';X.beginPath();X.ellipse((c[0]+q[0])/2,(c[1]+q[1])/2,s*.25,s*.2,0,0,7);X.fill();X.fillStyle='#B5684A';X.beginPath();X.ellipse(q[0],q[1],s*.21,s*.19*_sp,0,0,7);X.fill();X.fillStyle='#5F3425';X.beginPath();X.ellipse(q[0],q[1],s*.16,s*.14*_sp,0,0,7);X.fill()}}}
  if(f.cush&&a>.6){const cu=(a0,b0,a1,b1)=>prism(rect(a0,b0,a1,b1),h,.16,'#F3E3CC','#E3CDAE');if(f.cush==1){cu(x0+.1,y0+.5,x0+.5,y1-.08);cu(x0+1.5,y0+.5,x0+1.9,y1-.08)}if(f.cush==2)cu(x0+.12,y1-.5,x1-.12,y1-.1);if(f.cush==3)cu(x0+.2,y1-.55,x1-.2,y1-.1)}
  if(f.pots)for(let i=0;i<5;i++){const c=hp((x0+x1)/2,y1-.4-i*.66,h);X.fillStyle=i%2?'#C77B5A':'#A65D40';X.beginPath();X.ellipse(c[0],c[1]-cam.s*.07,cam.s*.2,cam.s*.15,0,0,7);X.fill();X.fillStyle='#6B3C2B';X.beginPath();X.ellipse(c[0],c[1]-cam.s*.14,cam.s*.13,cam.s*.1*_sp,0,0,7);X.fill()}
  if(f.bread)for(let i=0;i<4;i++){const c=hp(x0+.32+i*.52,y0+.36,h),s=cam.s;X.fillStyle='#A06B38';X.beginPath();X.ellipse(c[0],c[1]-s*.02,s*.21,s*.18*_sp+s*.03,0,0,7);X.fill();X.fillStyle='#D09A5C';X.beginPath();X.ellipse(c[0],c[1]-s*.07,s*.2,s*.18*_sp,0,0,7);X.fill();X.strokeStyle='#9A6532';X.lineWidth=1.4;X.beginPath();for(let k=0;k<4;k++){const g=k*Math.PI/4+.2;X.moveTo(c[0]-Math.cos(g)*s*.18,c[1]-s*.07-Math.sin(g)*s*.16*_sp);X.lineTo(c[0]+Math.cos(g)*s*.18,c[1]-s*.07+Math.sin(g)*s*.16*_sp)}X.stroke()}
  if(f.bolts&&a>.6)[C.teal,C.ter,C.bbm,'#E2B765'].forEach((c,i)=>prism(rect(x0+.12+i*.52,y0+.14,x0+.54+i*.52,y1-.14),h,.2,c,c));
  if(f.bolts2&&a>.6)[C.bbm,C.terS,C.teal,C.ter].forEach((c,i)=>prism(rect(x0+.12,y0+2.2-i*.68,x1-.12,y0+2.72-i*.68),h,.22,c,c))}
function dryline(a,t,y,cs,x0){const x1=x0+2.5,z=2.05*a;for(const x of[x0,x1]){const p=hp(x,y,0),q=hp(x,y,z+.1);X.strokeStyle='#A98260';X.lineWidth=cam.s*.09;X.lineCap='round';X.beginPath();X.moveTo(...p);X.lineTo(...q);X.stroke()}
  const A=hp(x0,y,z),B=hp(x1,y,z);X.lineWidth=2.5;X.beginPath();X.moveTo(...A);X.lineTo(...B);X.stroke();
  cs.forEach((c,i)=>{const w=.10*Math.sin(t*1.9+i*1.3+y),a0=x0+.14+i*1.16,a1=a0+1.04;const q=[hp(a0,y,z),hp(a1,y,z),hp(a1+w,y-.1,z-1.4*a),hp(a0+w,y-.1,z-1.4*a)];const g=X.createLinearGradient(q[0][0],0,q[1][0],0);g.addColorStop(0,c);g.addColorStop(.5,mix(c,'#ffffff',.25));g.addColorStop(1,mix(c,SHD,.14));poly(q,g,mix(c,SHD,.3),1.5)})}
// small sandstone hand mill, cone below and hourglass above, about 0.5 m across, like the two halves found at Timgad (Ballu 1911)
function mill(a,t,u,v,go=1){const s=cam.s,E=(z,k,c)=>{const p=hp(u,v,z*a);X.fillStyle=c;X.beginPath();X.ellipse(p[0],p[1],s*k,s*k*_sp,0,0,7);X.fill();return p};
  const body=(z0,z1,k0,k1,c)=>{const p=hp(u,v,z0*a),q=hp(u,v,z1*a);const g=X.createLinearGradient(p[0]-s*k0,0,p[0]+s*k0,0);g.addColorStop(0,mix(c,'#ffffff',.18));g.addColorStop(1,mix(c,C.tealD,.28));X.fillStyle=g;X.beginPath();X.moveTo(p[0]-s*k0,p[1]);X.lineTo(q[0]-s*k1,q[1]);X.lineTo(q[0]+s*k1,q[1]);X.lineTo(p[0]+s*k0,p[1]);X.ellipse(p[0],p[1],s*k0,s*k0*_sp,0,0,Math.PI);X.fill()};
  // lower stone 0.75 m high, upper stone 0.68 m high and 0.50 m across (Ballu 1911: 155); go = handle and grain
  const g=t*1.5;body(0,.34,.36,.36,'#C9B38E');E(.34,.36,'#DCCAA8');body(.34,.5,.24,.2,'#A99878');const L=[Math.cos(g)*.8,Math.sin(g)*.8],P=hp(u-L[0],v-L[1],.78*a),Q=hp(u+L[0],v+L[1],.78*a);body(.44,.78,.25,.15,'#B7A686');if(go>.02){X.save();X.globalAlpha*=go;X.strokeStyle='#8A6343';X.lineWidth=s*.08;X.lineCap='round';X.beginPath();X.moveTo(...P);X.lineTo(...Q);X.stroke();X.restore()}body(.78,1.12,.15,.25,'#B7A686');E(1.12,.25,'#D6C6A6');E(1.12,.18,'#6E5C44');if(go>.02){X.save();X.globalAlpha*=go;E(1.09,.14,'#DDB36A');X.restore()}}

// a mule or donkey, heading (dx,dy) in house metres; l runs nose-ward from the rump, w to its left
function beast(u,v,dx,dy,t,o){const k=o.k||1,s=cam.s*k,P=(l,w,z)=>hp(u+(dx*l-dy*w)*k,v+(dy*l+dx*w)*k,z*k),c=o.c,dk=mix(c,'#1d1a18',.35),L=(a,b,w,col)=>{X.strokeStyle=col;X.lineWidth=w*s;X.lineCap='round';X.beginPath();X.moveTo(...a);X.lineTo(...b);X.stroke()};
  const sh=[P(-.1,-.3,0),P(1.7,-.3,0),P(1.7,.45,0),P(-.1,.45,0)];X.fillStyle='rgba(16,74,77,.15)';X.beginPath();sh.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.fill();
  const g=t*(o.gait||5.2);for(const[l,w,ph]of[[.18,.16,0],[1.12,.16,Math.PI*.9],[.18,-.16,Math.PI],[1.12,-.16,Math.PI*1.9]]){const q=Math.sin(g+ph)*.2,up=Math.max(0,Math.cos(g+ph))*.09;L(P(l,w,.72),P(l+q*.5,w,.38+up*.5),.13,w>0?dk:mix(c,'#1d1a18',.18));L(P(l+q*.5,w,.38+up*.5),P(l+q,w,.04+up),.085,dk)}
  L(P(.02,0,1.02),P(-.14,0,.55+.03*Math.sin(g)),.07,dk);                       // tail
  L(P(.16,0,.92),P(1.12,0,.94),.5,c);L(P(.25,0,1.02),P(1.05,0,1.04),.26,mix(c,'#ffffff',.12));
  const nd=.03*Math.sin(g*1);L(P(1.2,0,1.05),P(1.55,0,1.42+nd),.26,c);L(P(1.12,0,1.22),P(1.46,0,1.56+nd),.07,dk);   // neck, mane
  L(P(1.55,0,1.45+nd),P(1.86,0,1.22+nd),.19,c);L(P(1.84,0,1.24+nd),P(1.9,0,1.18+nd),.15,mix(c,'#ffffff',.35));      // head, pale muzzle
  for(const w of[.07,-.07])L(P(1.5,w,1.52+nd),P(1.45,w*1.8,1.78+nd),.06,dk);
  if(o.pan)for(const w of[.36,-.36]){const p=P(.62,w,.86);X.fillStyle=w>0?'#9C7448':'#B98B5A';X.beginPath();X.ellipse(p[0],p[1],s*.34,s*.27,0,0,7);X.fill();X.strokeStyle='rgba(80,52,24,.45)';X.lineWidth=s*.025;for(const e of[-.1,.04]){X.beginPath();X.ellipse(p[0],p[1]+s*e,s*.32,s*.09,0,0,Math.PI);X.stroke()}for(const[a,cc]of[[-.15,'#E2B765'],[.05,'#D9A58A'],[.18,'#E2B765']]){X.fillStyle=cc;X.beginPath();X.arc(p[0]+s*a,p[1]-s*.22,s*.12,0,7);X.fill()}}}
// two-wheeled cart, wheels 1.45 m apart like the ruts in Timgad's streets, drawn by a yoked pair; (u,v) is the axle
function cart(u,v,t,sp){const s=cam.s,P=(l,w,z)=>hp(u+l,v+w,z),R=.56,G=.725,rot=-t*sp/R;
  const wheel=w=>{const E=(r,c,z=0)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<=28;i++){const a=i/28*2*Math.PI,p=P(Math.cos(a)*r,w,R+Math.sin(a)*r);i?X.lineTo(...p):X.moveTo(...p)}X.fill()};E(R,'#6B4A2E');E(R*.80,'#EBDCC2');X.strokeStyle='#8A6343';X.lineWidth=s*.075;X.lineCap='butt';for(let i=0;i<4;i++){const a=rot+i*Math.PI/4;X.beginPath();X.moveTo(...P(Math.cos(a)*R*.84,w,R+Math.sin(a)*R*.84));X.lineTo(...P(-Math.cos(a)*R*.84,w,R-Math.sin(a)*R*.84));X.stroke()}E(R*.22,'#6B4A2E')};
  X.fillStyle='rgba(16,74,77,.16)';X.beginPath();[[-1.1,-.75],[1.2,-.75],[1.45,.55],[-.85,.55]].forEach((q,i)=>{const p=P(q[0]+.2,q[1]-.15,0);i?X.lineTo(...p):X.moveTo(...p)});X.fill();
  const bx=(a,b,c,d)=>[L2(u+a,v+b),L2(u+c,v+b),L2(u+c,v+d),L2(u+a,v+d)];
  wheel(G);X.strokeStyle='#8A6343';X.lineWidth=s*.09;X.lineCap='round';X.beginPath();X.moveTo(...P(.9,0,.72));X.lineTo(...P(3.05,0,1.12));X.stroke();
  prism(bx(-1.05,-.55,1.05,.55),.62,.12,'#B98B5A','#96693F');prism(bx(-1.05,.47,1.05,.55),.74,.34,'#C99C66','#A87B4B');
  for(const[l,w,c]of[[-.7,.2,'#E3D2AE'],[-.1,.22,'#D8C49B'],[.5,.2,'#E3D2AE'],[-.4,-.18,'#DCCAA2'],[.2,-.2,'#E8D9B8'],[.72,-.16,'#D8C49B']]){const p=P(l,w,1.0);X.fillStyle=mix(c,'#5b4526',.25);X.beginPath();X.ellipse(p[0],p[1]+s*.05,s*.31,s*.25,0,0,7);X.fill();X.fillStyle=c;X.beginPath();X.ellipse(p[0]-s*.02,p[1],s*.29,s*.23,0,0,7);X.fill();X.fillStyle='#8A6343';X.fillRect(p[0]-s*.05,p[1]-s*.26,s*.1,s*.06)}
  prism(bx(-1.05,-.55,1.05,-.47),.74,.34,'#C99C66','#B0834F');prism(bx(-1.05,-.47,-.97,.47),.74,.34,'#C99C66','#A87B4B');
  wheel(-G);
  beast(u+1.75,v+.42,1,0,t,{c:'#7A5C45'});X.strokeStyle='#6B4A2E';X.lineWidth=s*.1;X.lineCap='round';X.beginPath();X.moveTo(...P(3.0,.62,1.3));X.lineTo(...P(3.0,-.62,1.3));X.stroke();beast(u+1.75,v-.42,1,0,t+.5,{c:'#9A7A5C'})}
const bucket=(P,s)=>{const p=P(.36,0,.42),q=P(.34,0,.7);X.strokeStyle='#8A6343';X.lineWidth=.025*s;X.beginPath();X.moveTo(p[0]-.1*s,p[1]-.08*s);X.lineTo(...q);X.lineTo(p[0]+.1*s,p[1]-.08*s);X.stroke();X.fillStyle='#A9784F';X.beginPath();X.moveTo(p[0]-.12*s,p[1]-.1*s);X.lineTo(p[0]+.12*s,p[1]-.1*s);X.lineTo(p[0]+.09*s,p[1]+.12*s);X.lineTo(p[0]-.09*s,p[1]+.12*s);X.fill();X.fillStyle='#9CC4D0';X.beginPath();X.ellipse(p[0],p[1]-.1*s,.115*s,.05*s,0,0,7);X.fill()};
const TEAL='#1B6B6F',cT={a:'#1B6B6F',b:'#C77B5A',c:'#8FBDCF',d:'#F6EBD8',e:'#E2B765',f:'#A65D40',g:'#4F8AA0'};
function FOLK(t,T){const o=[];const P=(q)=>o.push(q),W=(t0,v,p,k)=>{const w=walk(t,T+t0,v,p,k.loop);P({...w,...k,a:(k.a??1)*ss(seg(t,T+t0-.05,T+t0+.35))})};const ap=d=>ss(seg(t,T+d,T+d+.5));
  P({x:2.7,y:4.35,c:cT.a,sk:1,hr:0,f:1,a:ap(.3),bob:.012*Math.sin(t*2),arms:[[-.3,.98],[.34,1.0+.06*Math.sin(t*3)]]});
  W(0,2.1,[[-6,-1.6],[0,-1.7],[2.7,-1.0]],{c:cT.b,long:1,veil:'#E8C4AE',sk:2,f0:1,carry:cloth('#FFFDF6'),arms:[[-.24,1.02],[.24,1.02]]});
  P({x:16.1,y:4.3,c:cT.g,sk:3,hr:1,f:1,a:ap(.45),bob:.012*Math.sin(t*2.3+1),arms:[[-.36,1.02+.05*Math.sin(t*2.6)],[.32,.98]]});
  W(.2,2.0,[[29,-3.0],[20,-2.9],[16.0,-1.0]],{c:cT.e,sk:0,hr:2});W(.2,2.0,[[30,-3.3],[21,-3.3],[17.2,-1.3]],{c:cT.c,sk:0,hr:2,k:.66});
  // two fullers treading cloth, each steadying himself on one side only
  for(const[x,y,s,c,h,d]of[[.95,13.0,1,cT.d,0,0],[.95,6.85,4,cT.e,2,1.4]])P({x,y,c,sk:s,hr:h,mv:1,ph:t*6.2+d,bob:.05*Math.abs(Math.sin(t*6.2+d)),z0:.02,a:ap(.2+d*.2),dz:-.05,arms:[[-.52,.72],[.3,.95+.08*Math.sin(t*3.1+d)]]});
  // water carried by bucket from the well
  W(.8,1.2,[[3.0,9.2],[2.7,7.4],[3.0,9.2]],{c:cT.b,sk:2,hr:0,loop:1,carry:bucket,arms:[[-.3,.72],[.34,.7]]});
  W(1.0,1.1,[[3.3,11.4],[5.5,12.2],[3.3,11.4]],{c:cT.g,sk:0,hr:1,loop:1,carry:cloth('#FFFDF6'),arms:[[-.24,1.02],[.24,1.02]]});
  P({x:9.0,y:17.9,c:cT.f,sk:2,hr:1,bun:1,long:1,f:1,a:ap(.5),bob:.01*Math.sin(t*2),arms:[[.05,1.05],[.34,1.05+.08*Math.sin(t*5)]]});
  W(1.2,1.5,[[5.6,9.4],[6.4,7.7],[8.4,7.7],[9.0,9.2],[9.0,11.2],[8.8,13.3],[8.4,15.6],[6.9,16.6]],{c:cT.a,long:1,sk:0,hr:0,bun:1,carry:jar(),arms:[[-.2,1.8],[.2,1.8]]});
  P({x:10.35,y:10.35,c:cT.b,long:1,sk:4,veil:'#FFFDF6',f:1,a:ap(.6),bob:.02*Math.sin(t*1.5),arms:[[.1+.14*Math.cos(t*1.5),.85],[.42+.14*Math.cos(t*1.5),.85]]});
  const kids=[[14.3,7.3],[18.1,7.3],[18.1,11.1],[14.3,11.1],[14.3,7.3]];W(.6,2.9,kids,{c:cT.b,sk:1,hr:1,k:.62,loop:1});W(1.15,2.9,kids,{c:cT.c,sk:3,hr:3,k:.55,loop:1});
  P({x:13.35,y:14.0,c:cT.e,sk:1,hr:3,f:1,sit:1,a:ap(.7),dz:.6,arms:[[-.28,.7],[.4,1.05+.1*Math.sin(t*2.1)]]});P({x:17.6,y:14.2,c:cT.a,sk:4,hr:0,f:-1,sit:1,a:ap(.8),dz:.6,arms:[[-.38,1.0+.1*Math.sin(t*1.7+2)],[.28,.7]]});
  // a visitor takes the bent way in: passage, hall, a turn, then the court
  W(.9,1.9,[[11,-3.4],[11,7.4],[13.9,7.5],[14.0,11.4],[15.4,11.8],[15.5,13.2]],{c:cT.d,sk:3,hr:1});
  W(2.2,1.7,[[33,-5.1],[-14,-5.0]],{c:cT.g,long:1,sk:2,hr:0,carry:jar('#C77B5A'),arms:[[-.2,1.8],[.2,1.8]]});
  return o}

// five jars half buried in a shop floor (Ballu 1911: 26 n. 3)
const SUNK=[[13.05,5.0],[13.9,5.05],[14.75,5.0],[15.55,4.95],[19.3,4.9]];
function sunk(u,v){const p=hp(u,v,0),s=cam.s*1.15,g=X.createLinearGradient(p[0]-s*.3,0,p[0]+s*.3,0);g.addColorStop(0,'#C77B5A');g.addColorStop(1,'#7E4A3A');X.fillStyle='rgba(110,84,56,.4)';X.beginPath();X.ellipse(p[0],p[1],s*.41,s*.31*_sp,0,0,7);X.fill();X.fillStyle=g;X.beginPath();X.ellipse(p[0],p[1],s*.3,s*.34,0,Math.PI,0);X.ellipse(p[0],p[1],s*.3,s*.2*_sp,0,0,Math.PI);X.fill();const y=p[1]-s*.36;X.fillRect(p[0]-s*.1,y,s*.2,s*.1);X.beginPath();X.ellipse(p[0],y,s*.17,s*.09,0,0,7);X.fill();X.fillStyle='#4A2E26';X.beginPath();X.ellipse(p[0],y-s*.005,s*.11,s*.05,0,0,7);X.fill()}
const $=i=>root.getElementById(i);
// k: stay = recorded at Timgad; moved = found there, but not in a house; gone = added from other sites, or imagined; unsure = left out of the picture
const T=[
 {id:'walls',k:'stay',n:'Walls and doorways',at:[20,14.5,2],t:"The block is about 20 meters across, the size Ballu gives for most of them, with several doors onto the street and a small court off to one side. The entrance turns a corner before it reaches the court. This isn't any one house, but it puts together features that many of Timgad's houses have, so it should look familiar if you've gone through the catalog. The walls are drawn whole and cut off at one height so you can see in, although in some of Timgad's blocks the inside walls are nearly&nbsp;gone.",s:"Ballu 1897a: 63; Ballu 1903: 108; Ballu 1911: 65. The arrangement follows patterns in this project's drawings."},
 {id:'tubs',k:'stay',n:'Treading tubs',at:[3.05,13,.1],t:"Workers stood in round terracotta tubs like these and trod cloth, to finish new pieces or wash old ones. Most of the tubs are between 0.65 and 0.95 meters across, and they usually sat inside low stone walls. Touatia Amraoui identifies these workshops as fulleries (<i>fullonicae</i>), although Miko Flohr isn't convinced. Most of them weren't connected to a house, but a few seem to have been, like the one&nbsp;here.",s:"Wilson 2001: 275; Amraoui 2020, “Crafts in Roman North Africa,” 129–131, and “The Archaeology of Urban Workshops,” 228–229; Flohr 2013: 27 n. 129."},
 {id:'well',k:'stay',n:'The well',at:[4.05,9.55,.5],t:"Most of Timgad's cloth workshops had a well of their own, usually in the middle of the room like this one. The stone slabs around it probably kept the clean water safe from whatever splashed out of the&nbsp;tubs.",s:"Amraoui 2020, “Crafts in Roman North Africa,” 132–133."},
 {id:'paving',k:'stay',n:'Stone floors',at:[1.6,10.4,0],t:"Slab floors are recorded in cloth workshops and in the courts of houses, so they stay, although the pattern of slabs here is made&nbsp;up.",s:"Ballu 1903: 98, 108; Amraoui 2020, “Crafts in Roman North Africa,” 132."},
 {id:'basin',k:'stay',n:'Basin in the court',at:[16.2,9.2,.42],t:"Ballu describes courts that still had a basin, or what was left of one, and in the House of Sertius (<i>Maison de Sertius</i>) he thought one basin was for keeping fish. What he doesn't tell us is who filled the basins, or who spent their time around them, so here the water leaves with the&nbsp;people.",s:"Ballu 1903: 86, 97, 105."},
 {id:'mosaic',k:'stay',n:'Mosaic floor',at:[15.5,13.3,0],t:"Mosaics have a whole catalog of their own, often with colors, sizes and a drawing or a photo, which is far more than the rest of a house usually got. This one is made up from shapes and colors that are common at&nbsp;Timgad.",s:"After Germain 1969, not a copy of any one floor."},
 {id:'jars',k:'stay',n:'Storage jars',at:[12.9,19.4,1.2],t:"One home in the northwest quarter, in a block Ballu thought three families shared, had “beautiful” terracotta jars (<i>amphorae</i>) in it. They were taken to the museum, and the report doesn't say which of the home's seven rooms they came from, so putting jars in a back room is a guess at best. Five more were still standing in a shop, half buried in the floor, like the five in the corner shop&nbsp;here.",s:"Ballu 1911: 26 n. 3 and 79, my translation."},
 {id:'street',k:'stay',n:'Paving and wheel ruts',at:[13.5,-3.5,0],t:"Nearly every street at Timgad was paved on an angle, which Ballu thought made for a smoother ride, because a cart's two wheels wouldn't hit the edge of a slab at the same moment. The ruts here are 1.45 meters apart, the figure he gave for the ruts under the Arch of Trajan, although he had published 1.30 for the main street before&nbsp;that.",s:"Ballu 1897a: 12; Ballu 1897b: 100 n. 3, 102; Ballu 1906: 201 n. 1."},
 {id:'mill',k:'moved',n:'Grain mill',at:[11,10.95,1],t:"Dozens of millstones are known from Timgad, so grain was certainly being ground here, and mills this small were probably turned by hand. Many of the stones ended up in storage with no record of where they were found. The two that Ballu measured are listed only under the north boulevard, with no house or room, so when the house empties, the mill goes back out to the&nbsp;street.",s:"Ballu 1911: 155; Amraoui 2020, “Crafts in Roman North Africa,” 118, 124, 126."},
 {id:'bed',k:'gone',n:'Bed and chest',at:[1.15,18.4,.5],t:"Wooden furniture almost never lasts unless something unusual protects it, like the eruption that buried Herculaneum, so nobody would expect to find a bed frame here. The metal parts have a better chance. Bronze pieces of beds are known from Volubilis and Lixus, in&nbsp;Morocco. At Timgad, the excavators found a bronze lock from a small wooden box in the northeast quarter, only 3.5 centimeters across, with bits of the wood still stuck inside it. The rest of the box is gone and there's no telling whose it was, but you don't lock an empty box, so what were they keeping in&nbsp;there?",s:"The bed and chest are imagined, going by furniture from Herculaneum. The lock, Ballu 1911: 166. Beds, Mols 2007–2008; Pozo 2023–2024: 327."},
 {id:'hearth',k:'gone',n:'A place to cook',at:[9.5,19.1,.7],t:"People cooked here, but I haven't found an excavator who points to a room in a Timgad house and calls it the kitchen. In one large house Ballu listed the rooms a wealthy home would have, a kitchen among them, and then found that part so ruined he could barely make it out. In another, burnt wheat was still sitting in four stone&nbsp;troughs.",s:"The hearth and table are imagined, going by kitchens at Pompeii. Ballu 1911: 72; Ballu 1923: 52."},
 {id:'couches',k:'gone',n:'Dining couches',at:[15.5,16.2,.42],t:"The mosaic hints at where guests were received. In wealthier houses across North Africa the dining room floor is often fancier in the middle and plainer along the walls, where the couches stood, so that's where they are here. The couches, the cushions and the table themselves are&nbsp;imagined.",s:"Thébert 1987: 364."},
 {id:'counters',k:'gone',n:'Shop counters and goods',at:[3.2,3.05,.85],t:"The excavators call a lot of rooms on the street shops, usually without saying what was sold in them. Timgad's markets did have stone sales tables, which the seller had to duck under to get in, and in the rubble of one stall the excavators found ten small clay animals, ducks and sheep among them, that were probably toys. I haven't found a counter recorded in a street shop like these, though, so the counters, the shelves, the cloth and the bread here remain&nbsp;imagined.",s:"Ballu 1911: 15, 160; Boeswillwald, Cagnat and Ballu 1905: 198. The counters are drawn going by Pompeii and Herculaneum, Ellis 2018."},
 {id:'drying',k:'gone',n:'Drying cloth',at:[5.7,6.5,2],t:"Wet cloth had to hang somewhere. Touatia Amraoui thinks that in one workshop it was probably upstairs, because there was no room left around the tubs, so putting the frames down here is a&nbsp;guess.",s:"Amraoui 2020, “The Archaeology of Urban Workshops,” 234."},
 {id:'cart',k:'gone',n:'Cart and animals',at:[4.6,-2.6,1.1],t:"The ruts prove that carts came through, and someone scratched a galloping horse pulling a light carriage into the paving of the main road. But nothing tells us what a working cart here looked like, so this is a two-wheeled type that survived at Pompeii, along with the kind of animals that carried goods through its&nbsp;streets.",s:"Ballu 1905: 97; Ballu 1911: 148–149. The cart, Poehler 2024: 176. The animals, Poehler 2011."},
 {id:'people',k:'gone',n:'Everyone in it',at:[16.1,4.3,1.9],t:"Inscriptions give us some names, and a few houses can even be tied to an owner, but they don't tell us who stood in a room like this one. Someone also scratched a drawing of a woman spinning beside a swaddled baby into the paving of the main road.</p><p>The workers, the shopkeepers, the guests and the two children running around the court are all imagined. I put them in because, as Yvon Thébert wrote, the Latin word <i>domus</i> meant the people in a house as well as its walls. Someone had to decide which door the customers used, who carried the water and where the children could play, and those everyday choices are what I'm hoping the walls can still tell us something&nbsp;about.",s:"Ballu 1905: 97; Ballu 1911: 74, 148–149; Thébert 1987. Everyone in the picture is imagined."},
 {id:'loom',k:'unsure',n:'What about a loom?',t:"There isn't one in the picture, and that's on purpose. An ivory spindle from the northeast quarter tells us that somebody was probably spinning. For weaving, there's a stone from southwest of the Capitol that might have been a loom weight, although Ballu thought it could just as well have been a counterweight. Some ancient looms didn't need weights at all, so weaving at home can't be shown or ruled&nbsp;out.",s:"Ballu 1911: 174; Ballu 1924: 52; Wilson 2001: 275; Amraoui 2020, “Crafts in Roman North Africa,” 129."}];
const by=Object.fromEntries(T.map(x=>[x.id,x])),KT={stay:'Recorded at Timgad',moved:'Found at Timgad, but not placed in a house',gone:'Added from other sites, or imagined',unsure:"Can't be shown either way"};
// which pieces of furniture belong to which entry, by their place in FURN
const GR=FURN.map((f,i)=>i<12?'tubs':i<16?'well':f.fire||i===17?'hearth':f.cush===3||i===23?'bed':f.cush||i===21?'couches':f.basin?'basin':'counters');
const ORD=['people','cart','drying','counters','couches','hearth','bed','mill'];
let st={empty:false,sel:null},p=Object.fromEntries(ORD.map(k=>[k,1])),want=1,sw=-9,yawU=0,now=0,last=0,vis=true,dirty=true,cur=null,goal=null;
// bring the picture back into view, below the site header, when the reader has scrolled past it
const toTop=()=>{const h=document.querySelector('.site-header'),pad=(h?h.offsetHeight:0)+8,t=host.getBoundingClientRect().top;if(t<pad-4||t>innerHeight*.4)scrollTo({top:scrollY+t-pad,behavior:calm.matches?'auto':'smooth'})};
const calm=matchMedia('(prefers-reduced-motion:reduce)'),bgc=document.createElement('canvas');
const home=()=>{const c=L2(10,9.6);return{x:c[0],y:c[1],s:Math.min(W/25.2,H/21.6),yaw:GA/D2R-7+yawU}};
function aim(){const h=home(),q=st.sel&&by[st.sel].at&&by[st.sel];if(!q)return h;const a=spot(q),w=L2(lerp(10,a[0],.72),clamp(lerp(9.6,a[1],.72),5,14.5));const g={...h,x:w[0],y:w[1],s:h.s*(q.id==='mill'?1.25:1.5),pitch:54,ox:W/2,oy:H/2+H*.015},k={...cam};setCam(g);
  // keep the item and its label inside the frame
  const o=hp(a[0],a[1],a[2]),d=W/$('pic').clientWidth,mx=Math.min(W*.3,125*d),X1=clamp(o[0],mx,W-mx)-o[0],Y1=clamp(o[1],84*d,H-46*d)-o[1],A=-X1/g.s,B=Y1/(g.s*_sp);g.x+=A*_c-B*_s;g.y+=A*_s+B*_c;setCam(k);
  return{x:g.x,y:g.y,s:g.s,yaw:g.yaw}}
const spot=q=>q.id==='mill'?[11,lerp(22.4,10.95,p.mill),1]:q.at;
function edge(a,b,c,d){const p=[a,b,c,d].map(q=>hp(q[0],q[1],0)),m=(p[0][0]+p[1][0])/2,n=(p[0][1]+p[1][1])/2,ex=p[1][0]-p[0][0],ey=p[1][1]-p[0][1],L=Math.hypot(ex,ey),h=((p[3][0]-p[0][0])*-ey+(p[3][1]-p[0][1])*ex)/L,g=X.createLinearGradient(m,n,m-ey/L*h,n+ex/L*h);g.addColorStop(0,'rgba(249,244,235,1)');g.addColorStop(1,'rgba(249,244,235,0)');X.fillStyle=g;X.beginPath();p.forEach(q=>X.lineTo(...q));X.fill()}
function ground(){bgc.width=W;bgc.height=H;const m=X;X=bgc.getContext('2d');X.fillStyle=C.bg;X.fillRect(0,0,W,H);paving(1);edge([-14,-5.7],[34,-5.7],[34,-3.9],[-14,-3.9]);edge([-14,25.7],[34,25.7],[34,23.6],[-14,23.6]);
  poly(rect(-.25,-.25,20.25,20.25).map(q=>pr(q[0],q[1],0)),'#FFFDF8');
  const FC={pass:'#F1E6D4',shop3:mix('#F5ECDD','#F7E3D5',p.counters),e2:'#F1E6D4',n1:'#F1E6D4',n2:'#F5ECDD',vest:'#F1E6D4',shop1:mix('#F5ECDD','#F7E3D5',p.counters),shop2:mix('#F5ECDD','#F7E3D5',p.counters),court:'#EFE9DB',work:'#EFE9DB',e1:'#F5ECDD',kit:'#F6E8D6',rec:'#F5ECDD',bed:'#F5ECDD'};
  for(const k in ROOMS)poly(rect(...ROOMS[k]).map(q=>pr(q[0],q[1],0)),FC[k],FC[k],1);
  flags(1);for(const b of[[.28,12,4.05,13.92],[.28,5.88,2.05,7.85]])poly(rect(...b).map(q=>pr(q[0],q[1],0)),'#D9C2B0');mosaic(1);const w=hp(4.05,9.55,.03);for(const[r,c]of[[.5,'#B7A686'],[.41,'#20393E']]){X.fillStyle=c;X.beginPath();X.ellipse(w[0],w[1],cam.s*r,cam.s*r*_sp,0,0,7);X.fill()}
  const e=Math.min(W,H)*.09;for(const[a,b,c,d]of[[0,0,e,0],[W,0,W-e,0],[0,0,0,e],[0,H,0,H-e]]){const g=X.createLinearGradient(a,b,c,d);g.addColorStop(0,'rgba(249,244,235,1)');g.addColorStop(1,'rgba(249,244,235,0)');X.fillStyle=g;X.fillRect(0,0,W,H)}
  X=m}
function ghosts(){X.save();X.strokeStyle='#A65D40';X.lineWidth=Math.max(1.3,cam.s*.055);X.setLineDash([cam.s*.2,cam.s*.17]);const R=(b,a)=>{X.globalAlpha=a*.8;const q=rect(...b).map(o=>pr(o[0],o[1],0));X.beginPath();q.forEach((o,i)=>i?X.lineTo(...o):X.moveTo(...o));X.closePath();X.stroke()};
  FURN.forEach((f,i)=>{const a=1-(p[GR[i]]??1);if(a>.02)R(f.b,a)});if(p.drying<.98)for(const y of[13,6.5])R([4.45,y-.12,6.95,y+.12],1-p.drying);if(p.cart<.98){R([3.45,-3.35,9.1,-1.85],1-p.cart);R([-3.4,8.9,-2.6,11],1-p.cart)}if(p.mill<.98)R([10.5,10.45,11.5,11.45],1-p.mill);X.restore()}
function draw(t){FURN[28].wet=p.people;FURN[28].water=mix('#C4B392','#8CC0D0',p.people);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.drawImage(bgc,0,0);tubs(1,t,p.people);ghosts();
  const P=new Path2D();for(const q of PIECES)shadowOf(P,rect(q.x-.25,q.y-.25,q.x+.25,q.y+.25),0,WH);FURN.forEach((f,i)=>{const a=p[GR[i]]??1;if(a>.3)shadowOf(P,rect(...f.b),0,f.h*a)});X.fillStyle='rgba(16,74,77,.15)';X.fill(P,'nonzero');
  const it=[],dz=(u,v)=>{const w=L2(u,v);return dep(w[0],w[1])},put=(u,v,a,f,d=0)=>{if(a>.01)it.push([dz(u,v)-d,()=>{X.save();X.globalAlpha=clamp(a*1.6);f();X.restore()}])};
  for(const q of PIECES)put(q.x,q.y,1,()=>prism(rect(q.x-.25,q.y-.25,q.x+.25,q.y+.25),0,WH,'#33434A','#EAD9BF'));
  FURN.forEach((f,i)=>{const a=p[GR[i]]??1;put((f.b[0]+f.b[2])/2,(f.b[1]+f.b[3])/2,a,()=>furn(f,Math.max(.02,a),t))});
  VASES.forEach((v,i)=>{if(i<4||i>6)put(v[0],v[1],i>6&&i<12?1:p[i<2?'hearth':i<4?'counters':'people'],()=>vase(...v))});for(const[u,v]of SUNK)put(u,v,1,()=>sunk(u,v));
  for(const[y,cs]of[[13,['#FFFDF6',C.terS]],[6.5,['#E2B765','#FFFDF6']]])put(5.7,y,p.drying,()=>dryline(p.drying,t,y,cs,4.45));
  const m=spot(by.mill);put(m[0],m[1],1,()=>mill(1,p.mill>.5?t:0,m[0],m[1],p.mill),.2);
  put(4.5,-2.6,p.cart,()=>cart(4.5,-2.6,0,0),.9);put(-3,9.4,p.cart,()=>beast(-3,9.4,0,1,0,{c:'#8F8579',k:.92,pan:1}));
  if(p.people>.01){const n=34,u=t%n,f=p.people*(calm.matches?1:Math.min(seg(u,0,.8),1-seg(u,n-.8,n)));for(const q of FOLK(3.8+u,3)){if(q.x>26||q.x<-7||q.y>26)continue;const w=L2(q.x,q.y);put(q.x,q.y,(q.a??1)*f,()=>{X.globalAlpha=clamp((q.a??1)*f);person(w[0],w[1],q)},q.dz??.12)}
    for(const q of[{x:9.6,y:-2.75,c:cT.f,sk:3,hr:0,f:-1,arms:[[-.44,1.12],[.3,.72]]},{x:-2.1,y:10.9,c:cT.g,sk:1,hr:2,f:1,arms:[[-.42,.95],[.3,.72]]}]){const w=L2(q.x,q.y);put(q.x,q.y,Math.min(p.people,p.cart),()=>person(w[0],w[1],q),1)}}
  it.sort((a,b)=>b[0]-a[0]);for(const i of it)i[1]()}
function pins(){const d=devicePixelRatio>2?2:devicePixelRatio||1;for(const q of T){if(!q.at)continue;const a=spot(q),o=hp(a[0],a[1],a[2]),e=$('d-'+q.id);e.style.transform=`translate(${(o[0]/d).toFixed(1)}px,${(o[1]/d).toFixed(1)}px)`}}
function size(){const d=devicePixelRatio>2?2:devicePixelRatio||1,b=$('pic');W=Math.round(b.clientWidth*d);H=Math.round(b.clientHeight*d);cv.width=W;cv.height=H;cur=null;dirty=true}
function frame(n){requestAnimationFrame(frame);if(!vis||n-last<30&&!dirty)return;const dt=Math.min(.1,(n-last)/1000);last=n;if(!calm.matches)now+=dt;
  let mv=dirty;ORD.forEach((k,i)=>{const o=st.empty?0:1,wait=(st.empty?i:ORD.length-1-i)*.2;if(p[k]!==o&&(calm.matches||n/1000-sw>wait)){p[k]=calm.matches?o:clamp(p[k]+Math.sign(o-p[k])*dt*(k==='mill'?1:1.7));mv=true}});
  const g=aim();if(!cur||calm.matches)cur=g;else for(const k in g){const e=g[k]-cur[k];if(Math.abs(e)>(k==='s'?.02:.004)){cur[k]+=e*Math.min(1,dt*7);mv=true}else cur[k]=g[k]}
  if(calm.matches&&!mv)return;
  setCam({...cur,pitch:54,ox:W/2,oy:H/2+H*.015});if(mv){ground();pins()}draw(now);dirty=false}
const chip=q=>`<button data-id="${q.id}" aria-pressed="${st.sel===q.id}">${q.n}</button>`;
function ui(){const q=st.sel&&by[st.sel];$('stage').classList.toggle('empty',st.empty);$('full').setAttribute('aria-pressed',!st.empty);$('bare').setAttribute('aria-pressed',st.empty);
  for(const x of T)if(x.at)$('d-'+x.id).classList.toggle('on',x.id===st.sel);
  $('card').innerHTML=q?`<p class="tag ${q.k}"><i></i>${KT[q.k]}</p><h4>${q.n}</h4><p>${q.t}</p><p class="src">${q.s}</p><div class="nav"><button data-step="-1">Previous</button><button data-step="1">Next</button><button data-id="">Whole house</button></div>`
   :st.empty?`<h3>This is what the record leaves&nbsp;us</h3><p>Everything still here is the kind of thing recorded at Timgad, but it comes from different houses, workshops, streets and centuries, and the plan is an example, not one real house.</p><p>The people are gone, and so is most of what they used every day. Wood, cloth and food rarely last this long in the ground, and when smaller things did turn up, the reports usually name the part of the city and not the&nbsp;room.</p><p>Andrew Wilson asks what was found in the rooms of one city block, whether there were loom weights, and when people were living there. His answer is four words&nbsp;long.</p><p class="quote">“We shall never&nbsp;know.”</p><p class="src">Wilson 2001: 275.</p>`
   :`<h3>How much of this house do we really&nbsp;know?</h3><p>I put this house together from things recorded around Timgad, then furnished it the way reconstructions often do. Tap a dot to see where something comes from, or empty the house and see what's&nbsp;left.</p>`;
  $('lists').classList.toggle('two',st.empty);$('lists').innerHTML=st.empty?[['Still here',['stay']],['Back out on the street',['moved']],['Gone',['gone']],['Never in the picture',['unsure']]].map(([h,k])=>`<div><h5>${h}</h5><div class="chips">${T.filter(x=>k.includes(x.k)).map(chip).join('')}</div></div>`).join(''):`<div><h5>Everything in the picture</h5><div class="chips">${['people','tubs','bed','mosaic','cart','jars','hearth','well','couches','street','counters','basin','drying','walls','mill','paving'].map(i=>chip(by[i])).join('')}</div></div>`;
  dirty=true}
const pick=(id,up)=>{st.sel=id||null;ui();if(up)toTop()};
$('dots').innerHTML=T.filter(q=>q.at).map(q=>`<button class="dot ${q.k}" id="d-${q.id}" data-id="${q.id}" aria-label="${q.n}"><i></i><b>${q.n}</b></button>`).join('');
$('full').onclick=()=>{if(st.empty){st.empty=false;st.sel=null;sw=performance.now()/1000;ui()}};
$('bare').onclick=()=>{if(!st.empty){st.empty=true;st.sel=null;sw=performance.now()/1000;ui()}};
root.querySelector('.side').onclick=e=>{const b=e.target.closest('[data-id]'),s=e.target.closest('[data-step]');if(b)pick(b.dataset.id,true);if(s){const i=T.findIndex(q=>q.id===st.sel);pick(T[(i+ +s.dataset.step+T.length)%T.length].id,true);$('card').querySelector(`[data-step="${s.dataset.step}"]`).focus({preventScroll:true})}};
let dg=null;const pc=$('pic');pc.onpointerdown=e=>{dg={x:e.clientX,y0:yawU,m:0}};
addEventListener('pointermove',e=>{if(!dg)return;const d=e.clientX-dg.x;if(Math.abs(d)>6)dg.m=1;if(dg.m){yawU=clamp(dg.y0+d*.16,-26,38);dirty=true}});
addEventListener('pointerup',()=>setTimeout(()=>dg=null));addEventListener('pointercancel',()=>dg=null);
pc.onclick=e=>{if(dg&&dg.m)return;const b=e.target.closest('[data-id]');pick(b?(b.dataset.id===st.sel?'':b.dataset.id):'')};
const ro=new ResizeObserver(size);ro.observe(pc);const io2=new IntersectionObserver(e=>vis=e[0].isIntersecting);io2.observe(pc);
size();ui();requestAnimationFrame(frame);
})();
