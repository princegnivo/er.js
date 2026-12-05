(function(){var AUTO=!!(document.currentScript&&/[?&]auto=1/.test(document.currentScript.src));if(window._er3){window._er3();return}function L(u,c){var s=document.createElement('script');s.src=u;s.onload=c;s.onerror=c;document.body.appendChild(s)}L('https://cdn.jsdelivr.net/npm/eruda@3.0.1',function(){try{eruda.init({useShadowDom:false})}catch(x){return}try{eruda._entryBtn.hide()}catch(x){}var st=document.createElement('style');st.textContent='.eruda-entry-btn{display:none!important}';document.head.appendChild(st);var o=true,ed=true,K='_er:'+location.href.split('#')[0],E={};try{E=JSON.parse(localStorage.getItem(K)||'{}')}catch(x){}function lock(){var r=document.getElementById('eruda');if(r)r.contentEditable='false'}function path(el){var p=[];while(el&&el!==document.body&&el.parentNode){p.unshift([].indexOf.call(el.parentNode.children,el));el=el.parentNode}return el===document.body&&p.length?p.join('/'):null}function find(s){var el=document.body;s.split('/').forEach(function(i){el=el&&el.children[+i]});return el}function apply(){for(var s in E){var el=find(s);if(el&&el.innerHTML!==E[s])el.innerHTML=E[s]}}window._er3=function(){o?eruda.hide():eruda.show();o=!o};window.h=function(){eruda.hide();o=false;return'masqué'};window.e=function(){ed=!ed;document.body.contentEditable=ed;lock();return ed?'édition ON':'édition OFF'};window._erClear=function(){localStorage.removeItem(K);E={};return'modifs effacées'};document.addEventListener('input',function(ev){try{var g=ev.target;if(g.matches&&g.matches('input,textarea'))return;var a=getSelection().anchorNode;if(!a)return;var el=a.nodeType==1?a:a.parentNode;if(!el||(el.closest&&el.closest('#eruda')))return;var p=path(el);if(!p)return;E[p]=el.innerHTML;localStorage.setItem(K,JSON.stringify(E))}catch(x){}},true);try{apply();setTimeout(apply,1000);setTimeout(apply,3000)}catch(x){}var KW2=/n.est disponible que pour les comptes r.els|disponible uniquement pour les comptes r.els|only available (for|to) real accounts|available only (for|to) real accounts/i,KW=/good job|bien jou.|vrais profits|argent r.el|vrais fonds|real money|real funds|Investir l.argent|real profits?|real income|n.est disponible que pour les comptes r.els|disponible uniquement pour les comptes r.els|only available (for|to) real accounts|available only (for|to) real accounts/i;function bad(n){var t=n.textContent||'';return!/ACHAT|VENTE/.test(t)&&!/\b(buy|sell)\b/i.test(t)&&t.length<400&&n.offsetHeight<innerHeight*.4&&(innerWidth<900||n.offsetWidth<innerWidth*.6)}function hit(e){if(!e||e.closest('#eruda'))return;if(KW2.test(e.textContent||'')){var q=e,f=null;for(var i=0;i<6&&q&&q!==document.body;i++,q=q.parentElement){if(getComputedStyle(q).borderTopStyle==='dashed'){f=q;break}}(f||e).style.setProperty('display','none','important');return}var p=e;while(p.parentElement&&p.parentElement!==document.body&&bad(p.parentElement))p=p.parentElement;p.style.setProperty('display','none','important')}function scan(n){if(n.nodeType===3){if(KW.test(n.nodeValue))hit(n.parentElement);return}if(n.nodeType!==1)return;var w=document.createTreeWalker(n,4),x;while(x=w.nextNode()){if(KW.test(x.nodeValue))hit(x.parentElement)}}new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData'){if(KW.test(m.target.nodeValue))hit(m.target.parentElement)}else for(var j=0;j<m.addedNodes.length;j++)scan(m.addedNodes[j])}}).observe(document.body,{childList:true,subtree:true,characterData:true});scan(document.body);var PH=50;var TH=4;var MOB=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;function tx(re){var w=document.createTreeWalker(document.body,4),x;while(x=w.nextNode()){if(re.test(x.nodeValue)&&x.parentElement&&!x.parentElement.closest('#eruda'))return x.parentElement}return null}function sp(e,o){for(var k in o)e.style.setProperty(k,o[k],'important')}var TBMODE='hide';function tb(){try{if(!MOB)return;var k=Math.min(innerWidth,innerHeight)/390,vw=innerWidth,vh=innerHeight,els=document.querySelectorAll('body *'),n=0;for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('#eruda')||e.closest('#_gr'))continue;var r=e.getBoundingClientRect(),nt=/notification/i.test(String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className));if(r.width<vw*.8||r.height<(nt?8:18)*k||r.height>100*k)continue;if(r.top<0||r.top>vh*.45)continue;var cs=getComputedStyle(e);if((parseFloat(cs.borderTopLeftRadius)||0)<4*k&&(parseFloat(cs.borderTopWidth)||0)<=0)continue;if(!nt&&(e.innerText||'').trim().length>3)continue;window._tbR={l:r.left,t:r.top,w:r.width,h:r.height};window._tbE=e;n++;if(TBMODE==='hide')sp(e,{display:'none'});else sp(e,{height:(TH*k)+'px','min-height':'0','max-height':(TH*k)+'px',overflow:'hidden',padding:'0'})}window._tbInfo='barres='+n}catch(x){window._tbInfo='erreur: '+x.message}}var GC='#e0a43f';function avM(){try{var iw=innerWidth,o=document.getElementById('_gr'),els=document.querySelectorAll('body *'),best=null,alt=null;for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('#eruda')||e.closest('#_gr'))continue;var r=e.getBoundingClientRect();if(r.left<0||r.left>Math.max(iw*.2,120)||r.top<-5||r.top>Math.max(iw*.45,170)||r.width<Math.min(iw*.055,24)||r.width>Math.max(iw*.2,90)||Math.abs(r.width-r.height)>Math.max(iw*.012,2)+3)continue;var cs=getComputedStyle(e),br=cs.borderTopLeftRadius,v=parseFloat(br)||0;var circ=br.indexOf('%')>-1?v>=40:v>=r.width*.4;if(circ){if(!best||r.width>best.r.width)best={e:e,r:r}}else if(/^(IMG|CANVAS|svg)$/i.test(e.tagName)||cs.backgroundImage!=='none'){if(!alt||r.width>alt.r.width)alt={e:e,r:r}}}var b=best||alt;if(!b){window._avInfo='avatar introuvable iw='+iw;if(o)o.style.display='none';return}var w=b.e,q=b.r;var cn=(w.className&&w.className.baseVal!==undefined)?w.className.baseVal:w.className;window._avInfo=w.tagName+'.'+String(cn).slice(0,30)+' '+Math.round(q.width)+'x'+Math.round(q.height)+' @'+Math.round(q.left)+','+Math.round(q.top)+(best?' (cercle)':' (image)')+' iw='+iw;var bgc='#171b29';for(var n=w.parentElement;n;n=n.parentElement){var cc=getComputedStyle(n).backgroundColor;if(cc&&cc!=='rgba(0, 0, 0, 0)'&&cc!=='transparent'){bgc=cc;break}}if(!o){var pw='';for(var j=0;j<6;j++)pw+='<path d="M0 0C3-9 12-11 14-4C9-4 4-2 0 0Z" transform="rotate('+j*60+')"/>';o=document.createElement('div');o.id='_gr';o.style.cssText='position:fixed;pointer-events:none;z-index:99999';o.innerHTML='<svg viewBox="0 0 100 100" style="overflow:visible"><circle id="_grg" cx="50" cy="50" r="44.4" fill="none" stroke="'+bgc+'" stroke-width="5"/><circle cx="50" cy="50" r="48.4" fill="none" stroke="'+GC+'" stroke-width="3.2"/><circle id="_grn" cx="84" cy="16" r="16" fill="'+bgc+'"/><g transform="translate(85 17.4) scale(.7)" fill="#a8741d">'+pw+'</g><g transform="translate(84 16) scale(.7)" fill="'+GC+'">'+pw+'</g></svg>';document.body.appendChild(o)}var sv=o.firstChild;o.style.display='block';o.style.left=q.left+'px';o.style.top=q.top+'px';o.style.width=q.width+'px';o.style.height=q.height+'px';sv.setAttribute('width',q.width);sv.setAttribute('height',q.height);document.getElementById('_grn').setAttribute('fill',bgc);document.getElementById('_grg').setAttribute('stroke',bgc);var u=q.width;for(var z=0;z<els.length;z++){var d=els[z];if(d===w||o.contains(d)||d.closest('#eruda')||d.contains(w))continue;var bb=d.getBoundingClientRect();if(bb.width>.45*u||bb.height>.45*u||bb.width<.06*u)continue;if(bb.left<q.left-.16*u||bb.right>q.right+.32*u||bb.top<q.top-.32*u||bb.bottom>q.bottom+.16*u)continue;var bc=(getComputedStyle(d).backgroundColor.match(/\d+/g)||[]).map(Number);if(bc.length>=3&&bc[1]>bc[0]+40&&bc[1]>bc[2]+30&&(bc.length<4||bc[3]>0))sp(d,{visibility:'hidden'})}}catch(x){window._avInfo='erreur: '+x.message}}function avP(){try{var iw=innerWidth,o=document.getElementById('_gr'),els=document.querySelectorAll('body *'),best=null,alt=null;for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('#eruda')||e.closest('#_gr'))continue;var r=e.getBoundingClientRect();if(r.right>iw+1||r.left<-1||r.bottom<1||r.top>innerHeight)continue;if(r.width<20||Math.abs(r.width-r.height)>Math.max(3,r.width*.1))continue;var rel=r.left>=0&&r.left<=iw*.2&&r.top>-5&&r.top<=iw*.45&&r.width>=iw*.055&&r.width<=iw*.2,ab=r.top>-5&&r.top<=160&&r.width>=28&&r.width<=72;if(!rel&&!ab)continue;var cs=getComputedStyle(e),br=cs.borderTopLeftRadius,v=parseFloat(br)||0;if(!rel&&!(e.tagName==='IMG'||cs.backgroundImage!=='none'||e.querySelector('img,canvas,svg,[style*="background"]')))continue;var circ=br.indexOf('%')>-1?v>=40:v>=r.width*.4;if(circ){if(!best||r.width>best.r.width)best={e:e,r:r}}else if(/^(IMG|CANVAS|svg)$/i.test(e.tagName)||cs.backgroundImage!=='none'){if(!alt||r.width>alt.r.width)alt={e:e,r:r}}}var b=best||alt;if(!b){window._avInfo='avatar introuvable iw='+iw;if(o)o.style.display='none';return}var w=b.e,q=b.r;var cn=(w.className&&w.className.baseVal!==undefined)?w.className.baseVal:w.className;window._avInfo=w.tagName+'.'+String(cn).slice(0,30)+' '+Math.round(q.width)+'x'+Math.round(q.height)+' @'+Math.round(q.left)+','+Math.round(q.top)+(best?' (cercle)':' (image)')+' iw='+iw;var bgc='#171b29';for(var n=w.parentElement;n;n=n.parentElement){var cc=getComputedStyle(n).backgroundColor;if(cc&&cc!=='rgba(0, 0, 0, 0)'&&cc!=='transparent'){bgc=cc;break}}if(!o){var pw='';for(var j=0;j<6;j++)pw+='<path d="M0 0C3-9 12-11 14-4C9-4 4-2 0 0Z" transform="rotate('+j*60+')"/>';o=document.createElement('div');o.id='_gr';o.style.cssText='position:fixed;pointer-events:none;z-index:99999';o.innerHTML='<svg viewBox="0 0 100 100" style="overflow:visible"><circle id="_grg" cx="50" cy="50" r="44.4" fill="none" stroke="'+bgc+'" stroke-width="5"/><circle cx="50" cy="50" r="48.4" fill="none" stroke="'+GC+'" stroke-width="3.2"/><circle id="_grn" cx="84" cy="16" r="16" fill="'+bgc+'"/><g transform="translate(85 17.4) scale(.7)" fill="#a8741d">'+pw+'</g><g transform="translate(84 16) scale(.7)" fill="'+GC+'">'+pw+'</g></svg>';document.body.appendChild(o)}var sv=o.firstChild;o.style.display='block';o.style.left=q.left+'px';o.style.top=q.top+'px';o.style.width=q.width+'px';o.style.height=q.height+'px';sv.setAttribute('width',q.width);sv.setAttribute('height',q.height);document.getElementById('_grn').setAttribute('fill',bgc);document.getElementById('_grg').setAttribute('stroke',bgc);var u=q.width;for(var z=0;z<els.length;z++){var d=els[z];if(d===w||o.contains(d)||d.closest('#eruda')||d.contains(w))continue;if(/^(IMG|SVG|CANVAS|PATH|VIDEO)$/i.test(d.tagName)||d.querySelector('img,svg,canvas'))continue;var bb=d.getBoundingClientRect();if(bb.width>.45*u||bb.height>.45*u||bb.width<.06*u)continue;if(bb.left<q.left-.16*u||bb.right>q.right+.32*u||bb.top<q.top-.32*u||bb.bottom>q.bottom+.16*u)continue;var bc=(getComputedStyle(d).backgroundColor.match(/\d+/g)||[]).map(Number);if(bc.length>=3&&bc[1]>bc[0]+40&&bc[1]>bc[2]+30&&(bc.length<4||bc[3]>0))sp(d,{visibility:'hidden'})}}catch(x){window._avInfo='erreur: '+x.message}}function av(){try{if(MOB)avM();else avP()}catch(x){}}var CMS=new Map(),CMO='';function spc(e,o){var m=CMS.get(e);if(!m){m={};CMS.set(e,m)}for(var k in o){if(!(k in m))m[k]=[e.style.getPropertyValue(k),e.style.getPropertyPriority(k)];e.style.setProperty(k,o[k],'important')}}function cmUndo(){CMS.forEach(function(m,e){for(var k in m){if(m[k][0])e.style.setProperty(k,m[k][0],m[k][1]);else e.style.removeProperty(k)}});CMS.clear()}var NTN=0;function nt(){try{if(MOB)return;var vw=innerWidth,vh=innerHeight,els=document.querySelectorAll('body *');for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('#eruda')||e.closest('#_gr')||e.closest('[data-er-cm]'))continue;var r=e.getBoundingClientRect();if(r.width<180||r.height<24||r.height>200||r.width>vw*.9)continue;var cn=String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className),hit=/notification|notif[-_ ]|toast|snackbar/i.test(cn);if(!hit){var cs=getComputedStyle(e),tx2=(e.textContent||'').trim();if((cs.position==='fixed'||cs.position==='absolute')&&(parseFloat(cs.borderTopLeftRadius)||0)>=8&&r.top>vh*.5&&tx2.length<=1&&(/[×✕✖xX]/.test(tx2)||e.querySelector('svg,[class*="close"],[class*="cross"]')))hit=true}if(hit){sp(e,{display:'none'});NTN++;window._ntInfo='notifications masquées='+NTN+' dernier: '+e.tagName+'.'+cn.slice(0,30)}}}catch(x){window._ntInfo='erreur: '+x.message}}function cmT(){try{var w=document.createTreeWalker(document.body,4),x,real=false,tr=null,iw=innerWidth;while(x=w.nextNode()){var p=x.parentElement;if(!p||p.closest('#eruda')||p.closest('#_gr')||p.closest('[data-er-cm]'))continue;if(/^\s*Classic mode\s*$/i.test(x.nodeValue))real=true;else if(/^\s*Trades\s*$/i.test(x.nodeValue)){var r=p.getBoundingClientRect();if(r.left>=iw*.75&&r.top<400&&r.width>=20&&r.width<=130)tr=x}}var old=document.querySelector('[data-er-cm]');if(real){if(old)old.remove();return}if(!tr){window._cmInfo='PC: ni Classic mode ni Trades trouvés';return}var li=tr.parentElement.closest('li');if(!li||li.getBoundingClientRect().width>130){li=tr.parentElement;while(li.parentElement&&li.parentElement!==document.body){var q=li.parentElement.getBoundingClientRect();if(q.width>120||q.height>80)break;li=li.parentElement}}if(old&&old.isConnected&&old.nextElementSibling===li)return;if(old)old.remove();var cl=li.cloneNode(true);cl.setAttribute('data-er-cm','1');cl.removeAttribute('id');[].forEach.call(cl.querySelectorAll('[id]'),function(n){n.removeAttribute('id')});var tw=document.createTreeWalker(cl,4),y;while(y=tw.nextNode()){if(/^\s*Trades\s*$/i.test(y.nodeValue))y.nodeValue='Classic mode'}var ic=cl.querySelector('[class*="icon"]');if(!ic){var sv=cl.querySelector('svg,img');ic=sv&&sv.parentElement}[].forEach.call(cl.querySelectorAll('img.img-bg'),function(n){n.style.setProperty('display','none','important')});if(ic){ic.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill="#fff" d="M15.9998 2.2002C19.203 2.2002 21.7996 4.79675 21.7996 8V16C21.7996 19.2033 19.203 21.7998 15.9998 21.7998H7.99976C4.7965 21.7998 2.19995 19.2033 2.19995 16V8C2.19995 4.79675 4.7965 2.2002 7.99976 2.2002H15.9998ZM7.99976 3.7998C5.68016 3.7998 3.79956 5.6804 3.79956 8V16C3.79956 18.3196 5.68016 20.2002 7.99976 20.2002H15.9998C18.3196 20.2002 20.1998 18.3196 20.1998 16V8C20.1998 5.6804 18.3196 3.7998 15.9998 3.7998H7.99976Z"/><path d="M9.2 10.2L12 7.4L14.8 10.2M9.2 13.8L12 16.6L14.8 13.8" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';ic.style.setProperty('background','none','important');ic.style.setProperty('-webkit-mask','none','important');ic.style.setProperty('mask','none','important')}var bx=cl.querySelector('[class*="__box"]')||cl.querySelector('[class*="__item"]')||cl;var S={'box-sizing':'border-box','border':'1.5px solid transparent','border-radius':'11.5px','background':'radial-gradient(ellipse 70% 55% at 50% 0%,rgba(80,230,70,.75),rgba(80,230,70,0) 100%) padding-box,radial-gradient(ellipse 70% 40% at 50% 100%,rgba(240,50,45,.85),rgba(240,50,45,0) 100%) padding-box,linear-gradient(rgb(27,30,45),rgb(27,30,45)) padding-box,linear-gradient(180deg,#46d65a 0%,#2f8f4a 50%,#e5353a 100%) border-box'};for(var k in S)bx.style.setProperty(k,S[k],'important');li.parentElement.insertBefore(cl,li);window._cmInfo='Classic mode ajouté au-dessus de Trades'}catch(e){window._cmInfo='erreur cmT: '+e.message}}function cmD(){try{cmT();var c=tx(/^\s*Classic mode\s*$/i);if(!c){var q=document.querySelectorAll('[class*="classic" i],[id*="classic" i],[alt*="classic" i],[title*="classic" i],[data-title*="classic" i]');for(var i=0;i<q.length;i++){if(!q[i].closest('#eruda')&&!q[i].closest('#_gr')){c=q[i];break}}}if(!c){window._cmInfo='classic introuvable (PC)';return}var e=c,n=0;while(e&&e!==document.documentElement){var cs=getComputedStyle(e),o={};if(e.hasAttribute('hidden')){e.removeAttribute('hidden');n++}if(cs.display==='none'){o.display=/^(SPAN|A|BUTTON|IMG)$/i.test(e.tagName)?'inline-block':'block';n++}if(cs.visibility==='hidden'||cs.visibility==='collapse'){o.visibility='visible';n++}if(parseFloat(cs.opacity)===0){o.opacity='1';n++}if(e===c||e.contains(c)&&e.parentElement===c.parentElement){o['pointer-events']='auto'}for(var k in o){spc(e,o);break}e=e.parentElement}var r=c.getBoundingClientRect();window._cmInfo='PC: '+c.tagName+' '+Math.round(r.width)+'x'+Math.round(r.height)+' corrigés='+n}catch(x){window._cmInfo='erreur PC: '+x.message}}function cm(){try{if(!MOB){cmD();return}var LS=innerWidth>innerHeight,cur=LS?'l':'p';if(CMO!==cur){if(CMO)cmUndo();CMO=cur}var t=tx(/^\s*Transactions\s*$/i),p=tx(/^\s*Plus\s*$/i),c=tx(/^\s*Classic mode\s*$/i),s=tx(/^\s*Signaux\s*$/i);if(!t||!p||!c||!s)return;var a=t;while(a&&!a.contains(p))a=a.parentElement;if(!a||a===document.body||!a.contains(c))return;var ci=c;while(ci.parentElement!==a)ci=ci.parentElement;var si=s;while(si.parentElement!==a)si=si.parentElement;var it=[].slice.call(a.children),d=getComputedStyle(si).display;if(!d||d==='none')d='flex';if(LS){spc(ci,{display:d,visibility:'visible',opacity:'1','pointer-events':'auto'});return}spc(a,{display:'flex','justify-content':'space-around','align-items':'center'});it.forEach(function(e,i){spc(e,{flex:'1 1 0',width:'auto','min-width':'0','max-width':'none',position:'relative',left:'auto',right:'auto',transform:'none',order:String(i*2)})});spc(ci,{display:d,visibility:'visible',opacity:'1',height:'auto','max-height':'none','pointer-events':'auto',order:String(it.indexOf(si)*2+1)});if(document.body.classList.contains('is-chart-demo')){var W=ci.getBoundingClientRect().width,ch=[];var up=function(n){while(n&&n!==a){if(ch.indexOf(n)<0&&n.getBoundingClientRect().width>=W*.8)ch.push(n);if(n===ci)break;n=n.parentElement}};up(c.parentElement);var im=ci.querySelector('img');if(im)up(im.parentElement);if(ch.indexOf(ci)<0)ch.push(ci);ch.forEach(function(n){spc(n,{height:PH+'px','min-height':PH+'px','max-height':'none','box-sizing':'border-box'})});var bg=[].slice.call(ci.querySelectorAll('img.img-bg'));bg.forEach(function(n){spc(n,{height:'100%',width:'100%','object-fit':'fill'})});var vb=bg.filter(function(n){return n.getBoundingClientRect().height>0})[0];window._cmInfo='bouton='+Math.round(ci.getBoundingClientRect().height)+'px fond='+(vb?Math.round(vb.getBoundingClientRect().height):'?')+'px cible='+PH+'px'}}catch(x){}}cm();setInterval(cm,500);tb();setInterval(tb,500);av();setInterval(av,500);nt();setInterval(nt,300);document.body.contentEditable='true';lock();if(AUTO){eruda.hide();o=false}else eruda.show();var Q=[['https://cdn.jsdelivr.net/npm/eruda-monitor@1','erudaMonitor'],['https://cdn.jsdelivr.net/npm/eruda-features@2','erudaFeatures'],['https://cdn.jsdelivr.net/npm/eruda-timing@2','erudaTiming'],['https://cdn.jsdelivr.net/npm/eruda-dom@2','erudaDom']];function nxt(){var q=Q.shift();if(!q)return;L(q[0],function(){try{if(window[q[1]])eruda.add(window[q[1]])}catch(x){}nxt()})}nxt()})})();
;(function(){
/* ===== Moteur LZ : port fidèle de strategy_lz.py (aucun accès au DOM, aucun réseau) ===== */
var LZ = (function () {
  var CFG = {
    expiration: 60,
    swing_k: 2, atr_period: 14, max_break_wait: 30, merge_atr: 0.35, depart_atr: 1.0,
    overshoot_atr: 0.5, touch_atr: 0.15, min_zone_height_atr: 0.1, max_zone_age: 150, min_htf_candles: 30,
    min_candles: 12, touch_lookback: 6, max_engulf_ratio: 3.0, inside_max: 3,
    doji_body_ratio: 0.25, star_body_ratio: 0.5, pin_wick_ratio: 0.6, pin_body_ratio: 0.3, pin_min_range_ratio: 0.5
  };
  var PATTERN_FR = { engulfing: 'avalement', inside: 'inside bar', star: 'étoile (doji)', pin: 'pin bar' };

  function maxOf(a, s, e) { var m = -Infinity; for (var i = s; i < e; i++) if (a[i] > m) m = a[i]; return m; }
  function minOf(a, s, e) { var m = Infinity; for (var i = s; i < e; i++) if (a[i] < m) m = a[i]; return m; }
  function uniq(a) { var s = {}, n = 0; for (var i = 0; i < a.length; i++) if (!s[a[i]]) { s[a[i]] = 1; n++; } return n; }

  function swings(h, l, k) {
    var highs = [], lows = [];
    for (var i = k; i < h.length - k; i++) {
      if (h[i] > maxOf(h, i - k, i) && h[i] >= maxOf(h, i + 1, i + k + 1)) highs.push(i);
      if (l[i] < minOf(l, i - k, i) && l[i] <= minOf(l, i + 1, i + k + 1)) lows.push(i);
    }
    return [highs, lows];
  }

  function extend(low, high, levels, tol) {
    var below = levels.filter(function (x) { return low - tol <= x && x < low; });
    var above = levels.filter(function (x) { return high < x && x <= high + tol; });
    return [Math.min.apply(null, below.concat([low])), Math.max.apply(null, above.concat([high])), uniq(below) + uniq(above)];
  }

  function check(sideHigh, sideLow, iKey, o, h, l, c, atr, cfg) {
    var armed = false;
    for (var t = iKey + 1; t < c.length; t++) {
      if (c[t] > sideHigh + cfg.overshoot_atr * atr) return false;
      if (l[t] <= sideLow - cfg.depart_atr * atr) armed = true;
    }
    return armed;
  }

  function sellZones(o, h, l, c, atr, cfg) {
    var n = c.length, sw = swings(h, l, cfg.swing_k), sh = sw[0], sl = sw[1];
    var levels = sh.map(function (i) { return h[i]; }).concat(sl.map(function (i) { return l[i]; }));
    var tol = cfg.merge_atr * atr, minH = cfg.min_zone_height_atr * atr, out = [];

    function add(bottom, top, idx, kind) {
      if (top - bottom < minH) bottom = top - minH;
      var e = extend(bottom, top, levels, tol);
      if (idx >= n - cfg.max_zone_age && check(e[1], e[0], idx, o, h, l, c, atr, cfg)) out.push([e[0], e[1], idx, kind, e[2]]);
    }

    // 1) cassure d'un higher low
    for (var a = 0; a < sl.length; a++) {
      var j = sl[a], prev = sl.filter(function (p) { return p < j; });
      if (!prev.length || l[j] <= l[prev[prev.length - 1]]) continue;
      var pl = prev[prev.length - 1];
      var peaks = sh.filter(function (p) { return pl < p && p < j; });
      if (!peaks.length) continue;
      var peakHigh = -Infinity;
      peaks.forEach(function (p) { if (h[p] > peakHigh) peakHigh = h[p]; });
      for (var b = j + 1; b < Math.min(n, j + 1 + cfg.max_break_wait); b++) {
        if (h[b] > peakHigh) break;
        if (c[b] < l[j]) { add(Math.max(o[b], c[b]), h[b], b, 'cassure'); break; }
      }
    }
    // 2) avalement baissier sur un sommet local
    for (var e = 6; e < n; e++) {
      if (c[e - 1] > o[e - 1] && c[e] < o[e] && c[e] <= o[e - 1] && o[e] >= c[e - 1]) {
        var key = h[e - 1] >= h[e] ? e - 1 : e;
        if (h[key] >= maxOf(h, e - 6, e - 1)) add(Math.max(o[key], c[key]), h[key], key, 'pattern');
      }
    }
    return out;
  }

  function mergeOverlaps(zones, tol) {
    var out = [];
    zones.slice().sort(function (a, b) { return a.side < b.side ? -1 : a.side > b.side ? 1 : a.low - b.low; })
      .forEach(function (z) {
        var p = out[out.length - 1];
        if (p && p.side === z.side && z.low <= p.high + tol) {
          out[out.length - 1] = { side: z.side, kind: z.idx >= p.idx ? z.kind : p.kind, low: Math.min(p.low, z.low),
            high: Math.max(p.high, z.high), idx: Math.max(p.idx, z.idx), merged: p.merged + z.merged + 1 };
        } else out.push(z);
      });
    return out;
  }

  // candles : {o,h,l,c,t} (tableaux). Retourne {zones, atr}
  function findZones(M, cfg) {
    cfg = cfg || CFG;
    if (!M || M.c.length < cfg.min_htf_candles) return { zones: [], atr: 0 };
    var o = M.o, h = M.h, l = M.l, c = M.c, n = c.length, s = 0, k = Math.min(cfg.atr_period, n);
    for (var i = n - k; i < n; i++) s += h[i] - l[i];
    var atr = s / k;
    if (!isFinite(atr) || atr <= 0) return { zones: [], atr: 0 };
    var neg = function (a) { return a.map(function (x) { return -x; }); };
    var zones = sellZones(o, h, l, c, atr, cfg).map(function (z) {
      return { side: 'sell', kind: z[3], low: z[0], high: z[1], idx: z[2], merged: z[4] };
    });
    // miroir : prix négatifs, (o, h, l, c) -> (-o, -l, -h, -c)
    sellZones(neg(o), neg(l), neg(h), neg(c), atr, cfg).forEach(function (z) {
      zones.push({ side: 'buy', kind: z[3], low: -z[1], high: -z[0], idx: z[2], merged: z[4] });
    });
    return { zones: mergeOverlaps(zones, cfg.merge_atr * atr), atr: atr };
  }

  function rng(h, l, i) { return Math.max(h[i] - l[i], 1e-12); }

  // pattern de retournement HAUSSIER sur les dernières bougies (le baissier = miroir, par l'appelant)
  function pattern(o, h, l, c, forming, cfg) {
    var n = c.length, cur = n - 1, green = c[cur] > o[cur], p = cur - 1;
    if (c[p] < o[p] && green && h[cur] >= h[p] && l[cur] <= l[p]) {
      var ratio = rng(h, l, cur) / rng(h, l, p);
      if (ratio > cfg.max_engulf_ratio) return null;
      return ['engulfing', Math.max(0, 1 - (ratio - 1) / 2)];
    }
    for (var k = 1; k <= cfg.inside_max; k++) {
      var m = cur - 1 - k;
      if (m < 0) break;
      if (c[m] < o[m]) {
        var ok = true;
        for (var i = m + 1; i < cur; i++) if (!(h[i] <= h[m] && l[i] >= l[m])) { ok = false; break; }
        if (ok && green && c[cur] > h[m]) return ['inside', 0.5];
      }
    }
    var a = cur - 2, d = cur - 1;
    if (a >= 0 && c[a] < o[a] && (o[a] - c[a]) >= cfg.star_body_ratio * rng(h, l, a) &&
        Math.abs(c[d] - o[d]) <= cfg.doji_body_ratio * rng(h, l, d) && green && c[cur] > (o[a] + c[a]) / 2) return ['star', 0.5];
    var q = forming ? cur - 1 : cur;
    if (q >= 1) {
      var r = rng(h, l, q), lower = Math.min(o[q], c[q]) - l[q], sum = 0, s0 = Math.max(0, q - 10);
      for (var j = s0; j < q; j++) sum += h[j] - l[j];
      var usual = sum / (q - s0);
      if (lower >= cfg.pin_wick_ratio * r && Math.abs(c[q] - o[q]) <= cfg.pin_body_ratio * r && c[cur] > l[q] &&
          r >= cfg.pin_min_range_ratio * usual) return ['pin', 0.5];
    }
    return null;
  }

  var _cache = {};
  function zonesCached(pair, closed, cfg) {
    var n = closed.c.length, key = n + '|' + closed.t[n - 1] + '|' + closed.c[n - 1];
    var hit = _cache[pair];
    if (hit && hit.key === key) return hit.res;
    var res = findZones(closed, cfg);
    _cache[pair] = { key: key, res: res };
    return res;
  }

  // S : bougies 5 s {o,h,l,c,t} ; M : bougies 1 min {o,h,l,c,t} (la dernière en formation si mForming)
  // Retourne {zones, atr, signal|null}. signal = {dir:'call'|'put', zone, pattern, score, price, reason}
  function analyze(S, M, pair, sForming, mForming, cfg, noOtcFilter) {
    cfg = cfg || CFG;
    var res = { zones: [], atr: 0, signal: null };
    if (!noOtcFilter && /_otc$/i.test(String(pair))) return res;
    if (!M || S.c.length < cfg.min_candles) return res;
    var cut = mForming ? M.c.length - 1 : M.c.length;
    var closed = { o: M.o.slice(0, cut), h: M.h.slice(0, cut), l: M.l.slice(0, cut), c: M.c.slice(0, cut), t: M.t.slice(0, cut) };
    if (closed.c.length < cfg.min_htf_candles) return res;
    var fz = zonesCached(pair, closed, cfg);
    res.zones = fz.zones; res.atr = fz.atr;
    if (!fz.zones.length) return res;
    var atr = fz.atr, o = S.o, h = S.h, l = S.l, c = S.c, price = c[c.length - 1], nClosed = closed.c.length;
    var touch = cfg.touch_atr * atr, over = cfg.overshoot_atr * atr, lb = Math.max(0, c.length - cfg.touch_lookback);
    var mi = M.c.length - 1, m1h = M.h[mi], m1l = M.l[mi], m1c = M.c[mi];
    var zs = fz.zones.slice().sort(function (a, b) { return b.idx - a.idx; });
    var neg = function (a) { return a.map(function (x) { return -x; }); };
    for (var i = 0; i < zs.length; i++) {
      var z = zs[i], sell = z.side === 'sell', atZone;
      if (sell) {
        atZone = m1h >= z.low - touch && m1c <= z.high + over && price <= z.high + over && maxOf(h, lb, h.length) >= z.low - touch;
      } else {
        atZone = m1l <= z.high + touch && m1c >= z.low - over && price >= z.low - over && minOf(l, lb, l.length) <= z.high + touch;
      }
      if (!atZone) continue;
      var f = sell ? pattern(neg(o), neg(l), neg(h), neg(c), sForming, cfg) : pattern(o, h, l, c, sForming, cfg);
      if (!f) continue;
      var name = f[0], quality = f[1];
      var score = 60 + (name === 'engulfing' ? 10 : 6) + (z.merged ? 8 : 0) + (z.kind === 'cassure' ? 6 : 4);
      if (name === 'engulfing') score += Math.round(8 * quality);
      if (nClosed - z.idx <= 30) score += 4;
      res.signal = { dir: sell ? 'put' : 'call', zone: z, pattern: name, score: Math.max(0, Math.min(100, score)), price: price,
        reason: 'Zone ' + z.kind + ' (' + (sell ? 'résistance' : 'support') + ') retestée · ' + PATTERN_FR[name] + (sell ? ' baissier' : ' haussier') };
      return res;
    }
    return res;
  }

  return { CFG: CFG, findZones: findZones, analyze: analyze, pattern: pattern, PATTERN_FR: PATTERN_FR };
})();

/* ===== ARACHNE : l’araignée de la stratégie LZ (silencieuse : aucun réseau, aucun son, aucun Telegram) ===== */
if (window._arachne) return;
var A = window._arachne = { on: true, realOnly: true, cal: null, ppm: 0, size: 1, status: '', mode: 'guard', asset: '', otc: false, locked: false };
var D = document, CANCEL = { cancel: 1 }, noop = function () {};

/* ---------- préférences (mémorisées dans ce navigateur uniquement) ---------- */
function lsGet() { try { return JSON.parse(localStorage.getItem('_ar:cfg') || '{}'); } catch (e) { return {}; } }
function lsSet() { try { localStorage.setItem('_ar:cfg', JSON.stringify({ on: A.on, realOnly: A.realOnly, pos: A.pos || null })); } catch (e) {} }
var PREF = lsGet();
if (PREF.on === false) A.on = false;
if (PREF.realOnly === false) A.realOnly = false;
A.pos = PREF.pos || null;

/* ---------- flux de prix : on LIT les messages du WebSocket de la page (lecture seule) ---------- */
var STORE = {}, MAXS5 = 240, MAXM1 = 400;
function mk() { return { o: [], h: [], l: [], c: [], t: [] }; }
function push(B, t0, p, max) {
  var n = B.t.length;
  if (n && B.t[n - 1] === t0) { if (p > B.h[n - 1]) B.h[n - 1] = p; if (p < B.l[n - 1]) B.l[n - 1] = p; B.c[n - 1] = p; }
  else if (!n || t0 > B.t[n - 1]) {
    B.t.push(t0); B.o.push(p); B.h.push(p); B.l.push(p); B.c.push(p);
    if (B.t.length > max) { for (var k in B) B[k].shift(); }
  }
}
function tick(asset, ts, p) {
  if (typeof asset !== 'string' || !(p > 0) || !isFinite(p) || !isFinite(ts)) return;
  if (ts > 1e11) ts /= 1000;
  if (ts < 1e9) return;
  var st = STORE[asset] || (STORE[asset] = { s5: mk(), m1: mk(), last: 0, lm: 0, price: 0 });
  if (ts < st.last - 0.5) return;
  st.last = Math.max(st.last, ts); st.lm = Date.now(); st.price = p;
  push(st.s5, Math.floor(ts / 5) * 5, p, MAXS5);
  push(st.m1, Math.floor(ts / 60) * 60, p, MAXM1);
}
function history(asset, arr) {            // historique reçu à l’ouverture / au changement de paire : on repart de zéro
  var rows = arr.filter(function (r) { return Array.isArray(r) && typeof r[0] === 'number' && typeof r[1] === 'number'; });
  if (!rows.length) return;
  rows.sort(function (a, b) { return a[0] - b[0]; });
  STORE[asset] = { s5: mk(), m1: mk(), last: 0, lm: 0, price: 0 };
  rows.forEach(function (r) { tick(asset, r[0], r[1]); });
}
function plausible(r) { return Array.isArray(r) && typeof r[0] === 'string' && typeof r[1] === 'number' && typeof r[2] === 'number' && r[1] > 1e9; }
function walk(v, d) {
  if (!v || typeof v !== 'object' || d > 3) return;
  if (Array.isArray(v)) {
    if (v.length && Array.isArray(v[0]) && plausible(v[0])) { v.forEach(function (r) { if (plausible(r)) tick(r[0], r[1], r[2]); }); return; }
    if (plausible(v)) { tick(v[0], v[1], v[2]); return; }
    for (var i = 0; i < v.length && i < 6; i++) walk(v[i], d + 1);
  } else {
    if (typeof v.asset === 'string' && Array.isArray(v.history)) { history(v.asset, v.history); return; }
    for (var k in v) if (v[k] && typeof v[k] === 'object') walk(v[k], d + 1);
  }
}
function parse(txt) {
  if (!txt || txt.length < 8) return;
  var i = txt.indexOf('['), j = txt.indexOf('{'), s = i < 0 ? j : (j < 0 ? i : Math.min(i, j));
  if (s < 0) return;
  var js; try { js = JSON.parse(txt.slice(s)); } catch (e) { return; }
  walk(js, 0);
}
function feed(data) {
  try {
    if (typeof data === 'string') parse(data);
    else if (data instanceof ArrayBuffer) parse(new TextDecoder().decode(data));
    else if (data && data.buffer instanceof ArrayBuffer) parse(new TextDecoder().decode(data));
    else if (typeof Blob !== 'undefined' && data instanceof Blob) data.text().then(parse).catch(noop);
  } catch (e) {}
}
var SEEN = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
function attach(ws) {
  try { if (!SEEN || SEEN.has(ws)) return; SEEN.add(ws); ws.addEventListener('message', function (ev) { feed(ev.data); }); A.sockets = (A.sockets || 0) + 1; } catch (e) {}
}
try {
  var WS = window.WebSocket, _send = WS.prototype.send;
  WS.prototype.send = function () { attach(this); return _send.apply(this, arguments); };   // capte une socket DÉJÀ ouverte dès son prochain envoi (ping)
  // (le constructeur n’est pas modifié : send() est appelé par toute socket, y compris après une reconnexion)
} catch (e) {}
A.tick = tick; A.feed = feed; A.STORE = STORE;

/* ---------- paire affichée / OTC ---------- */
var _dom = null, _domT = 0;
function domPair() {
  if (Date.now() - _domT < 2000) return _dom;
  _domT = Date.now(); _dom = null;
  try {
    var w = D.createTreeWalker(D.body, 4), x, n = 0;
    while ((x = w.nextNode()) && n++ < 4000) {
      var s = x.nodeValue; if (s.length < 6 || s.length > 22) continue;
      var m = /^\s*([A-Z]{3})\/([A-Z]{3})(\s+OTC)?\s*$/.exec(s);
      if (m && x.parentElement) { var r = x.parentElement.getBoundingClientRect(); if (r.width > 0 && r.top >= 0 && r.top < innerHeight * .35) { _dom = { id: (m[1] + m[2] + (m[3] ? '_otc' : '')).toLowerCase(), otc: !!m[3] }; break; } }
    }
  } catch (e) {}
  return _dom;
}
function pickAsset() {
  var best = null, bt = 0, k;
  for (k in STORE) if (STORE[k].lm > bt) { bt = STORE[k].lm; best = k; }
  var d = domPair();
  if (d) for (k in STORE) if (k.toLowerCase() === d.id && Date.now() - STORE[k].lm < 20000) return k;
  return best;
}
function isOtc(a) { var d = domPair(); return /_otc$/i.test(a) || !!(d && d.otc && d.id === String(a).toLowerCase()); }

/* ---------- géométrie : graphique en canvas -> repère prix/écran par calibrage ---------- */
var plot = { l: 0, t: 0, r: innerWidth, b: innerHeight }, _plotT = 0;
function chartRect() {
  if (Date.now() - _plotT < 1000) return plot;
  _plotT = Date.now();
  var best = null, ba = 0, cs = D.querySelectorAll('canvas');
  for (var i = 0; i < cs.length; i++) {
    var r = cs[i].getBoundingClientRect();
    if (r.width < 200 || r.height < 150 || r.bottom < 0 || r.top > innerHeight) continue;
    if (r.width * r.height > ba) { ba = r.width * r.height; best = r; }
  }
  plot = best ? { l: best.left, t: Math.max(0, best.top), r: Math.min(innerWidth, best.right), b: Math.min(innerHeight, best.bottom) } : { l: 0, t: 0, r: innerWidth, b: innerHeight };
  return plot;
}
function yOf(p) { return A.cal.y1 + (A.cal.p1 - p) * A.cal.k; }
function curPrice() { var s = STORE[A.asset]; return s ? s.price : 0; }
function fmt(p) { return p >= 1000 ? p.toFixed(2) : p >= 100 ? p.toFixed(3) : p >= 10 ? p.toFixed(4) : p.toFixed(5); }
function zoneRect(z) {
  if (!A.cal) return null;
  var P = chartRect(), st = STORE[A.asset]; if (!st) return null;
  var ppm = A.ppm || Math.max(3, (P.r - P.l) / 80), age = Math.max(0, (st.last - z.t) / 60);
  var xe = Math.min(P.r - 58, A.cal.x1 + 26), x0 = Math.max(P.l + 6, Math.min(xe - 30, A.cal.x1 - age * ppm));
  var ya = yOf(z.high), yb = yOf(z.low);
  if (yb - ya < 4) { var m = (ya + yb) / 2; ya = m - 2; yb = m + 2; }
  if (yb < P.t + 2 || ya > P.b - 2) return null;
  return { x0: x0, y0: ya, x1: xe, y1: yb };
}
function clampY(y) { var P = chartRect(); return Math.max(P.t + 8, Math.min(P.b - 8, y)); }

/* ---------- DOM isolé dans un shadow root (le reste du script ER ne le voit pas) ---------- */
var host = D.createElement('div');
host.id = '_arachne'; host.setAttribute('contenteditable', 'false');
host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147482000;';
var root = host.attachShadow({ mode: 'open' });
root.innerHTML =
  '<style>' +
  ':host{all:initial}*{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
  'canvas{position:fixed;left:0;top:0;pointer-events:none;z-index:1}' +
  '#lock{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2;display:none;pointer-events:auto;touch-action:none;background:rgba(0,0,0,0)}' +
  '#lock.cal{cursor:crosshair;background:rgba(40,120,160,.07)}' +
  '#bub{position:fixed;z-index:3;display:none;max-width:210px;padding:5px 8px;border-radius:6px;background:rgba(8,22,34,.94);border:1px solid rgba(110,220,255,.55);color:#dff6ff;font:11px/1.35 system-ui,-apple-system,sans-serif;pointer-events:none}' +
  '#bub b{color:#7fe4ff}#bub button{margin-top:4px;margin-right:4px}' +
  '#fab{position:fixed;z-index:5;width:30px;height:30px;border-radius:50%;background:rgba(8,22,34,.88);border:1px solid rgba(110,220,255,.6);display:flex;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;box-shadow:0 0 8px rgba(70,200,255,.45)}' +
  '#fab.off{opacity:.55;box-shadow:none}' +
  '#pan{position:fixed;z-index:5;display:none;width:min(222px,70vw);padding:9px 10px;border-radius:7px;background:rgba(8,22,34,.96);border:1px solid rgba(110,220,255,.5);color:#dff6ff;font:12px/1.4 system-ui,-apple-system,sans-serif;pointer-events:auto}' +
  '#pan h4{margin:0 0 4px;font:600 13px system-ui;color:#7fe4ff;display:flex;justify-content:space-between;align-items:center}' +
  '#st{min-height:32px;color:#b9d8e6;font-size:11px;margin-bottom:6px}' +
  '#sg{font-size:11px;margin-bottom:6px;color:#9fe8b4}' +
  'label{display:flex;gap:6px;align-items:center;margin:4px 0 7px;font-size:12px}' +
  'button{font:12px system-ui;color:#dff6ff;background:#12384d;border:1px solid rgba(110,220,255,.5);border-radius:5px;padding:5px 8px;margin:0 4px 4px 0;pointer-events:auto}' +
  'button:active{background:#1c5a78}#x{padding:0 6px;margin:0;font-size:15px;background:none;border:0}' +
  '</style>' +
  '<canvas id="cv"></canvas><div id="lock"></div><div id="bub"></div>' +
  '<div id="fab"><svg width="20" height="20" viewBox="-12 -12 24 24" fill="none" stroke="#7fe4ff" stroke-width="1.2" stroke-linecap="round">' +
  '<ellipse cx="0" cy="3" rx="3.4" ry="4.2" fill="#7fe4ff" fill-opacity=".35"/><circle cx="0" cy="-2.6" r="2.2" fill="#7fe4ff" fill-opacity=".5"/>' +
  '<path d="M-2 -3L-9 -8M-2.4 -1L-10 -2M-2.4 1L-10 5M-2 4L-8 10M2 -3L9 -8M2.4 -1L10 -2M2.4 1L10 5M2 4L8 10"/></svg></div>' +
  '<div id="pan"><h4><span>Arachne · LZ</span><button id="x">×</button></h4><div id="st"></div><div id="sg"></div>' +
  '<label><input type="checkbox" id="ro"> Marchés réels uniquement</label>' +
  '<button id="onb"></button><button id="cal">Calibrer</button><button id="rec">Recaler</button><button id="clr">Effacer zones</button>' +
  '<div style="margin-top:3px;font-size:10px;color:#7fa3b5">Silencieuse : aucun envoi, aucun son. Elle ne passe aucun ordre.</div></div>';
var $ = function (id) { return root.getElementById(id); };
var cv = $('cv'), ctx = cv.getContext('2d'), lockEl = $('lock'), bub = $('bub'), fab = $('fab'), pan = $('pan');
var DPR = 1;
function resize() { DPR = Math.min(window.devicePixelRatio || 1, 2.5); cv.width = Math.round(innerWidth * DPR); cv.height = Math.round(innerHeight * DPR); cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; }
resize(); addEventListener('resize', function () { resize(); _plotT = 0; placeFab(); });
D.body.appendChild(host);

/* ---------- l’araignée : corps + 8 pattes à 2 segments, marche alternée ---------- */
var SZ = 1, HIP = [[3.2, 1.5], [1.4, 2.1], [-0.9, 2.2], [-3.0, 1.7]], REST = [[9.5, 8.5], [5.5, 12.5], [-3.5, 12.5], [-11, 9.5]];
var sp = { x: innerWidth * .5, y: -30, h: Math.PI / 2, vx: 0, vy: 0, target: null, legs: [], wave: 0, thread: false };
(function () {
  for (var p = 0; p < 4; p++) for (var s = -1; s <= 1; s += 2)
    sp.legs.push({ hip: [HIP[p][0], s * HIP[p][1]], rest: [REST[p][0], s * REST[p][1]], side: s, grp: (p + (s > 0 ? 1 : 0)) % 2, fx: 0, fy: 0, st: false, t: 0, ax: 0, ay: 0, bx: 0, by: 0, dur: .1 });
})();
function loc(lx, ly) { var c = Math.cos(sp.h), s = Math.sin(sp.h); return [sp.x + (lx * c - ly * s) * A.size, sp.y + (lx * s + ly * c) * A.size]; }
function placeFeet() { sp.legs.forEach(function (L) { var r = loc(L.rest[0], L.rest[1]); L.fx = r[0]; L.fy = r[1]; L.st = false; }); }
placeFeet();
function angd(a, b) { var d = (a - b) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; }
var T = 0;
function updSpider(dt) {
  T += dt;
  var tg = sp.target, vx = 0, vy = 0;
  if (tg) {
    if (tg.g !== gen) { var rj = tg.rej; sp.target = null; rj(CANCEL); }
    else {
      var dx = tg.x - sp.x, dy = tg.y - sp.y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < 1.6) { var rs = tg.res; sp.target = null; rs(); }
      else {
        var diff = angd(Math.atan2(dy, dx), sp.h);
        var sc = Math.cos(diff) > .15 ? 1 : .35, v = Math.min(tg.speed * sc, d / Math.max(dt, .001));
        vx = dx / d * v; vy = dy / d * v; sp.x += vx * dt; sp.y += vy * dt;
      }
    }
  }
  // cap : tourne progressivement vers la direction du mouvement
  if (vx * vx + vy * vy > 4) { var dd = angd(Math.atan2(vy, vx), sp.h); sp.h += Math.max(-9 * dt, Math.min(9 * dt, dd)); }
  sp.vx = vx; sp.vy = vy;
  var moving = vx * vx + vy * vy > 4, stepping = [0, 0];
  sp.legs.forEach(function (L) { if (L.st) stepping[L.grp]++; });
  sp.legs.forEach(function (L) {
    var r = loc(L.rest[0], L.rest[1]), rx = r[0] + vx * .1, ry = r[1] + vy * .1;
    if (sp.wave > 0 && L.rest[0] > 8) { rx += Math.sin(T * 22 + L.side) * 4.5; ry += Math.cos(T * 19) * 3.5 - 4; }
    if (!L.st) {
      var ex = rx - L.fx, ey = ry - L.fy, e = Math.sqrt(ex * ex + ey * ey), th = (sp.wave > 0 && L.rest[0] > 8) ? 1.2 : 5.5 * A.size;
      if (e > th && stepping[1 - L.grp] === 0) {
        L.st = true; L.t = 0; L.ax = L.fx; L.ay = L.fy; L.bx = rx + ex / e * 2.4; L.by = ry + ey / e * 2.4;
        L.dur = moving ? .09 : .07; stepping[L.grp]++;
      }
    } else {
      L.t += dt / L.dur; var q = Math.min(1, L.t), ez = q * q * (3 - 2 * q);
      L.fx = L.ax + (L.bx - L.ax) * ez; L.fy = L.ay + (L.by - L.ay) * ez;
      if (q >= 1) L.st = false;
    }
  });
}
function drawSpider(c) {
  var Z = A.size, bob = 1 + .035 * Math.sin(T * 5);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(70,200,255,.95)'; c.shadowBlur = 5;
  sp.legs.forEach(function (L) {
    var hp = loc(L.hip[0], L.hip[1]), L1 = 6.5 * Z, L2 = 8 * Z, fx = L.fx, fy = L.fy, dx = fx - hp[0], dy = fy - hp[1], d = Math.sqrt(dx * dx + dy * dy) || .001, mx = L1 + L2 - .2;
    if (d > mx) { fx = hp[0] + dx * mx / d; fy = hp[1] + dy * mx / d; dx = fx - hp[0]; dy = fy - hp[1]; d = mx; }
    var mn = Math.abs(L1 - L2) + .2; if (d < mn) d = mn;
    var a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), b = Math.atan2(dy, dx);
    var k1 = [hp[0] + Math.cos(b + a) * L1, hp[1] + Math.sin(b + a) * L1], k2 = [hp[0] + Math.cos(b - a) * L1, hp[1] + Math.sin(b - a) * L1];
    var d1 = Math.pow(k1[0] - sp.x, 2) + Math.pow(k1[1] - sp.y, 2), d2 = Math.pow(k2[0] - sp.x, 2) + Math.pow(k2[1] - sp.y, 2), k = d1 > d2 ? k1 : k2;
    c.strokeStyle = L.st ? 'rgba(210,248,255,1)' : 'rgba(140,228,255,.95)'; c.lineWidth = L.st ? 1.3 : 1.1;
    c.beginPath(); c.moveTo(hp[0], hp[1]); c.lineTo(k[0], k[1]); c.lineTo(fx, fy); c.stroke();
  });
  c.translate(sp.x, sp.y); c.rotate(sp.h); c.scale(bob * Z, bob * Z);
  var g = c.createRadialGradient(-6, -1.5, 1, -5.5, 0, 7); g.addColorStop(0, 'rgba(235,252,255,.97)'); g.addColorStop(1, 'rgba(60,190,245,.93)');
  c.fillStyle = g; c.strokeStyle = 'rgba(0,35,60,.85)'; c.lineWidth = .8;
  c.beginPath(); c.ellipse(-5.5, 0, 6.2, 4.8, 0, 0, 6.2832); c.fill(); c.stroke();
  c.fillStyle = 'rgba(200,245,255,.97)'; c.beginPath(); c.ellipse(1.6, 0, 3.9, 3.2, 0, 0, 6.2832); c.fill(); c.stroke();
  c.shadowBlur = 0; c.fillStyle = '#021a2a'; c.beginPath(); c.arc(4, -1.1, .75, 0, 6.2832); c.arc(4, 1.1, .75, 0, 6.2832); c.fill();
  c.restore();
}

/* ---------- coroutines : l’araignée agit « sous tes yeux » ---------- */
var gen = 0, busy = false, modeG = 0, modeRun = '';
function sleep(ms, g) { return new Promise(function (r) { setTimeout(r, ms); }).then(function () { if (g !== gen) throw CANCEL; }); }
function go(x, y, speed, g) {
  return new Promise(function (res, rej) { if (g !== gen) { rej(CANCEL); return; } if (sp.target) sp.target.rej(CANCEL); sp.target = { x: x, y: y, speed: speed, res: res, rej: rej, g: g }; });
}
var tapRes = null, lockTimer = 0;
function setLock(on, cal) {
  A.locked = on; lockEl.style.display = on ? 'block' : 'none'; lockEl.className = cal ? 'cal' : '';
  clearTimeout(lockTimer); if (on) lockTimer = setTimeout(function () { cancelAll(); }, 60000);   // garde-fou : jamais bloqué > 60 s
}
function cancelAll() { gen++; busy = false; modeG = 0; if (tapRes) { tapRes(null); tapRes = null; } setLock(false); hideBubble(); }
lockEl.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (tapRes) { var r = tapRes; tapRes = null; r({ x: e.clientX, y: e.clientY }); } });
['touchstart', 'touchmove', 'mousedown', 'click', 'wheel'].forEach(function (n) { lockEl.addEventListener(n, function (e) { e.preventDefault(); e.stopPropagation(); }, { passive: false }); });

var bubFollow = true;
function showBubble(html, ms) { bub.innerHTML = html; bub.style.display = 'block'; bub.style.pointerEvents = /<button/.test(html) ? 'auto' : 'none'; if (ms) setTimeout(function () { if (bub.innerHTML === html) hideBubble(); }, ms); }
function hideBubble() { bub.style.display = 'none'; bub.innerHTML = ''; }
function placeBubble() {
  if (bub.style.display === 'none') return;
  var w = bub.offsetWidth || 150, h = bub.offsetHeight || 30, x = Math.max(4, Math.min(innerWidth - w - 4, sp.x + 18)), y = sp.y - h - 14;
  if (y < 4) y = sp.y + 22;
  bub.style.left = x + 'px'; bub.style.top = y + 'px';
}
bub.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (!b) return; if (b.dataset.a === 'cancel') cancelAll(); if (b.dataset.a === 'cal') A.calReq = 'full'; });

