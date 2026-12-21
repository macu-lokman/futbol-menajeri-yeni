// ===== yeni kariyer, sezon sonu, yeni sezon, kulüp değiştirme =====
const HOG=[{un:50,taraf:10,yon:0,y:0},{un:45,taraf:0,yon:4,y:1},{un:52,taraf:0,yon:10,y:0}];
function yeniKariyer(o){const e=rs;S={v:1,th:ri(1,1e9),nid:1,sz:1,hf:0,gun:0,k:TM.map(()=>null),bos:[],gnc:[],kirada:[],r:TM0.map(t=>t[3]),ad:{},lgt:{},fx:{},ho:{ad:o.ad,foto:o.foto||null,yas:o.yas||45,un:o.un||HOG[o.bg||0].un},x:[],dz:'4-3-3',kdm:'as',plan:0,tz:[...PLT[0]],grv:[null,null,null,null],ant:0,elm:60,efA:[],bsr:[],bsAl:[],bs:{gal:0,seri:0,yen:0,cs:0,fri:0},kar:{g:0,b:0,m:0},kupa:[],gec:[],hab:[],cark:{d:'',n:2},mil:null,ayn:0};
for(let i=0;i<TM0.length;i++)TM[i]=[...TM0[i]];LGC={};GUC.clear();OYM=null;S.lg=o.lg;S.me=LGB0[o.lg][o.k];for(const k of LSR){S.lgt[k]=[...LGB0[k]];S.lgt[k].forEach(KD)}
for(let n=0;n<26;n++)S.bos.push(bosUret());S.bos[0].g=Math.min(80,TM[S.me][3]+1);S.bos[0].yas=33;S.bos[0].pot=S.bos[0].g;
kulupGir(S.me);const b=HOG[o.bg||0];S.taraf+=b.taraf;S.yon+=b.yon;const SR={};for(const k of LSR)SR[k]=[...S.lgt[k]].sort((a,b)=>TM[b][3]-TM[a][3]);sezonKur(SR,{});if(b.y&&S.hed.y!=='ligde kal'&&o.bg===1){const p=S.hed.p+1;S.hed={p,y:p<=5?'ilk '+p:p+'. sıra'}}
hbr('kul','Hoş geldin hocam',TM[S.me][0]+' artık sana emanet','data-go="f20"');hbr('tra','Transfer dönemi açık','5 hafta sürecek','data-go="f5"');return S}
const bosUret=()=>{const g=sec1(['KL','DF','DF','OS','OS','FV','FV']),yas=ri(20,34),lg=sec1(LSR),p=yeniO(isim(lg),sec1(MVG[g]),yas,ri(58,77),lg,{soz:0});p.yz=yuzVer(p.ad,yas,lg);return p};
// kulübe girince: para, ekip, tesis, kadro bilgileri
function kulupGir(i){S.me=i;S.lg=ligi(i);const r=TM[i][3];S.kat=1.12**(r-74);S.rep0=r;S.para=Math.round(11800*1.13**(r-74)/100)*100;S.blt0=S.blt=Math.round(kel(18*1.04**(r-74),10,32));S.tvF=1;const l=r>=85?3:r>=78?2:1;S.tes=[l,l,l];S.tes0=[l,l,l];S.isl=[r>=76?1:0,0,r>=80?1:0,0,0,0,0,0];S.ins=[];S.yon=62;S.yonE=[];S.taraf=58;S.basin=50;S.uyari=0;S.kal0=S.sz;S.tek=[];S.gel=[];S.onl=[];S.kirada=[];S.pgr=[S.para];S.grv=[null,null,null,null];
KD(i).forEach(p=>benYap(p));S.mb=maasT();S.ekip=[0,1,2,3,4].map(n=>n===3?null:{y:kel(l-(n%2),1,3),ad:''});S.ekip.forEach((e,n)=>{if(e)e.ad=ekAd(n,e.y)});S.gnc=[];akSec(4);GUC.clear();S.kdm='as';S.x=dizi('as')}
// her sezonun başında: fikstür, kupalar, hedef
function sezonKur(SR,KS){S.hf=0;S.gun=0;S.son=null;S.sonuc=null;S.mac=null;S.toren=null;S.kura=null;S.hes={};S.p0=S.para;S.sponS=S.spon&&S.spon.s>0?1:0;if(!S.sponS)S.spon=sponT()[0];S.yonK={};S.sabir=0;S.enf=null;S.dsN=0;S.efD=0;S.hsn=null;S.hbil=0;S.kup=null;S.bs.cs=0;S.bs.fri=0;S.kar={g:0,b:0,m:0};S.mb=maasT();
for(const k of LSR)S.fx[k]=fikstur(S.lgt[k]);LGC={};ukKur();kitaKur(SR,KS);const T=[...S.lgt[S.lg]].sort((a,b)=>TM[b][3]-TM[a][3]);S.hed=hedef(T.indexOf(S.me),T.length);const c=kitaBen();if(c){const o=KOD[LIG[S.lg].bl][c.no][0];kasa(o,'odul');hbr('kup',kAd(c)+' biletin hazır',bn(o)+' katılım ödülü geldi','data-tab="f4,kup"')}}

