// 樹枝對戰：只敲樹枝，不打人。誰的樹枝先爆，誰就輸
const BR=(()=>{ // 每一把樹枝的形狀：[點, 粗細]，單位公尺，握把在原點
const S={
w0:{t:[1,.9,.8],p:[[[0,-.16],[.03,.2],[-.02,.48],[.07,.76],[.03,1.04]],.05],x:[[[[-.02,.48],[-.13,.6]],.03]]},
w1:{t:[1.05,.85,.7],p:[[[0,-.14],[.03,.3],[-.01,.72]],.023],x:[[[[-.3,.62],[-.05,.74],[.12,.77],[.33,.9]],.082]]},
w2:{t:[.8,.95,.65],p:[[[0,-.14],[.02,.2],[.1,.5],[.03,.82],[.15,1.2]],.018],x:[[[[.06,.35],[.11,.37]],.008],[[[.08,.45],[.03,.48]],.008],[[[.09,.58],[.15,.6]],.008],[[[.05,.72],[0,.74]],.008],[[[.05,.88],[.11,.9]],.008],[[[.1,1.02],[.04,1.05]],.008]],f:1},
w3:{t:[1.15,1.05,.9],p:[[[0,-.2],[.01,.4],[0,1.12]],.042],x:[[[[0,.4],[.17,.47]],.036]]},
w4:{t:[1.05,.95,.8],p:[[[0,-.15],[.02,.35],[-.03,.6]],.036],x:[[[[-.03,.58],[-.2,.8],[-.22,1.05]],.026],[[[-.03,.58],[.12,.82],[.1,1.12]],.027],[[[.09,.78],[.26,.92]],.018],[[[-.16,.74],[-.34,.82]],.017]]},
// 究極戰無不勝：大約一公尺長、沒有樹皮、奶茶色
w5:{t:[.86,.7,.54],bare:1,p:[[[0,-.13],[.025,.16],[-.012,.42],[.03,.66],[.012,.87]],.031],x:[[[[-.012,.42],[.085,.5]],.024]]},
// 三人之劍：三公尺的棍子，前面兩公尺是三根爪子，像三叉戟
w6:{t:[1,.86,.72],p:[[[0,-.25],[.03,1],[-.02,2],[0,3]],.062],x:[[[[0,2.95],[-.04,3.6],[0,5]],.042],[[[0,2.95],[-.34,3.35],[-.42,4],[-.3,4.85]],.04],[[[0,2.95],[.34,3.35],[.44,4],[.32,4.85]],.04]]},
bmb:{t:[.74,.74,.36],bare:1,nd:1,p:[[[0,-.2],[0,.5],[0,1.2],[0,1.72]],.024],x:[]},
twig:{t:[1.1,1,.8],p:[[[0,-.12],[.05,.35],[.02,.9]],.018],x:[[[[.04,.5],[.18,.68]],.01]]},
fork:{t:[1,.9,.75],p:[[[0,-.14],[.02,.45]],.03],x:[[[[.02,.44],[-.15,.95]],.024],[[[.02,.44],[.2,.92]],.024]]},
wavy:{t:[1.05,.85,.7],p:[[[0,-.14],[.12,.15],[-.05,.42],[.12,.7],[-.02,1.08]],.032],x:[]},
forty:{t:[.55,.52,.52],p:[[[0,-.14],[.03,.3],[-.01,.72]],.03],x:[[[[-.32,.66],[0,.75],[.34,.84]],.09]]}};
// X：把樹枝的座標變成世界座標；k：還剩多長（被打裂會變短）
return{S,draw(h,o,n,X,k=1){const{Q,mul}=h,s=S[n],tube=(P,r,len)=>{for(let i=0;i<P.length-1;i++){let[a,b]=[P[i],P[i+1]];if(a[1]>len&&b[1]>len)continue;if(b[1]>len){const t=(len-a[1])/(b[1]-a[1]);b=[a[0]+(b[0]-a[0])*t,len]}const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,r0=r*(1-i*.09),r1=r*(1-(i+1)*.09),N=7;for(let j=0;j<N;j++){const f=(q,c,rad)=>{const C=Math.cos(q)*rad,D=Math.sin(q)*rad;return X([c[0]+nx*C,c[1]+ny*C,D])},q=j/N*2*Math.PI,e=(j+1)/N*2*Math.PI,g=.72+.3*Math.cos(q-.8);Q(s.bare?'plain':'p_bark',f(q,a,r0),f(e,a,r0),f(e,b,r1),f(q,b,r1),.4,L*1.6,mul(s.t,g),o)}for(const[c,rad]of[[a,r0],[b,r1]])for(let j=0;j<4;j++){const f=q=>X([c[0]+nx*Math.cos(q)*rad,c[1]+ny*Math.cos(q)*rad,Math.sin(q)*rad]),q=j*Math.PI/2;Q('plain',f(q),f(q+Math.PI/2),X([...c,0]),X([...c,0]),1,1,s.bare?[.95,.84,.7]:[.86,.68,.44],o)}}if(s.bare&&r>.03&&len>.6)for(const[x,y,w,l]of[[.022,.2,.004,.05],[-.002,.34,.003,.07],[.012,.55,.004,.06],[.024,.74,.003,.05]])for(const z of[1,-1])Q('plain',X([x-w,y-l,z*r*.93]),X([x+w,y-l,z*r*.93]),X([x+w,y+l,z*r*.9]),X([x-w,y+l,z*r*.9]),1,1,[.7,.54,.39],o)};
 const top=Math.max(...s.p[0].map(p=>p[1]),...s.x.flatMap(e=>e[0].map(p=>p[1]))),len=top*k;tube(s.p[0],s.p[1],len);if(s.nd)for(let y=-.02;y<1.6;y+=.3)tube([[0,y],[0,y+.022]],s.p[1]*1.32,9);for(const e of s.x)tube(e[0],e[1],len+(k<1&&s.x.length===1?.0:0));if(s.f)for(const[x,y]of[[.1,.5],[.03,.8],[.13,1.12],[.07,.66]])if(y<len)for(const q of[0,1.57]){const c=Math.cos(q)*.05,d=Math.sin(q)*.05;Q('plain',X([x-c,y-.04,-d]),X([x+c,y-.04,d]),X([x+c,y+.05,d]),X([x-c,y+.05,-d]),1,1,[.9,.35,.62],o)}}}})();

