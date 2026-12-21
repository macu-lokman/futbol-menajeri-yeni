// ===== ligler, kupalar ve takvim =====
let MOT={a:1.5,b:1.16,k:.037}; // gol beklentisi: ev, deplasman, güç farkının etkisi
const poi=l=>{let k=0,p=Math.exp(-l),s=p;const u=rs();while(u>s&&k<9){k++;p*=l/k;s+=p}return k};
const KPA={EU:['Elit Kupa','Avrupa Kupası','Kıta Kupası'],SA:['Amerika Elit Kupası','Amerika Kupası'],AS:['Asya Elit Kupası','Asya Kupası']},KTA={EU:'Avrupa',SA:'Güney Amerika',AS:'Asya'};
// biçim: n takım, m maç, tek tablo ya da g grup, gec: son 16'ya kalan sayısı
const KBC={EU:[{n:36,m:8},{n:36,m:8},{n:36,m:6}],SA:[{n:32,m:6,g:8},{n:16,m:6,g:4}],AS:[{n:24,m:8},{n:16,m:6,g:4}]};
// bin €: katılım, galibiyet, beraberlik, play-off, son 16, çeyrek, yarı, final, şampiyon
const KOD={EU:[[18600,2100,700,1000,11000,12500,15000,18500,6500],[4300,450,150,300,1750,2500,3500,5000,6000],[3170,400,133,200,800,1300,2000,3300,2000]],SA:[[2800,300,100,0,1200,1600,2200,6500,15500],[1000,110,40,0,0,700,900,2000,4000]],AS:[[700,90,30,0,180,360,540,3600,5900],[300,45,15,0,0,220,300,900,1500]]};
const KHF={lig:[2,4,6,8,10,12,14,16],po:[18,19],r16:[21,22],ceyrek:[24,25],yari:[27,28],final:[31]},KAD={po:'Play-off',r16:'Son 16',ceyrek:'Çeyrek final',yari:'Yarı final',final:'Final'},KSR=['po','r16','ceyrek','yari','final'];
const UHF=[3,9,15,23,29],UAD=['Ön eleme','Son 16','Çeyrek final','Yarı final','Final'];

function fikstur(T0){const n=T0.length,a=kar(T0),H=[];for(let w=0;w<n-1;w++){const m=[];for(let i=0;i<n/2;i++){const x=a[i],y=a[n-1-i];m.push((i?i%2:w%2)?[x,y]:[y,x])}H.push(m);a.splice(1,0,a.pop())}
const I=H.map(m=>m.map(([x,y])=>[y,x]));return[...H,...I]}
const haf=k=>S.fx[k].length;
// puan tablosu fikstürden hesaplanır
let LGC={};
function lgv(k){if(LGC[k])return LGC[k];const T={};S.lgt[k].forEach(i=>T[i]={i,g:0,b:0,m:0,a:0,y:0,p:0,f:[]});
for(const h of S.fx[k])for(const[x,y,s]of h)if(s)[[x,0],[y,1]].forEach(([t,z])=>{const q=T[t],e=s[z],c=s[1-z];q.a+=e;q.y+=c;q.f.push(e>c?'G':e<c?'M':'B');if(e>c)q.g++,q.p+=3;else if(e<c)q.m++;else q.b++,q.p++});
return LGC[k]={T,S:Object.values(T).sort((x,y)=>y.p-x.p||(y.a-y.y)-(x.a-x.y)||y.a-x.a||TM[y.i][3]-TM[x.i][3]).map(t=>t.i)}}
const ligi=i=>{const k=lgi(i);return S.lgt[k]?.includes(i)?k:null};
const sira=i=>{const k=ligi(i);return k?lgv(k).S.indexOf(i)+1:0},TT=i=>{const k=ligi(i);return k&&lgv(k).T[i]};
const maclar=i=>{const k=ligi(i);return k?S.fx[k].map((m,w)=>{const x=m.find(q=>q[0]===i||q[1]===i),ev=x[0]===i;return{w,ev,r:ev?x[1]:x[0],s:x[2]&&(ev?x[2]:[x[2][1],x[2][0]])}}):[]};

