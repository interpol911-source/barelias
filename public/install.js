(()=>{const b=document.getElementById('install'),ios=/iphone|ipad|ipod/i.test(navigator.userAgent),installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone;let prompt=null;
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(console.warn);
if(installed)return;if(ios)b.hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;b.hidden=false;});
addEventListener('appinstalled',()=>b.hidden=true);
b.onclick=async()=>{if(prompt){prompt.prompt();await prompt.userChoice;prompt=null;b.hidden=true;}else alert('In Safari, tap Share, then Add to Home Screen.');};})();