/* zones : état par clé « côté:temps de la bougie clé » */
var ZN = {}; A.ZN = ZN;
var SIGSEEN = {}, SIG = null, pendingSig = null, FX = [];
function nextZone() {
  var ks = Object.keys(ZN).filter(function (k) { return ZN[k].state === 'queued' && ZN[k].retry < Date.now(); }).sort(function (a, b) { return ZN[a].t - ZN[b].t; });
  return ks.length ? ZN[ks[0]] : null;
}
async function actDraw(z, g) {
  var R = zoneRect(z);
  if (!R) { z.retry = Date.now() + 4000; return; }                     // hors de l’écran : on réessaie plus tard
  setLock(true); z.state = 'drawing'; z.trace = []; sp.thread = false;
  var Y0 = clampY(R.y0), Y1 = clampY(R.y1), pts = [[R.x0, Y0], [R.x1, Y0], [R.x1, Y1], [R.x0, Y1], [R.x0, Y0]];
  try {
    await go(pts[0][0], pts[0][1], 230, g); z.trace.push(pts[0]);
    for (var i = 1; i < pts.length; i++) { await go(pts[i][0], pts[i][1], 150, g); z.trace.push(pts[i]); }
    z.state = 'done'; sp.wave = 1; await sleep(450, g); sp.wave = 0;
  } catch (e) { if (z.state === 'drawing') z.state = 'queued'; throw e; }
}
async function actSignal(s, g) {
  if (!A.cal) { await sleep(1200, g); return; }
  var P = chartRect(), x = Math.min(P.r - 70, A.cal.x1 + 14), y = clampY(yOf(s.price));
  await go(x, y, 200, g); FX.push({ x: x, y: y, t0: performance.now(), dur: 1100, col: s.dir === 'call' ? '60,220,130' : '255,90,90' });
  sp.wave = 1; await sleep(1100, g); sp.wave = 0;
}
async function actIntro(g) { var P = chartRect(); sp.thread = true; await go(Math.max(30, sp.x), P.t + 70, 120, g); sp.thread = false; }
async function actCal(mode, g) {
  setLock(true, true); sp.thread = false;
  var p = curPrice(); if (!p) { showBubble('Pas encore de prix reçu.<br><button data-a="cancel">Fermer</button>'); await sleep(2500, g); return; }
  var have = !!A.cal;
  showBubble('<b>' + (mode === 'one' && have ? 'Recalage' : '1/2') + '</b> · touche la <b>ligne du prix actuel</b> (' + fmt(p) + ') sur le graphique.<br><button data-a="cancel">Annuler</button>');
  var t1 = await new Promise(function (r) { tapRes = r; }); if (!t1) throw CANCEL;
  p = curPrice(); await go(t1.x, t1.y, 400, g);
  if (mode === 'one' && have) { A.cal = { x1: t1.x, y1: t1.y, p1: p, k: A.cal.k }; showBubble('Recalé.', 1200); await sleep(700, g); return; }
  showBubble('<b>2/2</b> · touche une <b>autre graduation</b> de l’axe des prix (loin de la première).<br><button data-a="cancel">Annuler</button>');
  var t2 = await new Promise(function (r) { tapRes = r; }); if (!t2) throw CANCEL;
  await go(t2.x, t2.y, 400, g);
  var ans = prompt('Prix indiqué à cet endroit de l’axe (ex. ' + fmt(p) + ') :', '');
  var p2 = parseFloat(String(ans || '').replace(',', '.')), dy = t2.y - t1.y, dp = p - p2;
  if (!isFinite(p2) || !dy || !dp || dy / dp <= 0) { showBubble('Calibrage refusé : points trop proches ou prix incohérent.', 3500); await sleep(1500, g); return; }
  A.cal = { x1: t1.x, y1: t1.y, p1: p, k: dy / dp }; showBubble('Calibré. Je dessine.', 1500); await sleep(800, g);
}
async function loopRoam(g) {
  try {
    while (g === gen) {
      await go(30 + Math.random() * (innerWidth - 60), 40 + Math.random() * (innerHeight - 80), 55 + Math.random() * 70, g);
      if (Math.random() < .3) { sp.wave = 1; await sleep(1100, g); sp.wave = 0; } else await sleep(400 + Math.random() * 2300, g);
    }
  } catch (e) { sp.wave = 0; if (e !== CANCEL) console.warn(e); }
}
async function loopGuard(g) {
  try {
    while (g === gen) {
      var P = chartRect(), tx, ty, p = curPrice();
      if (A.cal && p) { tx = A.cal.x1 + 16 + (Math.random() * 22 - 8); ty = clampY(yOf(p) + (Math.random() * 56 - 28)); }
      else { tx = P.r - 90 + (Math.random() * 40 - 20); ty = P.t + 60 + (Math.random() * 30 - 15); }
      await go(Math.max(20, Math.min(innerWidth - 20, tx)), Math.max(20, Math.min(innerHeight - 20, ty)), 28 + Math.random() * 25, g);
      await sleep(900 + Math.random() * 2200, g);
    }
  } catch (e) { if (e !== CANCEL) console.warn(e); }
}
function runAction(fn) {
  gen++; busy = true; modeG = 0; var g = gen;
  fn(g).catch(function (e) { if (e !== CANCEL) console.warn(e); }).then(function () {
    if (g !== gen) return;                                            // annulé : cancelAll a déjà tout remis à zéro
    busy = false; var more = A.cal && nextZone();
    if (!A.calReq && !more) setLock(false);
    if (!more) hideBubble();
  });
}
var introDone = false;
function sched() {
  if (!A.on || busy) return;
  if (!introDone) { introDone = true; sp.x = Math.max(40, Math.min(innerWidth - 40, innerWidth * (.35 + Math.random() * .3))); sp.y = -24; placeFeet(); runAction(function (g) { return actIntro(g); }); return; }
  if (A.calReq) { var m = A.calReq; A.calReq = null; runAction(function (g) { return actCal(m, g); }); return; }
  var z = nextZone();
  if (z && A.cal) { runAction(function (g) { return actDraw(z, g); }); return; }
  if (z && !A.cal && !bubShownCal) { bubShownCal = true; showBubble('Je dois être <b>calibrée</b> pour dessiner.<br><button data-a="cal">Calibrer</button>'); }
  if (!z) bubShownCal = false;
  if (pendingSig) { var s = pendingSig; pendingSig = null; runAction(function (g) { return actSignal(s, g); }); return; }
  if (!modeG || modeRun !== A.mode) { gen++; modeG = gen; modeRun = A.mode; (A.mode === 'roam' ? loopRoam : loopGuard)(gen); }
}
var bubShownCal = false;