// ---- iki takımın maçını ekransız oynat. lig=1 ise oyuncu istatistikleri işlenir
const gH=i=>i===S.me?gucT(i):gucH(i);
const lamda=(h,a,ntr)=>{const d=gH(h)-gH(a),o=(MOT.a+MOT.b)/2;return[(ntr?o:MOT.a)*Math.exp(MOT.k*d),(ntr?o:MOT.b)*Math.exp(-MOT.k*d)]};
const WG={KL:0,DF:.6,OS:2.2,FV:5},WA={KL:.1,DF:1,OS:3,FV:2},golW=p=>WG[gr(p)]*(p.m==='SNT'?1.5:1)*(p.g/70)**2,asiW=p=>WA[gr(p)]*(p.g/70)**2;
function oynaAI(h,a,ntr,lig){const s=lamda(h,a,ntr).map(poi);
if(lig)[[h,0],[a,1]].forEach(([t,z])=>{const K=KD(t),A=on11(t),e=s[z],c=s[1-z],r=Math.sign(e-c);if(rs()<.5){const y=kar(K.filter(p=>oynar(p)&&!A.includes(p)&&gr(p)!=='KL'))[0];if(y)A[ri(6,10)]=y}
const gs={},as={};for(let n=0;n<e;n++){const p=agir(A,golW);p.gol++;gs[p.id]=(gs[p.id]||0)+1;if(rs()<.72){const q=agir(A.filter(x=>x!==p),asiW);q.asi++;as[q.id]=(as[q.id]||0)+1}}
A.forEach(p=>{p.mac++;p.nt+=notHes(p,r,c,gs[p.id]||0,as[p.id]||0,0);if(rs()<.009){p.sak=ri(2,6);GUC.delete(t)}})});
return s}
// maç notu
const notHes=(p,r,yen,g,a,kur)=>{let x=6.25+(r>0?.35:r<0?-.3:0)+g+a*.6+kur*.2+(p.g-70)*.015+nrm()*.3;const q=gr(p);if(q==='KL'||q==='DF')x+=yen?-.18*yen:.55;else if(q==='OS'&&!yen)x+=.15;return Math.round(kel(x,3.5,10)*10)/10};
// eleme maçında beraberlik: uzatma, sonra penaltılar. [uzatma golleri, penaltı]
function uzatPen(h,a){const u=lamda(h,a,1).map(l=>poi(l/3));if(u[0]!==u[1])return[u,null];return[u,penalti()]}
function penalti(){let x=0,y=0;for(let i=0;i<5;i++){x+=rs()<.76;y+=rs()<.76}while(x===y){x+=rs()<.76;y+=rs()<.76}return[x,y]}

// ---- sezonun hedefi: kulübün ligdeki güç sırasına göre
const hedef=(k,n)=>k<2?{p:3,y:'ilk 3'}:k<5?{p:5,y:'ilk 5'}:k<n-6?{p:k+1,y:(k+1)+'. sıra'}:{p:n-3,y:'ligde kal'};

// ---- ülke kupası: m=[ev, dep, skor, penaltı]. Ön elemede en zayıflar oynar
function ukKur(){const T=[...S.lgt[S.lg]].sort((a,b)=>TM[b][3]-TM[a][3]),b=32-T.length,on=kar(T.slice(b)),m=[];for(let i=0;i<on.length;i+=2)m.push([on[i],on[i+1]]);S.uk={t:[m],bay:T.slice(0,b),w:null}}
const kazan=m=>m[2][0]!==m[2][1]?(m[2][0]>m[2][1]?m[0]:m[1]):m[3][0]>m[3][1]?m[0]:m[1];
function ukTur(n){const U=S.uk,m=U.t[n];if(!m)return;for(const x of m)if(!x[2])tekMac(x,n===4);
const W=m.map(kazan);if(n===4){U.w=W[0];return}const L=kar(n?W:[...W,...U.bay]),y=[];for(let i=0;i<L.length;i+=2)y.push([L[i],L[i+1]]);U.t.push(y)}
function tekMac(x,ntr){const s=oynaAI(x[0],x[1],ntr);if(s[0]===s[1]){const[u,p]=uzatPen(x[0],x[1]);x[2]=[s[0]+u[0],s[1]+u[1]];x[4]=1;if(p)x[3]=p}else x[2]=s}

