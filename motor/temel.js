// ===== temel: rastgelelik, takımlar, oyuncular, kayıt. Bu klasördeki dosyalar ekrana dokunmaz =====
// Para birimi her yerde bin €. Hafta S.hf sıfırdan başlar, ekranda 1 fazlası yazar.
let rs=Math.random;
const ri=(a,b)=>a+Math.floor(rs()*(b-a+1)),rf=(a,b)=>a+rs()*(b-a),sec1=L=>L[Math.floor(rs()*L.length)],kel=(v,a,b)=>Math.max(a,Math.min(b,v));
const kar=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.floor(rs()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};
const nrm=()=>{let u=0;while(!u)u=rs();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*rs())};
const agir=(L,f)=>{const w=L.map(f);let r=rs()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++)if((r-=w[i])<=0)return L[i];return L[L.length-1]};
function hashS(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function rngS(seed){let a=seed||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
const yv=v=>v>=100?Math.round(v/5)*5:Math.round(v),poz=v=>Math.max(1,yv(v));

const GM={KL:'Kaleci',DF:'Defans',OS:'Orta saha',FV:'Forvet'},GR={KL:'KL',STP:'DF','SĞB':'DF',SLB:'DF',DOS:'OS',MO:'OS',OOS:'OS',SLK:'FV','SĞK':'FV',SNT:'FV'};
const gr=p=>GR[p.m];
const LSR=['tr','en','es','it','de','fr','pt','nl','br','sa'];

// ---- takımlar: TM[i]=[ad, renk1, renk2, güç, lig, bilinen oyuncular, kısa ad, ülke]. Güç her sezon sonunda değişir
const TM=[],TM0=[],LGB0={},ALTB={},EXB={EU:[],SA:[],AS:[]};
for(const k of LSR){LGB0[k]=[];for(const d of LIG[k].k){LGB0[k].push(TM.length);TM.push([d[0],d[2],d[3],d[4],k,d[5],d[1],LIG[k].ulke])}}
for(const k of LSR){ALTB[k]=[];for(const d of ALT[k]){ALTB[k].push(TM.length);TM.push([d[0],d[2],d[3],d[4],k,[],d[1],LIG[k].ulke])}}
for(const b in ETX)for(const d of[...ETX[b],...ETX2[b],...ETX3[b]]){if(TM.some(t=>t[0]===d[0]))continue;EXB[b].push(TM.length);TM.push([d[0],d[1],d[2],d[5],b.toLowerCase()+'x',[],d[4],d[3]])}
TM.forEach(t=>TM0.push([...t]));
const lgi=i=>TM[i][4];

// ---- yüzler: ülkeye ve yaşa uygun, takım içinde tekrar yok. 4 numara hocanın yüzü
const YGR={};[[0,6,9,14,17,22,28,33,35,39,45,49,50],[1,3,7,12,15,18,20,26,27,30,31,34,36,40,42,44,46,52,53],[2,5,8,11,13,16,19,21,23,25,29,32,38,41,43,47,48,51],[10,24,37]].forEach((a,g)=>a.forEach(n=>YGR[n]=g));
const YUZS=54,YZG=new Set([3,6,10,13,16,21,26,28,30,35,40,43,47,51]),YZO=new Set([1,9,18,25,33,41,44,50,52]);
const UKR={tr:[.15,.8],en:[.5,.2],es:[.15,.75],it:[.2,.75],de:[.55,.25],fr:[.25,.35],pt:[.08,.6],nl:[.55,.15],br:[.1,.45],sa:[0,.75],kz:[.9,.1],af:[0,0],ud:[0,0,0]},
ISM={ud:'Kim Hwang Min-jai Hidemasa Koki Ritsu Wataru Daichi Kaoru Takefusa Takuma Sota Yuito Shuto Yukinari Jae-sung Woo-yeong Hong Kang-in Takumi Taichi Ayase Tsuyoshi In-beom Ko Shunsuke Kodai Seiya Denso Ao Jin-ho Ui-jo Kaishu Yoong',
kz:'Morten Casper Jesper Kristoffer Mathias Mikkel Mads Rasmus Emil Isak Fredrik Gustav Torbjørn Sondre Erling Jørgen Kjetil Kristjan Andri Hákon Brynjolfur Orri Logi Jakub Filip Mateusz Wojciech Łukasz Kacper Szymon Przemyslaw Radoslaw Karol Oleksandr Illia Vitaly Artem Matvei Pavel Vaclav Ladislav Tomas Ondrej Viktor Frederik Aske Jens Ørjan Hjalmar Mattias Pontus Piotr Andriy',
af:'Mamadou Ousmane Pape Abdoulaye Amadou Cheick Cheikh Idrissa Boubacar Djibril Lassana Lassine Moussa Sadio Kalidou Seko Sekou Sékou Mame Mory Issa Adama Malick Pathé Assane Oumar Alioune Ibou Victor_Osimhin Wilfred Wilfried Chibuike Chidozie Taiwo Tosin Tolu Ademola Fisayo Kwasi Kojo Ebenezer Nouha Papo Aboubacar Mahamadou Zaydou',
sa:'Mohammed Mohamed Ahmed Abdulrahman Saad Waleed Saeed Hussain Rakan Salem Ayman Muhannad Youssef Yassine Achraf Nayef Ramy Mahmoud Mostafa Hicham Riyad Sofyan Soufiane Oussama Younes Moteb Walid Karim Mehdi'};
const ADU={};for(const k in LIG){LIG[k].nm[1].forEach(a=>ADU[a]??=k);LIG[k].nm[0].forEach(a=>ADU[a]=ADU[a]&&ADU[a]!==k?'':k)}for(const k in ISM)ISM[k].split(' ').forEach(a=>ADU[a.replace('_',' ')]=k);
const ulk=(ad,lg)=>ADU[ad]||ADU[ad.split(' ')[0]]||ADU[ad.split(' ').slice(1).join(' ')]||lg;
const ULK2={eux:[.45,.4],sax:[.1,.6],asx:[0,.4,.1]};
const yzG=(ad,lg)=>{const u=UKR[ulk(ad,lg)]||ULK2[lg]||UKR.tr,h=hashS('y'+ad)%1000/1000;let t=0;for(let g=0;g<3;g++){t+=u[g]??1-t;if(h<t)return g}return 3};
// tek oyuncuya yüz: dolu olanlar (aynı takımda kullanılanlar) mümkünse seçilmez
function yuzVer(ad,yas,lg,dolu){const g=yzG(ad,lg),w=yas<=21?0:yas>=32?2:1,h0=hashS('z'+ad+yas);let en=1e9,s=0;
for(let n=0;n<YUZS;n++){if(n===4)continue;const a=Math.abs((YZG.has(n)?0:YZO.has(n)?2:1)-w),q=YGR[n],v=[0,1.5,9][a]+(q===g?0:q===3||g===3?6:Math.abs(q-g)*3)+(hashS(n+'q'+h0)%1000)/1000+(dolu&&dolu.has(n)?7:0);if(v<en){en=v;s=n}}return s}

// ---- değer ve maaş
const degG=(g,y,pot)=>{let v=60*1.18**(Math.min(g,85)-45)*1.15**Math.max(0,g-85)*(y<=21?1.35:y<=24?1.2:y<=29?1:y<=31?.65:y<=33?.4:.25);if(y<=23&&pot>g)v*=1+(pot-g)/40;if(v>40000)v=40000+(v-40000)*.7;if(v>100000)v=100000+(v-100000)*.4;return Math.max(10,v>=1000?Math.round(v/50)*50:Math.round(v/10)*10)};
const deger=p=>degG(p.g,p.yas,p.pot),maasG=g=>Math.max(1,yv(.4*1.15**(g-45)*(g>85?1+(g-85)*.05:1)));

// ---- oyuncu üretimi. Alanlar: id ad m(mevki) yas g(güç) pot soz(bu sezondan sonra kalan yıl) yz(yüz) gol asi mac nt(not toplamı) sak(sakat hafta)
const MV=['KL','SĞB','STP','STP','SLB','DOS','MO','OOS','SLK','SNT','SĞK','KL','STP','SĞB','SLB','DOS','MO','MO','OOS','SLK','SNT','SNT'];
const IHT={KL:2,DF:7,OS:7,FV:6},MVG={KL:['KL'],DF:['STP','STP','SĞB','SLB'],OS:['MO','MO','DOS','OOS'],FV:['SNT','SNT','SLK','SĞK']};
const isim=lg=>{const k=LIG[lg]?lg:lg==='sax'?sec1(['br','es','pt']):lg==='asx'?'sa':sec1(LSR.slice(1,8)),n=LIG[rs()<.75?k:sec1(LSR)].nm;return sec1(n[0])+' '+sec1(n[1])};
const potV=(g,y)=>y<=23?kel(g+ri(2,Math.max(3,20-(y-16))),g,90):g;
function yeniO(ad,m,yas,g,lg,ek){g=Math.round(kel(g,40,95));return{id:S.nid++,ad,m,yas,g,pot:potV(g,yas),soz:ri(0,3),yz:0,gol:0,asi:0,mac:0,nt:0,sak:0,...ek}}
// kulübün ilk kadrosu: bilinen oyuncular, kalan yerler ülkenin isimleriyle dolar
function kadro0(i){const t=TM[i],lg=t[4],ku=new Set(),A=[],say={},bas={};MV.forEach((m,k)=>{const g=GR[m];(say[g]??=[]).push(k);if(k<11)bas[g]=(bas[g]||0)+1});
for(const g in say){const L=t[5].map(x=>x.split('|')).filter(x=>x[1]===g).map(x=>({ad:x[0],yas:+x[2],g:+x[3],mv:x[4]})).sort((a,b)=>b.g-a.g).slice(0,say[g].length);L.forEach(p=>ku.add(p.ad));
while(L.length<say[g].length){const as=L.length<bas[g];let ad;do ad=isim(lg);while(ku.has(ad));ku.add(ad);L.push({ad,yas:as?ri(21,33):rs()<.55?ri(17,22):ri(23,33),g:Math.round(t[3]+(as?rf(-2,2):-rf(6,12)))})}
L.sort((a,b)=>b.g-a.g);const uy=(p,m)=>p.mv?p.mv===m:g==='DF'?m==='STP':g!=='FV'||m!=='SNT';
for(const D of[L.splice(0,bas[g]),L]){const y=say[g].splice(0,D.length);for(const tam of[1,0])for(let n=0;n<y.length;n++){const z=D.findIndex(p=>!tam||uy(p,MV[y[n]]));if(z>=0){A[y[n]]=D.splice(z,1)[0];y.splice(n--,1)}}}}
const dolu=new Set();return A.map((a,k)=>{const p=yeniO(a.ad,MV[k],a.yas,a.g,lg);p.yz=yuzVer(a.ad,a.yas,lg,dolu);dolu.add(p.yz);return p})}

// ---- oyunun durumu: bütün kariyer bu tek nesnede. S.k[i] takım kadrosu
let S=null;
// kıta kupası ve alt lig kulüplerinin kadrosu ilk gerektiğinde kurulur
const KD=i=>{if(!S.k[i]){const e=rs;rs=rngS(S.th+i*131);S.k[i]=kadro0(i);rs=e;OYM=null}return S.k[i]},BEN=()=>S.k[S.me];
let OYM=null;
// numarasından oyuncuyu bul: {p, i} i=-1 kulüpsüz, -2 akademi, -3 kirada
function oy(id){id=+id;if(!OYM){OYM=new Map();S.k.forEach((L,i)=>L&&L.forEach(p=>OYM.set(p.id,{p,i})));S.bos.forEach(p=>OYM.set(p.id,{p,i:-1}));S.gnc.forEach(p=>OYM.set(p.id,{p,i:-2}));S.kirada.forEach(x=>OYM.set(x.p.id,{p:x.p,i:-3}))}return OYM.get(id)}
const degisti=()=>{OYM=null;GUC.clear()};

// ---- takım gücü: 4-3-3 düzeninde en iyi 11'in ortalaması
const GUC=new Map(),S433={KL:1,DF:4,OS:3,FV:3};
const oynar=p=>!p.sak&&!p.cez;
function on11(i,hep){const A=[];for(const g in S433){const L=KD(i).filter(p=>gr(p)===g&&(hep||oynar(p))).sort((a,b)=>b.g-a.g);A.push(...L.slice(0,S433[g]))}if(A.length<11){const v=new Set(A);A.push(...KD(i).filter(p=>!v.has(p)&&gr(p)!=='KL').sort((a,b)=>b.g-a.g).slice(0,11-A.length))}return A}
const gucH=i=>{if(!S.k[i])return TM[i][3];if(!GUC.has(i)){const A=on11(i);GUC.set(i,A.reduce((a,p)=>a+p.g,0)/Math.max(1,A.length))}return GUC.get(i)};
const gucT=i=>Math.round(i===S.me?S.x.slice(0,11).reduce((a,id)=>a+(oy(id)?.p.g||40),0)/11:gucH(i));

// ---- kayıt: az yer tutsun diye oyuncular dizi olarak yazılır
const ALN=['id','ad','m','yas','g','pot','soz','yz','gol','asi','mac','nt','sak'],ANAHTAR='futbol_menajeri_2';
const pk=p=>{const a=ALN.map(k=>k==='nt'?Math.round((p.nt||0)*10)/10:p[k]??0);let e=0;for(const k in p)if(!ALN.includes(k)&&p[k]!==undefined)(e||(e={}))[k]=p[k];if(e)a.push(e);return a},
pc=a=>{const p={};ALN.forEach((k,n)=>p[k]=a[n]);return Object.assign(p,a[ALN.length])};
const paketle=()=>JSON.stringify({...S,k:S.k.map(L=>L&&L.map(pk)),bos:S.bos.map(pk),gnc:S.gnc.map(pk),kirada:S.kirada.map(x=>({...x,p:pk(x.p)}))});
function kayitAc(m){S=JSON.parse(m);S.k=S.k.map(L=>L&&L.map(pc));S.bos=S.bos.map(pc);S.gnc=S.gnc.map(pc);S.kirada=S.kirada.map(x=>({...x,p:pc(x.p)}));takimYaz();degisti();LGC={};return S}
// kayıttaki güç, ad ve renkleri takım listesine yazar
function takimYaz(){TM0.forEach((t,i)=>{TM[i]=[...t];if(S.r[i]!=null)TM[i][3]=S.r[i];const a=S.ad[i];if(a){TM[i][0]=a[0];TM[i][6]=a[1]}})}
