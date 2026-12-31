// Headlines from Naharnet's Lebanon feed, refreshed every 10 minutes
const FEED=process.env.NEWS_FEED||'https://www.naharnet.com/tags/lebanon/en/feed.atom';
const decode=t=>t.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
function parse(xml){return (xml.match(/<(entry|item)[\s>][\s\S]*?<\/\1>/g)||[]).map(e=>{const title=decode(e.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]||'');const url=decode(e.match(/<link[^>]*href=["']([^"']+)["']/)?.[1]||e.match(/<link>([\s\S]*?)<\/link>/)?.[1]||'');return {title,url};}).filter(x=>x.title&&/^https?:\/\//.test(x.url)).slice(0,10);}
let items=[];
async function refresh(){try{const r=await fetch(FEED,{signal:AbortSignal.timeout(10000),headers:{'User-Agent':'BarElias news reader'}});if(!r.ok)throw new Error('HTTP '+r.status);const next=parse(await r.text());if(next.length)items=next;}catch(e){console.warn('News feed:',e.message);}}
module.exports={parse,start(app){refresh();setInterval(refresh,600000);app.get('/api/news',(q,res)=>res.json(items));}};
