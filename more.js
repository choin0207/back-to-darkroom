// 「更多」分頁：玩遊戲、做任務、做動作、夥伴；還有小記號和帶路的箭頭
function makeMore(h,X){const{$,me,say,tone,gy,hit,Q}=h,PI=Math.PI,R=Math.random,tm=h.tm,M=()=>X.mods();
/* k：g 遊戲、t 任務、m 爬樹運動。x,z 站的地方；p 記號的位置；f 馬上開始 */
const C=(x,z,p,o={})=>({x,z,p:p||[x,z],...o}),J=h.JC;
const L=[
['g','打怪界摩吉拉','五王變身，一起打超級大怪獸',{x:null,f:()=>M()[1].start()}],
['g','粉筆畫畫','蓮霧樹外面的 8 巷，直接畫在柏油路上',{x:null,f:()=>{const[x,z]=free(3.6,19.2);me.x=x;me.z=z;me.y=gy(x,z);h.real.copen()}}],
['t','在柏油路上畫粉筆畫','蓮霧樹走出去就是 8 巷，大人要陪著喔',C(3.6,19.4,[3.6,19.4],{y:1.2,f:()=>h.real.copen()})],
['g','打果汁','兒童廚房，電鍋的左邊',C(-4.55,2.45,[-4.59,3.0],{y:1.35,f:()=>M()[0].CK.JU.open()})],
['g','煮飯','兒童廚房，電鍋前面',C(-5.45,2.45,[-5.33,3.1],{y:1.45,f:()=>M()[0].CK.RI.open()})],
['g','煮菜','大廚房的爐子',C(-4.55,-2.95,null,{f:()=>M()[0].cookOpen()})],
['g','桌遊','大教室的桌遊架',C(-2.72,5.7,[-2.45,6.2],{y:1.85,f:()=>M()[7].open()})],
['g','拿武器出來玩','樹枝、竹竿都可以揮，還能擺姿勢',{x:null,f:()=>M()[13].menu()}],
['g','樹枝對戰','後院的對戰場',C(X.AR[0],X.AR[1],null,{f:()=>X.duel().pick()})],
['g','大隊接力、攻城堡、撈魚','十字路口。攻城堡在 8 巷的另一頭，離黑屋比較遠的那邊',C(J[0],J[1])],
['g','貓咪攝影師','貓咪躲在高高的地方',{x:null,f:()=>$('bcat').onclick()}],
['g','足球大賽','足球場：三對三，還有踢球教室',C(18.7,8,[18.7,8],{y:1.2,f:()=>h.soccer.menu()})],
['g','投籃挑戰','儲藏室外面的籃球架，45 秒看能進幾球',C(3.6,5.3,null,{f:()=>h.real.hopen()})],
['g','排球大賽','8 巷柏油路，◀ ▶ 走路，跳起來再按就是扣球',C(25.3,18,[23.6,18.2],{y:1.2,f:()=>h.balls.menu('vb')})],
['g','籃球、躲避球','8 巷的柏油路上，大人要陪著喔',C(27,17.7,[27,17.7],{y:1.6})],
['g','單車大賽','糖廠森林路：老房子、木橋、森林、五分車，跟七個對手比',C(5.5,18.6,[5.5,18.6],{y:1.2,f:()=>h.race()})],
['g','騎腳踏車','8 巷路邊有三台，戴好安全帽，可以自由騎',C(5.5,18.6,[5.5,18.6],{y:1.2,f:()=>h.real.rideOn(h.real.BK[1])})],
['g','竹竿練習','竹竿練習場，要先去儲物室拿竹竿',C(9.8,-9.2)],
['g','廚房抓老鼠','點老鼠，用盆子蓋住，再放回草地',C(-4.55,-1.55,[-4.55,-1.55],{y:1.5,f:()=>M()[15].open()})],
['g','跳石頭','石頭巨人大戰、天空石頭路，超刺激！',C(35.2,-8.2,[36.3,-9.4],{f:()=>h.yard.menu()})],
['g','開除草機','把草地割平，小心小動物',C(43.4,8.3,[42.3,9.6],{y:.6,f:()=>h.yard.sit()})],
['g','滑板和蛇板','六巷，跟四個滑板女孩一起玩',C(2.5,-19.7,[2.5,-19.7],{y:1.9})],
['g','彈鋼琴、敲大鑼','走廊的尾巴',C(-.2,-2.2)],
['g','爬到樹頂','12 公尺的大樹！看黑屋的全貌，找樹上的動物和植物',{x:null,f:()=>M()[17].start(M()[17].TS.reduce((a,b)=>Math.hypot(a.x-5,a.z)<Math.hypot(b.x-5,b.z)?a:b))}],
['t','幫花園澆水','拿澆水壺裝水，走去風雨蘭和香草園，邊走邊澆',{x:-6.1,z:7.9,p:[-6.1,7.9],t:'洗手台',s:'拿澆水壺裝水'}],
['t','生物觀察','找到就拍照！動物、植物、苔蘚、地衣都有',{x:null,f:()=>h.wild.book()}],
['g','樂樂之城','敲礦石、蓋雷射塔、守住能量石',{x:null,f:()=>h.day.enter()}],
['g','守城大戰','一直守，看能守幾波',{x:null,f:()=>h.le.start()}],
['g','挑戰暗影龍','龍息、鐳射、追蹤導彈、超大能量球',{x:null,f:()=>M()[1].start({drg:1})}],
['t','上課','大教室',C(-2.75,4.7,[-3.3,4.7],{f:()=>M()[0].classOpen()})],
['t','看食農海報','兒童廚房，營養和食魚紅綠燈',C(-6.25,.8,[-6.25,.42],{y:2.05,f:()=>M()[10].open()})],
['t','洗手','廁所和廚房的水槽都可以洗',C(5.84,-1.25,[5.84,-.6],{y:1.25,f:()=>M()[14].open(M()[14].SK[0])})],
['t','急救箱任務','兒童廚房的櫃子最下面',C(-5.4,.8,[-5.45,.66],{y:1.2,f:()=>M()[0].CK.AID.open()})],
['t','做手作','手作區的抽屜櫃',C(-1.45,5.15,[-1.98,5.75],{y:1.75,f:()=>M()[6].open()})],
['t','畫畫','手作區',C(-1.15,5.05,[-1.98,5.75],{y:1.75,f:()=>M()[0].paintOpen('c')})],
['g','小房間密室','解開四個機關，打開木盒子',C(2.6,-3.9,null,{f:()=>h.esc.open()})],
['t','看書、整理書架','圖書館',C(-.6,3.9,[.05,3.9],{y:1.7,f:()=>{me.x=-.85;me.z=4.2;me.a=PI/2;M()[5].open()}})],
['t','在白板上畫','蓮霧樹下',C(-.85,13.95)],
['t','養小海','樂樂之城，餵石粉、放水給牠游泳',C(X.LL[0]-1.6,X.LL[1]+1.2)],
['t','合成打怪材料','樂樂之城的石桌',C(X.LL[0]-1.4,X.LL[1]+3.0,null,{f:()=>h.forge()})],
['t','敲礦石、挖寶物','樂樂之城。敲礦石用樹枝，挖寶物用鏟子',C(X.LL[0]+1.6,X.LL[1]-1)],
['t','到大沙坑挖沙','野薑花旁邊，要先拿鏟子',C(14.3,7.6)],
['t','拿鏟子','儲藏室門前，掛在木棧板背面',C(2.75,3.2)],
['t','拿竹竿','儲物室門口',C(2.7,3.7)],
['t','幫變葉木澆水','後院的水管旁',C(-2.7,-5.7)],
['m','爬三根樹幹的大樹','蓮霧樹下旁邊',C(2.9,10.9)],
['m','爬樹瘤大樹','木平台前面',C(-3.2,11.3)],
['m','爬分岔的大樹','大沙坑旁邊',C(13.8,14.2)],
['m','爬草地旁的大樹','足球場旁邊',C(24.4,7.4)],
['m','跳進大沙坑','全黑屋最好玩的坑',C(14.3,9.5)]].map(([k,t,s,o])=>({k,t,s,...o}));
const COL={g:[.93,.42,.16],t:[.2,.5,.82],m:[.3,.62,.26]},SY={g:'★',t:'！',m:'▲'};
/* ---------- 記號：小小的，像地圖上的針 ---------- */
const W=[1,1,1],pin=(o,E,x,y,z,k,s)=>{const dx=x-E[0],dz=z-E[2],l=Math.hypot(dx,dz)||1,rx=-dz/l,rz=dx/l,fx=-dx/l*.012,fz=-dz/l*.012,P=(u,v,d=0)=>[x+rx*u*s+fx*d,y+v*s,z+rz*u*s+fz*d],q=(a,b,c,d,col)=>Q('plain',a,b,c,d,1,1,col,o),disc=(r,d,col)=>{for(let i=0;i<8;i++){const a=i/8*2*PI,b=(i+.5)/8*2*PI,c=(i+1)/8*2*PI,f=t=>P(Math.cos(t)*r,Math.sin(t)*r,d);q(P(0,0,d),f(a),f(b),f(c),col)}};
q(P(-.62,-.72,0),P(0,-1.75,0),P(.62,-.72,0),P(0,-.5,0),W);disc(1.12,0,W);q(P(-.45,-.75,1),P(0,-1.48,1),P(.45,-.75,1),P(0,-.5,1),COL[k]);disc(.94,1,COL[k]);
if(k==='g')for(let i=0;i<5;i++){const a=PI/2+i*2*PI/5,f=(t,r)=>P(Math.cos(t)*r,Math.sin(t)*r,2);q(P(0,0,2),f(a-PI/5,.29),f(a,.7),f(a+PI/5,.29),W)}
else if(k==='t'){q(P(-.15,-.16,2),P(.15,-.16,2),P(.2,.62,2),P(-.2,.62,2),W);q(P(-.17,-.6,2),P(.17,-.6,2),P(.17,-.28,2),P(-.17,-.28,2),W)}
else{q(P(-.6,-.38,2),P(.6,-.38,2),P(.02,.6,2),P(-.02,.6,2),W)}};
/* ---------- 帶路：找一條走得到的路 ---------- */
let G=null;const S=.25,gd=document.createElement('div');gd.id='gd';gd.innerHTML='<i></i><span></span><button>不用了</button>';document.body.appendChild(gd);const off=()=>{gd.style.display='none';document.body.classList.remove('gding')};gd.lastChild.onclick=()=>{G=null;off()};
function route(tx,tz){const K=(i,j)=>i*4096+j,s=[Math.round(me.x/S),Math.round(me.z/S)],par=new Map([[K(...s),-1]]),q=[s];let best=0,bd=1e9;for(let n=0;n<q.length&&n<90000;n++){const[i,j]=q[n],x=i*S,z=j*S,d=Math.hypot(x-tx,z-tz);if(d<bd){bd=d;best=n;if(d<.3)break}const y=gy(x,z);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+a,Z=j+b,k=K(I,Z);if(par.has(k))continue;const bad=hit(I*S,Z*S,y)||hit((I-a*.5)*S,(Z-b*.5)*S,y);par.set(k,n);if(!bad)q.push([I,Z])}}
const P=[];for(let n=best;n>=0;n=par.get(K(...q[n])))P.push([q[n][0]*S,q[n][1]*S]);P.reverse();return P.map((_,i)=>{let x=0,z=0,c=0;for(let k=-2;k<3;k++){const v=P[Math.max(0,Math.min(P.length-1,i+k))];x+=v[0];z+=v[1];c++}return[x/c,z/c]})}
function guide(e){close();X.stand();G={e,P:route(e.x,e.z),i:0,t:0};gd.style.display='flex';document.body.classList.add('gding');say(`<b>跟著黃色箭頭走！</b><br>要去：${e.t}（${e.s}）`)}
function free(x,z){for(let r=0;r<1.6;r+=.15)for(let a=0;a<6.28;a+=.52){const u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;if(!hit(u,v,gy(x,z)))return[u,v]}return[x,z]}
function start(e){close();X.stand();G=null;off();if(e.x!==null){[me.x,me.z]=free(e.x,e.z);me.y=gy(me.x,me.z);if(e.p[0]!==e.x||e.p[1]!==e.z)me.a=Math.atan2(e.p[0]-me.x,-(e.p[1]-me.z));me.p=-.08;h.body(me.a)}if(e.f)e.f();else say(`<b>到了！${e.t}</b><br>看右下角的按鈕，按一下就開始。`)}
/* ---------- 動作 ---------- */
const EM=[['dance','瘋狂舞','轉圈圈又跳又踢'],['robot','機器人舞','一格一格的'],['wig','扭屁股舞','左扭右扭'],['face','扮鬼臉','對著旁邊的人或東西'],['cheer','歡呼','跳起來'],['spin','轉圈圈','轉到頭昏'],['flip','後空翻','翻一圈'],['sleep','睡覺','呼……呼……'],['lie','躺平','什麼都不想做'],['sitd','坐下','休息一下'],['wave','揮手','嗨！'],['jumpj','開合跳','運動一下']];
let fi=0;const FT=['吐舌頭','鬥雞眼','豬鼻子','大嘴巴'];
const faceTex=(()=>{let ok=0;return()=>{if(ok)return;ok=1;const mk=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},Ln=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};for(const x of[20,108])E(x,78,12,8,'#f0a08a');f(E,Ln,g);h.upTex(n,c)};
mk('kf0',(E,Ln)=>{Ln([24,52,38,40,52,52],'#33241c',7);Ln([76,52,90,40,104,52],'#33241c',7);E(64,84,24,14,'#7a2620');E(66,104,15,21,'#f0708a');Ln([66,92,67,104,66,116],'#c84a68',3)});
mk('kf1',(E,Ln)=>{for(const[x,p]of[[36,48],[92,80]]){E(x,50,25,27,'#33241c');E(x,50,22,24,'#fff');E(p,54,9,11,'#33241c')}Ln([44,100,54,88,64,98],'#a4483a',7);Ln([64,98,74,108,84,94],'#a4483a',7)});
mk('kf2',(E,Ln)=>{Ln([20,34,36,46,52,48],'#33241c',7);Ln([108,34,92,46,76,48],'#33241c',7);E(38,56,8,7,'#33241c');E(90,56,8,7,'#33241c');E(64,76,20,15,'#e8967e');E(57,76,4,7,'#7a3a30');E(71,76,4,7,'#7a3a30');Ln([44,108,64,98,84,108],'#a4483a',7)});
mk('kf3',(E,Ln,g)=>{E(34,38,13,16,'#33241c');E(94,38,13,16,'#33241c');E(38,33,5,5,'#fff');E(98,33,5,5,'#fff');E(64,90,50,30,'#7a2620');g.fillStyle='#fff';for(let i=0;i<5;i++)g.fillRect(30+i*14,66+Math.abs(i-2)*3,12,11);E(64,108,26,11,'#f0708a')});
mk('kfz',(E,Ln)=>{Ln([26,54,38,64,50,54],'#33241c',7);Ln([78,54,90,64,102,54],'#33241c',7);E(66,92,7,8,'#a4483a')})}})();
function near(){const d=M()[0].dog,c=M()[0].PET.nearSeen&&M()[0].PET.nearSeen();if(d&&Math.hypot(d.x-me.x,d.z-me.z)<3.2)return['阿部',()=>{d.wag=9},['阿部歪著頭看你，尾巴一直搖！','阿部也吐舌頭學你！']];if(c&&Math.hypot(c.p[0]-me.x,c.p[2]-me.z)<6)return[c.q?c.q.n:'貓咪',()=>{},['貓咪看了你一眼，然後假裝沒看到。','貓咪慢慢眨了一下眼睛：「無聊。」']];const p=h.PPL.map((q,i)=>[q,i]).filter(([q,i])=>i!==h.ch.on&&i!==h.who()&&Math.hypot(q.npc.x-me.x,q.npc.z-me.z)<4)[0];if(p&&!(h.ch.on<0&&p[1]===2))return[p[0].nm,()=>{p[0].npc.hi=3},[`${p[0].nm}笑到肚子痛！`,`${p[0].nm}：「哈哈哈，你好好笑！」`]];const k=(window.base?base.KIDS:[]).some(k=>Math.hypot((k.x??k.a[1])-me.x,(k.z??k.a[2])-me.z)<3);if(k)return['同學',()=>{},['同學哈哈大笑，也扮一個鬼臉給你看！','同學笑到停不下來！']];const s=X.spot();if(s)return[s[3],()=>{},[`${s[3]}沒有笑，可是你自己笑了。`,`${s[3]}嚇了一大跳！（騙你的）`]];return['天空',()=>{},['雲好像也笑了一下。','風吹過來，樹葉沙沙沙地笑。']]}
function emo(k){close();X.stand();G=null;off();const o={};if(k==='face'){faceTex();const[n,f,T]=near();o.fc='kf'+fi;f();say(`<b>對著${n}扮鬼臉：${FT[fi]}！</b><br>${T[R()*2|0]}`,4);fi=(fi+1)%4;[300,240,320,220,340,200].forEach((v,i)=>setTimeout(()=>tone(v,.09,.12,'sawtooth',v*.7),i*80))}if(k==='sleep'){faceTex();o.fc='kfz';say('<b>呼……呼……</b><br>睡著了，小聲一點。（走一下就會醒來）',4)}if(k==='lie')say('<b>躺平！</b><br>今天什麼都不想做，看看天空就好。',4);if(k==='sleep'||k==='lie')me.p=-.42;else if(me.p<-.3)me.p=-.12;if(k==='flip')tone(300,.4,.15,'sine',800);X.act().go(k,o);if(/dance|robot|wig|cheer/.test(k))h.PPL.forEach((q,i)=>{if(i!==h.who()&&Math.hypot(q.npc.x-me.x,q.npc.z-me.z)<5)q.npc.hi=5})}
/* ---------- 會聊天的兩個人：帽子、圍巾、寫名字的藍色對話框 ---------- */
const PL2=[{cap:[.86,.2,.16],br:[.98,.8,.2],sc:[.86,.2,.16]},{cap:[.16,.42,.78],br:[.95,.95,.95],sc:[.98,.78,.16]}];let nmt=0;
const names=()=>{nmt=1;[0,1].forEach(i=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,248,88,34);g.moveTo(106,88);g.lineTo(150,88);g.lineTo(128,124);g.closePath();g.fill();g.fillStyle='#3a7fc4';g.beginPath();g.roundRect(11,11,234,74,28);g.moveTo(112,82);g.lineTo(144,82);g.lineTo(128,111);g.closePath();g.fill();g.fillStyle='#fff';g.font='800 46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(h.PPL[i].nm,128,50);h.upTex('nm'+i,c)})};
function pals(o,E){if(X.duel().on()||MODE.mode&&MODE.mode!=='bug'&&MODE.mode!=='chat')return;if(!nmt)names();for(const i of[0,1]){const mine=i===h.ch.on;if(mine&&(X.act().em()||h.seated()||MODE.sit||MODE.fp||MODE.hide||E[3]!==undefined&&E[3]<.8))continue;const q=h.PPL[i],n=mine?{x:me.x,z:me.z,a:X.body()}:q.npc,d=Math.hypot(n.x-E[0],n.z-E[2]);if(d>34*(MODE.wide||1)||d<.4)continue;if(MODE.mode==='chat'&&mine)continue;const y=mine?me.y+X.act().hop():n.sit?n.sit[1]-.44*q.by:gy(n.x,n.z),A=PL2[i],P=placeX(n.x,y,n.z,n.a),T=q.H,ny=.81*q.by;ELL(h,o,[0,T-.075,.012],[.158,.1,.165],A.cap,P,14,8);ELL(h,o,[0,T-.105,-.16],[.115,.014,.1],A.br,P,12,5);ELL(h,o,[0,T+.02,.01],[.024,.018,.024],A.br,P,7,4);ELL(h,o,[0,ny+.005,0],[.108,.034,.1],A.sc,P,12,6);ELL(h,o,[.05,ny-.08,-.108],[.03,.085,.014],A.sc,P,7,5);
if(d<20&&!mine&&MODE.mode!=='chat'){const l=d||1,rx=(E[2]-n.z)/l,rz=-(E[0]-n.x)/l,s=.2+Math.min(.18,d*.014),Y=y+T+.13+Math.sin(tm()*2+i)*.02;Q('nm'+i,[n.x-rx*s,Y,n.z-rz*s],[n.x+rx*s,Y,n.z+rz*s],[n.x+rx*s,Y+s,n.z+rz*s],[n.x-rx*s,Y+s,n.z-rz*s],1,1,1,o)}}}
/* ---------- 分頁 ---------- */
let tab='g';const close=()=>{$('pmore').style.display='none'};
function show(t){tab=t||tab;document.querySelectorAll('#mtb button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));$('mpt').style.display=tab==='p'?'grid':'none';const B=$('mls');B.innerHTML='';B.className=tab==='a'?'ag':'';if(tab==='a')for(const[k,t,s]of EM){const b=document.createElement('button');b.innerHTML=`<b>${t}</b><small>${s}</small>`;b.onclick=()=>emo(k);B.appendChild(b)}else if(tab!=='p'){const b=document.createElement('button');b.className='rnd';b.textContent=tab==='g'?'幫我選一個遊戲！':'幫我選一個任務！';b.onclick=()=>{if(b.go)return;b.go=1;const A=[...B.querySelectorAll('.mi')],Z=L.filter(e=>tab==='g'?e.k==='g':e.k!=='g');let n=14+(R()*A.length|0),i=0,k=R()*A.length|0;const tk=()=>{A.forEach(a=>a.classList.remove('pk1'));k=(k+1)%A.length;A[k].classList.add('pk1');A[k].scrollIntoView({block:'nearest'});tone(500+i*22,.05,.1,'square');if(++i<n)setTimeout(tk,45+i*i*.7);else{[660,880,1100].forEach((f,j)=>setTimeout(()=>tone(f,.15,.16),j*90));setTimeout(()=>{if($('pmore').style.display==='block')start(Z[k])},900)}};tk()};B.appendChild(b);L.filter(e=>tab==='g'?e.k==='g':e.k!=='g').forEach(e=>{const d=document.createElement('div');d.className='mi';d.innerHTML=`<i class="pk ${e.k}">${SY[e.k]}</i><p><b>${e.t}</b><small>${e.s}</small></p>`;const b=document.createElement('button');b.textContent=e.f?'馬上玩':'直接去';b.className='m';b.onclick=()=>start(e);d.appendChild(b);if(e.x!==null){const c=document.createElement('button');c.textContent='帶路';c.onclick=()=>guide(e);d.appendChild(c)}B.appendChild(d)})}B.scrollTop=0;$('pmore').scrollTop=0}
function open(t){h.halt();$('pmore').style.display='block';show(t)}
$('mtb').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t)};$('mxx').onclick=close;$('mpt').addEventListener('click',e=>{if(e.target.closest('button'))close()});
/* ---------- 每個遊戲右上角都有紅色的「離開」 ---------- */
const LV={pchat:()=>M()[11].close(),pcook:()=>M()[0].CK.close(),pedu:()=>M()[10].close(),pboard:()=>M()[7].close(),pcraft:()=>M()[4].close(),prep:()=>$('rpx').click(),pcat:()=>{$('pcat').style.display='none'},pmap:()=>$('mx').click(),pbook:()=>$('bx').click(),pkid:()=>$('kx').click(),pduel:()=>{const b=$('dno');b?b.click():($('pduel').style.display='none',X.duel().quit())},pcard:()=>$('crx').click()},lv=()=>['pcard',...Object.keys(LV)].find(k=>{const e=$(k);return e&&e.style.display&&e.style.display!=='none'});
$('lvb').onclick=()=>{const k=lv();if(!k)return;tone(500,.12,.14,'sine',260);try{LV[k]()}catch(e){$(k).style.display='none';h.hud.close()}lvs()};const lvs=()=>{const k=lv()?'flex':'none';if($('lvb').style.display!==k)$('lvb').style.display=k};setInterval(lvs,150);document.addEventListener('click',()=>setTimeout(lvs,0));
return{open,close,start,lvs,guide,emo,L,EM,g:()=>G,route,near,btn(){},
step(dt){if(!G)return;if(MODE.mode||X.duel().on()){gd.style.display='none';return}gd.style.display='flex';G.t+=dt;const P=G.P,e=G.e;let b=1e9,bi=G.i;for(let i=Math.max(0,G.i-8);i<Math.min(P.length,G.i+40);i++){const d=Math.hypot(P[i][0]-me.x,P[i][1]-me.z);if(d<b){b=d;bi=i}}G.i=bi;if(b>2.6&&G.t>1.5){G.P=route(e.x,e.z);G.i=0;G.t=0;return}const end=Math.hypot(P[P.length-1][0]-me.x,P[P.length-1][1]-me.z);if(end<.32||bi>=P.length-2&&b<.4){G=null;off();[660,880,1100].forEach((f,i)=>setTimeout(()=>tone(f,.15,.16),i*90));say(`<b>到了！${e.t}</b><br>看右下角的按鈕，按一下就開始。`,4);return}const t=P[Math.min(P.length-1,bi+7)],a=Math.atan2(t[0]-me.x,-(t[1]-me.z))-me.a,s=`rotate(${(a*57.3).toFixed(0)}deg)`;gd.firstChild.style.transform=s;const m=`${e.t}　還有 ${Math.max(1,Math.round((P.length-bi)*S))} 公尺`;if(gd.v!==m){gd.v=m;gd.children[1].textContent=m}},
draw(o,E){pals(o,E);if(MODE.cam||MODE.mode||X.duel().on())return;const T=tm(),A=X.act();if(!h.seated())L.forEach((e,i)=>{if(e.x===null)return;const x=e.p[0],z=e.p[1],d=Math.hypot(x-E[0],z-E[2]),me1=Math.hypot(e.x-me.x,e.z-me.z);if(d>(e.y||Math.abs(x)<7&&z<7&&z>-6?9:22)||me1<.55||d<.8)return;pin(o,E,x,gy(e.x,e.z)+(e.y||1.5)+Math.sin(T*2.2+i)*.035,z,e.k,Math.max(.03,Math.min(.1,d*.018)))});
if(G){const P=G.P,ph=(T*1.6)%1;for(let k=0;k<7;k++){const i=Math.round(G.i+3+(k+ph)*4);if(i>=P.length-1)break;const a=P[i],b=P[Math.min(P.length-1,i+2)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,u=dx/l,v=dz/l,y=gy(a[0],a[1])+.035,s=.13,f=(p,q)=>[a[0]+u*p*s-v*q*s,y,a[1]+v*p*s+u*q*s],Y=[1,.82,.12];Q('plain',f(-.2,0),f(-.9,1),f(-.1,1),f(.9,0),1,1,Y,o);Q('plain',f(.9,0),f(-.1,-1),f(-.9,-1),f(-.2,0),1,1,Y,o)}const e=G.e;if(Math.hypot(e.p[0]-E[0],e.p[1]-E[2])<30*(MODE.wide||1))pin(o,E,e.p[0],gy(e.x,e.z)+(e.y||1.5)+.12+Math.abs(Math.sin(T*4))*.12,e.p[1],e.k,Math.max(.05,Math.min(.16,Math.hypot(e.p[0]-E[0],e.p[1]-E[2])*.034)))}
if(A.k()==='sleep'){const yw=X.body(),hx=me.x-Math.sin(yw)*-.0,l=Math.hypot(E[0]-me.x,E[2]-me.z)||1,rx=(E[2]-me.z)/l,rz=-(E[0]-me.x)/l;for(let i=0;i<3;i++){const t=(T*.35+i/3)%1,s=.04+t*.07,cx=hx+rx*(.15+t*.3+Math.sin(t*9)*.05),cz=me.z+rz*(.15+t*.3),y=me.y+.45+t*.8,f=(u,v)=>[cx+rx*u*s,y+v*s,cz+rz*u*s],c=[.35,.55,.95];Q('plain',f(-1,.7),f(1,.7),f(1,1.05),f(-1,1.05),1,1,c,o);Q('plain',f(-1,-1.05),f(1,-1.05),f(1,-.7),f(-1,-.7),1,1,c,o);Q('plain',f(-1,-.7),f(-.45,-.7),f(1,.7),f(.45,.7),1,1,c,o)}}}}}
