(function(){
var A="241FC1D3-C504-48A8-98B0-E63FB0BD25D3",ls=null;try{ls=window.localStorage}catch(e){}
function get(k){try{return ls&&ls.getItem(k)}catch(e){return null}}
function set(k,v){try{ls&&ls.setItem(k,v)}catch(e){}}
if(/[?&]me=1/.test(location.search))set('jwf-me','1');
function send(type){if(!A||get('jwf-me'))return;
var b={appID:A,namespace:'com.jumpeikurata.overnights',type:type,url:location.href,referrer:document.referrer,locale:navigator.language,isTestMode:location.hostname==='jumpei-kurata.github.io'?'false':'true'};
try{fetch('https://nom.telemetrydeck.com/v3/w/',{method:'POST',mode:'cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)}).catch(function(){})}catch(e){}}
send('pageview');
var w=document.getElementById('want');
function show(n){w.querySelectorAll('[data-step]').forEach(function(d){d.hidden=d.getAttribute('data-step')!==String(n)})}
if(w){if(get('jwf-answer'))show(3);
w.addEventListener('click',function(e){var g=e.target.getAttribute('data-go');if(!g)return;
send('Want.'+g);
if(g==='want'){show(2)}else{set('jwf-answer',g);show(3)}})}
var can='speechSynthesis' in window;
document.querySelectorAll('.say').forEach(function(b){if(!can){b.remove();return}
b.addEventListener('click',function(){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(b.getAttribute('data-say'));u.lang='ja-JP';u.rate=.85;
var vs=speechSynthesis.getVoices().filter(function(x){return /^ja/i.test(x.lang)}),v=vs.filter(function(x){return /Kyoko|O-ren|Google/i.test(x.name)})[0]||vs[0];if(v)u.voice=v;speechSynthesis.speak(u)})});
document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)})})});
})();