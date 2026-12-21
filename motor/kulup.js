// ===== kulüp: para, sponsor, ekip, tesis, işletme, yönetim, akademi, oyuncu yönetimi =====
const bn=v=>{const a=Math.abs(v);return a>=1000?(a/1000).toFixed(1).replace('.',',')+' mn €':Math.round(a)+' bin €'};
const hbr=(i,b,k,at='')=>{S.hab.unshift({i,b,k,at,n:1});if(S.hab.length>40)S.hab.length=40};
// para hareketi: t türü sezon özetinde toplanır
const kasa=(v,t)=>{S.para=Math.round(S.para+v);S.hes[t]=(S.hes[t]||0)+v;if(S.para>=100000)bsT(23)};
const KARR=['Profesyonel','Hırslı','Sadık','Temperamentli','Lider','Sakin'],KRY={Profesyonel:'Profesyonel, disiplinli çalışır',Hırslı:'Hırslı, hep oynamak ister',Sadık:'Sadık, kulübü kolay bırakmaz',Temperamentli:'Çabuk parlar, kart görebilir',Lider:'Lider, gençlere örnek olur',Sakin:'Sakin, takım oyuncusu'};
// başka yerden gelen oyuncuya bizim takımda gereken bilgileri ekler
const benYap=(p,ma)=>Object.assign(p,{kon:ri(88,97),mor:ri(66,80),ma:ma||maasG(p.g),xp:0,otr:0,kr:p.kr||KARR[hashS(p.ad+p.id)%6]});
const digYap=p=>{for(const k of['kon','mor','ma','xp','otr','ozl','oz','knh','lis','kr_','sr','cez','ak','dg','gs','sn','ad0'])delete p[k];return p};
const gelis=p=>p.yas>=31||p.pot<=p.g?kel(34-(p.yas-28)*4,8,40):kel(Math.round(35+(p.pot-p.g)*3.4+(24-p.yas)*3),30,96);