function makeDuel(h){
const{$,me,say,tone,WPN,PPL,LOOK,ch,drawKid,un,gy,Q,mul,save}=h,PI=Math.PI,AR=h.AR;
const ME={w0:{n:'戰無不勝',dmg:31,cool:.92,sp:.95,wear:0,miss:0,use:14,safe:1,d:'特別重，傷害特別高。無限耐久，怎麼打都不會損傷！'},w1:{n:'終極神錘',dmg:45,cool:1.4,sp:.75,wear:5,miss:20,use:22,d:'超級重，傷害最高。握把很脆，揮空砸到地板會裂。'},w2:{n:'傳說神鞭',dmg:12,cool:.38,sp:1.15,wear:1,miss:2,use:6,d:'有刺的九重葛。揮最快，一下接一下。'},w3:{n:'高蹺',dmg:27,cool:.95,sp:.9,wear:.5,miss:.5,use:15,tough:.18,d:'很重，非常耐打，只會有一點點小損傷。'},w4:{n:'鹿角大樹枝',dmg:21,cool:.8,sp:.95,wear:1.5,miss:6,use:12,guard:1.35,d:'分岔可以卡住對方的樹枝，擋得最久。'},w5:{n:'究極戰無不勝',dmg:40,cool:1.05,sp:.85,wear:0,miss:0,use:18,safe:1,d:'樂樂的專武！看起來不重，其實超級重。連巨重石都砸不壞。'}};
const FO=[{n:'小樹枝',b:'twig',hp:80,atk:9,ev:3.1,c:0},{n:'分叉棍',b:'fork',hp:140,atk:12,ev:2.8,c:3},{n:'彎彎長枝',b:'wavy',hp:190,atk:14,ev:2.5,c:7},{n:'戰錘 40k',b:'forty',hp:240,atk:17,ev:2.4,c:5}];
const boss=k=>k==='w0'?{n:'終極神錘（魔王）',b:'w1',hp:320,atk:19,ev:2.3,c:6}:{n:'戰無不勝（魔王）',b:'w0',hp:320,atk:18,ev:2.1,c:6};
let D=null,key='w0',stage=0,friend=-1,king=false,back=null;try{king=localStorage.getItem('hwd')==='1'}catch(e){}
const chips=[],P={a:1,th:.35,ro:0,ta:1,tth:.35,tro:0},E={a:1,th:.35,ro:0,ta:1,tth:.35,tro:0};
const pose=(p,a,th,ro)=>{p.ta=a;p.tth=th;p.tro=ro},idle=p=>pose(p,1,.35,0),wind=p=>pose(p,2.4,-.75,0),strike=p=>pose(p,1.15,1.3,0),block=p=>pose(p,1.45,.15,1.15);
const icon=k=>h.TEXSRC[k].img.toDataURL();
const panel=t=>{$('dp').innerHTML=t;$('pduel').style.display='block'},close=()=>$('pduel').style.display='none';
function pick(f=-1){friend=f;panel(`<h2>${f>=0?'和'+PPL[f].nm+'對戰':'樹枝對戰'}</h2><p>只敲樹枝，不打人。<b>誰的樹枝先爆，誰就輸！</b></p>${king?'<p class="king">樹枝之王就是你！</p>':''}<div class="wl">${Object.entries(ME).map(([k,w],i)=>{const ok=i<2||i===5||WPN[i].got;return`<button class="wc" data-w="${k}" ${ok?'':'disabled'}><img src="${icon(k)}" alt=""><span><b>${ok?w.n:'？？？'}</b><br>${ok?w.d:'還沒找到，去外面找找看。'}</span></button>`}).join('')}</div><p><button id="dno">不打了</button></p>`);
 $('dp').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{key=b.dataset.w;stage=0;start()});$('dno').onclick=()=>{close();quit()}}
