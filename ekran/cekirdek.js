// ===== çekirdek: ekran geçişi, pencereler, kayıt, ayarlar, telefon ölçüsü =====
// EK[ekran] o ekranın içeriğini yazı olarak verir, D[düğme] dokununca çalışır
const EK={},SONRA={},D={},GEC=[],AKIS=new Set(['f0','f7','f8','f9','f12','f25','f26','f27','f38']);let su='f38';
const PH=()=>$('#ph'),HO=()=>S.ho,ME=()=>S.me;
const hafiza={al(k){try{return localStorage.getItem(k)}catch(e){return null}},yaz(k,v){try{localStorage.setItem(k,v);return 1}catch(e){return 0}},sil(k){try{localStorage.removeItem(k)}catch(e){}}};
const AYR=Object.assign({ac:'saha',hiz:1,muz:1,ses:1,tit:1,tah:1,tem:'acik'},(()=>{try{return JSON.parse(hafiza.al('fm2_ayar'))||{}}catch(e){return{}}})());
const ayarYaz=()=>{hafiza.yaz('fm2_ayar',JSON.stringify(AYR));document.body.classList.toggle('koyu',AYR.tem==='koyu')};
// ---- kayıt: her dokunuştan sonra ve oyun arka plana geçerken
let kyZ=0,kyK=1,kyU=0;
function kaydet(){clearTimeout(kyZ);kyZ=0;if(!S||!kyK||trn>=0)return;const ok=hafiza.yaz(ANAHTAR,paketle());if(!ok&&!kyU){kyU=1;de('Bu tarayıcı kayda izin vermiyor, oyunu kapatınca kariyer silinir')}}
const kyd=()=>{clearTimeout(kyZ);kyZ=setTimeout(kaydet,500)};
const yedekle=()=>{if(S&&kyK)hafiza.yaz(ANAHTAR+'_y',paketle())};
function kayitOku(){for(const k of[ANAHTAR,ANAHTAR+'_y']){const m=hafiza.al(k);if(!m)continue;try{kayitAc(m);if(S&&S.v===1&&BEN())return 1}catch(e){console.warn('kayıt okunamadı',k,e)}S=null}return 0}
// ---- pencereler
const ust=q=>[...PH().querySelectorAll(':scope>'+q)].pop(),kapa=()=>PH().querySelectorAll(':scope>.ov').forEach(o=>o.remove());
const ac=h=>{ust('.ov')?.remove();PH().insertAdjacentHTML('beforeend',`<div class="ov">${h}</div>`);boyat()};
const itS=h=>{kapa();PH().insertAdjacentHTML('beforeend',h);boyat()},deg=(e,h)=>{e.insertAdjacentHTML('afterend',h);e.remove();boyat()};
let deZ=0;const de=t=>{const f=PH();f.querySelector(':scope>.msg')?.remove();clearTimeout(deZ);f.insertAdjacentHTML('beforeend',`<div class="msg" role="status">${t}</div>`);const m=f.lastElementChild;deZ=setTimeout(()=>m.remove(),1400+t.length*35)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ---- ekran geçişi
function tazele(){const f=PH(),U=[...f.querySelectorAll(':scope>.ov,:scope>.syf,:scope>.msg,:scope>.tur')];f.innerHTML=EK[su]();U.forEach(u=>f.append(u));SONRA[su]?.();boyat()}
function git(id,geri){if(id==='f3')id='f2';if(S&&S.mac&&trn<0&&id!=='f8'&&id!=='f38'&&id!=='f9')id='f8';if(!geri&&id!==su&&!AKIS.has(su)){GEC.push(su);if(GEC.length>25)GEC.shift()}if(id==='f1')GEC.length=0;su=id;const f=PH();f.querySelectorAll(':scope>.msg').forEach(x=>x.remove());f.innerHTML='';tazele();ses.ekran(id)}
const geriG=()=>git(GEC.pop()||'f1',1);
// telefonun geri tuşu: önce pencereyi kapatır, sonra bir önceki ekrana döner
function geriT(){const f=PH();if(trn>=0)return tur(-1);const p=ust('.ov')||ust('.syf');if(p)return p.remove();if(su==='f8'||su==='f38'||su==='f1'||su==='f9'||su==='f25')return;if(su==='f0')return D.ha?.(ac0.a>1?String(ac0.a-1):'0');geriG()}
D.x=()=>(ust('.ov')||ust('.syf'))?.remove();D.ger=()=>ust('.syf')?.remove();D.geri=geriG;D.go=id=>git(id);D.n=k=>git({ana:'f1',tak:'f2',mac:'f30',tra:'f5',kul:'f6'}[k]);
D.tab=v=>git({puan:'f4',ist:'f18',tak:'f30',kup:'f31'}[v.split(',')[1]]);
D.pg=v=>{const[k,d]=v.split(',');sy[k]=(sy[k]||0)+ +d;const e=ust('.syf');if(e&&k[0]==='k'&&e.dataset.sy.startsWith('tk')){const a=e.dataset.sy.split(',');deg(e,tkS(+a[1],a[2]))}else if(e&&k==='dgy')deg(e,degS());else{if(su==='f5')sc=0;tazele()}};
document.addEventListener('click',e=>{const b=e.target.closest('button,tr[data-tm],li[data-go],li[data-tab],li[data-kb]');ses.uyan();if(!b||b.disabled||!b.closest('#ph')||Date.now()-surSon<80)return;
const n=S?S.bsr.length:0;for(const k in b.dataset)if(D[k]){try{D[k](b.dataset[k],b)}catch(h){console.error(h);window.SONHATA=String(h&&h.stack||h);de('Bir sorun oldu, yeniden dene')}break}
if(S){if(S.bsr.length>n&&su!=='f9')de('Başarım tamam: '+BSR[S.bsr[S.bsr.length-1]][0]);if(su!=='f8')kyd()}});
// ---- telefon ölçüsü. Dik tutulunca oyun kendisi yatay durur
const yan=()=>innerHeight>innerWidth;let OLK=1;
function olc(){const a=document.activeElement;if(a&&a.tagName==='INPUT'&&a.type!=='range')return;const y=yan(),W=y?innerHeight:innerWidth,H=y?innerWidth:innerHeight,g=getComputedStyle($('#pay')),q=k=>parseFloat(g[k])||0,[T,R,B,L]=y?[q('paddingRight'),q('paddingBottom'),q('paddingLeft'),q('paddingTop')]:[q('paddingTop'),q('paddingRight'),q('paddingBottom'),q('paddingLeft')];
const k=Math.min((H-T-B)/375,(W-L-R)/640),u=Math.round(Math.min((W-L-R)/k,960)),x=L+((W-L-R)-u*k)/2,yy=T+((H-T-B)-375*k)/2,p=PH(),w=$('#kap');OLK=k;
w.style.cssText=`width:${W}px;height:${H}px;transform:${y?`translateX(${H}px) rotate(90deg)`:'none'}`;p.style.setProperty('--w',u+'px');p.style.transform=`translate(${x}px,${yy}px) scale(${k})`;
[['l',x/k],['r',(W-x)/k-u],['t',yy/k],['b',(H-yy)/k-375]].forEach(([a,v])=>p.style.setProperty('--t'+a,-v-3+'px'));
[['sl',x/k],['sr',(W-x)/k-u],['st',yy/k],['sb',(H-yy)/k-375]].forEach(([a,v])=>p.style.setProperty('--'+a,v+'px'))}
// ---- oyuncu sürükleme (Takım ekranı)
let sur=null,surSon=0;
document.addEventListener('pointerdown',e=>{if(su!=='f2'||ust('.ov')||ust('.syf'))return;const b=e.target.closest('#ph [data-s]');if(b)sur={b,x:e.clientX,y:e.clientY}});
document.addEventListener('pointermove',e=>{if(!sur)return;const dx=(e.clientX-sur.x)/OLK,dy=(e.clientY-sur.y)/OLK;if(!sur.d&&Math.hypot(dx,dy)<9)return;sur.d=1;sur.b.classList.add('drag');sur.b.style.transform=yan()?`translate(${dy}px,${-dx}px)`:`translate(${dx}px,${dy}px)`;document.querySelectorAll('.hit').forEach(h=>h.classList.remove('hit'));sur.h=document.elementFromPoint(e.clientX,e.clientY)?.closest('#ph [data-s]');sur.h?.classList.add('hit')});
document.addEventListener('pointerup',()=>{if(sur?.d){surSon=Date.now();const m=sur.h?degTok(+sur.b.dataset.s,+sur.h.dataset.s):'';tazele();if(m)de(m);kyd()}sur=null});
document.addEventListener('pointercancel',()=>{if(sur?.d)tazele();sur=null});
// ===== ortak parçalar =====
const ar=i=>amb(TM[i][1],TM[i][2],TM[i][6],AMZ[i]),krk=i=>ack(TM[i][1])?(ack(TM[i][2])?shade(TM[i][1],.45):TM[i][2]):TM[i][1],gm=p=>GM[gr(p)];
const yzT=(i,p)=>i<0?yz(p.yz,'#7c879e','#ffffff'):yz(p.yz,TM[i][1],TM[i][2]),FT=p=>yzT(S.me,p),nt=v=>v.toFixed(1).replace('.',','),ntO=p=>p.mac?nt(p.nt/p.mac):'-';
const mnK=v=>{const a=Math.abs(v);return(v<0?'−':'')+(a>=99950?Math.round(a/1000)+' mn €':a>=1000?nt(a/1000)+' mn €':Math.round(a)+' bin €')},isr=v=>(v<0?'−':'+')+bn(v),elk=v=>v.toLocaleString('tr-TR'),o2=v=>v.toFixed(2).replace('.',',');
const frm=i=>{const t=TT(i);return`<div class="frm" aria-label="Son 5 maç">${t?t.f.slice(-5).map(x=>`<s style="background:${{G:'#1d8f50',B:'#7c879e',M:'#c93a28'}[x]}">${x}</s>`).join(''):''}</div>`};
const tmb=(i,alt)=>`<button class="tmb" data-tm="${i}"><span class="ak">${ar(i)}<i class="gpil">${gucT(i)}</i></span>${TM[i][0]}<small>${alt}</small></button>`,yerY=i=>{const s=sira(i);return s&&ligi(i)===S.lg?s+'. sırada':TM[i][7]};
const hocR=(f,c1='#1b2440',c2='#ffffff')=>f?`<img class="face" alt="" src="${f}">`:yz(4,c1,c2),hocaR=()=>hocR(S.ho.foto);
function tepe(on){const n=S.hab.filter(h=>h.n).length;return`<div class="top"><button class="club" data-tm="${S.me}" aria-label="Takımım">${ar(S.me)}<span><em class="kad">${TM[S.me][0].replace(/(\S{6})(?=\S{6})/,"$1\u00ad")}</em><small>${esc(S.ho.ad)}</small></span></button><div class="nav">${[['ana','Ana'],['tak','Takım'],['mac','Maçlar'],['tra','Transfer'],['kul','Kulüp']].map(([k,t])=>`<button data-n="${k}" class="${k===on?'on':''}">${I(ic[k])}${t}</button>`).join('')}</div><div class="elp"><button class="prk" data-go="f19" aria-label="Kulübün parası"><i>€</i><b>${mnK(S.para)}</b></button><button class="elk" data-go="f14" aria-label="Elmas mağazası">${taS(15)}<b>${elk(S.elm)}</b></button></div><button class="ic" data-go="f29" aria-label="Haberler">${I(ic.zil)}${n?`<b>${n>9?'9+':n}</b>`:''}</button><button class="ic" data-go="f13" aria-label="Profil">${hocaR()}</button></div>`}
const is=(i,a,b,c,h)=>`<button class="is" ${h}><i class="${c}" style="display:flex">${I(ic[i]||ic.tak)}</i><span>${a}<small>${b}</small></span>${I(ic.ok)}</button>`;
const sh=(t,b)=>`<div class="sh"><h3>${t}</h3>${b}<button class="x" data-x aria-label="Kapat">${I(ic.x)}</button></div>`;
const opl=(L,at)=>`<div class="op">${L.map(([a,b],i)=>`<button data-${at}="${i}">${a}<small>${b}</small></button>`).join('')}</div>`;
const alts=(b,sag='')=>`<div class="sbas alt0"><button class="gr" data-geri>${I(geri)}Geri</button><span>${b}</span>${sag}</div>`,grB='<button class="gr" data-ger>'+I(geri)+'Geri</button>';
const seg=(L,v,at)=>`<div class="seg">${L.map(([k,t])=>`<button ${at}="${k}" class="${String(k)===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
const sat=(a,b,c='')=>`<div><span>${a}</span><b class="${c}">${b}</b></div>`,kt2=(a,b)=>`<div class="iki">${a}${b}</div>`,vaz='<button class="b2" data-x style="padding:0 22px">Vazgeç</button>';
const konf=(n=26)=>`<div class="konf" aria-hidden="true">${[...Array(n)].map((_,i)=>`<i style="left:${(i*37+5)%100}%;background:${['#ffc72c','#ff5d5d','#4fd08a','#5e8bff','#fff'][i%5]};animation-duration:${3+i%4}s;animation-delay:-${(i*.41).toFixed(1)}s"></i>`).join('')}</div>`;
// seçimi olan pencere düğmesi: de ile cevabı gösterir
const son=(m,ekran=1)=>{kapa();if(ekran)tazele();if(m)de(m)};
