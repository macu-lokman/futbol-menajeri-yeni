// ===== maç öncesi, canlı maç, maç sonu, final ve tören =====
const ONR=['Takımına denge verir, riski azdır.','Daha çok gol arar, arkada boşluk kalır.','Geride bekler, hızlı çıkar. Güçlü rakibe iyi gelir.','Kaleni korur, gol atmak zorlaşır.'];
const ort1=(L,f)=>{const A=L.map(id=>oy(id)?.p).filter(Boolean);return A.length?Math.round(A.reduce((a,p)=>a+f(p),0)/A.length):0};
const blg=(A,g)=>{const L=A.filter(p=>gr(p)===g);return L.length?Math.round(L.reduce((a,p)=>a+p.g,0)/L.length):0};
const gcb=(a,b)=>`<div class="gcb"><b>${a}</b><span>Takım gücü</span><b>${b}</b></div>`;
const macBaslik=d=>`${d.ad}, ${saat(d)}`;
function onc(fin){const d=bugun(),rk=d.h===S.me?d.a:d.h,biz=S.x.slice(0,11).map(id=>oy(id).p),ra=on11(rk),bar=[['Hücum','FV'],['Orta saha','OS'],['Savunma','DF']].map(([a,g])=>[a,blg(biz,g),blg(ra,g)]),bsn=S.bsnH===S.sz+'-'+S.hf+'-'+S.gun;
return`<div class="vs">${tmb(S.me,yerY(S.me))}<div class="orta"><small>${macBaslik(d)}</small>${gcb(gucT(S.me),gucT(rk))}<div class="kry">${bar.map(([a,x,y])=>`<span><b class="${x>y?'iyi':''}">${x}</b>${a}<b class="${y>x?'iyi':''}">${y}</b></span>`).join('')}</div></div>${tmb(rk,yerY(rk))}</div>
<div class="ort"><div><h4>Kimler oynasın?${S.elle?' <small class="nott" style="color:#ffc72c">Kadroyu sen kurdun</small>':''}</h4><div class="kds">${Object.entries(KDM).map(([k,v])=>{const L=dizi(k).slice(0,11),y=L.filter(id=>gr(oy(id).p)!=='KL').sort((a,b)=>oy(b).p.g-oy(a).p.g).slice(0,3),kn=ort1(L,p=>p.kon),on=!S.elle&&k===S.kdm;return`<button data-kd="${k}" class="kd-${k} ${on?'on':''}"><span class="yzl3">${y.map(id=>FT(oy(id).p)).join('')}</span>${on?`<i class="sec">${I(ic.tik||ic.ok)}</i>`:''}<strong>${v[0]}</strong><small>${v[1]}</small><span class="kgs"><b>${ort1(L,p=>p.g)}</b><span>Kondisyon<em><i style="width:${kn}%"></i></em></span></span></button>`}).join('')}</div></div>
<div><h4>Nasıl oynayalım?</h4><div class="op">${PL.map((o,i)=>`<button data-p="${i}" class="${i===S.plan?'on':''}">${o[0]}<small>${o[1]}</small></button>`).join('')}</div><p>${ONR[S.plan]}</p></div></div><div class="alt3"><button class="b3 mvi" data-n="tak">${I(ic.tak)}Kadro</button><button class="b3 mor" data-sh="${fin?'soyun':'bas'}" ${bsn?'disabled':''}>${I(ic.mik||ic.zil)}${fin?'Konuşma':'Basın'}${bsn?' yapıldı':''}</button><button class="big" data-bas>${fin?'FİNALE ÇIK':'BAŞLA'}</button></div>`}
EK.f7=()=>`<div class="mm onc">${bg}${onc(0)}</div>`;
EK.f26=()=>{const d=bugun();return`<div class="mm onc fin">${bg}<div class="fbs"><small>${d.ad.split(',')[0].toLocaleUpperCase('tr')}</small><b>FİNAL</b><small>Tarafsız saha, ${elk(Math.round(45000+gucH(d.h===S.me?d.a:d.h)*200))} seyirci</small></div>${onc(1).replace('<div class="vs">','<div class="vs fvs">')}</div>`};
D.kd=k=>{kadroKur(k);tazele();de(KDM[k][0]+' sahada')};D.p=v=>{S.plan=+v;S.tz=[...PLT[S.plan]];tazele()};
// basın ve final konuşması: maç başına bir kez. Etkisi küçük ama gerçek
const BSN=[['Kazanacağız','Taraftar sever, basın sert olur',()=>{S.taraf=kel(S.taraf+2,0,100);S.basin=kel(S.basin-2,0,100)}],['Rakibe saygımız var','Basınla aran iyileşir',()=>{S.basin=kel(S.basin+3,0,100)}],['Oyuncularıma güveniyorum','Takımın morali artar',()=>BEN().forEach(p=>p.mor=kel(p.mor+3,0,100))],['Hakem adil olsun','Taraftar sever, basın kızar',()=>{S.taraf=kel(S.taraf+1,0,100);S.basin=kel(S.basin-4,0,100)}]];
const SOY=[['Tarih yazın!','Moral çok artar'],['Sakin olun','Moral biraz artar, yorgunluk azalır'],['Taraftar için','Moral artar'],['Birbirinize güvenin','Moral artar']];
D.bsc=v=>{BSN[+v][2]();S.bsnH=S.sz+'-'+S.hf+'-'+S.gun;son(BSN[+v][0]+' dedin. '+BSN[+v][1])};
D.syc=v=>{BEN().forEach(p=>{p.mor=kel(p.mor+(+v?4:7),0,100);if(v==='1')p.kon=kel(p.kon+2,0,100)});S.bsnH=S.sz+'-'+S.hf+'-'+S.gun;son('Takım sahaya hazır')};
D.bas=()=>{const d=bugun();if(!d)return git('f1');const on=S.x.slice(0,11).map(id=>oy(id)?.p);if(on.length<11||on.some(p=>!p||!oynar(p))){kadroDuzelt();tazele();return de('Kadroda oynayamayan vardı, yerine en uygunu kondu. Bir daha bak')}macKur(d);V=null;cv=AYR.ac;hiz=AYR.hiz;git('f8')};
// ===== canlı maç =====
// S.mac kesinleşmiş maçtır. Bir sonraki olay önceden hesaplanır, ekranda görününce kesinleşir.
// Sen değişiklik ya da talimat verirsen önceden hesaplanan atılır, o dakikadan yeniden hesaplanır.
const VK={1:1,2:1.45,4:2.1,8:3},RB=[[95,50],[80,15],[84,38],[84,62],[80,85],[68,30],[62,50],[68,70],[49,14],[47,50],[49,86]];let cv='saha',hiz=1,V=null,EL=null,SB=null;
const evT=e=>e.t===1?(e.s?2:1):e.t===2||e.t===3||e.t===10?(e.s?4:3):e.t===4||e.t===5?5:e.t===6?6:e.t===7?7:0;
const taraf=i=>i<11?1:-1,uz=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*.32);
function cev(e){let o=(e.s?11:0)+(e.k||0);const L=e.s?S.mac.r:S.mac.b;if(L[e.k]==null)o=(e.s?11:0)+(L.findIndex((x,k)=>k>0&&x!=null)+0||1);return{d:e.d,t:evT(e),x:e.x||50,y:e.yy||50,o,yz:e.y,e}}
function yenile(){V.la=S.mac&&!S.mac.bit?sonraki(S.mac):null;V.q=V.la?V.la.o.map(cev):[];V.c=0}
function kesin(){if(V.c||!V.la)return;const m=V.la.m;V.la.o.forEach(e=>m.gec.unshift([e.d,e.y,e.t===1?e.s?2:1:0]));S.mac=m;V.c=1;yuzY();kaydet()}
function canliKur(){const m=S.mac,B=[...yerler(m.dz).map(([,x,y])=>[x*.86,y]),...RB];V={dk:m.dk,mod:'oyun',b0:B,p:B.map(([x,y])=>({x,y,vx:0,vy:0})),b:{x:50,y:50,h:0},o:9,pas:null,tut:.5,t:0,sure:0,yz:0,bit:0,zor:0,gol:null};yenile();if(!m.dk)setTimeout(()=>ses.cal('duduk_baslama',{kanal:1,sure:2.5}),300)}
const kisaA=i=>TM[i][6]||TM[i][0];
EK.f8=()=>{const m=S.mac;if(!m){return`<div class="mm canli"></div>`}if(!V)canliKur();const yzz=(i,L)=>{const id=L[i%11];return id==null?'':yzT(i<11?S.me:m.rk,oy(id).p)};
return`<div class="mm canli"><div class="skor"><em>${m.dk}’</em><button data-tm="${S.me}"><span class="uz">${TM[S.me][0]}</span><span class="ky">${kisaA(S.me)}</span> <i>${gucT(S.me)}</i></button>${ar(S.me)}<b>${m.sk.join(' - ')}</b>${ar(m.rk)}<button data-tm="${m.rk}"><i>${gucT(m.rk)}</i> <span class="uz">${TM[m.rk][0]}</span><span class="ky">${kisaA(m.rk)}</span></button></div><div class="cs"><svg viewBox="0 0 812 245" fill="none" stroke="#fff" stroke-width="2" opacity=".85" preserveAspectRatio="none"><path d="M406 0v245M20 52h98v141H20M792 52H694v141h98M20 88h38v69H20M792 88h-38v69h38M20 0v245M792 0v245"/><circle cx="406" cy="122" r="42"/></svg><div class="kale sl"></div><div class="kale sg"></div>${[...Array(22)].map((_,i)=>{const L=i<11?m.b:m.r,id=L[i%11];return`<button class="t" data-t="${i}" ${id==null?'hidden':`data-kb="${id}"`} style="--k:${i<11?krk(S.me):krk(m.rk)}">${yzz(i,L)}</button>`}).join('')}<div class="top0"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.4" fill="#fff" stroke="#14203a" stroke-width="1.2"/><path d="M10 6l3.8 2.8-1.5 4.4H7.7L6.2 8.8zM10 .8v3M1.5 7.5l3 1M18.5 7.5l-3 1M5 17.8l1.8-2.6M15 17.8l-1.8-2.6" fill="#14203a" stroke="#14203a"/></svg></div></div><div class="yzl"></div><div class="soz" id="soz">${m.gec[0]?`<em>${m.gec[0][0]}’</em><span>${m.gec[0][1]}</span>`:'<em>0’</em><span>Hakem düdüğü çaldı, maç başladı.</span>'}</div><div class="cb">${seg([['saha','Saha'],['yazi','Anlatım']],cv,'data-cv')}<span style="flex:1"></span><button class="b2" data-hz1>Hız ${hiz}x</button><button class="${V.bit?'b1':'b2'}" data-ile>${V.bit?'Maç sonucu':'İlerle'}</button><button class="b2" data-sh="tal" ${V.bit?'disabled':''}>Talimat${m.tal?' •':''}</button><button class="b1" data-deg ${V.bit?'disabled':''}>Değişiklik</button></div></div>`};
SONRA.f8=()=>{EL=null;if(!S.mac&&!V?.bit)return;gor(cv)};
const yuzY=()=>{const m=S.mac;if(!m)return;PH().querySelectorAll('.cs .t').forEach(e=>{const i=+e.dataset.t,id=(i<11?m.b:m.r)[i%11];if(id==null){e.hidden=true;return}if(e.dataset.kb!==String(id)){e.dataset.kb=id;e.innerHTML=yzT(i<11?S.me:m.rk,oy(id).p);e.hidden=false}});boyat()};
const yazl=()=>{const m=S.mac||V.son,I6=m.ist,t=I6.top[0]+I6.top[1],R=[['Topla oynama',...(t?[Math.round(I6.top[0]/t*100),100-Math.round(I6.top[0]/t*100)]:[50,50]),'%'],['Şut',...I6.sut],['Kaleyi bulan',...I6.isb],['Köşe vuruşu',...I6.kor],['Sarı kart',...I6.sar,'','#ffc72c'],['Kırmızı kart',...I6.kir,'','#d93a2b']];
return`<ol>${m.gec.slice(0,6).map(x=>`<li class="${x[2]===1||x[2]===2?'gol':''}"><em>${x[0]}’</em>${x[1]}</li>`).join('')||'<li><em>0’</em>Hakem düdüğü çaldı, maç başladı.</li>'}</ol><div class="krl">${R.map(([a,b,c,p='',r])=>`<div><span>${b}${p}</span><span>${r?`<u style="background:${r}"></u>`:''}${a}</span><span>${c}${p}</span><i style="--v:${b+c?b/(b+c)*100:50}"></i></div>`).join('')}</div>`};
function gor(v){cv=v;const f=PH(),c=f.querySelector('.cs'),y=f.querySelector('.yzl');if(!c)return;c.style.display=v==='saha'?'':'none';y.style.display=v==='saha'?'none':'';f.querySelectorAll('[data-cv]').forEach(b=>b.classList.toggle('on',b.dataset.cv===v));if(v==='yazi')y.innerHTML=yazl();ciz()}
D.cv=v=>gor(v);D.hz1=(v,b)=>{hiz=hiz>=8?1:hiz*2;AYR.hiz=hiz;ayarYaz();b.textContent='Hız '+hiz+'x'};
function yaz1(ev){const s=$('#soz'),g=ev.t===1||ev.t===2;if(s){s.className='soz'+(g?' gol':'');s.innerHTML=`<em>${ev.d}’</em><span>${ev.yz}</span>`}V.yz=g?4:3;if(cv==='yazi'){const y=PH().querySelector('.yzl');if(y)y.innerHTML=yazl()}ses.olay(ev.e.t,ev.e.s,hiz)}
// olay ekranda göründü: kesinleşir, yazısı çıkar
function goster(ev){kesin();V.q.shift();yaz1(ev);if(ev.t===7){V.bit=1;V.sure=6;V.son=S.mac;bitis()}else if(!V.q.length)yenile()}
function bitis(){try{macBitir()}catch(e){console.error(e);window.SONHATA=String(e.stack||e)}kaydet();const q=PH().querySelector('[data-ile]');if(q){q.textContent='Maç sonucu';q.className='b1'}PH().querySelectorAll('[data-deg],[data-sh="tal"]').forEach(b=>b.disabled=true)}
function pasV(j){const a=V.p[V.o]||V.b,d=uz(a,V.p[j]);V.pas={k:j,x0:V.b.x,y0:V.b.y,t:0,s:kel(d/52,.28,.85),h:d>24?1:0};V.o=-1}
function sut(ev){V.pas={k:-1,x0:V.b.x,y0:V.b.y,t:0,s:.45,h:.5,ev};V.o=-1;V.b.hx=[0,98.8,1.2,94,6][ev.t];V.b.hy=ev.t<3?kel(ev.y,44,56):kel(ev.y,30,70)}
const varM=j=>{const m=S.mac||V.son;return(j<11?m.b:m.r)[j%11]!=null};
function pasSec(){const o=V.o,a=V.p[o],t=taraf(o),b=o<11?0:11,L=[],il=t>0?a.x:100-a.x;
for(let j=b;j<b+11;j++){if(j===o||(j===b&&il>30)||!varM(j))continue;const q=V.p[j],d=uz(a,q),dx=(q.x-a.x)*t;if(d<5||d>44)continue;L.push([Math.random()*1.1+(il>78?(dx<0?.7:-.4):dx>0?.45:0)-Math.abs(d-17)/45,j])}
if(!L.length)return pasV(o===b?b+2:b);const j=L.sort((x,y)=>y[0]-x[0])[0][1];
if(Math.random()<.16){let k=-1,m=16;for(let q=11-b;q<22-b;q++){if(q%11===0||!varM(q))continue;const d=uz(V.p[q],V.p[j]);if(d<m){m=d;k=q}}if(k>=0)return pasV(k)}pasV(j)}
function vurdu(ev){if(ev.t<3){V.mod='sev';V.sure=2.6;V.gol=ev;PH().querySelector(ev.t===1?'.cs .sg':'.cs .sl')?.classList.add('yan')}else{V.o=ev.t===3?11:0;V.tut=.7}goster(ev)}
function adim(g){const m=V,s=g*VK[hiz],hz=hiz/2,ev=m.q[0];m.t+=s;m.yz-=g;if(m.yz<0)$('#soz')?.classList.add('gzl');
if(m.bit){if(!m.pas&&(m.tut-=s)<0)pasSec()}
else if(m.mod==='oyun'&&ev){m.dk=Math.min(m.dk+g*hz,ev.d);
if(!m.pas){if(ev.d-m.dk<=1.7*hz/VK[hiz]){if(m.o!==ev.o)pasV(ev.o);else if(m.dk>=ev.d){m.zor+=s;if(uz(m.p[m.o],{x:ev.x,y:ev.y})<5||m.zor>1.6){m.zor=0;if(ev.t>0&&ev.t<5)sut(ev);else{goster(ev);m.tut=.5}}}}else if((m.tut-=s)<0)pasSec()}}
else if(m.mod==='sev'&&(m.sure-=s)<0){PH().querySelectorAll('.cs .kale').forEach(k=>k.classList.remove('yan'));m.mod='oyun';m.o=m.gol.t===1?20:9;m.tut=.35}
else if(m.mod==='oyun'&&!ev&&!m.pas&&(m.tut-=s)<0)pasSec();
const b=m.b;
if(m.pas){const q=m.pas,h=q.k<0?{x:b.hx,y:b.hy}:m.p[q.k];q.t+=s/q.s;const z=Math.min(1,q.t),r=z*(1.6-.6*z);b.x=q.x0+(h.x-q.x0)*r;b.y=q.y0+(h.y-q.y0)*r;b.h=q.h*Math.sin(Math.PI*z);if(q.t>=1){m.pas=null;b.h=0;if(q.k>=0){m.o=q.k;m.tut=.25+Math.random()*.6}else vurdu(q.ev)}}
else if(m.mod==='sev'){if(m.sure<1.5){b.x+=(50-b.x)*Math.min(1,s*3);b.y+=(50-b.y)*Math.min(1,s*3)}else b.y+=Math.sin(m.t*14)*.3}
else if(m.o>=0){const a=m.p[m.o],t=taraf(m.o);b.x+=(a.x+(1.7+Math.abs(Math.sin(m.t*7))*.7)*t-b.x)*Math.min(1,s*12);b.y+=(a.y+4.5-b.y)*Math.min(1,s*12)}
const kim=m.pas&&m.pas.k>=0?m.pas.k:m.o,sah=kim<0?0:taraf(kim);let ya=-1,yu=99;
if(m.o>=0&&m.mod==='oyun')for(let j=m.o>=11?1:12,n=j+10;j<n;j++){if(!varM(j))continue;const d=uz(m.p[j],b);if(d<yu){yu=d;ya=j}}
for(let i=0;i<22;i++){const a=m.p[i],[bx,by]=m.b0[i],t=taraf(i),kl=i%11===0;
let x=bx+(b.x-50)*(kl?.05:.36)+(kl?0:sah===t?5*t:-2*t)+Math.sin(m.t*.8+i*1.7)*(kl?.6:2.2),y=by+(b.y-50)*(kl?.14:.2)+Math.cos(m.t*.65+i*2.1)*(kl?2:5),h=9;
if(m.mod==='sev'){const bz=m.gol.t===1;if((i<11)===bz&&!kl&&m.sure>1.1){const c=bz?92:8,gl=i===m.gol.o;x=gl?c:c-t*(3+i%11);y=gl?13:16+(i%4)*8;h=24}else{x=i<11?Math.min(bx*.6,47):100-Math.min((100-bx)*.6,47);y=by;h=20;if(i===(bz?20:9)){x=bz?51.5:48.5;y=50}}}
else if(ev&&i===ev.o&&!m.bit&&(m.o===i||m.pas?.k===i)&&ev.d-m.dk<2*hz){x=ev.x;y=ev.y;h=26}
else if(i===m.o){x=a.x+t*((t>0?a.x:100-a.x)<80?9:-2);y=a.y+Math.sin(m.t*1.3+i)*9;h=8}
else if(i===ya){x=b.x+2.6*taraf(m.o);y=b.y+5;h=12}
else if(i===m.pas?.k)h=5;
x=kel(x,kl?2.5:4,kl?97.5:96);y=kel(y,9,90);
const dx=x-a.x,dy=y-a.y,u=Math.hypot(dx,dy*.4)||1,w=Math.min(h,u*3)/u,q=Math.min(1,s*6);a.vx+=(dx*w-a.vx)*q;a.vy+=(dy*w-a.vy)*q;a.x+=a.vx*s;a.y+=a.vy*s}}
function ciz(){const f=PH(),c=f.querySelector('.cs');if(!c||!V)return;if(EL?.c!==c)EL={c,p:[...c.querySelectorAll('.t')],b:c.querySelector('.top0'),d:f.querySelector('.skor em'),k:f.querySelector('.skor b')};const m=S.mac||V.son;
const d=Math.floor(V.dk)+'’',k=m.sk.join(' - ');if(EL.d.textContent!==d)EL.d.textContent=d;if(EL.k.textContent!==k)EL.k.textContent=k;
const W=c.offsetWidth/100,H=c.offsetHeight/100,b=V.b;if(!W||c.style.display==='none')return;
EL.p.forEach((e,i)=>{const a=V.p[i];e.style.transform=`translate(${(a.x*W).toFixed(1)}px,${(a.y*H).toFixed(1)}px)`;e.classList.toggle('topl',i===V.o)});
EL.b.style.transform=`translate(${(b.x*W).toFixed(1)}px,${(b.y*H-b.h*16).toFixed(1)}px) rotate(${Math.round(b.x*40)}deg) scale(${(1+b.h*.4).toFixed(2)})`}
let t0=0;function dongu(t){requestAnimationFrame(dongu);const g=Math.min(.05,(t-t0)/1000);t0=t;if(su!=='f8'||!V||document.hidden||ust('.ov')||ust('.syf')||ust('.tur'))return;try{adim(g);ciz()}catch(e){console.error(e);window.SONHATA=String(e.stack||e)}}
requestAnimationFrame(dongu);
// ilerle: sonraki olayın hemen öncesine geçer
D.ile=()=>{if(V.bit)return git('f9');if(V.mod==='sev')V.sure=0;else if(V.q[0]&&(!V.pas||V.pas.k>=0))V.dk=Math.max(V.dk,V.q[0].d-.8)};
// talimat ve değişiklik: önceden hesaplanan atılır
const yeniden=()=>{macDk(S.mac,Math.floor(V.dk));V.q=[];yenile();kaydet()};
const TAL=[['Normal oyna','Plana göre'],['Bastır','Çok koşar, çok yorulur'],['Sakin oyna','Top bizde kalsın'],['Skoru koru','Geri çekil'],['Kanatlardan git','Ortalar artar']];
D.tlc=v=>{if(!S.mac||V.bit)return kapa();S.mac.tal=+v;yeniden();son('Talimat: '+TAL[v][0],0);const b=PH().querySelector('[data-sh="tal"]');if(b)b.textContent='Talimat'+(+v?' •':'')};
const konM=(id,m)=>{const p=oy(id).p;return Math.max(20,Math.round(p.kon-(m.gir[id]?(m.dk-m.gir[id])*.2:m.dk*.3)))};
const yedM=()=>yedek(S.mac,0).sort((a,b)=>b.g-a.g).map(p=>p.id);
function degS(){const m=S.mac,s=SB??={s:null,y:null,d:[]},yap=new Map(s.d),gir=new Set(s.d.map(x=>x[1])),Y0=yedM(),pn=pg('dgy',Y0.length,12),Yr=yerler(m.dz);
return`<div class="syf dgsy" data-sy="deg" style="--k:#0c1f5c"><div class="sbas">${grB}<span>Oyuncu değiştir<small>${Math.floor(V.dk)}. dakika, sen seçerken saat durur</small></span><b class="gkut">${m.hak[0]-s.d.length}<small>Hak</small></b></div>
<div class="dg2"><div class="kol"><h4>Sahadakiler<small>${s.s===null?'Çıkacak oyuncuya dokun':soyad(oy(m.b[s.s]).p)+' çıkıyor, yedeğini seç'}</small></h4><div class="saha">${ORTA}${Yr.map(([g,x,y],i)=>{const e=yap.get(i),id=e??m.b[i];if(id==null)return'';const p=oy(id).p;return`<button class="o ${e!==undefined?'yeni':''} ${s.s===i?'scl':''}" data-dc="${i}" style="left:${x}%;top:${y}%;${renk(e!==undefined?p.kon:konM(id,m))}">${FT(p)}<i class="${gr(p)!==g?'bad':''}">${p.g}</i><span>${soyad(p)}</span><u></u></button>`}).join('')}</div></div>
<div class="kol"><h4>Yedekler<small>${s.y===null?'Girecek oyuncuya dokun':soyad(oy(s.y).p)+' giriyor'}</small>${pn}</h4><div class="dgl">${dl('dgy',Y0,12).map(id=>{const p=oy(id).p;return`<button data-dy="${id}" class="${s.y===id?'scl':''} ${s.s!==null&&gr(p)===Yr[s.s][0]?'uyg':''}" ${gir.has(id)?'disabled':''}>${FT(p)}<span>${soyad(p)}<small>${gir.has(id)?'Giriyor':gm(p)}</small></span><b>${p.g}</b></button>`}).join('')||'<p class="nott">Oynayabilecek yedek kalmadı.</p>'}</div></div></div>
<div class="dgb"><div class="dgk">${s.d.length?s.d.map(([i,id],n)=>`<button data-dgi="${n}" aria-label="${soyad(oy(id).p)} değişikliğini geri al"><em>${soyad(oy(m.b[i]).p)}</em>${I(ic.ok)}<b>${soyad(oy(id).p)}</b>${I(ic.x)}</button>`).join(''):'<span>Birine, sonra yerine geçecek oyuncuya dokun. Rakam gücü, renkli çizgi kondisyondur. Çıkan oyuncu bu maçta geri giremez.</span>'}</div><button class="big" data-dgo ${s.d.length?'':'disabled'}>${s.d.length?s.d.length+' değişikliği yap':'Değişiklik yap'}</button></div></div>`}
const degE=()=>ust('.syf[data-sy="deg"]');
function degT(){const s=SB,m=S.mac;let msg='';if(s.s!==null&&s.y!==null){const g=yerler(m.dz)[s.s][0],p=oy(s.y).p,v=s.d.findIndex(x=>x[0]===s.s);
if((g==='KL')!==(gr(p)==='KL')){s.y=null;msg=g==='KL'?'Kaleye yalnızca kaleci geçebilir':'Kaleci yalnızca kaleye geçebilir'}
else{if(v>=0)s.d.splice(v,1);if(s.d.length>=m.hak[0])msg='Değişiklik hakkın bitti';else{s.d.push([s.s,s.y]);if(gr(p)!==g)msg=soyad(p)+' kendi mevkisinde değil, gücü düşer'}s.s=s.y=null}}
deg(degE(),degS());if(msg)de(msg)}
D.deg=()=>{if(!S.mac||V.bit)return de('Maç bitti');if(S.mac.hak[0]<1)return de('Değişiklik hakkın bitti');SB=null;itS(degS())};D.dc=v=>{const i=+v;SB.s=SB.s===i?null:i;degT()};D.dy=v=>{const i=+v;SB.y=SB.y===i?null:i;degT()};D.dgi=v=>{SB.d.splice(+v,1);deg(degE(),degS())};
D.dgo=()=>{const n=SB.d.length;macDk(S.mac,Math.floor(V.dk));macDegis(S.mac,SB.d);SB=null;degE()?.remove();V.q=[];yenile();yuzY();kaydet();if(cv==='yazi')gor('yazi');de(n+' değişiklik yapıldı')};
// ===== maç sonu =====
EK.f9=()=>{const o=S.sonuc;if(!o)return`<div class="mm sonra">${bg}<div class="sn"><p>Maç bilgisi yok.</p><button class="big" data-go="f1">Devam</button></div></div>`;const a=o.adam!=null&&oy(o.adam)?.p,s=o.s,T=TT(S.me),li=[];
if(o.puan!=null)li.push(`<li data-tab="f4,puan"><i class="${s>0?'ok':s<0?'bad':''}">${I(ic.tik||ic.ok)}</i>${o.puan} puan aldın, ${sira(S.me)}. sıradasın</li>`);
if(o.elm)li.push(`<li data-tab="f4,kup"><i class="${o.elm.gec?'ok':'bad'}">${I(ic.kup)}</i>${o.elm.gec?(o.elm.fin?'Kupayı kazandın!':'Turu geçtin')+(o.elm.odul?', ödül '+mnK(o.elm.odul):''):'Kupaya veda ettin'}</li>`);
if(o.pen)li.push(`<li><i>${I(ic.ok)}</i>Penaltılar ${o.pen[0]} - ${o.pen[1]}</li>`);else if(o.uz)li.push(`<li><i>${I(ic.ok)}</i>Uzatmalar oynandı</li>`);
li.push(`<li data-go="f20"><i class="${guvY(S.yon)[1]}">${I(ic.kul)}</i>Yönetim: ${guvY(S.yon)[0].toLocaleLowerCase('tr')}, taraftar ${S.taraf>=o.t0?'mutlu':'üzgün'}</li>`);
for(const[id,h]of o.skt.slice(0,2)){const p=oy(id)?.p;if(p)li.push(`<li data-kb="${id}"><i class="bad">${I(ic.art||ic.x)}</i>${soyad(p)} sakatlandı, ${h} hafta yok</li>`)}
if(o.bil)li.push(`<li data-go="f19"><i class="ok">${I(ic.eur)}</i>Biletten ${bn(o.bil)} kazandın</li>`);
return`<div class="mm sonra">${bg}${s>0?konf():''}${a?`<button class="adam" data-kb="${a.id}">${FT(a)}<div><span>Maçın adamı<b>${a.ad}</b></span><i>${nt(o.not[a.id])}</i></div></button>`:'<div class="adam"></div>'}<div class="sn"><div class="gal">${s>0?I(ic.kup):""}${s>0?'GALİBİYET':s<0?'YENİLGİ':'BERABERLİK'}</div><div class="vs"><button data-tm="${S.me}">${ar(S.me)}${TM[S.me][0]}</button><b>${o.b} - ${o.r}</b><button data-tm="${o.rk}">${ar(o.rk)}${TM[o.rk][0]}</button></div><ul>${li.slice(0,4).join('')}</ul><div class="iki"><button class="b3" data-sh="not">Oyuncu notları</button><button class="big" data-msn>Devam</button></div></div></div>`};
D.msn=()=>{V=null;git(S.toren?'f25':'f1')};
// ===== kupa töreni =====
EK.f25=()=>{const t=S.toren;if(!t)return EK.f1();const L=[...BEN()].sort((a,b)=>b.g-a.g).slice(0,5);return`<div class="mm tor">${bg}<div class="isn"></div>${konf(44)}<div class="trs"><small>${t.ad.toLocaleUpperCase('tr')} ŞAMPİYONU</small><h3>KUPA BİZİM!</h3><div class="bil">${sat('Para ödülü',mnK(t.odul))}${sat('Elmas','+'+t.elm+', sezon sonunda')}${sat('Ünün','+'+t.un)}</div><div class="ikb"><button class="b3" data-trn>Devam</button><button class="big" data-kal>Kupayı kaldır</button></div></div><div class="kpa"><div class="kpk">${kupaS(120)}</div><div class="tky">${L.map(p=>FT(p)).join('')}</div></div></div>`};
// kupanın elması sezon sonunda, öteki ödüllerle birlikte gelir
D.kal=()=>{if(!S.toren)return;ses.cal('gol_bizim',{kanal:1});ses.tit([80,60,160]);PH().querySelector('.kpk')?.classList.add('kalk');de('Kupa havada!')};
D.trn=()=>{S.toren=null;kaydet();git('f1')};
