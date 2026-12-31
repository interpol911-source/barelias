(()=>{const list=document.getElementById('news');
async function load(){try{const items=await (await fetch('/api/news')).json();if(!items.length)throw 0;list.replaceChildren(...items.map(n=>{const li=document.createElement('li'),a=document.createElement('a');a.href=n.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=n.title;li.append(a);return li;}));}catch{if(!list.querySelector('a'))list.firstElementChild.textContent='News is not available right now.';}}
load();setTimeout(load,15000);setInterval(load,300000);})();