// ---- sezon bitti: sıralama, ödüller, elmas, teklifler. Oyuncu istediği kadar bekleyebilir
function sezonBitir(){for(const k of LSR)for(let w=0;w<haf(k);w++)if(S.fx[k][w].some(m=>!m[2]))ligHafta(w);for(let w=S.hf;w<=31;w++){const n=UHF.indexOf(w);if(n>=0)ukTur(n);kitaHafta(w)}LGC={};
const V=lgv(S.lg),p=V.S.indexOf(S.me)+1,t=V.T[S.me],N=V.S.length,L=LIG[S.lg],samp=p===1,ka=S.kupa.filter(x=>x.sz===S.sz&&x.c===S.me),fark=p-S.hed.p,dus=p>N-L.d;
const od=yv((N+1-p)*tvG()*.8);kasa(od,'odul');let el=Math.floor(S.kar.g/2);const E=[['Galibiyetlerin',el]];if(samp){E.push(['Lig şampiyonluğu',30]);S.kupa.push({ad:L.ad+' şampiyonluğu',sz:S.sz,t:'lig',c:S.me});kasa(yv(tvG()*6),'odul');bsT(18)}
ka.forEach(x=>E.push([x.ad,x.t==='uk'?10:40]));el=E.reduce((a,x)=>a+x[1],0);S.elm+=el;
if(samp&&ka.some(x=>x.t==='uk'))bsT(19);if(fark<=-3)bsT(13);
// ün: beklenenden iyi bitirmek ve kupalar
const g0=S.ho.un,d=(samp?9:0)+kel(-fark*1.1,-6,6)+ka.length*2;S.ho.un=kel(S.ho.un+(d>0?Math.min(9,d*kel((100-S.ho.un)/45,.2,1)):d),5,100);if(S.ho.un>=90)bsT(26);
const tut=fark<=0;if(S.spon.tip===2&&--S.spon.s<=0){if(tut)kasa(S.spon.u,'sponsor')}else if(S.spon.tip!==2)S.spon.s=0;
yonD(tut?'Hedef tuttu':'Hedef tutmadı',tut?kel(8-fark*2,8,16):kel(-fark*3,-20,-3));let kov=0;if(dus)kov=1;else if(fark>=8)kov=2;else if(fark>=3){if(S.uyari)kov=3;S.uyari=1}else S.uyari=0;
const en=[...BEN()].filter(p=>p.mac>=8).sort((a,b)=>b.nt/b.mac-a.nt/a.mac)[0]||BEN()[0],hl={};for(const k in S.hes)hl[k]=S.hes[k];
// fon: kasada çok para birikirse kulüp bir kısmını geleceğe ayırır
const tavan=S.mb*78;let fon=0;if(S.para>tavan){fon=Math.round((S.para-tavan)*.35);kasa(-fon,'fon')}
S.gec.push({sz:S.sz,c:S.me,p,pu:t.p,g:t.g,ka:ka.map(x=>x.ad).concat(samp?[L.ad]:[])});S.son={p,g:t.g,b:t.b,m:t.m,pu:t.p,a:t.a,y:t.y,hed:S.hed.y,tut,fark,samp,ka:ka.map(x=>x.ad),od,el,E,kov,dus,en:{id:en.id,ad:en.ad,yz:en.yz,m:en.m,g:en.gol,a:en.asi,n:en.nt/Math.max(1,en.mac)},enf:S.enf,hes:hl,para:S.para,p0:S.p0,un:[g0,S.ho.un],fon,hdy:null,hdS:kar([0,1,2]),yk:null};
S.isT=isTeklif(kov);if(S.sz-S.kal0>=4)bsT(21);if(S.sz>=10)bsT(22);S.kirada.forEach(x=>{delete x.p.lis});
akMez();const yeni=akSec(2+(S.tes[2]>=3)+(S.tes[2]>=5)+(ekY(4)>=4));S.son.akY=yeni.length;S.son.mil=milAc();hbr('kup',S.sz+'. sezon bitti',p+'. oldun, '+t.p+' puan','data-go="f27"')}
const akMez=()=>{const c=S.gnc.filter(p=>p.yas>=19);S.gnc=S.gnc.filter(p=>p.yas<19);c.forEach(p=>S.bos.push(p));while(S.gnc.length>7)S.bos.push(S.gnc.shift());OYM=null};
// iş teklifleri: ünün yettiği kulüpler
function isTeklif(kov){const r=TM[S.me][3],u=58+S.ho.un*.31,ALT1=kov?Math.min(r,u):u,L=LSR.flatMap(k=>{const V=lgv(k).S;return V.slice(0,V.length-LIG[k].d)}).filter(i=>i!==S.me&&TM[i][3]<=ALT1+1&&TM[i][3]>=ALT1-(kov?9:6));const A=kar(L).sort((a,b)=>(lgi(b)===S.lg)-(lgi(a)===S.lg)),o=kar(A.slice(0,6)).slice(0,1).concat(kar(A.slice(6)).slice(0,kov?2:1));if(!kov&&S.son&&S.son.fark>3)return[];return(o.length?o:kar(LSR.flatMap(k=>lgv(k).S.slice(0,-LIG[k].d)).filter(i=>i!==S.me).sort((a,b)=>TM[a][3]-TM[b][3]).slice(0,10)).slice(0,3)).sort((a,b)=>TM[b][3]-TM[a][3])}
// sezon gecesi: yönetim konuşması ve hediye zarfı
function sonYon(i){if(S.son.yk!=null)return'Yönetimle konuştun';S.son.yk=i;if(i===0){kasa(yv(2000*S.kat),'yonetim');return'Yeni sezon hedefin kabul edildi, '+bn(yv(2000*S.kat))+' kasana girdi'}if(i===1)return'Yönetim daha rahat bir hedefe razı oldu';kasa(yv(3500*S.kat),'yonetim');return bn(yv(3500*S.kat))+' kasana girdi, hedefin bir basamak zorlaşacak'}
function zarf(i){if(S.son.hdy!=null)return;S.son.hdy=i;const h=S.son.hdS[i];if(h===0)kasa(2000,'yonetim');else if(h===1)S.elm+=30;else{const g=yeniO(isim(S.lg),sec1(['STP','MO','OOS','SNT','SLK']),17,kel(TM[S.me][3]-14,52,68),S.lg,{soz:0,xp:0});g.pot=kel(TM[S.me][3]+ri(4,9),80,90);g.yz=yuzVer(g.ad,17,S.lg,new Set(S.gnc.map(x=>x.yz)));S.gnc.push(g);OYM=null;S.son.hdO=g.ad}return h}

