/* The Second Pair of Eyes: $339 until Jan 3 2027 19:00 Prague time, then $449. Swaps every $339 on the page. */
(function(){
var END=Date.UTC(2027,0,3,18,0,0),A='$339',B='$449';
function go(){
[].forEach.call(document.querySelectorAll('[data-until]'),function(e){e.hidden=true});
var w=document.createTreeWalker(document.body,4),n;while(n=w.nextNode()){if(n.nodeValue.indexOf(A)>-1&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))n.nodeValue=n.nodeValue.split(A).join(B)}
[].forEach.call(document.querySelectorAll('[data-price],[data-l]'),function(e){['data-price','data-l'].forEach(function(k){if(e.getAttribute(k)===A)e.setAttribute(k,B)})})}
var left=END-Date.now();if(left<=0)go();else if(left<2147483647)setTimeout(go,left+500);
})();