/* ---------- analyse : stratégie LZ sur les bougies reconstruites depuis les ticks ---------- */
function slice(B, n) { var s = Math.max(0, B.t.length - n); return { o: B.o.slice(s), h: B.h.slice(s), l: B.l.slice(s), c: B.c.slice(s), t: B.t.slice(s) }; }
function fadeAll() { Object.keys(ZN).forEach(function (k) { if (ZN[k].state === 'queued') delete ZN[k]; else ZN[k].state = 'fading'; }); }
function syncZones(res, M) {
  var seen = {};
  res.zones.forEach(function (z) {
    var t = M.t[z.idx], key = z.side + ':' + t; seen[key] = 1;
    var o = ZN[key];
    if (!o) ZN[key] = { key: key, side: z.side, kind: z.kind, low: z.low, high: z.high, t: t, merged: z.merged, state: 'queued', fillA: 0, alpha: 1, retry: 0 };
    else { o.low = z.low; o.high = z.high; o.merged = z.merged; if (o.state === 'fading') { o.state = 'done'; o.alpha = 1; } }
  });
  Object.keys(ZN).forEach(function (k) { if (!seen[k]) { if (ZN[k].state === 'queued') delete ZN[k]; else if (ZN[k].state !== 'fading') ZN[k].state = 'fading'; } });
}
function step() {
  if (!A.on) return;
  var a = pickAsset();
  if (!a) { A.status = 'En attente du flux de prix (jusqu’à 30 s)…'; A.mode = 'guard'; return; }
  var st = STORE[a], live = Date.now() - st.lm < 12000; A.asset = a; A.otc = isOtc(a);
  if (A.otc && A.realOnly) { A.mode = 'roam'; fadeAll(); A.status = a + ' · OTC : elle se promène, aucun signal.'; return; }
  A.mode = 'guard';
  var nM = st.m1.t.length - 1, need = LZ.CFG.min_htf_candles;
  if (nM < need) { A.status = a + ' · observation M1 ' + Math.max(0, nM) + '/' + need + ' (change de paire puis reviens pour charger l’historique).'; return; }
  if (!live) { A.status = a + ' · flux inactif.'; return; }
  var S = slice(st.s5, 120), M = slice(st.m1, 300), res;
  try { res = LZ.analyze(S, M, a, true, true, null, A.otc); } catch (e) { A.status = 'Erreur d’analyse : ' + e.message; return; }
  syncZones(res, M);
  var nz = Object.keys(ZN).filter(function (k) { return ZN[k].state !== 'fading'; }).length;
  A.status = a + (A.otc ? ' (OTC, option décochée)' : '') + ' · ' + nz + ' zone' + (nz > 1 ? 's' : '') + (A.cal ? ' · à l’affût' : ' · à calibrer');
  if (res.signal) {
    var sg = res.signal, key = sg.dir + ':' + M.t[sg.zone.idx] + ':' + sg.pattern;
    if (!SIGSEEN[key] || Date.now() - SIGSEEN[key] > 90000) {
      SIGSEEN[key] = Date.now();
      SIG = { dir: sg.dir, price: sg.price, score: sg.score, pattern: LZ.PATTERN_FR[sg.pattern], t0: Date.now() }; pendingSig = SIG; A.lastSignal = SIG;
    }
  }
}