function start(){close();const F=friend>=0?{n:PPL[friend].nm+'的樹枝',b:['fork','wavy','w4'][Math.random()*3|0],hp:190,atk:12,ev:2.6}:stage<4?FO[stage]:boss(key);if(!back)back=[me.x,me.z,me.a,me.p];
 D={F,C:friend>=0?PPL[friend]:LOOK[F.c],hp:F.hp,dur:100,st:100,t:0,p:0,cool:0,fT:F.ev+1.4,g:0,gc:0,z:40,zw:key==='w1'?27:key==='w2'?21:24,end:0,stun:0,combo:0,shake:0,ax:0};me.x=AR[0];me.z=AR[1]-1.12;me.a=PI;me.p=ch.on<0?-.27:-.2;me.y=gy(me.x,me.z);h.halt();idle(P);idle(E);chips.length=0;zone();
 document.body.classList.add('dueling');$('dfn').textContent=F.n;$('dst').textContent=friend>=0?'友誼賽':`第 ${stage+1}／5 戰`;$('dmn').textContent=ME[key].n;msg('白線跑到綠色時按「揮！」');bars()}
const zone=()=>{D.z=8+Math.random()*(84-D.zw);$('dz').style.left=D.z+'%';$('dz').style.width=D.zw+'%'};
const msg=t=>{$('dm').textContent=t};
const bars=()=>{$('dfb').style.width=Math.max(0,D.hp/D.F.hp*100)+'%';$('dmb').style.width=(ME[key].safe?100:Math.max(0,D.dur))+'%';$('dsb').style.width=D.st+'%';$('dmt').textContent=ME[key].safe?'打不爆':Math.max(0,Math.ceil(D.dur))+'%'};
const mid=()=>[me.x+Math.sin(me.a)*1.35,me.y+1.12,me.z-Math.cos(me.a)*1.35];
const burst=(n,s=1)=>{const m=mid();for(let i=0;i<n;i++)chips.push({p:[m[0]+(Math.random()-.5)*.3,m[1]+(Math.random()-.5)*.3,m[2]+(Math.random()-.5)*.3],v:[(Math.random()-.5)*4*s,1+Math.random()*3*s,(Math.random()-.5)*4*s],s:.012+Math.random()*.026*s,l:1+Math.random(),r:Math.random()*6})};
const knock=(b)=>{tone(b?150:230,.14,.3,'square',b?50:90);tone(b?700:1100,.05,.12,'triangle',300)};
function swing(){if(!D||D.end)return;const W=ME[key];if(D.cool>0)return;if(D.st<W.use){msg('手好痠，等力氣回來！');return}D.cool=W.cool;D.st-=W.use;P.a=2.3;P.th=-.6;P.ro=0;strike(P);D.pT=.24;
 if(D.p>=D.z-2&&D.p<=D.z+D.zw+2){D.combo++;const x=D.stun>0?1.8:1,d=Math.round(W.dmg*x*(1+Math.min(4,D.combo-1)*.1));D.hp-=d;D.dur-=W.wear;E.th-=.9;E.a+=.5;D.shake=key==='w1'?1:.5;burst(key==='w1'?26:12);knock(key==='w1');msg(D.stun>0?`趁他站不穩！大爆擊 ${d}！`:key==='w1'?`轟！超重一擊 ${d}！`:D.combo>1?`啪！連續 ${D.combo} 下，傷害 ${d}！`:`啪！打中了，傷害 ${d}！`);zone()}else{D.combo=0;D.dur-=W.miss;tone(420,.16,.08,'sine',160);if(W.miss>10){burst(8);D.shake=.6;knock(1)}msg(W.miss>10?'砸到地板！握把裂了！':'揮空了！等白線到綠色再揮。')}bars();check()}