// ---- kıta kupaları: S.kk[no]={no,T,h:[haftalık maçlar],gr,e:{tur:[{a,b,m1,m2,p,w}]},w}
// yerler: geçen sezonun sıralaması ve kupa sahibi. ilk sezonda güce göre
function kitaYer(bl,SR,KS){const K=KPA[bl].map(()=>[]);for(const k of LSR){const L=LIG[k];if(L.bl!==bl)continue;const[a,b,c]=L.yer,R=SR[k];let n=0;while(n<a)K[0].push(R[n++]);const u=K[1];for(let z=0;z<b;z++)u.push(R[n++]);if(c){let q=KS[k];if(q==null||R.indexOf(q)<n)q=R[n++];u.push(q);let z=0;while(z<c){if(R[n]!==q){K[2].push(R[n]);z++}n++}}}
const H=kar(EXB[bl]).sort((x,y)=>TM[y][3]+rf(0,4)-TM[x][3]-rf(0,4));K.forEach((T,n)=>{while(T.length<KBC[bl][n].n)T.push(H.shift())});return K}
const ulkeT=i=>TM[i][7];
function kitaKur(SR,KS){const bl=LIG[S.lg].bl;S.kk=kitaYer(bl,SR,KS).map((T,no)=>{const B=KBC[bl][no];let en=1e9,H,G=null;
for(let d=0;d<60&&en;d++){let h,g=null,z=0;if(B.g){const Q=[...T].sort((x,y)=>TM[y][3]-TM[x][3]);g=[...Array(B.g)].map(()=>[]);for(let t=0;t<4;t++)kar(Q.slice(t*B.g,t*B.g+B.g)).forEach((x,i)=>g[i].push(x));
h=[];for(const[p,q]of[[[0,3],[1,2]],[[2,0],[3,1]],[[0,1],[2,3]]])h.push(g.flatMap(x=>[[x[p[0]],x[p[1]]],[x[q[0]],x[q[1]]]]));h.push(...[2,0,1].map(w=>h[w].map(([x,y])=>[y,x])));z=g.reduce((s,x)=>s+4-new Set(x.map(ulkeT)).size,0)}
else{h=fikstur(T).slice(0,B.m);z=h.flat().filter(([x,y])=>ulkeT(x)===ulkeT(y)).length;const ev={};h.flat().forEach(([x])=>ev[x]=(ev[x]||0)+1);z+=T.reduce((s,x)=>s+Math.abs((ev[x]||0)-B.m/2)*.6,0)}
if(z<en){en=z;H=h;G=g}}return{no,T,h:H,gr:G,e:{},w:null}})}
const kitaBen=()=>S.kk.find(c=>c.T.includes(S.me))||null,KB=c=>KBC[LIG[S.lg].bl][c.no],kAd=c=>KPA[LIG[S.lg].bl][c.no];
function kTablo(c,T=c.T){const R={};c.T.forEach(i=>R[i]={i,o:0,p:0,a:0,y:0});for(const h of c.h)for(const[x,y,s]of h)if(s)[[x,0],[y,1]].forEach(([t,z])=>{const q=R[t],e=s[z],d=s[1-z];q.o++;q.a+=e;q.y+=d;q.p+=e>d?3:e===d?1:0});return T.map(i=>R[i]).sort((x,y)=>y.p-x.p||(y.a-y.y)-(x.a-x.y)||y.a-x.a||TM[y.i][3]-TM[x.i][3])}
const kGrup=(c,i)=>c.gr&&c.gr.find(g=>g.includes(i));
const ilkTur=c=>{const B=KB(c);return B.g?(B.g===8?'r16':'ceyrek'):B.n===36?'po':'r16'};
function es(A,B){const a=kar(A),b=kar(B);return a.map((x,i)=>({a:b[i],b:x}))} // seri başı (A) rövanşı evinde oynar
function kEsle(c,t){const onc=KSR[KSR.indexOf(t)-1],W=onc&&c.e[onc]?c.e[onc].map(x=>x.w):null;
if(!W){if(c.gr){const B=c.gr.map(g=>kTablo(c,g).map(x=>x.i));let en=null;for(let d=0;d<80;d++){const E=es(B.map(x=>x[0]),B.map(x=>x[1]));if(!E.some(x=>kGrup(c,x.a).includes(x.b))){en=E;break}en=en||E}return en}
const R=kTablo(c).map(x=>x.i);return t==='po'?es(R.slice(8,16),R.slice(16,24)):es(R.slice(0,8),R.slice(8,16))}
if(t==='r16')return es(kTablo(c).slice(0,8).map(x=>x.i),W);const L=kar(W),E=[];for(let i=0;i<L.length;i+=2)E.push({a:L[i],b:L[i+1]});return E}
// haftanın kıta maçları (oyuncununki hariç hepsi). Tur bitince sıradaki kura çekilir
function kitaHafta(w){for(const c of S.kk){const n=KHF.lig.indexOf(w);
if(n>=0&&n<c.h.length){for(const m of c.h[n])if(!m[2])m[2]=oynaAI(m[0],m[1]);if(n===c.h.length-1){const t=ilkTur(c);c.e[t]=kEsle(c,t);c.kr=t}}
for(const t of KSR){const i=KHF[t].indexOf(w);if(i<0||!c.e[t])continue;for(const x of c.e[t]){
if(t==='final'){if(!x.m1){const m=[x.a,x.b];tekMac(m,1);x.m1=m[2];x.uz=m[4];x.p=m[3]}x.w=eslW(x,1)}
else if(!i){if(!x.m1)x.m1=oynaAI(x.a,x.b)}else{if(!x.m2){x.m2=oynaAI(x.b,x.a);if(topE(x)===0){const[u,p]=uzatPen(x.b,x.a);x.m2=[x.m2[0]+u[0],x.m2[1]+u[1]];x.uz=1;if(p)x.p=[p[1],p[0]]}}x.w=eslW(x)}}
if(i===KHF[t].length-1){const s=KSR[KSR.indexOf(t)+1];if(s){c.e[s]=kEsle(c,s);c.kr=s}else c.w=c.e.final[0].w}}}}
const topE=x=>x.m1[0]+(x.m2?x.m2[1]:0)-x.m1[1]-(x.m2?x.m2[0]:0),eslW=x=>{const d=topE(x);return d>0||(d===0&&x.p[0]>x.p[1])?x.a:x.b};