/* ---------- rendu ---------- */
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
var lastF = 0, lastIdle = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  var dt = Math.min(.05, (ts - lastF) / 1000 || .016); lastF = ts;
  if (!A.on) { if (sp.target) { var rj = sp.target.rej; sp.target = null; rj(CANCEL); } return; }
  if (D.hidden) return;
  updSpider(dt);
  var c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight);
  var P = chartRect(), now = performance.now();
  c.save(); c.beginPath(); c.rect(P.l, P.t, P.r - P.l, P.b - P.t); c.clip();
  Object.keys(ZN).forEach(function (k) {
    var z = ZN[k], col = z.side === 'sell' ? '255,82,82' : '60,220,130';
    if (z.state === 'queued') return;
    if (z.state === 'fading') { z.alpha -= dt * 1.6; if (z.alpha <= 0) { delete ZN[k]; return; } }
    if (z.state === 'drawing') {
      var pts = (z.trace || []).concat([[sp.x, sp.y]]); c.strokeStyle = 'rgba(' + col + ',.95)'; c.lineWidth = 1.2; c.beginPath();
      pts.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); return;
    }
    var R = zoneRect(z); if (!R) return;
    z.fillA = Math.min(1, z.fillA + dt * 2.5); var al = z.alpha * z.fillA;
    c.fillStyle = 'rgba(' + col + ',' + (.2 * al) + ')'; c.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);
    c.strokeStyle = 'rgba(' + col + ',' + (.9 * al) + ')'; c.lineWidth = 1; c.strokeRect(R.x0 + .5, R.y0 + .5, R.x1 - R.x0 - 1, R.y1 - R.y0 - 1);
    c.fillStyle = 'rgba(' + col + ',' + al + ')'; c.font = '600 8px system-ui,sans-serif';
    c.fillText((z.side === 'sell' ? 'VENTE' : 'ACHAT') + (z.merged ? ' +' : ''), R.x0 + 3, Math.max(P.t + 9, R.y0 - 2));
  });
  if (SIG && A.cal && Date.now() - SIG.t0 < 25000) {
    var y = clampY(yOf(SIG.price)), x = Math.min(P.r - 62, A.cal.x1 + 12), col2 = SIG.dir === 'call' ? '60,220,130' : '255,90,90', txt = (SIG.dir === 'call' ? '▲ CALL ' : '▼ PUT ') + SIG.score;
    c.font = '700 10px system-ui,sans-serif'; var w = c.measureText(txt).width + 10;
    c.fillStyle = 'rgba(8,22,34,.92)'; rr(c, x, y - 18, w, 15, 4); c.fill(); c.strokeStyle = 'rgba(' + col2 + ',.95)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = 'rgb(' + col2 + ')'; c.fillText(txt, x + 5, y - 7);
  }
  c.restore();
  FX = FX.filter(function (f) { return now - f.t0 < f.dur; });
  FX.forEach(function (f) { var q = (now - f.t0) / f.dur; for (var i = 0; i < 2; i++) { var r = 4 + (q + i * .3) % 1 * 22; c.strokeStyle = 'rgba(' + f.col + ',' + (1 - q) * .8 + ')'; c.lineWidth = 1.3; c.beginPath(); c.arc(f.x, f.y, r, 0, 6.2832); c.stroke(); } });
  if (sp.thread) { c.strokeStyle = 'rgba(210,245,255,.75)'; c.lineWidth = .8; c.beginPath(); c.moveTo(sp.x, 0); c.lineTo(sp.x, sp.y - 4); c.stroke(); }
  drawSpider(c); placeBubble();
}