function guard(){if(!D||D.end||D.gc>0)return;D.g=.75*(ME[key].guard||1);D.gc=D.g+.3;D.g0=D.t;block(P);D.pT=0}
function check(){if(D.end)return;if(D.hp<=0){D.end=1;D.win=1;burst(60,1.6);D.shake=1.3;for(let i=0;i<5;i++)setTimeout(()=>tone(300-i*35,.12,.25,'square',60),i*45);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.3,.2),350+i*130));msg('爆了————！！')}else if(!ME[key].safe&&D.dur<=0){D.end=1;D.win=0;burst(40,1.4);D.shake=1;knock(1);msg('啊！我的樹枝斷了……')}}
function result(){const w=D.win;if(w&&friend<0)rec('duel',stage+1);const last=friend>=0||stage===4,F=D.F,q=F.b==='w0';if(w&&stage===4&&friend<0){king=true;try{localStorage.setItem('hwd','1')}catch(e){}}
 panel(`<h2>${w?(friend>=0?'你贏了！':last?'你是樹枝之王！':'敲爆了！'):friend>=0?PPL[friend].nm+'贏了！':'輸了……'}</h2><img class="big" src="${icon(key)}" alt=""><p>${w?(q?'戰無不勝沒有爆，但是它被震飛了！':`${F.n}爆成碎片！`):ME[key].n+'的握把斷了。沒關係，後院還有！'}</p><p>${w&&!last?`<button id="d1" class="on">下一個對手：${stage<3?FO[stage+1].n:boss(key).n}</button>`:`<button id="d1" class="on">${w?'再打一次':'再試一次'}</button>`}</p><p class="row"><button id="d2">換一把</button><button id="d3">回去玩</button></p>`);
 $('d1').onclick=()=>{if(w){if(!last)stage++;else stage=0}start()};$('d2').onclick=()=>pick(friend);$('d3').onclick=()=>{close();quit()}}
function quit(){D=null;document.body.classList.remove('dueling');if(back){me.x=AR[0];me.z=AR[1]-1.12;me.a=PI;back=null}if(friend>=0)h.stay(friend);friend=-1}
function step(dt){if(!D)return;const W=ME[key];D.t+=dt;D.shake=Math.max(0,D.shake-dt*2.4);for(const c of chips){c.l-=dt;c.v[1]-=9*dt;for(let i=0;i<3;i++)c.p[i]+=c.v[i]*dt;const g=gy(c.p[0],c.p[2])+.02;if(c.p[1]<g){c.p[1]=g;c.v=[0,0,0]}}for(let i=chips.length;i--;)if(chips[i].l<0)chips.splice(i,1);
 for(const p of[P,E]){const k=Math.min(1,dt*(p===P?22:16));p.a+=(p.ta-p.a)*k;p.th+=(p.tth-p.th)*k;p.ro+=(p.tro-p.ro)*k}
 if(D.end){D.end+=dt;if(D.end>1.35)idle(P);if(D.end>2.5&&D.end<9){D.end=10;result()}return}
 D.cool-=dt;D.gc-=dt;D.stun-=dt;const g0=D.g;D.g-=dt;if(g0>0&&D.g<=0)idle(P);if(D.pT>0){D.pT-=dt;if(D.pT<=0&&D.g<=0)idle(P)}D.st=Math.min(100,D.st+dt*15);D.p=50-50*Math.cos(D.t*2.5*W.sp);$('dn').style.left=`calc(${D.p}% - 3px)`;$('dhit').classList.toggle('off',D.cool>0);$('dblk').classList.toggle('off',D.gc>0);
 if(D.stun>0)pose(E,.6,1.9+Math.sin(D.t*14)*.1,0);else{const f0=D.fT;D.fT-=dt;if(f0>.85&&D.fT<=.85){wind(E);msg('他要打過來了，快擋！');tone(880,.1,.14)}if(D.fT<=0){D.fT=D.F.ev*(.8+Math.random()*.4)*(D.hp<D.F.hp*.35?.8:1);strike(E);D.eT=.35;if(D.g>0){const perf=D.t-D.g0<.32;burst(8);knock(0);P.th-=.35;D.shake=.35;D.st=Math.min(100,D.st+(perf?35:18));if(perf){D.stun=1.7;msg('完美格擋！他站不穩了，快揮！')}else msg('擋住了！力氣回來了。')}else{D.combo=0;P.th-=1;D.shake=.8;burst(10);knock(1);if(W.safe){D.st=Math.max(0,D.st-D.F.atk*2.6);msg(W.n+'沒事！但是手震麻了。')}else{D.dur-=D.F.atk*(W.tough||1);msg('樹枝被打到了，裂了一點！')}check()}}else if(D.eT>0){D.eT-=dt;if(D.eT<=0&&D.fT>.85)idle(E)}if(D.fT>.85&&!(D.eT>0))idle(E)}bars()}
