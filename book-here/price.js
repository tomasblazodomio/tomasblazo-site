/* Is There a Book Here: price texts. STATUS = web app address of the small Google script, it returns {"paid":n}. */
(function(){
var STATUS='',T={"2": {"price": "$287", "note": "for the whole report. The price will be going up.", "sticky": "Personal report &middot; $287", "which": "This one, $287"}, "1": {"price": "$287", "note": "for the whole report. The price will be going up.", "sticky": "Personal report &middot; $287", "which": "This one, $287"}, "0": {"price": "$287", "note": "for the whole report. The price will be going up.", "sticky": "Personal report &middot; $287", "which": "This one, $287"}},BUILT=1,q=/[?&]paid=([0-9])/.exec(location.search);
function put(paid){var left=Math.min(BUILT,Math.max(0,2-paid)),t=T[left];if(left===BUILT)return;[].forEach.call(document.querySelectorAll('[data-bh]'),function(e){var v=t[e.getAttribute('data-bh')];if(v)e.innerHTML=v})}
if(q)return put(+q[1]);
if(!STATUS||!BUILT)return;
try{var c=JSON.parse(sessionStorage.getItem('bh_paid'));if(c&&Date.now()-c.t<3e5)return put(c.n)}catch(e){}
fetch(STATUS).then(function(r){return r.json()}).then(function(j){var n=+j.paid;if(!(n>=0))return;put(n);try{sessionStorage.setItem('bh_paid',JSON.stringify({n:n,t:Date.now()}))}catch(e){}}).catch(function(){});
})();