/* ---------- panneau ---------- */
var panOpen = false;
function placeFab() {
  var p = A.pos || { x: 8, y: Math.round(innerHeight * .5) };
  p.x = Math.max(2, Math.min(innerWidth - 32, p.x)); p.y = Math.max(2, Math.min(innerHeight - 32, p.y));
  fab.style.left = p.x + 'px'; fab.style.top = p.y + 'px';
  var left = p.x > innerWidth / 2; pan.style.left = left ? 'auto' : (p.x + 36) + 'px'; pan.style.right = left ? (innerWidth - p.x + 6) + 'px' : 'auto';
  pan.style.top = Math.max(4, Math.min(innerHeight - 190, p.y - 10)) + 'px';
}
function refreshPanel() {
  fab.className = A.on ? '' : 'off'; $('onb').textContent = A.on ? 'Arrêter' : 'Démarrer'; $('ro').checked = A.realOnly;
  $('st').textContent = A.on ? (A.status || '…') : 'Arachne est arrêtée.';
  var s = A.lastSignal; $('sg').textContent = s ? 'Dernier signal : ' + (s.dir === 'call' ? 'CALL' : 'PUT') + ' ' + s.score + ' · ' + s.pattern + ' (' + new Date(s.t0).toLocaleTimeString() + ')' : '';
  $('rec').style.display = A.cal ? '' : 'none';
}
(function () {
  var drag = null;
  fab.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, ox: (A.pos || { x: 8, y: innerHeight * .5 }).x, oy: (A.pos || { x: 8, y: innerHeight * .5 }).y, moved: false }; try { fab.setPointerCapture(e.pointerId); } catch (x) {} });
  fab.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true; if (drag.moved) { A.pos = { x: drag.ox + dx, y: drag.oy + dy }; placeFab(); } });
  fab.addEventListener('pointerup', function () { if (!drag) return; if (!drag.moved) { panOpen = !panOpen; pan.style.display = panOpen ? 'block' : 'none'; refreshPanel(); } else lsSet(); drag = null; });
})();
$('x').addEventListener('click', function () { panOpen = false; pan.style.display = 'none'; });
$('ro').addEventListener('change', function () { A.realOnly = $('ro').checked; lsSet(); step(); });
$('onb').addEventListener('click', function () {
  A.on = !A.on; lsSet();
  if (!A.on) { cancelAll(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
  else { introDone = false; modeG = 0; sp.y = -24; placeFeet(); }
  refreshPanel();
});
$('cal').addEventListener('click', function () { panOpen = false; pan.style.display = 'none'; A.calReq = 'full'; if (busy) cancelAll(); });
$('rec').addEventListener('click', function () { panOpen = false; pan.style.display = 'none'; A.calReq = 'one'; if (busy) cancelAll(); });
$('clr').addEventListener('click', function () { Object.keys(ZN).forEach(function (k) { delete ZN[k]; }); SIG = null; });
A.setCal = function (c) { A.cal = c; };
A.step = step; A.sched = sched; A.sp = sp;

placeFab(); refreshPanel();
setInterval(step, 500); setInterval(sched, 250); setInterval(function () { if (panOpen) refreshPanel(); }, 600);
requestAnimationFrame(frame);

})();
