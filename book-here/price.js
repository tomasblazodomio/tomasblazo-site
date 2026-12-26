/* Is There a Book Here: the price switches by itself after 2 payments. STATUS = web app address of the small Google script, it returns {"paid":n}. */
(function(){
var STATUS='',T={"2": {"price": "$287", "slip": "<b>$287 for the first 2 writers. After that it&#8217;s $387.</b> Asking is free. You pay only after I say yes to your project.", "note": "for the first 2 writers, then $387", "sticky": "First 2 writers &middot; $287", "which": "This one, $287"}, "1": {"price": "$287", "slip": "<b>1 spot left at $287. After that it&#8217;s $387.</b> Asking is free. You pay only after I say yes to your project.", "note": "1 spot left at this price, then $387", "sticky": "1 spot left &middot; $287", "which": "This one, $287"}, "0": {"price": "$387", "slip": "<b>$387 for the whole review.</b> Asking is free. You pay only after I say yes to your project.", "note": "for the whole review", "sticky": "Personal review &middot; $387", "which": "This one, $387"}},BUILT=2,q=/[?&]paid=([0-9])/.exec(location.search);
function put(paid){var left=Math.min(BUILT,Math.max(0,2-paid)),t=T[left];if(left===BUILT)return;[].forEach.call(document.querySelectorAll('[data-bh]'),function(e){var v=t[e.getAttribute('data-bh')];if(v)e.innerHTML=v})}
if(q)return put(+q[1]);
if(!STATUS||!BUILT)return;
try{var c=JSON.parse(sessionStorage.getItem('bh_paid'));if(c&&Date.now()-c.t<3e5)return put(c.n)}catch(e){}
fetch(STATUS).then(function(r){return r.json()}).then(function(j){var n=+j.paid;if(!(n>=0))return;put(n);try{sessionStorage.setItem('bh_paid',JSON.stringify({n:n,t:Date.now()}))}catch(e){}}).catch(function(){});
})();
