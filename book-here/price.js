/* Is There a Book Here: launch price countdown. END is 1 fixed moment for everybody, Jan 3 2027 19:00 Prague time. AFTER = texts once it has passed. */
(function(){
var END=Date.UTC(2027,0,3,18,0,0),AFTER={price:'Ask me',note:'The launch price has ended. Write to me and I&#8217;ll tell you the new one.',sticky:'Personal report',which:'This one'};
var bh=function(){return document.querySelectorAll('[data-bh]')},cd=function(){return document.querySelectorAll('[data-cd]')},iv;
function each(l,f){[].forEach.call(l,f)}
function tick(){var s=Math.ceil((END-Date.now())/1e3);
if(s<=0){each(cd(),function(e){e.hidden=true});each(bh(),function(e){var v=AFTER[e.getAttribute('data-bh')];if(v)e.innerHTML=v});clearInterval(iv);return}
var v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60},n={d:'day',h:'hour',m:'minute',s:'second'};
each(cd(),function(e){e.hidden=false;each(e.querySelectorAll('[data-u]'),function(b){var k=b.getAttribute('data-u');if(b.textContent!==''+v[k])b.textContent=v[k];b.nextSibling.textContent=n[k]+(v[k]===1?'':'s')})})}
tick();iv=setInterval(tick,1000);
})();
