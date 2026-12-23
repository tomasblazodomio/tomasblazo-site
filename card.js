/* Small offer card. After 60 s of reading and half the page. One card per visit, the same card at most once per 7 days. Test: ?card=1 */
(function(){
var K='tb_card_v2',t=/[?&]card=1/.test(location.search),n=new Date(),
end=new Date('2026-12-25T23:59:00+01:00'),home=/\/tools\//.test(location.pathname)?'../../':(location.pathname.split('/').filter(function(x){return x&&x.indexOf('.')<0}).length?'../':''),
path=location.pathname,V=n<end,
vault={id:'vault',u:'vault/',im:'card-vault.jpg',h:'The Christmas Vault closes December 25.',p:'4 programs to finish, open and sell your book. $147 until then.',b:"See what's inside"},
bundle={id:'vault_bundle',u:'vault/',im:'card-vault.jpg',h:'4 programs in 1 box?',p:'Finish, First 10 Pages, the Launch System and the ebook pack. $147 together, until December 25.',b:'Compare the Vault'},
self={id:'self_publish',u:'self-publish/',im:'card-self.jpg',h:'Publishing it yourself?',p:'My audio course walks you through it the way a publisher would do it.',b:'See the course'},
video={id:'free_video',u:'second-eyes/',im:'card-video.jpg',h:'Not ready to pay for an edit?',p:'My free 6 minute video shows you how to do about 80% of it yourself.',b:'Watch it free'},
test={id:'free_test',u:'tools/manuscript/',im:'card-test.jpg',h:'Not sure your book is ready?',p:'Take my free manuscript test first. No email needed.',b:'Take the test'},
list={id:'checklist',u:'second-eyes/5-passes-checklist.pdf',im:'card-video.jpg',h:"Don't forget the checklist.",p:'All 5 passes on 1 page. Free, print it and tick it off.',b:'Open the PDF'},
o=/^\/(vault|self-publish)\//.test(path)?(path.indexOf('/vault')===0&&!V?self:null):/^\/editing\//.test(path)?video:/^\/sell-your-book\//.test(path)?test:/^\/second-eyes\//.test(path)?list:/^\/(audio-program|finish-program|first-10-pages|ebooks|programs)\//.test(path)?(V?bundle:self):(V?vault:self);
if(!o)return;K+='_'+o.id;
try{if(!t&&(sessionStorage.getItem('tb_card_s')||+localStorage.getItem(K)>Date.now()-6048e5))return}catch(e){}
function ev(a){if(window.gtag)gtag('event','promo_card_'+a,{promo_name:o.id,page_path:location.pathname})}
var sec=0,deep=false;
function depth(){var d=document.documentElement,m=d.scrollHeight-innerHeight;if(m<innerHeight*.6||scrollY/m>=.5)deep=true}
addEventListener('scroll',depth,{passive:true});
function busy(){var a=document.activeElement;var v=document.querySelector('video');return (v&&!v.paused&&!v.ended)||document.querySelector('dialog[open]')||document.getElementById('tb-cookie')||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='range')}
var iv=setInterval(function(){if(document.hidden)return;sec++;if(sec%5===0)depth();if((t&&sec>0||sec>=60&&deep)&&!busy()){clearInterval(iv);show()}},1000);
function show(){
var s=document.createElement('style');s.textContent='#tb-card{position:fixed;right:20px;bottom:20px;z-index:70;width:372px;max-width:calc(100vw - 24px);display:grid;grid-template-columns:104px 1fr;gap:16px;background:#fffaf1;color:#2a211a;border:1px solid #d9ccb8;border-top:4px solid #dba35c;border-radius:12px;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);font:16px/1.4 "Instrument Sans",Arial,sans-serif;animation:tbc .45s cubic-bezier(.2,.8,.2,1)}#tb-card img{width:104px;height:104px;border-radius:8px;display:block}#tb-card strong{display:block;font:600 20px/1.15 Newsreader,Georgia,serif;padding-right:30px;margin:0 0 6px;color:#2a211a}#tb-card p{margin:0 0 12px;font-size:15px;color:#584a3c}#tb-card a{display:inline-block;background:#dba35c;color:#1a1208;font-weight:700;font-size:15px;text-decoration:none;border-radius:6px;padding:11px 16px}#tb-card a:hover{background:#e8b673}#tb-card button{position:absolute;top:2px;right:2px;width:44px;height:44px;border:0;background:none;color:#584a3c;font:400 26px/1 Arial,sans-serif;cursor:pointer}#tb-card a:focus-visible,#tb-card button:focus-visible{outline:3px solid #a34d1c;outline-offset:2px}@keyframes tbc{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#tb-card{animation:none}}@media(max-width:860px){#tb-card.up{bottom:88px}}@media(max-width:520px){#tb-card{right:12px;left:12px;width:auto;grid-template-columns:76px 1fr;gap:13px;padding:13px}#tb-card:not(.up){bottom:12px}#tb-card img{width:76px;height:76px}#tb-card strong{font-size:18.5px}#tb-card p{margin-bottom:10px}}';
document.head.appendChild(s);
var c=document.createElement('aside');c.id='tb-card';c.setAttribute('aria-label','Offer');if(document.querySelector('.sticky,.mbar'))c.className='up';
c.innerHTML='<img src="'+home+o.im+'" alt="" width="104" height="104"><div><strong>'+o.h+'</strong><p>'+o.p+'</p><a href="'+home+o.u+'">'+o.b+' &rarr;</a></div><button type="button" aria-label="Close">&times;</button>';
function seen(){try{localStorage.setItem(K,Date.now());sessionStorage.setItem('tb_card_s','1')}catch(e){}}
c.querySelector('button').onclick=function(){ev('close');c.remove()};c.querySelector('a').onclick=function(){ev('click')};
document.body.appendChild(c);if(!t)seen();ev('view');
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&c.parentNode&&!document.querySelector('dialog[open]'))c.remove()});
}
})();
