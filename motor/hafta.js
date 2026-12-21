// ===== maç sonu ve hafta sonu =====
// biten maçı (S.mac) işler; S.sonuc maç sonu ekranını besler
function macBitir(){const m=S.mac;if(!m||!m.bit)return;const b=m.sk[0],r=m.sk[1],d=b-r,pk=m.pen?Math.sign(m.pen[0]-m.pen[1]):0,s=Math.sign(d)||(m.el===1?pk:0),ev=m.ev,uz=m.uz?1:0;
sonucYaz(m,ev?[b,r]:[r,b],uz,m.pen?(ev?m.pen:[m.pen[1],m.pen[0]]):null);const lig=m.tur==='lig',say=S.bs;
// oyuncular: gol, not, kondisyon, moral
const not={},BO=new Set([...m.b.filter(x=>x!=null),...m.cik]),bas=id=>!m.gir[id];
for(const id of[...BO]){const z=oy(id),p=z?.p;if(!p||z.i!==S.me){BO.delete(id);continue}const o=mo(m,id),dk=(m.cik.includes(id)?70:m.son)-(m.gir[id]||0);let n=notHes(p,s,r,o.g,o.a,o.k);if(m.sar[id]===2)n-=1.3;if(m.gir[id])n=6.3+(n-6.3)*.6;n=Math.round(kel(n,3.5,10)*10)/10;not[id]=n;
p.mac++;p.nt+=n;p.gol+=lig?o.g:0;p.kgol=(p.kgol||0)+(lig?0:o.g);p.asi+=lig?o.a:0;(p.sn??=[]).push(n);if(p.sn.length>5)p.sn.shift();p.otr=0;p.hfo=1;if(p.oz)p.oz.k--;
p.kon=kel(p.kon-dk/90*(17+(m.tz[0]-1)*2+(m.tz[1]-1)*1.5+(p.yas>=31?2:0))*(p.ozl===2?.7:1)-(m.yor>3.2&&!m.gir[id]?2:0),25,100);p.mor=kel(p.mor+(s>0?4:s<0?-3:0)+(o.g?2:0),0,100);
if(m.sar[id]===2)p.cez=1;else if(m.sar[id]===1){p.sr=(p.sr||0)+1;if(p.sr%5===0){p.cez=1;hbr('kag',p.ad+' cezalı','5. sarı kart, bir maç yok','data-go="f2"')}}if(p.gol>=20)bsT(12)}
// cezası bu maçta biten oyuncular
for(const p of BEN())if(p.cez&&!BO.has(p.id))p.cez--;
for(const[id,h]of m.skt||[]){const p=oy(id)?.p;if(p)p.sak=h}
const RO=new Set([...m.r.filter(x=>x!=null),...m.cik]);for(const id of RO){const o=oy(id);if(!o||o.i!==m.rk)continue;const q=mo(m,id),p=o.p;if(lig){p.mac++;p.gol+=q.g;p.asi+=q.a;p.nt+=notHes(p,-s,b,q.g,q.a,q.k)}if(m.sar[id]===2)p.cez=1}
GUC.clear();
const L=Object.entries(not).sort((x,y)=>y[1]-x[1]),adam=L.length?+L[0][0]:null;
// takım gücüne göre beklenti: güven ve taraftar
const o3=olas(m.h,m.a).ms,bek=3*o3[ev?0:2]+o3[1],pu=s>0?3:s<0?0:1;let df=(pu-bek)*1.7;if(lig||m.el!==2){if(df<0&&S.sabir)S.sabir--,df=0;yonD((ev?'':'Deplasmanda ')+TM[m.rk][0]+(s>0?' galibiyeti':s<0?' yenilgisi':' beraberliği'),kel(df,-4,4))}
const t0=S.taraf;S.taraf=kel(S.taraf+(pu-bek)*2.2+(Math.abs(d)>2?s*2:0)+(S.blt>S.blt0*1.35?-.6:0),5,100);S.basin=kel(S.basin+(pu-bek)*1.2,5,100);
// bilet
let bil=0;if(m.ntr){bil=yv(biletG()*.6);kasa(bil,'bilet')}else if(ev){bil=biletG(S.blt,m.tur);kasa(bil,'bilet')}S.hbil=(S.hbil||0)+bil;
// kupa parası ve tur
let tur=null;if(m.tur==='kk'&&!m.t){const D=KOD[LIG[S.lg].bl][kitaBen().no];if(pu)kasa(D[pu===3?1:2],'odul')}
if(m.el===1||m.el===3){const x=m.tur==='uk'?S.uk.t[m.n].find(x=>x[0]===S.me||x[1]===S.me):kitaBen().e[m.t].find(x=>x.a===S.me||x.b===S.me),w=m.tur==='uk'?kazan(x):x.w,gec=w===S.me,fin=m.tur==='uk'?m.n===4:m.t==='final';tur={gec,fin};const ka=m.tur==='uk'?LIG[S.lg].kupa:kAd(kitaBen());
if(fin&&gec){const o=m.tur==='uk'?ukO(5):KOD[LIG[S.lg].bl][kitaBen().no][8];kasa(o,'odul');S.kupa.push({ad:ka,sz:S.sz,t:m.tur,c:S.me});S.ho.un=kel(S.ho.un+(m.tur==='uk'?2:5),0,100);S.taraf=kel(S.taraf+12,0,100);yonD(ka+' şampiyonluğu',15);tur.odul=o;tur.ad=ka;bsT(m.tur==='uk'?16:20);hbr('kup',ka+' bizim!','Kupa dolabına eklendi','data-go="f25"');S.toren={ad:ka,odul:o,elm:m.tur==='uk'?10:40,un:m.tur==='uk'?2:5}}
else if(gec){const o=m.tur==='uk'?ukO(m.n):KOD[LIG[S.lg].bl][kitaBen().no][3+KSR.indexOf(KSR[KSR.indexOf(m.t)+1])];if(o)kasa(o,'odul');yonD(ka+' turu geçildi',3);tur.odul=o;hbr('kup',ka+' turunu geçtik',o?bn(o)+' ödül geldi':'Sıradaki tur belli oluyor','data-tab="f4,kup"')}else{yonD(ka+' elenmesi',fin?1:-3);hbr('kup',ka+(fin?' finalinde kaybettik':' yolculuğu bitti'),TM[m.rk][0]+' turu geçti','data-tab="f4,kup"')}}
// başarım sayaçları
if(s>0){say.gal++;S.kar.g++;bsT(0);say.seri++;if(say.seri>=5)bsT(9);if(d>=5)bsT(2);if(gucT(m.rk)-gucT(S.me)>=6)bsT(8);if(lig&&derbi(S.me,m.rk))bsT(3)}else{say.seri=0;if(s<0)S.kar.m++;else S.kar.b++}
if(s>=0){say.yen++;if(say.yen>=10)bsT(10)}else say.yen=0;if(!r){say.cs++;if(say.cs>=10)bsT(11)}if(b>=6)bsT(6);if(m.fri)say.fri+=m.fri;if(say.fri>=3)bsT(5);
if(d>(S.enf?.d??0))S.enf={d,s:b+' - '+r,rk:m.rk,hf:S.hf};
kadroDuzelt();
S.sonuc={s,b,r,rk:m.rk,ev,pen:m.pen,uz,ad:m.ad,tur:m.tur,adam,not,bil,puan:lig?pu:null,yon:S.yon,t0,taraf:S.taraf,skt:(m.skt||[]).filter(x=>oy(x[0])?.i===S.me),elm:tur,ist:m.ist,gol:m.gec.filter(x=>x[2]===1||x[2]===2).slice(0,8)};S.mac=null;
cevaplar();if(lig)ligHafta(S.hf),kupSon();
if(!S.gun&&macBul(S.hf,1)){S.gun=1;ara()}else haftaSonu()}
const ukO=n=>yv([400,700,1400,2200,0,6000][n]*S.kat*TVL()**.5);
// aynı ülkenin köklü rakipleri
const DRB=[['Galatasarey','Fenerbahçi','Beşiktoş','Trabzonspar'],['Manchester Cıty','Manchester Uniteg','Liverpoal'],['Arsenol','Tottenhom','Chelsia'],['Liverpoal','Evertan'],['Real Madrit','Barcelono','Atlético Madrit'],['Real Batis','Sevillo'],['Athletic Bilboo','Real Sociedod'],['İntar','AC Milon'],['AS Rome','Lazia'],['Juventas','Torina'],['Juventas','İntar'],['Bayern Münih','Dortmund Borussio'],['Dortmund Borussio','Schalki 04'],['Hamburgar SV','St. Pauly'],['Paris SJ','Marseilla'],['Olympique Lyan','Saint-Étienni'],['Sportung','Benfico','Porta'],['Ajox','Feyenoart','PSW Eindhoven'],['Flamenga','Fluminensa','Vasco da Gamo','Botafoga'],['Corinthiens','Palmeiros','São Paula','Santis'],['Al-Hilol','Al-Nossr'],['Al-İttihod','Al-Ahlo']];
const derbi=(a,b)=>DRB.some(L=>L.includes(TM0[a][0])&&L.includes(TM0[b][0]));
// hafta içi maçından önce kısa toparlanma
const ara=()=>BEN().forEach(p=>p.kon=kel(p.kon+3+(100-p.kon)*.12+S.tes[1]*.6,0,100));