// ---- yeni sezona geç. yeni: gidilecek kulüp (yoksa kalınır)
function yeniSezon(yeni){const SR={},KS={},o=S.son;for(const k of LSR){SR[k]=lgv(k).S;KS[k]=k===S.lg?S.uk.w:agir(SR[k].slice(0,8),i=>(TM[i][3]/70)**10)}if(yeni!=null){BEN().forEach(p=>{if(!p.kira)digYap(p)});}
// kiralıklar döner
for(const p of[...BEN()])if(p.kira){const i=p.kira.i;BEN().splice(BEN().indexOf(p),1);delete p.kira;digYap(p);KD(i).push(p)}for(const x of S.kirada){if(yeni==null){x.p.kon=95;BEN().push(x.p)}else{digYap(x.p);BEN().push(x.p)}}S.kirada=[];OYM=null;
// yaş, gelişim, emeklilik, biten sözleşmeler
const ben=S.me,gid=[];S.k.forEach((L,i)=>{if(!L)return;const my=i===ben;S.k[i]=L.filter(p=>{buyu(p,my&&yeni==null);const ayr=p.yas>=38||p.yas>=34&&rs()<.3&&!p.efs||p.yas>=36&&p.efs&&rs()<.4;if(my&&yeni==null){if(ayr){gid.push([p.ad,'futbolu bıraktı']);return false}if(p.soz<=0){gid.push([p.ad,'sözleşmesi bitti']);digYap(p);p.soz=0;if(p.yas<37)S.bos.push(p);return false}p.soz--;return true}
if(ayr)return false;if(p.soz<=0){if(rs()<.8)p.soz=ri(1,4);else{p.soz=0;S.bos.push(p);return false}}p.soz--;return true})});
for(const p of S.gnc)p.yas++;for(const p of S.bos)buyu(p);S.bos=S.bos.filter(p=>p.yas<36&&(p.g>=58||rs()<.5)).sort((a,b)=>b.g-a.g).slice(0,60);while(S.bos.length<24)S.bos.push(bosUret());OYM=null;
// ön anlaşmayla gelenler
if(yeni==null)for(const x of S.onl){const q=oy(x.id);if(!q)continue;if(q.i>=0)KD(q.i).splice(KD(q.i).indexOf(q.p),1);else S.bos=S.bos.filter(p=>p!==q.p);katil(q.p,x.ma,3);OYM=null;hbr('tak',x.ad+' aramıza katıldı','Ön anlaşmayla bedava geldi','data-go="f2"')}S.onl=[];
gucGuncelle(SR);
// küme düşme ve çıkma
for(const k of LSR){const d=LIG[k].d,D=SR[k].slice(-d),Y=kar(ALTB[k].concat(LGB0[k]).filter(i=>!S.lgt[k].includes(i))).sort((a,b)=>TM[b][3]+rf(0,3)-TM[a][3]-rf(0,3)).slice(0,d);S.lgt[k]=S.lgt[k].filter(i=>!D.includes(i)).concat(Y);D.forEach(i=>{S.r[i]=TM[i][3]=Math.max(TM0[i][3]-5,TM[i][3]-1)});Y.forEach(i=>KD(i))}
S.sz++;S.ho.yas++;LGC={};for(const k of LSR)S.lgt[k].forEach(i=>{if(i!==(yeni??ben))kadroTam(i)});degisti();
if(yeni!=null){S.hed=null;kulupGir(yeni);S.spon=null}else{const K=BEN();for(const p of K){if(p.mac)(p.gs??=[]).unshift([S.sz-1,p.mac,p.gol+(p.kgol||0),Math.round(p.nt/p.mac*10)/10]),p.gs.length=Math.min(3,p.gs.length);p.gol=p.asi=p.mac=p.nt=0;delete p.kgol;p.sak=p.cez=0;p.sr=0;p.otr=0;p.kon=ri(90,98);p.mor=kel(p.mor*.6+30,20,100);delete p.lis}benTam();const r=TM[ben][3];S.rep0=r;S.kat=1.12**(r-74);S.blt0=Math.round(kel(18*1.04**(r-74),10,32));const N=SR[S.lg].length;S.tvF=1.2-(o.p-1)*.4/(N-1);S.kdm='as';S.x=dizi('as')}
S.k.forEach((L,i)=>{if(L&&i!==S.me)for(const p of L)p.gol=p.asi=p.mac=p.nt=p.sak=0});S.tek=[];S.gel=[];if(S.spon&&S.spon.s<=0)S.spon=null;
sezonKur(SR,KS);if(yeni==null){const p=yonP(8);kasa(p,'yonetim');hbr('eur','Yönetimin transfer parası',bn(p)+' kasana girdi','data-go="f19"');S.p0=S.para;if(o.yk===1||o.yk===2){const z=S.hed.y==='ligde kal';if(!z){const q=Math.max(1,S.hed.p+(o.yk===1?1:-1));S.hed={p:q,y:q===1?'şampiyonluk':q<=5?'ilk '+q:q+'. sıra'}}}}
gid.forEach(x=>hbr('tak',x[0]+' ayrıldı',x[1],'data-go="f2"'));S.gid=gid;hbr('kul',S.sz+'. sezon başladı','Hedefin: '+S.hed.y,'data-go="f20"')}
// yaş alma: gençler yaklaşır, yaşlılar düşer
function buyu(p,my){p.yas++;const g=p.pot-p.g;let d=p.yas<=24?Math.max(0,g)*(my?rf(.04,.12):rf(.16,.38)):p.yas<=29?(g>0?g*(my?.06:.2):ri(-1,1)*.6):p.yas<=31?-rf(0,1.6):p.yas<=33?-rf(.5,2.8):-rf(1,4.2);if(p.efs)d=p.yas<=31?0:d*.7;p.g=kel(Math.round(p.g+d),40,99);p.pot=p.yas>=28?p.g:Math.max(p.pot,p.g)}
// kulüplerin ünü: beklenenden iyi bitiren yükselir, zamanla kendi yerine döner
function gucGuncelle(SR){for(const k of LSR){const R=SR[k],B=[...R].sort((a,b)=>TM[b][3]-TM[a][3]);R.forEach((i,n)=>{const d=kel((B.indexOf(i)-n)/R.length*4,-1.6,1.6),t0=TM0[i][3];let v=TM[i][3]+d+(t0-TM[i][3])*(i===S.me?.04:.16);if(i===S.me)v+=kel((gucH(i)-TM[i][3])*.12,-1,1)+(S.son.samp?.6:0)+S.son.ka.length*.3;S.r[i]=TM[i][3]=Math.round(kel(v,60,94)*10)/10})}for(const b in EXB)EXB[b].forEach(i=>{S.r[i]=TM[i][3]=Math.round(kel(TM[i][3]+rf(-1,1)+(TM0[i][3]-TM[i][3])*.2,60,90)*10)/10})}
// rakip kadroları tamamlar: eksik mevkiler dolar, gücü kulübün ününe yaklaşır
function kadroTam(i){const K=KD(i),lg=lgi(i),r=TM[i][3],D=new Set(K.map(x=>x.yz)),yn=(g,as)=>{const yas=as?ri(20,27):rs()<.6?ri(17,20):ri(21,30),p=yeniO(isim(lg),sec1(MVG[g]),yas,as?r+rf(-.5,2.5):r-rf(6,12),lg,{soz:ri(1,4)});p.yz=yuzVer(p.ad,yas,lg,D);D.add(p.yz);K.push(p);return p};
for(const g in IHT){const L=()=>K.filter(p=>gr(p)===g).sort((a,b)=>b.g-a.g);while(L().length<IHT[g])yn(g,L().length<S433[g]);for(let q=L();q.length>IHT[g]+1;q=L()){const z=q[q.length-1];K.splice(K.indexOf(z),1);if(z.g>=66&&z.yas<33)S.bos.push(z)}}
GUC.delete(i);for(let n=0;n<7&&gucH(i)<r-.7;n++){const A=on11(i,1).sort((a,b)=>(a.g-r)-(b.g-r)),z=A[0];K.splice(K.indexOf(z),1);const p=yn(gr(z),1);p.g=Math.round(kel(r+rf(.5,3.5),50,95));p.pot=potV(p.g,p.yas);GUC.delete(i)}
for(let n=0;n<7&&gucH(i)>r+1.4;n++){const z=on11(i,1).sort((a,b)=>b.g-a.g)[n<2?1:0];K.splice(K.indexOf(z),1);const A=S.lgt[sec1(LSR)],h=A.filter(j=>j!==S.me&&j!==i&&Math.abs(TM[j][3]-z.g)<4)[0];if(h!=null&&S.k[h])S.k[h].push(z);else if(z.yas<33)S.bos.push(z);yn(gr(z),1);GUC.delete(i)}}
// kendi kadromuz maça çıkamayacak kadar azaldıysa altyapıdan tamamla
function benTam(){const K=BEN();for(const g in IHT){const en=g==='KL'?2:g==='DF'?5:g==='OS'?5:4;while(K.filter(p=>gr(p)===g).length<en){const p=yeniO(isim(S.lg),sec1(MVG[g]),ri(18,20),TM[S.me][3]-ri(11,16),S.lg,{soz:2});p.yz=yuzVer(p.ad,p.yas,S.lg,new Set(K.map(x=>x.yz)));benYap(p,poz(maasG(p.g)*.8));K.push(p);hbr('tak',p.ad+' altyapıdan çıktı','Kadron azaldığı için A takıma alındı','data-go="f2"')}}degisti()}