// ---- takvim: sıradaki maçım. tur: lig, uk (ülke kupası), kk (kıta kupası). el: 0 normal, 1 tek maç eleme, 2 ilk maç, 3 rövanş
function macBul(w,gun){if(!gun){const m=S.fx[S.lg][w]?.find(m=>m[0]===S.me||m[1]===S.me);return m&&!m[2]?{tur:'lig',h:m[0],a:m[1],el:0,ad:'Lig, '+(w+1)+'. hafta'}:null}
const n=UHF.indexOf(w),u=n>=0&&S.uk.t[n]?.find(m=>(m[0]===S.me||m[1]===S.me)&&!m[2]);if(u)return{tur:'uk',h:u[0],a:u[1],el:1,ntr:n===4?1:0,n,ad:LIG[S.lg].kupa+', '+UAD[n].toLocaleLowerCase('tr')};
const c=kitaBen();if(!c)return null;const l=KHF.lig.indexOf(w),m=c.h[l]?.find(m=>m[0]===S.me||m[1]===S.me);if(m&&!m[2])return{tur:'kk',h:m[0],a:m[1],el:0,n:l,ad:kAd(c)+', '+(l+1)+'. maç'};
for(const t of KSR){const i=KHF[t].indexOf(w),x=i>=0&&c.e[t]?.find(x=>x.a===S.me||x.b===S.me);if(!x||x.w!=null||(i?x.m2:x.m1))continue;
if(t==='final')return{tur:'kk',h:x.a,a:x.b,el:1,ntr:1,t,ad:kAd(c)+', final'};
return i?{tur:'kk',h:x.b,a:x.a,el:3,t,ilk:[x.m1[1],x.m1[0]],ad:kAd(c)+', '+KAD[t].toLocaleLowerCase('tr')+' rövanşı'}:{tur:'kk',h:x.a,a:x.b,el:2,t,ad:kAd(c)+', '+KAD[t].toLocaleLowerCase('tr')+' ilk maçı'}}return null}
const bugun=()=>S.son?null:macBul(S.hf,S.gun);
// oynanan maçın sonucunu takvime yazar. s=[ev, deplasman]
function sonucYaz(d,s,uz,pen){if(d.tur==='lig'){S.fx[S.lg][S.hf].find(m=>m[0]===d.h&&m[1]===d.a)[2]=s;delete LGC[S.lg]}
else if(d.tur==='uk'){const m=S.uk.t[d.n].find(m=>m[0]===d.h&&m[1]===d.a);m[2]=s;if(pen)m[3]=pen;if(uz)m[4]=1}
else{const c=kitaBen();if(!d.t)c.h[d.n].find(m=>m[0]===d.h&&m[1]===d.a)[2]=s;else{const x=c.e[d.t].find(x=>x.a===S.me||x.b===S.me);if(d.el===3){x.m2=s;if(pen)x.p=[pen[1],pen[0]];x.w=eslW(x)}else{x.m1=s;if(pen)x.p=pen;if(d.el===1)x.w=eslW(x)}if(uz)x.uz=1}}}
// öteki bütün lig maçları
function ligHafta(w){for(const k of LSR){const H=S.fx[k][w];if(!H)continue;for(const m of H)if(!m[2])m[2]=oynaAI(m[0],m[1],0,1);delete LGC[k]}}
