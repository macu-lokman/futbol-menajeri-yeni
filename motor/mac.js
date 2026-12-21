// ===== canlı maç: dakika dakika, kendi rastgele sırasıyla. Kapanıp açılınca aynı yerden sürer =====
// Olay: {d dakika, t tür, s taraf(0 biz,1 rakip), k sahadaki yeri(0-10), y yazı, x,yy topun yeri}
// tür: 0 oyun, 1 gol, 2 kurtarış, 3 kaçan şut, 4 sarı, 5 kırmızı, 6 devre, 7 bitiş, 8 sakatlık, 9 yalnızca yazı, 10 penaltı kaçtı
const DZ={'4-3-3':[4,3,3],'4-4-2':[4,4,2],'4-2-3-1':[4,2,3,1],'3-5-2':[3,5,2],'5-3-2':[5,3,2],'4-5-1':[4,5,1]};
const yay={1:[50],2:[30,70],3:[17,50,83],4:[12.5,37.5,62.5,87.5],5:[14,31,50,69,87]};
const yerler=d=>{const L=DZ[d],n=L.length,x=L[0]===5?[32.5,61,85]:n===3?[26,54,84]:[25,44,66,88];return[['KL',8,50],...L.flatMap((k,i)=>yay[k].map((y,j)=>[i?i===n-1?'FV':'OS':'DF',x[i]+(k===5?(j%2?-8.5:8.5):k===3&&i===1&&n===3&&L[0]!==5?(j===1?-7:5):0),y]))]};
const YR=['KL','DF','DF','DF','DF','OS','OS','OS','FV','FV','FV'];
const PLT=[[1,1,1,1],[2,2,1,2],[0,2,2,0],[0,0,1,0]];
const soyad=p=>{const w=p.ad.split(' ');return w.length>2&&w[w.length-2].length<4?w.slice(-2).join(' '):w[w.length-1]};
// duran top ustalıkları: 0 kaptanlık, 1 penaltı, 2 frikik, 3 korner
const bec=(p,j)=>{const r=rngS(p.id*7+j*31+5);r();return Math.max(35,Math.min(97,Math.round(j?p.g+({FV:[4,0,-2],OS:[0,4,5],DF:[-10,-8,-9],KL:[-25,-30,-40]}[gr(p)][j-1])+(r()-.5)*14:p.g*.5+p.yas*1.25+(p.kr==='Lider'?12:0)+r()*8)))};
// oyuncunun o yerdeki etkili gücü: mevkisi dışında düşer, yorgunluk ve moral etkiler
const etki=(p,yer)=>{const g=gr(p);let v=p.g;if(g!==yer)v-=g==='KL'||yer==='KL'?38:(g==='DF'&&yer==='FV')||(g==='FV'&&yer==='DF')?15:8;if(p.kon!==undefined)v-=Math.max(0,78-p.kon)*.16,v+=(p.mor-65)*.03+(p.ozl===3&&yer==='DF'?.6:0);return v};
function macKur(d){const ev=d.h===S.me,rk=ev?d.a:d.h,A=on11(rk),r=[];for(const g of YR){let i=A.findIndex(p=>gr(p)===g);if(i<0)i=A.findIndex(p=>gr(p)!=='KL');r.push(i<0?null:A.splice(i,1)[0].id)}
const gf=gucH(rk)-gucT(S.me),rpl=gf>=5?1:gf<=-6?3:gf<=-3?2:0;
return S.mac={...d,ev,rk,dk:0,son:90,sk:[0,0],b:S.x.slice(0,11),r,hak:[5,5],cik:[],gir:{},sar:{},o:{},gec:[],tn:ri(1,2e9),dz:S.dz,plan:S.plan,tz:[...S.tz],rpl,tal:0,yor:0,son0:0,ist:{top:[0,0],sut:[0,0],isb:[0,0],kor:[0,0],sar:[0,0],kir:[0,0]}}}
const mp=(m,s,k)=>{const id=(s?m.r:m.b)[k];return id==null?null:oy(id)?.p};
// iki takımın o andaki hücum, savunma ve orta saha gücü
function kuvvet(m,s){const T=s?YR.map(g=>[g]):yerler(m.dz),L=s?m.r:m.b;let h=0,hw=0,d=0,dw=0,o=0,n=0;L.forEach((id,k)=>{const p=id==null?null:oy(id)?.p;if(!p){n++;return}const y=T[k][0];let e=etki(p,y);if(!s)e-=m.yor*(m.gir[id]?.35:1)*(p.ozl===2?.6:1);
const a={FV:1,OS:.6,DF:.15,KL:0}[y],b={KL:1.6,DF:1,OS:.5,FV:.05}[y];h+=e*a;hw+=a;d+=e*b;dw+=b;if(y==='OS')o+=e});
const z=s?0:(S.ekip[0]?.y||0)*.22+(m.kap||0);return{h:h/(hw||1)+(hw-5.4)*2.2-n*2.5+z,d:d/(dw||1)+(dw-7.25)*2-n*2.5+z,o:o/80}}
// oyun planının etkisi: [bizim gol çarpanı, rakibin gol çarpanı]
function planEtki(m){const gf=m.gf??=gucH(m.rk)-gucT(S.me);let b=1,r=1;const P=m.plan,R=m.rpl;
if(P===1)b=R===3?1.1:R===1?1.2:1.15,r=R===2?1.2:1.12;else if(P===2)b=gf>1?1.06:gf<-3?.9:.97,r=gf>1?.9:.93,R===1&&(b+=.07);else if(P===3)b=.78,r=.78;
const D=PLT[P],[pr,te,pa,ha]=m.tz.map((v,i)=>v-D[i]);b*=1+pr*.02+te*.045+ha*.035+(pa>0&&R===1?.04:pa<0&&R!==1?.02:0);r*=1-pr*.025+te*.035+ha*.05;
if(m.tal===1)b*=1.16,r*=1.1;if(m.tal===2)b*=.93,r*=.9;if(m.tal===3)b*=.66,r*=.74;if(m.tal===4)b*=1.05,r*=1.03;
if(R===1)r*=1.06,b*=1.06;if(R===3)r*=.85,b*=.87;if(R===2)r*=.97,b*=.96;return[b,r]}
const mr=m=>()=>{m.tn=(m.tn+0x6D2B79F5)|0;const a=m.tn;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const mo=(m,id)=>m.o[id]??={g:0,a:0,k:0,s:0};
const GY=['%a ceza sahasında iyi vurdu!','%a kafayla ağları buldu!','%a karşı karşıya affetmedi!','%a uzaktan yakaladı!','%a kaleciyi çalımladı!','%a dönen topu tamamladı!','%a köşeye plase bıraktı!'],KY=['%a vurdu, %k iki hamlede aldı.','%a vurdu, %k uçtu ve çıkardı!','%a karşı karşıya, %k açıyı kapattı.','%a kafayı vurdu, %k çizgide kurtardı!','%a sert vurdu, %k yumrukladı.'],SY=['%a vurdu, top az farkla dışarıda.','%a uzaktan denedi, üstten auta.','%a kafayı vurdu, yandan auta.','%a direği sallladı!','%a boş pozisyonda dışarı attı.'].map(x=>x.replace('sallladı','salladı')),OY=['%a topu kazandı, atak başlıyor.','%a çizgiye indi, ortasını yaptı.','%a topu aldı, boş alan arıyor.','%a tam zamanında araya girdi.','%a oyunu sakinleştiriyor.','%a hızlı çıkıyor.'];
const yaz0=(L,a,k='')=>sec1(L).replace('%a',a).replace('%k',k);
function dakika(m){m.dk++;const out=[],n=m.dk,ol=(t,s,k,y,x,yy,ek)=>{const e={d:n,t,s,k,y,x,yy,...ek};out.push(e);return e};
const B=kuvvet(m,0),R=kuvvet(m,1),[pb,pr]=planEtki(m),bz=m.ntr?(MOT.a+MOT.b)/2:0,e0=m.ntr?bz:m.ev?MOT.a:MOT.b,e1=m.ntr?bz:m.ev?MOT.b:MOT.a;
m.yor+=.028*(1+(m.tz[0]-1)*.25+(m.tz[1]-1)*.15)*(m.tal===1?1.5:m.tal===2?.75:1);
const tp=kel(.5+(B.o-R.o)*.09+(B.h-R.h)*.004+(1-m.tz[2])*.035+(m.tal===2?.06:m.tal===3?-.08:0),.28,.72);m.ist.top[rs()<tp?0:1]++;
if(n===46||n===60||n===75){const d=m.sk[1]-m.sk[0];m.rpl=d<0&&n>=60?1:d>0&&n===75?3:m.rpl}
const YB=yerler(m.dz);
for(const s of[0,1]){const L=(s?m.r:m.b).map((id,k)=>({id,k,p:id==null?null:oy(id)?.p})).filter(x=>x.p),o=1-s,kl=mp(m,o,0),ka=kl?soyad(kl):'kaleci',yb=k=>s?100-({KL:8,DF:26,OS:54,FV:84}[YR[k]]):YB[k][1];
const lam=(s?e1:e0)*Math.exp(MOT.k*(s?R.h-B.d:B.h-R.d))*(s?pr:pb)/90,gk=x=>golW(x.p)*({FV:2,OS:1,DF:.35,KL:0}[(s?YR:YB.map(y=>y[0]))[x.k]]||.01),x0=()=>s?ri(8,18):ri(82,92),sah=L.filter(x=>x.k>0);if(!sah.length)continue;
const kg=kl?(etki(kl,(o?YR:YB.map(y=>y[0]))[0])-(o?S.r[m.rk]||TM[m.rk][3]:TM[S.me][3]))*.012:-.4; // kaleci ortalamadan iyiyse gol azalır
const r=rs(),pen=.00125*Math.exp(MOT.k*(s?R.h-B.d:B.h-R.d)),fri=.0017,lg=lam*.9*Math.max(.7,1-kg);
const ata=(j)=>{const id=s?null:gorevli(j,m.b);return(id!=null&&L.find(x=>x.id===id))||[...sah].sort((a,b)=>bec(b.p,j)-bec(a.p,j))[0]};
if(r<pen){const x=ata(1),iy=.76+(bec(x.p,1)-72)*.005-kg*.4;m.ist.sut[s]++;m.ist.isb[s]++;if(rs()<iy)gol(x,null,'Penaltı, '+soyad(x.p)+' affetmedi!','pen');else{if(kl)mo(m,kl.id).k++;ol(10,s,x.k,'Penaltı! '+soyad(x.p)+' vurdu, '+ka+' kurtardı!',s?12:88,50)}}
else if(r<pen+fri){const x=ata(2);m.ist.sut[s]++;m.ist.isb[s]++;if(rs()<.3+(bec(x.p,2)-75)*.012)gol(x,null,'Frikik, '+soyad(x.p)+' barajın üstünden ağlara yolladı!','fri');else{if(kl)mo(m,kl.id).k++;ol(2,s,x.k,'Frikik, '+soyad(x.p)+' vurdu, '+ka+' çeldi.',s?24:76,ri(36,64))}}
else if(r<pen+fri+lg){const ko=rs()<.13,x=agir(ko?sah.map(q=>q):sah,ko?q=>gk(q)+(gr(q.p)==='DF'?1.6:0):gk),as=rs()<.75&&sah.length>1?ko?ata(3)===x?null:ata(3):agir(sah.filter(q=>q!==x),q=>asiW(q.p)):null;m.ist.sut[s]++;m.ist.isb[s]++;if(ko)m.ist.kor[s]++;
gol(x,as,ko&&as?soyad(as.p)+' korneri kullandı, '+soyad(x.p)+' kafayı vurdu!':yaz0(GY,soyad(x.p)))}
else if(r<pen+fri+lg+lam*2.3+.012){const x=agir(sah,gk),kur=rs()<.5;m.ist.sut[s]++;if(x.p)mo(m,x.id).s++;if(kur){m.ist.isb[s]++;if(kl)mo(m,kl.id).k++}ol(kur?2:3,s,x.k,kur?yaz0(KY,soyad(x.p),ka):yaz0(SY,soyad(x.p)),x0(),ri(25,75))}
else if(rs()<lam*2.2+.012)m.ist.sut[s]++;
if(rs()<.035+lam*1.4)m.ist.kor[s]++;
function gol(x,as,y,tu){m.sk[s]++;if(tu==='fri'&&!s)m.fri=(m.fri||0)+1;const g=mo(m,x.id);g.g++;if(as)mo(m,as.id).a++;ol(1,s,x.k,'GOL! '+y,tu==='fri'?(s?24:76):tu==='pen'?(s?12:88):x0(),tu==='pen'?50:ri(38,62),{as:as?as.k:null,id:x.id,asid:as?.id,tu})}
// kartlar
if(rs()<.0165*(s?1:1+(m.tz[0]-1)*.2+(m.tal===1?.2:0))){const x=agir(sah,q=>({DF:3,OS:2.4,FV:1}[gr(q.p)]||.3)*(m.sar[q.id]?.35:1)*(q.p.kr==='Temperamentli'?1.6:1));m.ist.sar[s]++;if(m.sar[x.id]){m.ist.kir[s]++;at(x,'İkinci sarıdan kırmızı: '+soyad(x.p)+' oyundan atıldı!')}else{m.sar[x.id]=1;ol(4,s,x.k,'Sarı kart: '+soyad(x.p)+' rakibini durdurdu.',kel(yb(x.k),12,88),ri(20,80))}}
else if(rs()<.00045){const x=sec1(sah);m.ist.kir[s]++;at(x,'Kırmızı kart: '+soyad(x.p)+' çok sert girdi!')}
function at(x,y){m.sar[x.id]=2;ol(5,s,x.k,y,kel(yb(x.k),12,88),ri(20,80));(s?m.r:m.b)[x.k]=null;if(!s)m.cik.push(x.id)}
// sakatlık
const sr=s?.00009:.0001*(1-(S.ekip[2]?.y||0)*.08)*(1+(m.tz[0]-1)*.2);for(const x of L){if((s?m.r:m.b)[x.k]!==x.id)continue;if(rs()<sr*(x.p.kon<70?1.9:1)){const h=ri(1,5)+(rs()<.12?ri(3,9):0),W=s?m.r:m.b;(m.skt??=[]).push([x.id,h]);if(!s)m.cik.push(x.id);
let y=soyad(x.p)+' sakatlandı';const yed=m.hak[s]>0?yedek(m,s).filter(p=>(gr(p)==='KL')===(x.k===0)).sort((a,b)=>(gr(b)===gr(x.p))-(gr(a)===gr(x.p))||b.g-a.g)[0]:null;if(yed){W[x.k]=yed.id;m.gir[yed.id]=n;m.hak[s]--;y+=', yerine '+soyad(yed)+' girdi.'}else{W[x.k]=null;y+=', takım eksik kaldı.'}ol(8,s,x.k,y,kel(yb(x.k),12,88),ri(20,80),{id:x.id,yeni:yed?.id??null})}}
// rakip değişiklik yapar
if(s&&n>=58&&n<=84&&m.hak[1]>0&&rs()<.11){const c=sah.filter(x=>!m.gir[x.id]&&m.r[x.k]===x.id);if(c.length){const x=sec1(c),y=yedek(m,1).filter(p=>gr(p)===gr(x.p)&&p.g>=x.p.g-7).sort((a,b)=>b.g-a.g)[0];if(y){m.r[x.k]=y.id;m.gir[y.id]=n;m.cik.push(x.id);m.hak[1]--;ol(9,1,x.k,'Rakipte değişiklik: '+soyad(y)+' girdi, '+soyad(x.p)+' çıktı.',0,0,{yeni:y.id})}}}}
if(n===45)ol(6,0,5,'İlk yarı bitti, ikinci yarı başlıyor.',50,50);
if(n===m.son){const T=[m.sk[0]+(m.ilk?m.ilk[m.ev?0:1]:0),m.sk[1]+(m.ilk?m.ilk[m.ev?1:0]:0)],ber=T[0]===T[1]&&(m.el===1||m.el===3);
if(ber&&m.son===90){m.son=120;m.uz=1;ol(6,0,5,'90 dakika eşit bitti. 30 dakika uzatma oynanacak.',50,50)}
else{if(ber){m.pen=penalti();ol(9,0,0,'Penaltılar: '+m.pen[0]+' - '+m.pen[1]+(m.pen[0]>m.pen[1]?'. Turu biz geçtik!':'. Rakip kazandı.'),0,0)}const f=m.sk[0]-m.sk[1];ol(7,0,5,m.pen?'Maç bitti.':f>0?'Maç bitti, galibiyet bizim!':f<0?'Maç bitti, bugün olmadı.':'Maç bitti, beraberlik.',50,50);m.bit=1}}
if(!out.length&&n-m.son0>=ri(5,8)){const s=rs()<tp?0:1,L=(s?m.r:m.b).map((id,k)=>[id,k]).filter(x=>x[0]!=null&&x[1]>0);if(L.length){const[id,k]=sec1(L),on=s?100-({DF:30,OS:52,FV:76}[YR[k]]):YB[k][1]*.86+8;ol(0,s,k,yaz0(OY,soyad(oy(id).p)),kel(on+ri(-6,10),8,92),ri(20,80))}}
if(out.length)m.son0=n;return out}
const yedek=(m,s)=>{const i=s?m.rk:S.me,v=new Set([...(s?m.r:m.b),...m.cik]);return KD(i).filter(p=>!v.has(p.id)&&oynar(p))};
// görevli: seçilen oyuncu sahadaysa o, değilse en uygunu
const adaylar=(j,L)=>L.filter(id=>id!=null&&oy(id)).sort((a,b)=>bec(oy(b).p,j)-bec(oy(a).p,j));
const gorevli=(j,L=S.x.slice(0,11))=>S.grv[j]!=null&&L.includes(S.grv[j])?S.grv[j]:adaylar(j,L)[0];
// sıradaki önemli ana kadar oynatır. S.mac o ana kadar olan durumdur; ekran olayı gösterince macOnay ile kabul eder
function sonraki(m){const y=JSON.parse(JSON.stringify(m)),e=rs;rs=mr(y);let o=[];try{const kp=gorevli(0,m.b);y.kap=kp!=null?kel((bec(oy(kp).p,0)-70)*.02,-.2,.6):0;while(!o.length&&!y.bit)o=dakika(y)}finally{rs=e}return{m:y,o}}
// maçın ortasında dk ilerledi ama olay yok: yorgunluğu işleyip dakikayı yazar
const macDk=(m,dk)=>{if(dk>m.dk){m.yor+=.028*(dk-m.dk);m.dk=dk}};
function macDegis(m,L){for(const[k,id]of L){const es=m.b[k];if(es==null||m.hak[0]<1||m.cik.includes(id)||m.b.includes(id))continue;m.b[k]=id;m.cik.push(es);m.gir[id]=Math.max(1,m.dk);m.hak[0]--;m.gec.unshift([m.dk,'Değişiklik: '+soyad(oy(id).p)+' girdi, '+soyad(oy(es).p)+' çıktı.',9])}m.tn=(m.tn+L.length*7919)|0}
// maçı sonuna kadar hızlıca oynat
function macSon(m){while(!m.bit){const x=sonraki(m);m=x.m;x.o.forEach(e=>m.gec.unshift([e.d,e.y,e.t===1?e.s?2:1:0]))}return S.mac=m}
