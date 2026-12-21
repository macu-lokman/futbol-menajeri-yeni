// ===== oyunu başlatır: kayıt, ekran ölçüsü, geri tuşu, arka plana geçince kayıt =====
(()=>{ayarYaz();kayitOku();if(S)GL=S.lg;
olc();addEventListener('resize',olc);addEventListener('orientationchange',()=>setTimeout(olc,250));
// ekran klavyesi kapanınca ölçüyü yenile
document.addEventListener('focusout',()=>setTimeout(olc,300));
git('f38');
// telefonun geri tuşu ve kenardan kaydırma: oyundan çıkmaz, bir adım geri gider
try{history.pushState({fm:1},'');addEventListener('popstate',()=>{history.pushState({fm:1},'');geriT()})}catch(e){}
document.addEventListener('keydown',e=>{if(e.key==='Escape')geriT()});
// arka plana geçince ve kapanırken hemen kaydet
document.addEventListener('visibilitychange',()=>{if(document.hidden)kaydet()});addEventListener('pagehide',kaydet);
// her 10 dakikada bir yedek: ana kayıt bozulursa yedekten açılır
setInterval(()=>{if(!document.hidden)yedekle()},600000);
// çift dokunuşla yakınlaşmayı engelle
let son=0;document.addEventListener('touchend',e=>{const t=Date.now();if(t-son<300&&!e.target.closest('input'))e.preventDefault();son=t},{passive:false});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input'))e.preventDefault()});
// çevrimdışı oynamak için
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.addEventListener('error',e=>{window.SONHATA=String(e.error&&e.error.stack||e.message)});
})();
