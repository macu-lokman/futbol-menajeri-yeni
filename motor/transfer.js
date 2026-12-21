// ===== transfer: teklif, cevap, kiralık, satış, boştaki oyuncular =====
const donem=()=>S.son?0:S.hf<5?1:S.hf>15&&S.hf<20?2:0,donK=()=>donem()===1?5-S.hf:donem()===2?20-S.hf:0;
const yildiz=(i,p)=>KD(i).filter(x=>x.g>p.g).length<3;
const fiyat=(i,p)=>{const v=deger(p)*(p.soz?1.12:.65)*(yildiz(i,p)?1.15:1)*(1-ekY(3)*.015);return v>=1000?Math.round(v/100)*100:Math.max(10,Math.round(v/10)*10)};
const masraf=(f,ma)=>Math.round(f*1.08+ma*6);
// oyuncunun bize gelme isteği 0-100
const ilgi=(i,p)=>{const r=i>=0?TM[i][3]:TM[S.me][3]-4,b=TM[S.me][3];return Math.round(kel(56+(b-r)*3+(S.ho.un-50)*.3-Math.max(0,p.g-b-3)*5+(hashS(p.id+'i'+S.sz)%17-8)+(p.yas>=31?6:0)+(i<0?12:0)+(kitaBen()?3:0)-(p.kr==='Sadık'?6:0),2,98))};
const isMa=(p)=>poz(maasG(p.g)*1.06);
const kadDol=()=>BEN().length>=30;
// kulüpten oyuncuyu çıkarır ve yerine yenisini bulur
function cikar(i,p){const K=KD(i);K.splice(K.indexOf(p),1);const g=gr(p);if(K.length<22||K.filter(x=>gr(x)===g).length<IHT[g]){const B=S.bos.filter(x=>gr(x)===g&&x.g>=p.g-8&&x.g<=p.g+1).sort((a,b)=>b.g-a.g)[0];let y;if(B){S.bos.splice(S.bos.indexOf(B),1);y=B;y.soz=ri(1,3)}else{y=yeniO(isim(lgi(i)),p.m,ri(20,27),p.g-ri(0,4),lgi(i),{soz:ri(1,4)});y.yz=yuzVer(y.ad,y.yas,lgi(i),new Set(K.map(x=>x.yz)))}K.push(y)}degisti()}
function katil(p,ma,soz){benYap(p,ma);p.soz=soz;const D=new Set(BEN().map(x=>x.yz));if(D.has(p.yz))p.yz=yuzVer(p.ad,p.yas,S.lg,D);BEN().push(p);S.x.push(p.id);degisti()}
// teklif: hal 0 bekliyor, 1 karşı teklif, 2 kabul (sözleşme sırası), 3 ret. tip: al, bos, kir, onl
function teklifVer(id,f,tip='al'){const o=oy(id);if(!o)return'Oyuncu artık yok';if(S.tek.some(t=>t.id===id&&t.h<3))return'Bu oyuncu için zaten teklifin var';if(tip!=='bos'&&tip!=='onl'&&!donem())return'Transfer dönemi kapalı';if(kadDol())return'Kadron dolu, en fazla 30 oyuncu';
S.tek=S.tek.filter(t=>t.id!==id);S.tek.unshift({id,i:o.i,ad:o.p.ad,f:Math.round(f),tip,h:0,n:0});return 0}
const tekB=id=>S.tek.find(t=>t.id===id);
// her maçtan sonra cevaplar gelir
function cevaplar(){for(const t of S.tek){if(t.h)continue;const o=oy(t.id);if(!o||o.i!==t.i){t.h=3;t.y='Başka bir kulübe gitti';continue}const p=o.p,iv=ilgi(o.i,p);
if(iv<45&&(t.tip==='al'||t.tip==='kir')){t.h=3;t.y='Oyuncu bize gelmek istemiyor';hbr('tra',p.ad+' gelmek istemedi',t.y,'data-go="f21"');continue}
if(t.tip==='bos'){const k=iv>=40;t.h=k?2:3;t.y=k?'Sözleşmeyi bekliyor':'Teklifini kabul etmedi';hbr('tra',p.ad+(k?' kabul etti':' kabul etmedi'),k?'İmza için seni bekliyor':'Başka seçeneklere bakıyor','data-go="f21"');continue}
if(t.tip==='kir'){const yd=!yildiz(o.i,p)&&KD(o.i).filter(x=>x.g>p.g).length>=7||p.yas<=22;const k=yd&&rs()<.85;t.h=k?2:3;t.y=k?'Kulübü kiralamayı kabul etti':'Kulübü kiralık vermiyor';hbr('tra',p.ad+(k?' kiralık gelebilir':' kiralık verilmiyor'),TM[o.i][0],'data-go="f21"');continue}
const F=fiyat(o.i,p),k=t.f/F;t.n++;if(k>=.94||t.son&&t.f>=t.son){t.h=2;t.y='Kulübü kabul etti, sıra sözleşmede';hbr('tra',TM[o.i][0]+' teklifini kabul etti',p.ad+', '+bn(t.f),'data-go="f21"')}
else if(k>=.8&&t.n<3){t.h=1;t.son=Math.round(F*(.97-t.n*.015)/10)*10;t.y=bn(t.son)+' istiyor';hbr('tra','Karşı teklif: '+p.ad,TM[o.i][0]+', '+bn(t.son)+' istiyor','data-go="f21"')}else{t.h=3;t.y='Kulübü teklifi az buldu';hbr('tra',TM[o.i][0]+' teklifi reddetti',p.ad,'data-go="f21"')}}
for(const g of[...S.gel]){if(!g.b)continue;const o=oy(g.id);if(!o){S.gel.splice(S.gel.indexOf(g),1);continue}const k=g.b/g.f,u=g.ust;if(g.b<=u){g.f=g.b;g.son=1;hbr('tra',TM[g.i][0]+' isteğini kabul etti',o.p.ad+', '+bn(g.f),'data-go="f21"')}else if(k<=u/g.f*1.12){g.f=Math.max(g.f,Math.round(u/10)*10);g.son=1;hbr('tra',TM[g.i][0]+' son teklifini yaptı',o.p.ad+', '+bn(g.f),'data-go="f21"')}else{S.gel.splice(S.gel.indexOf(g),1);hbr('tra',TM[g.i][0]+' vazgeçti',o.p.ad+' için istediğin fazla geldi','data-go="f21"')}g.b=0}}
// anlaşılan oyuncuyu kadroya kat. yil: 1-5
const imzT=(t,yil)=>{const p=oy(t.id).p,ma=poz(isMa(p)*(1+(yil-3)*-.015));return t.tip==='bos'?{ma,f:0,top:poz(ma*10)}:t.tip==='kir'?{ma:poz(p.ma||maasG(p.g)),f:0,top:0}:{ma,f:t.f,top:masraf(t.f,ma)}};
function imzala(t,yil=3){const o=oy(t.id);if(!o||o.i!==t.i){t.h=3;t.y='Başka bir kulübe gitti';return t.y}if(kadDol())return'Kadron dolu, en fazla 30 oyuncu';const z=imzT(t,yil),p=o.p;if(S.para<z.top)return'Paran yetmiyor';kasa(-z.top,'transfer');
if(t.tip==='bos')S.bos.splice(S.bos.indexOf(p),1);else cikar(o.i,p);if(t.tip==='kir'){katil(p,z.ma,p.soz);p.kira={i:o.i,pay:.7,f:Math.round(deger(p)*1.1/100)*100}}else{katil(p,z.ma,kel(yil,1,p.yas>=33?1:p.yas>=30?2:5));bsT(4)}
S.tek=S.tek.filter(x=>x!==t);hbr('tak',p.ad+' kadronda',GM[gr(p)]+', güç '+p.g,'data-go="f2"');return 0}
// sözleşmesi bitenle ön anlaşma: ikinci yarıda, sezon sonunda bedava gelir
const onImza=p=>poz(isMa(p)*10);
function onAnlas(id){const o=oy(id),p=o?.p;if(!p||p.soz)return'Sözleşmesi bu sezon bitmiyor';if(S.hf<16||S.son)return'Ön anlaşma ikinci yarıda yapılır';if(S.onl.some(x=>x.id===id))return'Onunla zaten anlaştın';if(ilgi(o.i,p)<45)return'Bize gelmek istemiyor';if(BEN().length+S.onl.length>=30)return'Kadronda yer yok';const im=onImza(p);if(S.para<im)return'Paran yetmiyor';kasa(-im,'transfer');S.onl.push({id,ad:p.ad,ma:isMa(p)});bsT(4);return 0}
// ---- satış
const satT=(i,p,f)=>{if(BEN().length<=18)return'Kadronda en az 18 oyuncu kalmalı';if(gr(p)==='KL'&&BEN().filter(x=>gr(x)==='KL').length<=2)return'En az 2 kaleci kalmalı';if(p.kira)return'Kiralık oyuncu satılamaz';return 0};
function sat1(g){const o=oy(g.id),p=o?.p;if(!p||o.i!==S.me){S.gel=S.gel.filter(x=>x!==g);return'Oyuncu artık sende değil'}const h=satT(g.i,p,g.f);if(h)return h;const K=BEN(),yl=K.filter(x=>x.g>p.g).length<3;K.splice(K.indexOf(p),1);S.x=S.x.filter(x=>x!==p.id);S.gel=S.gel.filter(x=>x.id!==g.id);
if(g.kira){S.kirada.push({p,i:g.i});degisti();kadroDuzelt();return 0}
kasa(g.f,'transfer');if(g.f>=15000)bsT(15);if(yl){S.taraf=kel(S.taraf-4,0,100);yonD('Yıldızını sattın',-2)}digYap(p);delete p.efs;p.soz=ri(2,4);const D=KD(g.i);D.push(p);if(D.length>24){const z=D.filter(x=>gr(x)===gr(p)&&x!==p).sort((a,b)=>a.g-b.g)[0];if(z)D.splice(D.indexOf(z),1),S.bos.push(z)}degisti();kadroDuzelt();return 0}
// sözleşmesini feshet (kadroda yer açmak için): kalan maaşın bir kısmı ödenir
const fesT=p=>poz(p.ma*(8+p.soz*12)),fesih=p=>{const h=satT(0,p);if(h)return h;const t=fesT(p);if(S.para<t)return'Paran yetmiyor';kasa(-t,'transfer');const K=BEN();K.splice(K.indexOf(p),1);S.x=S.x.filter(x=>x!==p.id);S.gel=S.gel.filter(x=>x.id!==p.id);digYap(p);p.soz=0;S.bos.push(p);degisti();kadroDuzelt();return 0};
const LSK=[.85,1,1.25],LSO=[.9,.55,.22];
function teklifGel(){if(!donem())return;const K=BEN(),al=p=>{const b=deger(p),A=TM.map((_,i)=>i).filter(i=>i!==S.me&&ligi(i)&&TM[i][3]>=p.g-7&&TM[i][3]<=p.g+7);return A.length?sec1(A):null};
for(const p of K){if(p.lis===undefined||p.kira||S.gel.some(g=>g.id===p.id))continue;if(p.lis===3){if(rs()<.6){const i=al({...p,g:p.g+2});if(i!=null){S.gel.unshift({id:p.id,i,f:0,kira:1});hbr('tra',p.ad+' için kiralık isteği',TM[i][0],'data-go="f21"')}}continue}
if(rs()<LSO[p.lis]){const i=al(p);if(i==null)continue;const f=Math.round(deger(p)*LSK[p.lis]*(p.soz?1:.6)*rf(.92,1.04)/10)*10;S.gel.unshift({id:p.id,i,f,ust:f*rf(1,1.14)});hbr('tra',p.ad+' için teklif var',TM[i][0]+', '+bn(f),'data-go="f21"')}}
if(rs()<.3){const p=agir(K.filter(p=>!p.kira&&p.lis===undefined&&!p.efs&&!S.gel.some(g=>g.id===p.id)),x=>(x.g/70)**8);if(!p)return;const A=TM.map((_,i)=>i).filter(i=>i!==S.me&&ligi(i)&&TM[i][3]>=p.g-3&&TM[i][3]<=p.g+8);if(!A.length)return;const i=sec1(A),f=Math.round(deger(p)*(p.soz?1:.65)*rf(.9,1.25)/10)*10;S.gel.unshift({id:p.id,i,f,ust:f*rf(1.02,1.28)});hbr('tra',p.ad+' için teklif var',TM[i][0]+', '+bn(f),'data-go="f21"')}
S.gel.length=Math.min(S.gel.length,8)}
// yapay zekâ takımları kendi aralarında transfer yapar
function aiTransfer(){if(!donem())return;for(let n=ri(2,4);n--;){const B=S.lgt[sec1(LSR)],a=sec1(B);if(a===S.me)continue;const C=S.lgt[sec1(LSR)],b=sec1(C);if(b===S.me||b===a||TM[b][3]>TM[a][3]+1)continue;
const p=sec1(KD(b).filter(x=>x.g>=TM[a][3]-2&&x.g<=TM[a][3]+5&&x.yas<33&&!S.tek.some(t=>t.id===x.id&&t.h<3)));if(!p)continue;const A=KD(a),z=A.filter(x=>gr(x)===gr(p)&&!S.tek.some(t=>t.id===x.id&&t.h<3)).sort((x,y)=>x.g-y.g)[0];if(!z)continue;A[A.indexOf(z)]=p;KD(b)[KD(b).indexOf(p)]=z;p.soz=ri(2,4);const D=new Set(A.filter(x=>x!==p).map(x=>x.yz));if(D.has(p.yz))p.yz=yuzVer(p.ad,p.yas,lgi(a),D);if(p.g>=83||lgi(a)===S.lg)hbr('tra',p.ad+' '+TM[a][0]+' takımına geçti','Eski takımı '+TM[b][0],'data-tm="'+a+'"');degisti()}}
// dönem kapandıktan sonra bir hafta daha: verilen teklifler yanmaz
function donemTemiz(){if(donem())return;if(S.hf===6||S.hf===21)S.tek=S.tek.filter(t=>t.tip==='bos'),S.gel=[];S.tek=S.tek.filter(t=>t.h<3||donem())}
