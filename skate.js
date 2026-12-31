// 六巷：四個女孩玩滑板和蛇板，有時候站著滑、有時候坐在板子上滑、有時候停下來歡呼
function makeSkate(h,X){const{me,say,tone,gy,rr,Q}=h,PI=Math.PI,R=Math.random,tm=h.tm,pk=a=>a[R()*a.length|0],ON=new Set([8,13,14,15,16,31,32,33,34,35,39,54,55,56,57,58,60]);
const mk=(shirt,pants,hair,hc,by)=>({shirt,pants,hair,hc,by,bw:1,hs:1,fan:1,only:ON});
const G=[[mk('#f07ab0','#4a5f9a','long','#2a1d18',1.1),'sk',[.95,.35,.55],-1.25],[mk('#8f6fd0','#33405f','mid','#4a3022',1.02),'sn',[.98,.8,.2],-.42],[mk('#5cc2c9','#6a7fae','long','#1f1712',1.16),'sk',[.3,.62,.95],.42],[mk('#f5c23e','#3f6f8f','mid','#2a1d18',1.06),'sn',[.4,.78,.45],1.25]].map(([C,k,c,l],i)=>({C,k,c,l,i,x:-4+i*4.6,z:0,d:i%2?1:-1,v:0,st:'ride',t:rr(3,6),hop:0,hv:0,sp:0,ph:R()*6,sit:i===1||i===2?1:0,hi:0,fr:8}));
let bk=0,ride=null,rh=0,rw=0;const rz=x=>-21.3-.0324*(x+7),X0=-6.6,X1=13.4;
/* ---------- 板子 ---------- */
const box=(o,P,x0,y0,z0,x1,y1,z1,c)=>{const q=(a,b,d,e,k)=>Q('plain',P(a),P(b),P(d),P(e),1,1,c.map(v=>v*k),o);q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],1.05);q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],.8);q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],.8);q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],.7);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],.7);q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],.5)};
const BK=[.14,.14,.16],WH=[.96,.93,.85];
function board(o,k,x,y,z,yaw,c,tw){const P=placeX(x,y,z,yaw);if(k==='sk'){box(o,P,-.1,.075,-.27,.1,.095,.27,c);box(o,p=>P([p[0],p[1]+(-.27-p[2])*.42,p[2]]),-.092,.075,-.39,.092,.095,-.27,c);box(o,p=>P([p[0],p[1]+(p[2]-.27)*.42,p[2]]),-.092,.075,.27,.092,.095,.39,c);box(o,P,-.085,.096,-.26,.085,.099,.26,BK);for(const e of[-1,1]){box(o,P,-.07,.045,e*.2-.02,.07,.075,e*.2+.02,[.7,.73,.76]);for(const s of[-1,1])ELL(h,o,[s*.088,.034,e*.2],[.018,.034,.034],WH,P,8,6)}return}
// 蛇板：前後兩塊會扭來扭去
for(const e of[-1,1]){const a=tw*e,ca=Math.cos(a),sa=Math.sin(a),T=p=>P([p[0]*ca-(p[1]-.1)*sa,.1+p[0]*sa+(p[1]-.1)*ca,p[2]]);ELL(h,o,[0,.1,e*.25],[.115,.014,.17],c,T,12,5);ELL(h,o,[0,.113,e*.25],[.08,.005,.125],BK,T,10,4);ELL(h,o,[0,.035,e*.27],[.016,.036,.036],WH,T,8,6);box(o,T,-.012,.05,e*.27-.02,.012,.09,e*.27+.02,[.6,.63,.66])}ELL(h,o,[0,.095,0],[.022,.018,.15],[.75,.78,.8],P,8,5)}
/* ---------- 每個女孩自己動 ---------- */
function step1(g,dt){g.t-=dt;g.hi-=dt;const near=Math.hypot(g.x-me.x,g.z-me.z),block=g.pol>0||near<1.25&&(me.x-g.x)*g.d>-.2;{const z0=rz(g.x)+g.l,to=g.pol>0?(g.ps||1)*1.6+rz(g.x)-z0:0;g.av=(g.av||0)+Math.max(-2*dt,Math.min(2*dt,to-(g.av||0)))}
if(g.hop>0||g.hv>0){g.hv-=9*dt;g.hop+=g.hv*dt;g.sp+=dt*g.sv;if(g.hop<=0){g.hop=0;g.hv=0;g.sp=0;tone(180,.05,near<9?.1:0.001,'square',120);if(R()<.5)g.hi=1}}
if(g.t<0){if(g.st==='ride'){const r=R();if(r<.42){g.st='rest';g.t=rr(2.5,5);g.sit=R()<.5?1:0}else{g.sit=g.sit?0:R()<.45?1:0;g.t=rr(4,8)}}else{g.st='ride';g.t=rr(5,9);if(R()<.35)g.d*=-1}}
const go=g.st==='ride'&&!block?(g.sit?1.05:g.k==='sn'?1.75:2.05):0;g.v+=(go-g.v)*Math.min(1,dt*2.2);if(block&&g.hi<0)g.hi=1.4;
for(const q of G)if(q!==g&&Math.abs(q.l-g.l)<.5&&(q.x-g.x)*g.d>0&&Math.abs(q.x-g.x)<1.3)g.v*=.9;
g.ph+=dt*(g.k==='sn'?5.2:2.2)*Math.min(1,g.v);g.x+=g.d*g.v*dt;if(g.x>X1){g.x=X1;g.d=-1}if(g.x<X0){g.x=X0;g.d=1}const w=g.k==='sn'?.2:.07;g.z=rz(g.x)+g.l+(g.av||0)+Math.sin(g.ph)*w*Math.min(1,g.v);
const hd=g.d*PI/2-g.d*Math.cos(g.ph)*w*1.5*Math.min(1,g.v);let e=hd-(g.yw??hd);e=Math.atan2(Math.sin(e),Math.cos(e));g.yw=(g.yw??hd)+e*Math.min(1,dt*5);
if(g.st==='ride'&&!g.sit&&g.v>1.3&&!g.hop&&R()<dt*.16){g.hv=3;g.hop=.001;g.sv=R()<.4?PI*2/.66:0;if(near<9)tone(260,.14,.12,'sine',520)}}
function draw1(g,o){const y=gy(g.x,g.z)+g.hop,s=g.v>.25,t=tm()+g.i*1.7;board(o,g.k,g.x,y,g.z,g.yw+g.sp,g.c,s&&g.k==='sn'?Math.sin(g.ph)*.3:0);let f,a,py;
if(g.sit){a=g.yw;py=y+.1-.41*g.C.by;f=g.hi>0||g.st==='rest'&&t%5<2?[58,60][Math.floor(t*4)%2]:54+Math.floor(t*(s?5:1.6))%4}
else{a=g.d>0?g.yw+1.25:g.yw-1.25;if(g.st==='rest'&&!s)a=PI+Math.sin(t*.4)*.5;a+=g.sp;py=y+.095;f=g.hop>0?35:g.hi>0?13+Math.floor(t*7)%4:g.st==='rest'&&!s?(t%4<1.6?35:t%4<2.8?31+Math.floor(t*5)%4:13+Math.floor(t*7)%4):g.k==='sn'?[32,33,32,31][Math.floor(g.ph*.8)%4]:Math.floor(t*.7+g.i)%3===0?39:32;if(g.st==='rest'&&!s&&f===35)py+=Math.abs(Math.sin(t*7))*.09}
h.drawKid(g.C,g.x,py,g.z,a,f);if(g.sit||f===39)return;const P=placeX(g.x,py,g.z,a),hy=.81*g.C.by+.215;ELL(h,o,[0,hy+.02,.012],[.17,.135,.176],g.c,P,14,8);ELL(h,o,[0,hy+.1,.012],[.035,.066,.15],[1,1,1],P,8,6);ELL(h,o,[0,hy-.01,-.15],[.11,.014,.05],g.c.map(v=>v*.8),P,10,4)}
/* ---------- 借板子來玩 ---------- */
const TALK=['「耶————！你看我可以轉一圈！」','「坐著滑也很好玩喔，屁股會震震的！」','「蛇板要扭扭扭，腳前後扭，它就會自己跑！」','「戴好安全帽，再開始滑！」','「我剛剛差一點跌倒，哈哈哈哈！」','「要不要借你？摔倒了要自己爬起來喔！」'];let ti=0;
function borrow(k){ride={k,c:k==='sk'?[.95,.42,.2]:[.45,.4,.9],w:0};h.actStop();tone(520,.1,.16,'triangle',880);say(`<b>借到${k==='sk'?'滑板':'蛇板'}了！</b><br>${k==='sk'?'在巷子裡滑得很快！按「跳」可以跳起來。':'它會扭來扭去往前跑！'}安全帽也戴好了。`,5)}
function back(){ride=null;if(!MODE.mode)MODE.speed=1;say('<b>「謝謝你借我！」</b><br>把板子還給她們了。',3)}
h.skaters=()=>bk?G:[];const nearG=()=>Math.min(...G.map(g=>Math.hypot(g.x-me.x,g.z-me.z)));
return{G,ride:()=>ride,riding:()=>!!ride&&!MODE.mode&&!h.seated()&&!h.busy(),borrow,back,
btn(o){if(ride){const b=['還板子',back,1];b.kd='kid';o.push(b)}else if(nearG()<3){const L=[['跟滑板女孩玩',()=>{G.forEach(g=>{if(Math.hypot(g.x-me.x,g.z-me.z)<9){g.hi=3;if(!g.sit&&!g.hop){g.hv=2.8;g.hop=.001;g.sv=0}}});tone(660,.15,.14);setTimeout(()=>tone(880,.2,.14),120);say(`<b>滑板女孩</b><br>${TALK[ti++%TALK.length]}`,5)}],['借滑板',()=>borrow('sk')],['借蛇板',()=>borrow('sn')]];for(const b of L){b.kd='kid';o.push(b)}}},
step(dt){if(Math.hypot(me.x-3,me.z+21)<48){if(!bk){bk=1;G.forEach(g=>h.bake(g.C,.7,1))}for(const g of G)step1(g,dt)}if(ride){if(MODE.mode)return;const mv=h.moving();ride.w+=dt*(ride.k==='sn'?6:2.4)*Math.min(1,mv);const hard=h.onRoad(me.x,me.z)||Math.abs(me.y-(h.terY(me.x,me.z)))>.05;MODE.speed=hard?(ride.k==='sk'?1.9:1.65):.75;if(!hard&&mv>.1&&!ride.g){ride.g=1;say('<b>草地滑不動！</b><br>回到巷子裡比較好滑。',3)}if(hard)ride.g=0;ride.n=(ride.n||0)-dt;if(mv>.2&&hard&&ride.n<0){ride.n=.16;tone(90+R()*30,.09,.035,'sawtooth')}}},
draw(o,E){if(bk&&MODE.mode!=='brace'&&Math.hypot(E[0]-3,E[2]+21)<46*(MODE.wide||1)&&!h.busy())for(const g of G)if(Math.hypot(g.x-E[0],g.z-E[2])>.5)draw1(g,o);if(ride&&!MODE.mode&&!h.seated()&&!h.busy()){const b=X.body(),tw=ride.k==='sn'?Math.sin(ride.w)*.32*Math.min(1,h.moving()):0,y=me.y+X.hop();if(h.who()>=0){board(o,ride.k,me.x,y,me.z,b-1.1+tw*.5,ride.c,tw);if(!X.em()){const q=h.PPL[h.who()],P=placeX(me.x,y+.095,me.z,b),hy=.81*q.by+.225;if(h.who()===2){ELL(h,o,[0,hy+.02,.012],[.178,.14,.184],ride.c,P,14,8);ELL(h,o,[0,hy+.105,.012],[.036,.068,.156],[1,1,1],P,8,6)}}}}}}}