// 把手上的樹枝放到世界裡：x,y,z 腳的位置，yaw 面向，hd 手的高度倍率
const mat=(x,y,z,yaw,p,hx,py,L,sc=1)=>{const ca=Math.cos(yaw),sa=Math.sin(yaw),H=[hx,py-L*Math.cos(p.a),-L*Math.sin(p.a)-.02],c=Math.cos(p.ro),s=Math.sin(p.ro),ct=Math.cos(p.th),st=Math.sin(p.th);return([u,v,w])=>{u*=sc;v*=sc;w*=sc;const X=u*c-v*s,V=u*s+v*c,a=H[0]+X,b=H[1]+V*ct-w*st,d=H[2]-V*st-w*ct;return[x+a*ca-d*sa,y+b,z+a*sa+d*ca]}};
const fr=a=>21+Math.max(0,Math.min(6,Math.round((a-.4)/.37)));
function draw(o){if(!D)return;const fx=AR[0],fz=AR[1]+1.12,fy=gy(fx,fz),C=D.C,by=C.by||1,broke=D.end&&D.win,jump=D.end&&!D.win?Math.abs(Math.sin(tmr()*7))*.12:0;
 const near=.0;drawKid(C,fx,fy+jump,fz,me.a+PI,D.end&&!D.win?13+Math.floor(tmr()*7)%4:fr(E.a));if(!(D.end&&!D.win)){const k=broke?.3:.55+.45*Math.max(0,D.hp/D.F.hp);BR.draw(h,o,D.F.b,mat(fx,fy,fz,me.a+PI,E,.128*(C.bw||1),.755*by,.31*by),D.F.b[0]==='w'&&D.F.b!=='wavy'?(broke?.35:1):k)}
 const k=D.end&&!D.win?.35:1;if(ch.on>=0){const q=PPL[ch.on];BR.draw(h,o,key,mat(me.x,me.y,me.z,me.a,P,.128*q.bw,.755*q.by,.31*q.by),k)}else BR.draw(h,o,key,mat(me.x,me.y,me.z,me.a,P,.27,1.0,.6,.68),k);
 for(const c of chips){const s=c.s,a=c.r+c.l*9,A=Math.cos(a)*s,B=Math.sin(a)*s,[x,y,z]=c.p;Q('plain',[x-A,y-s,z-B],[x+A,y-s*.6,z+B],[x+A*.6,y+s,z+B*.6],[x-A*.8,y+s*.7,z-B*.8],1,1,[.72,.5,.3],o)}
 if(D.fT<.85&&D.stun<=0&&!D.end){const y=fy+(C.by||1)*.81+.02,w=.05,ca=Math.cos(me.a),sa=Math.sin(me.a),X=fx+ca*.36,Z=fz+sa*.36,r=(y0,y1,q)=>Q('plain',[X-ca*q,y0,Z-sa*q],[X+ca*q,y0,Z+sa*q],[X+ca*q,y1,Z+sa*q],[X-ca*q,y1,Z-sa*q],1,1,[1,.25,.15],o);r(y+.09,y+.34,w);r(y-.02,y+.05,w)}}
const tmr=()=>D?D.t+D.end:0;
$('dhit').addEventListener('pointerdown',e=>{e.preventDefault();swing()});$('dblk').addEventListener('pointerdown',e=>{e.preventDefault();guard()});$('dq').onclick=()=>quit();addEventListener('keydown',e=>{if(!D)return;if(e.key===' '||e.key==='k'){e.preventDefault();swing()}if(e.key==='j'||e.key==='Shift')guard()});
return{on:()=>!!D,pick,step,draw,swing,guard,quit,king:()=>king,friend:()=>D?friend:-1,arm:()=>fr(P.a),shake:()=>D?D.shake:0,st:()=>D}}
