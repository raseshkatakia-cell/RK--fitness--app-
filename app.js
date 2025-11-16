
if('serviceWorker' in navigator){navigator.serviceWorker.register('/service-worker.js').catch(()=>{});}
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; const btn=document.getElementById('installBtn'); if(btn) btn.style.display='inline-block'; });
function tryInstall(){ if(deferredPrompt){ deferredPrompt.prompt(); deferredPrompt = null; const btn=document.getElementById('installBtn'); if(btn) btn.style.display='none'; } }