// ---- yetkili gelirler. KAT: kulübün büyüklük katsayısı, sezon başında belirlenir
const TVL=()=>LIG[S.lg].tv,maasT=()=>Math.round(BEN().reduce((a,p)=>a+(p.kira?p.ma*p.kira.pay:p.ma),0));
const STT=['Stadyum','Antrenman sahası','Akademi'],TSM=[6600,3000,2500],TSH=[3,2,2];
const kap=l=>Math.round(25*1.07**(S.rep0-78)*(1+.12*(l-S.tes0[0]))*(S.tes0[0]>1?1.1:1)*2)/2*1000;
const doluluk=(b=S.blt)=>kel((1.3-b*.46/S.blt0)*(.86+S.taraf/100*.2),.25,1);
const biletG=(b=S.blt,tur='lig')=>yv(488*1.1**(S.rep0-74)*(b*doluluk(b))/(S.blt0*.84)*(1+.12*(S.tes[0]-S.tes0[0]))*(tur==='uk'?.75:tur==='kk'?1.15:1));
const tvG=()=>yv(203*S.kat*TVL()*S.tvF),sponB=()=>149*S.kat*TVL()**.5,sponG=()=>yv(S.spon.b);
const SPA=[['Yıldız Bank','Ege Gıda','Atlas İnşaat'],['Mavi Hat Telekom','Doruk Enerji','Kuzey Kargo'],['Anka Sigorta','Çınar Mobilya','Delta Otomotiv'],['Güneş Holding','Liman Lojistik','Nehir Su']];
const sponT=()=>{const b=sponB(),A=SPA[(S.sz+S.me)%4];return[{ad:A[0],tip:0,b:poz(b),s:1},{ad:A[1],tip:1,b:poz(b*.62),g:poz(b*.85),s:1},{ad:A[2],tip:2,b:poz(b*.92),u:poz(b*12),s:3}]};
const sponSec=i=>{S.spon=sponT()[i];S.sponS=1;hbr('kag','Sponsorun '+S.spon.ad,'Haftada '+bn(S.spon.b),'data-go="f19"')};
// ---- ekip: 1-5 yıldız. Maaş, sezon başındaki oyuncu maaş toplamının yüzdesi
const EKA=['Yardımcı hoca','Kaleci hocası','Sağlık ekibi','Baş gözlemci','Altyapı hocası'],EKY=[2,3.5,6.5,11,17],EKU=[0,0,48,62,75],EKN=['Nihat Serez','Goran Belić','Ali Tezcan','Luis Amar','Viktor Hallen','Kemal Aydınay','Petar Lukanov','Derya Tanser','Faruk Elmalı','Selim Orakçı'];
const ekM=y=>poz(S.mb*EKY[y-1]/100),ekT=()=>S.ekip.reduce((a,e)=>a+(e?ekM(e.y):0),0),ekY=i=>S.ekip[i]?.y||0,ekAd=(i,y)=>EKN[(y+i*3+S.me+S.sz)%10];
const ekAl=(i,y)=>{S.ekip[i]=y?{y,ad:ekAd(i,y)}:null;if(S.ekip.every(Boolean))bsT(7)};
// ---- tesisler ve işletmeler: yapımı haftalar sürer
const bakim=()=>yv(26*S.kat*(1+.15*(S.tes[0]+S.tes[1]+S.tes[2]-S.tes0.reduce((a,b)=>a+b)))),tesF=i=>Math.round(TSM[i]*S.kat*1.6**(S.tes[i]-S.tes0[i])/100)*100,insV=(t,i)=>S.ins.find(x=>x.t===t&&x.i===i);
const tesKur=i=>{const f=tesF(i);if(S.tes[i]>4||insV('t',i)||S.para<f)return 0;kasa(-f,'yatirim');S.ins.push({t:'t',i,k:TSH[i]+(S.tes[i]-S.tes0[i])});return 1};
// [ad, haftalık gelir, maliyet mn €, açıklama]
const PJ=[['Taraftar Mağazası',22,1.2,'Forma ve ürün satar. Taraftar mutluysa artar.'],['Kulüp Müzesi',13,.65,'Kulübün ünü arttıkça büyür.'],['Restoran ve Kafe',32,2.1,'Dolu stat, dolu kasa.'],['Kulüp TV',45,3.3,'Kıta kupasında oynarsan artar.'],['Yaz Futbol Okulu',7,.5,'Akademi büyüdükçe kazandırır.'],['E-Spor Takımı',10,1,'Riskli: bazı hafta zarar eder.'],['Kulüp Oteli',185,9.95,'Kıta maçlarında dolar.'],['AVM',503,28.95,'Uzun vadede en çok kazandıran.']],PW=[2,3,5,8,12];
const islK=i=>[.8+S.taraf/250,1,.75+doluluk()*.3,kitaBen()?1.15:.95,.85+S.tes[2]*.06,1,kitaBen()?1.15:.95,1][i];
const islG=(i,l=S.isl[i])=>l?poz(PJ[i][1]*S.kat*(1+(l-1)*1.1)*islK(i)):0,islT=()=>PJ.reduce((a,_,i)=>a+islG(i),0),islF=(i,l)=>Math.max(10,Math.round(PJ[i][2]*1000*S.kat*1.55**(l-1)/10)*10),islH=(i,l)=>Math.round(PW[l-1]*(PJ[i][2]>9?1.5:1));
const islKur=i=>{const l=S.isl[i]+1,f=islF(i,l);if(l>5||insV('i',i)||S.para<f)return 0;kasa(-f,'yatirim');S.ins.push({t:'i',i,k:islH(i,l)});return 1};
// bu haftanın beklenen gelir ve gideri (maç evindeyse bilet dahil)
const gelir=()=>[['TV',tvG()],['Bilet',biletG()],['Sponsor',sponG()],['İşletmeler',islT()],['Maaşlar',-maasT()],['Ekip',-ekT()],['Tesis bakımı',-bakim()]].filter(x=>x[1]);
const evMi=()=>{const a=S.fx[S.lg][S.hf]?.find(m=>m[0]===S.me),d=S.gun?macBul(S.hf,1):null;return !!a||!!(d&&d.h===S.me&&!d.ntr)};
// ---- yönetim güveni ve taraftar
const yonD=(y,d)=>{d=Math.round(d);if(!d)return;S.yon=kel(S.yon+d,0,100);S.yonE.unshift([y,d]);S.yonE.length=Math.min(S.yonE.length,4)};
const yonP=k=>yv(tvG()*k*(S.yon/100+.68)); // yönetimin transfer parası
const guvY=v=>v>=80?['Çok memnun','ok']:v>=60?['Memnun','ok']:v>=40?['Kararsız','warn']:v>=20?['Memnun değil','bad']:['Çok kızgın','bad'],tarY=v=>v>=80?'Sana hayran':v>=60?'Seni seviyor':v>=40?'Bekliyor':'Kızgın',basY=v=>v>=65?'Seni övüyor':v>=45?'Kararsız':'Eleştiriyor',unY=v=>v>=85?'Efsane':v>=70?'Çok ünlü':v>=55?'Ünlü':v>=40?'Tanınıyor':'Yeni';
// yönetimle konuşma: sezonda her istek bir kez
function yonK(i){if(S.yonK?.[i])return'Bunu bu sezon zaten konuştun';(S.yonK??={})[i]=1;
if(i===0){if(S.yon<45)return'Yönetim şimdi para vermek istemiyor';const p=yv(1500*S.kat);kasa(p,'yonetim');yonD('Ek para istedin',-6);return bn(p)+' kasana girdi, güven 6 düştü'}
if(i===1){S.sabir=3;return'Yönetim 3 maç boyunca kötü sonuca sabredecek'}
if(i===2){if(S.hf>9||S.hed.y==='ligde kal')return'Hedef bu saatten sonra değişmez';const p=S.hed.p+1;S.hed={p,y:p<=5?'ilk '+p:p+'. sıra'};yonD('Hedefi düşürmek istedin',-5);return'Yeni hedefin: '+S.hed.y}
yonD('Teşekkür ettin',1);return'Yönetim memnun oldu, güven 1 arttı'}

