// Shared by the English and Vietnamese pages. Page text comes from T, set in each page.
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// One puzzle a day; the "next" button moves on. Add ?q=0 to ?q=5 to open a given puzzle.
var P=T.puzzles,W=T.wins;
var G=$('#game'),B=$('.board',G),K=$('.keys',G),E=$('.end',G),qp=new URLSearchParams(location.search).get('q'),n=qp in P?+qp:Math.floor(Date.now()/864e5)%P.length,g,cur,over,won;
['QWERTYUIOP','ASDFGHJKL','<ZXCVBNM>'].forEach(function(r){var d=document.createElement('div');r.split('').forEach(function(c){var b=document.createElement('button');b.type='button';b.dataset.k=c;b.textContent=c=='<'?T.del:c=='>'?T.enter:c;
if(c=='<'||c=='>')b.className='w';d.appendChild(b)});K.appendChild(d)});
function start(){g=[];cur='';over=false;
var a=P[n].word;
$('.clue',G).textContent=P[n].clue;
$('.rule',G).textContent=a.length+T.rule;B.innerHTML='';for(var i=0;i<6;i++){var r=document.createElement('div');r.className='row';for(var j=0;j<a.length;j++){var t=document.createElement('span');t.className='tile';r.appendChild(t)}B.appendChild(r)}$$('button',K).forEach(function(b){b.classList.remove('hit','near','miss')});K.hidden=false;E.hidden=true}
function draw(){[].forEach.call(B.children[g.length].children,function(t,i){t.textContent=cur[i]||'';t.classList.toggle('f',!!cur[i])})}
function mark(w,a){var s=[],rest=a.split('');w.split('').forEach(function(c,i){if(c==a[i]){s[i]='hit';rest[i]=''}});w.split('').forEach(function(c,i){if(!s[i]){var k=rest.indexOf(c);s[i]=k<0?'miss':'near';
if(k>=0)rest[k]=''}});return s}
function press(k){if(over)return;
var a=P[n].word;
if(k=='<')cur=cur.slice(0,-1);
else if(k=='>'){if(cur.length<a.length){$('.rule',G).textContent=T.need+a.length+T.letters;
$('#say').textContent=$('.rule',G).textContent;
var w=B.children[g.length];w.classList.remove('shake');w.getBoundingClientRect();w.classList.add('shake');return}return submit(a)}else if(cur.length<a.length)cur+=k;
$('.rule',G).textContent=a.length+T.rule;draw()}
function submit(a){var s=mark(cur,a),row=B.children[g.length].children,names={hit:T.hit,near:T.near,miss:T.miss};s.forEach(function(c,i){row[i].classList.add(c,'turn');row[i].style.animationDelay=i*70+'ms';
var b=$('[data-k="'+cur[i]+'"]',K),o=['miss','near','hit'],h=o.filter(function(x){return b.classList.contains(x)})[0];
if(!h||o.indexOf(c)>o.indexOf(h)){b.classList.remove('miss','near');b.classList.add(c)}});
$('#say').textContent=cur.split('').map(function(c,i){return c+' '+names[s[i]]}).join(', ');g.push(cur);
var win=cur==a;cur='';
if(win||g.length==6){over=true;won=win;G.style.minHeight=G.offsetHeight+'px';setTimeout(function(){K.hidden=true;E.hidden=false;G.classList.add('done');
var f=$('img',E);f.src=f.src.replace(/avatar-\w+/,'avatar-'+(win?'win':'lost'));$('.share',E).textContent=T.share;
$('strong',E).textContent=win?W[g.length-1]:T.lost;
$('.why',E).textContent=(win?'':T.answer+a+'. ')+P[n].why;E.focus({preventScroll:true})},650)}}
K.onclick=function(e){var b=e.target.closest('button');
if(b)press(b.dataset.k)};
$('.next',E).onclick=function(){n=(n+1)%P.length;G.style.minHeight='';G.classList.remove('done');start();
$('button',K).focus({preventScroll:true})};
// The link opens the same puzzle, so a friend can play it too
$('.share',E).onclick=function(){var b=this,t=won?T.shareWin.replace('{n}',g.length):T.shareLost,u=$('link[rel=canonical]').href+'?q='+n;
if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t,url:u}).catch(function(){});
else navigator.clipboard.writeText(t+' '+u).then(function(){b.textContent=T.copied;$('#say').textContent=T.copied},function(){$('.why',E).textContent=t+' '+u})};
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;
var f=document.activeElement,r=G.getBoundingClientRect();
if(f!=document.body&&!G.contains(f)||r.bottom<80||r.top>innerHeight)return;
if(/^[a-z]$/i.test(e.key))press(e.key.toUpperCase());
else if(e.key=='Backspace')press('<');
else if(e.key=='Enter'&&(f==document.body||cur.length==P[n].word.length&&K.contains(f))){e.preventDefault();press('>')}});
start();
$$('.who button').forEach(function(b){b.onclick=function(){$$('.who button').forEach(function(x){x.setAttribute('aria-pressed',x==b)});
$('.quote blockquote').textContent=b.dataset.q;
$('.quote p').textContent=b.dataset.r}});
// The pixel portrait swaps to the real photo
$('.face').onclick=function(){this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')=='false')};
$$('.cats button').forEach(function(b){var s=$('svg',b);b.onclick=function(){s.classList.remove('hop');s.getBoundingClientRect();s.classList.add('hop')}});
// Skill inventory: the chosen slot fills the card with one real example.
var card=$('#card'),narrow=matchMedia('(max-width:900px)');
// On narrow screens the card sits right under the row it belongs to, so a tap shows its result.
function place(){var g=$('.slots [aria-pressed=true]').closest('.grp');narrow.matches?g.after(card):$('.bag').append(card)}
place();narrow.addEventListener('change',place);
$$('.slots button').forEach(function(b){b.onclick=function(){var y=b.getBoundingClientRect().top;$$('.slots button').forEach(function(x){x.setAttribute('aria-pressed',x==b)});
var d=b.dataset.d.split('|');card.className='card '+d[0];
$('.ic',card).innerHTML=$('svg',b).outerHTML;
$('h3',card).textContent=d[1];
$('h3+p',card).textContent=d[2];
$('.eg strong',card).textContent=d[3];
$('.eg span',card).textContent=d[4];
var a=$('a',card);a.setAttribute('href',d[5]);a.textContent=d[6];
place();scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})}});
$('a',card).onclick=function(){var t=$(this.getAttribute('href'));t.classList.remove('lit');t.getBoundingClientRect();t.classList.add('lit')};
$('.lang').onclick=function(){var c='';
$$('main section[id]').forEach(function(s){if(s.getBoundingClientRect().top<innerHeight/3)c='#'+s.id});this.href=this.getAttribute('href').split('#')[0]+c};
// Menu on small screens
var H=$('header'),M=$('.menu');
function menu(o){H.classList.toggle('open',o);M.setAttribute('aria-expanded',o)}
M.onclick=function(){menu(!H.classList.contains('open'))};
$('nav').onclick=function(e){if(e.target.closest('a'))menu(false)};
document.addEventListener('click',function(e){if(!H.contains(e.target))menu(false)});
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&H.classList.contains('open')){menu(false);M.focus()}});