function haftaSonu(){const w=S.hf,K=BEN();
// bu haftanın öteki kupa maçları
const n=UHF.indexOf(w);if(n>=0)ukTur(n);const kc=kitaBen(),kr0=kc&&Object.keys(kc.e).length;kitaHafta(w);
if(kc&&Object.keys(kc.e).length>kr0){const t=KSR.filter(t=>kc.e[t]).pop(),ben=kc.e[t].some(x=>x.a===S.me||x.b===S.me);if(ben){S.kura={t};hbr('kup',kAd(kc)+' kurası hazır',KAD[t]+' rakibin belli oluyor','data-go="f12"');const D=KOD[LIG[S.lg].bl][kc.no];if(w===KHF.lig[kc.h.length-1]){const o=D[3+KSR.indexOf(t)];if(o)kasa(o,'odul')}}else if(w===KHF.lig[kc.h.length-1]){hbr('kup',kAd(kc)+' bitti','Grubu geçemedik','data-tab="f4,kup"');yonD(kAd(kc)+' grubu',-3)}}
// para
const G=[['TV',tvG(),'tv'],['Bilet',S.hbil||0,'bilet'],['Sponsor',sponG()+(S.spon.g&&S.sonuc?.s>0?S.spon.g:0),'sponsor'],['İşletmeler',Math.round(PJ.reduce((a,_,i)=>a+(i===5&&S.isl[5]?islG(5)*rf(-.6,2.2):islG(i)),0)),'isletme'],['Maaşlar',-maasT(),'maas'],['Ekip',-ekT(),'ekip'],['Tesis bakımı',-bakim(),'tesis']];
G.forEach(([a,v,t])=>{if(v&&t!=='bilet')kasa(v,t)});S.hsn=G.filter(x=>x[1]).map(x=>[x[0],x[1]]);S.hbil=0;S.pgr.push(S.para);if(S.pgr.length>12)S.pgr.shift();
if(S.para<0){yonD('Kasa ekside',-2);if(!S.eks){S.eks=1;hbr('eur','Kasan ekside','Oyuncu sat ya da gideri azalt','data-go="f19"')}}else S.eks=0;
// yapımlar
for(const x of[...S.ins])if(--x.k<=0){S.ins.splice(S.ins.indexOf(x),1);if(x.t==='t'){S.tes[x.i]++;hbr('yap',STT[x.i]+' büyüdü','Yeni seviye: '+S.tes[x.i]+' yıldız','data-go="f23"')}else{S.isl[x.i]++;hbr('yap',PJ[x.i][0]+' açıldı','Haftada +'+bn(islG(x.i)),'data-go="f10"')}}
// antrenman, toparlanma, moral
const tes=S.tes[1],YG=[[1,1],[1.5,.6],[.7,.7],[.3,.3]][S.ant],DK=[0,0,-3,6][S.ant],ort=TM[S.me][3];
for(const p of K){const gap=Math.max(0,p.pot-p.g),of=p.yas<=20?1.1:p.yas<=23?.85:p.yas<=26?.45:p.yas<=29?.15:0;
if(p.sak){p.sak--;if(!p.sak)hbr('tak',p.ad+' iyileşti','Yeniden oynayabilir','data-go="f2"')}else if(gap&&p.ozl!==4)p.xp+=gap*.0026*of*(p.yas<=23?YG[0]:YG[1])*(1+.1*(tes-3))*(p.hfo?(p.yas<=23?1.7:1.25):1)*(.75+p.mor/200)*(1+ekY(0)*.06+(p.m==='KL'?ekY(1)*.2:0))*(p.ozl&&p.ozl<4?1.12:1);
const x=xpIs(p);if(x)hbr('tak',p.ad+' gelişti','Yeni gücü '+p.g,'data-go="f2"');
p.kon=kel(p.kon+(p.hfo?8:14)+(100-p.kon)*.3+tes*.8+DK+(p.ozl===4?9:0)+(p.yas>=32?-2:0),20,100);if(p.ozl===4)delete p.ozl;
if(!p.hfo)p.otr++;const ist=p.kr==='Hırslı'?2:p.kr==='Sakin'||p.kr==='Profesyonel'?5:3;
if(p.otr>=ist&&p.g>=ort-3&&!p.sak)p.mor=kel(p.mor-(p.kr==='Hırslı'?3.5:2.2),5,100);else p.mor+=(68-p.mor)*.05;if(S.ant===2)p.mor=kel(p.mor+.7,0,100);
if(p.oz){if(p.oz.k<=0){p.mor=kel(p.mor+5,0,100);delete p.oz;hbr('tak',p.ad+' sözünü unutmadı','Oynadığı için mutlu','data-go="f2"')}else if(w+1>p.oz.s){p.mor=kel(p.mor-16,0,100);delete p.oz;hbr('tak',p.ad+' sana kırgın','Verdiğin oynama sözü tutulmadı','data-go="f2"')}}
if(p.mor<25&&!p.kira&&p.lis===undefined&&rs()<.2){p.lis=1;hbr('tak',p.ad+' ayrılmak istiyor','Çok mutsuz, satış listesine girdi','data-go="f2"')}
delete p.hfo}
// akademi ve kiradakiler
const ak=p=>{const g=p.pot-p.g;if(g>0)p.xp=(p.xp||0)+(.05+S.tes[2]*.013)*Math.max(.3,g/18)*(p.yas<=17?1.2:1)*(1+ekY(4)*.1);const x=xpIs(p);return x};
for(const p of S.gnc)if(ak(p)&&rs()<.4)hbr('tak',p.ad+' akademide gelişti','Gücü şimdi '+p.g,'data-go="f11"');for(const x of S.kirada){x.p.mac++;x.p.nt+=6.6;x.p.xp+=Math.max(0,x.p.pot-x.p.g)*.0026*(x.p.yas<=23?1.6:.5);xpIs(x.p);if(x.p.sak)x.p.sak--}
// dünya
S.k.forEach((L,i)=>{if(L&&i!==S.me)for(const p of L){if(p.sak)p.sak--;if(p.cez&&rs()<.8)p.cez=0}});GUC.clear();
if(w>3){const q=kel(64+(S.hed.p-sira(S.me))*5,8,96);S.yon+=(q-S.yon)*.045;S.taraf+=(q-S.taraf)*.02}S.taraf+=(58-S.taraf)*.015+(S.blt>S.blt0*1.5?-1:0);S.basin+=(50-S.basin)*.03;S.ho.un=kel(S.ho.un+(S.sonuc?S.sonuc.s*.12:0),5,100);
S.hf++;S.gun=0;aiTransfer();teklifGel();donemTemiz();if(S.hf===16){const p=yonP(3.5);kasa(p,'yonetim');hbr('eur','Ara dönem parası geldi','Yönetim '+bn(p)+' verdi','data-go="f19"')}
if(S.hf===4)hbr('tra','Transferin son haftası','Bu maçtan sonra dönem kapanır','data-go="f5"');if(S.hf===16)hbr('tra','Ara transfer dönemi açıldı','4 hafta sürecek','data-go="f5"');if(S.hf===16&&K.some(p=>!p.soz&&!p.kira))hbr('kag','Sözleşmesi bitenler var','Uzatmazsan sezon sonunda bedava giderler','data-go="f2"');
if(S.hf===11&&S.hed.p&&sira(S.me)>S.hed.p+3)hbr('kul','Yönetim endişeli','Hedefin uzağındasın','data-go="f20"');
kadroDuzelt();if(!S.elle)S.x=dizi(S.kdm);if(S.hf>=haf(S.lg))sezonBitir();else if(!macBul(S.hf,0)&&!macBul(S.hf,1))haftaSonu()}
// ana ekrandaki yapılacak işler: [simge, başlık, alt, renk, düğme]
function isler(){const A=[],K=BEN(),ek=(...a)=>A.push(a),ad=p=>soyad(p);
if(S.kura)ek('kup',kAd(kitaBen())+' kurası',KAD[S.kura.t]+' rakibin belli oluyor','ok','data-go="f12"');
const sz2=S.tek.filter(t=>t.h===2)[0],kr=S.tek.filter(t=>t.h===1)[0];if(sz2)ek('tra',sz2.ad+' imza bekliyor','Sözleşmeyi tamamla','ok','data-go="f21"');if(kr)ek('tra','Karşı teklif geldi',TM[kr.i][0]+', '+kr.ad+' için','ok','data-go="f21"');
const g=S.gel.filter(g=>!g.b)[0];if(g)ek('tra',oy(g.id)?.p.ad+' için teklif',TM[g.i][0]+(g.kira?', kiralık istiyor':', '+bn(g.f)),'ok','data-go="f21"');
if(!S.sponS)ek('kag','Sponsorunu seç','3 teklif seni bekliyor','warn','data-sh="spon"');
const sk=K.filter(p=>p.sak).length,yo=K.filter(p=>S.x.slice(0,11).includes(p.id)&&p.kon<68);if(yo.length)ek('pil',yo.length+' oyuncun yorgun',yo.slice(0,2).map(ad).join(', '),'warn','data-go="f2"');
if(S.hf>=10){const b=K.filter(p=>!p.soz&&!p.kira&&p.yas<34).sort((a,b)=>b.g-a.g)[0];if(b)ek('kag',ad(b)+' gidebilir','Sözleşmesi bu sezon bitiyor','bad','data-kb="'+b.id+'"')}
const mt=K.filter(p=>p.mor<45).sort((a,b)=>b.g-a.g)[0];if(mt)ek('kis',ad(mt)+' mutsuz','Onunla konuş','bad','data-kb="'+mt.id+'"');
const be=S.ekip.findIndex(e=>!e);if(be>=0&&S.hf<30)ek('tak',EKA[be]+' eksik','Adaylara bak','warn','data-ekg="'+be+'"');
const t=[0,1,2].find(i=>S.tes[i]<5&&!insV('t',i)&&tesF(i)<S.para*.6);if(t!==undefined)ek('yap',STT[t]+' büyüyebilir',bn(tesF(t)),'ok','data-go="f23"');
const i=PJ.findIndex((_,i)=>S.isl[i]<5&&!insV('i',i)&&islF(i,S.isl[i]+1)<S.para*.5);if(i>=0)ek('kul',PJ[i][0]+(S.isl[i]?' büyüyebilir':' kurulabilir'),bn(islF(i,S.isl[i]+1)),'ok','data-isg="'+i+'"');
if(donem()&&donK()===1)ek('tra','Transferin son haftası','Maçtan sonra dönem kapanır','warn','data-go="f5"');if(sk)ek('tak',sk+' oyuncun sakat',K.filter(p=>p.sak).slice(0,2).map(ad).join(', '),'warn','data-go="f2"');if(bsH().length)ek('kup',bsH().length+' başarım ödülün hazır','Elmasını al','ok','data-go="f35"');
if(!A.length)ek('pil','Her şey yolunda','Takımın maça hazır','ok','data-go="f2"');return A}