// ---- kadro düzeni
const KDM={as:['As kadro','En güçlü 11'],rot:['Rotasyon','Yorgunlar dinlenir'],gen:['Gençler','Gençlere öncelik']};
const KDP={as:p=>p.g-Math.max(0,72-p.kon)*.1,rot:(p,as)=>p.g-(as.has(p.id)&&p.kon<86?18:0)+(p.kon-80)*.1,gen:(p,as)=>p.g+(p.yas<=23?40:0)};
function dizi(m,d=S.dz){const K=BEN().filter(oynar),as=m==='as'?null:new Set(dizi('as',d).slice(0,11)),f=KDP[m],kal=new Set(K),on=yerler(d).map(([g])=>{let en=null,ev=-1e9;for(const p of kal){const v=f(p,as)-(gr(p)===g?0:gr(p)==='KL'||g==='KL'?900:200);if(v>ev){ev=v;en=p}}if(en)kal.delete(en);return en?.id}).filter(x=>x!=null);
return[...on,...BEN().filter(p=>!on.includes(p.id)).sort((a,b)=>oynar(b)-oynar(a)||b.g-a.g).map(p=>p.id)]}
const kadroKur=m=>{S.elle=0;S.kdm=m;S.x=dizi(m)};
// sakat, cezalı ya da giden oyuncunun yerini doldurur; elle kurulan kadroyu bozmaz
function kadroDuzelt(){const K=new Map(BEN().map(p=>[p.id,p]));let X=S.x.filter(id=>K.has(id));const ek=[...K.keys()].filter(id=>!X.includes(id)),Y=yerler(S.dz),on=S.x.slice(0,11).map(id=>K.has(id)&&oynar(K.get(id))?id:null);while(on.length<11)on.push(null);
const bos=new Set([...X.slice(0),...ek].filter(id=>!on.includes(id))),deg=[];
on.forEach((id,k)=>{if(id!=null)return;const g=Y[k][0],c=[...bos].map(i=>K.get(i)).filter(oynar).sort((a,b)=>((gr(b)===g)-(gr(a)===g))*200+((gr(a)==='KL')-(gr(b)==='KL'))*(g==='KL'?-900:900)+b.g-a.g)[0];if(c){on[k]=c.id;bos.delete(c.id);deg.push(c)}});
S.x=[...on.filter(x=>x!=null),...[...bos].map(i=>K.get(i)).sort((a,b)=>b.g-a.g).map(p=>p.id)];for(let j=0;j<4;j++)if(S.grv[j]!=null&&!K.has(S.grv[j]))S.grv[j]=null;return deg}

// ---- oyuncuyla konuşma, sözleşme
const sozT=(p,e)=>{const mx=Math.min(p.yas>=33?1:p.yas>=30?2:5,5-p.soz);e=kel(e,1,Math.max(1,mx));const t=Math.max(p.ma,maasG(p.g)),ym=poz(t*(1.1+e*.02)*(p.yas>=32?.9:1));return{mx,e,ym,im:poz(ym*10)}};
function sozIm(p,e){const t=sozT(p,e);if(p.kira)return'Kiralık oyuncunun sözleşmesi kulübünde';if(t.mx<1)return'En uzun sözleşme 5 yıl';if(p.mor<35&&p.kr!=='Sadık')return'Mutsuz, şimdi imzalamak istemiyor';if(S.para<t.im)return'Paran yetmiyor';kasa(-t.im,'transfer');p.soz+=t.e;p.ma=t.ym;p.mor=kel(p.mor+8,0,100);return 0}
function konus(p,i){if(p.knh===S.sz*100+S.hf)return'Bu hafta onunla zaten konuştun';p.knh=S.sz*100+S.hf;const d=v=>p.mor=kel(p.mor+v,0,100),n=p.mac?p.nt/p.mac:0;
if(i===0){if(n>=6.8||p.mor<60){d(5);return'Övgün hoşuna gitti, morali arttı'}d(1);return'Teşekkür etti ama pek inanmadı'}
if(i===1){if(p.kr==='Temperamentli'||p.kr==='Sakin'&&rs()<.4){d(-7);return'Bu sözler onu kırdı, morali düştü'}p.xp+=p.yas<=26?.35:.1;d(-1);return'Haklısın dedi, daha çok çalışacak'}
if(i===2){p.oz={k:2,s:S.hf+4};d(8);return'Çok sevindi. 4 hafta içinde 2 maç oynat'}
d(p.mor<56?8:3);return p.mor<56?'İçini döktü, biraz rahatladı':'Dinlediğin için teşekkür etti'}

// ---- akademi
const AT=[['Cevher',85,89],['Yetenek',80,84],['İyi',74,79],['Orta',67,73],['Zayıf',58,66]];
const akO=(l=S.tes[2])=>{const s=l*1.7+ekY(4)*.6,w=[.5+s*.5,3+s*1.5,12+s*2.2,36,0];w[4]=Math.max(6,100-w[0]-w[1]-w[2]-w[3]);const t=w.reduce((a,b)=>a+b);return w.map(x=>x/t*100)};
function akSec(n){const A=[];for(let i=0;i<n;i++){const T=AT[agir([0,1,2,3,4],k=>akO()[k])],m=sec1(MVG[sec1(['KL','DF','DF','OS','OS','OS','FV','FV'])]),yas=ri(15,17),pot=ri(T[1],T[2]),p=yeniO(isim(S.lg),m,yas,kel(pot-ri(15,22)+(yas-15)*3,40,70),S.lg,{soz:0});p.pot=Math.max(pot,p.g+2);p.yz=yuzVer(p.ad,17,S.lg,new Set(S.gnc.map(x=>x.yz)));p.xp=0;S.gnc.push(p);A.push(p)}OYM=null;return A}
const potA=p=>{const w=[7,6,4,3,1,0][ekY(3)],j=w?hashS('pr'+p.id)%(w+1)-Math.floor(w/2):0,m=p.pot+j;return[kel(m-Math.ceil(w/2),p.g,95),kel(m+Math.ceil(w/2),p.g+1,95)]};
const potY=p=>{const m=(potA(p)[0]+potA(p)[1])/2;return m>=84?5:m>=79?4:m>=73?3:m>=66?2:1};
function akAl(p){if(BEN().length>=30)return'Kadron dolu, en fazla 30 oyuncu';S.gnc=S.gnc.filter(x=>x!==p);benYap(p,poz(maasG(p.g)*.7));p.soz=3;p.ak=1;p.yz=yuzVer(p.ad,p.yas,S.lg,new Set(BEN().map(x=>x.yz)));BEN().push(p);S.x.push(p.id);degisti();if(BEN().filter(x=>x.ak).length>=5)bsT(14);return 0}
// seviye atlama: xp 1'i geçince güç artar
const xpIs=p=>{let n=0;while(p.xp>=1&&p.g<p.pot){p.xp--;p.g++;n++}if(p.ak&&p.g>=75)bsT(17);return n};
