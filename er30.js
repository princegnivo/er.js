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
      var core0 = bottom, core1 = top, e = extend(bottom, top, levels, tol);
      if (idx >= n - cfg.max_zone_age && check(e[1], e[0], idx, o, h, l, c, atr, cfg)) out.push([e[0], e[1], idx, kind, e[2], core0, core1]);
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
            high: Math.max(p.high, z.high), idx: Math.max(p.idx, z.idx), merged: p.merged + z.merged + 1, core: [Math.min(p.core[0], z.core[0]), Math.max(p.core[1], z.core[1])] };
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
      return { side: 'sell', kind: z[3], low: z[0], high: z[1], idx: z[2], merged: z[4], core: [z[5], z[6]] };
    });
    // miroir : prix négatifs, (o, h, l, c) -> (-o, -l, -h, -c)
    sellZones(neg(o), neg(l), neg(h), neg(c), atr, cfg).forEach(function (z) {
      zones.push({ side: 'buy', kind: z[3], low: -z[1], high: -z[0], idx: z[2], merged: z[4], core: [-z[6], -z[5]] });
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
  function analyze(S, M, pair, sForming, mForming, cfg, noOtcFilter, opts) {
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
      if (opts && opts.only && !opts.only(z)) continue;                              // seule la zone ARMÉE peut produire un signal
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

  function firstCond(z, M, price, atr, cfg) {                                      // 1re condition : la bougie 1 min (même en formation) ENTRE dans la zone sans la casser
    cfg = cfg || CFG; var touch = cfg.touch_atr * atr, over = cfg.overshoot_atr * atr, i = M.c.length - 1, h = M.h[i], l = M.l[i], c = M.c[i];
    return z.side === 'sell' ? (h >= z.low - touch && c <= z.high + over && price <= z.high + over) : (l <= z.high + touch && c >= z.low - over && price >= z.low - over);
  }
  function overlap(a, b) { if (!a || !b || a.side !== b.side) return false; var it = Math.min(a.high, b.high) - Math.max(a.low, b.low), un = Math.max(a.high, b.high) - Math.min(a.low, b.low); return un > 0 && it / un >= .5; }
  // st = { arm: null | {side,low,high,t0,miss,last}, cool: ms } ; retourne { ev: 'arm'|'disarm'|null, why, zone, only: zone armée | null }
  function armStep(st, zones, atr, M, price, now, cfg) {
    cfg = cfg || CFG;
    if (now < (st.cool || 0)) return { ev: null, only: null };                      // repos après une alerte (durée de l’expiration) : pas de nouveau signal, pas de désordre
    if (st.arm) {
      var z = null, i; for (i = 0; i < zones.length; i++) if (overlap(zones[i], st.arm)) { z = zones[i]; break; }
      if (!z) { st.arm = null; return { ev: 'disarm', why: 'zone abandonnée', only: null }; }
      st.arm.low = z.low; st.arm.high = z.high;
      if (firstCond(z, M, price, atr, cfg)) st.arm.miss = 0; else st.arm.miss += (now - st.arm.last) / 1000;
      st.arm.last = now;
      if (st.arm.miss > 25) { st.arm = null; return { ev: 'disarm', why: 'le prix est reparti', only: null }; }
      if ((now - st.arm.t0) / 1000 > 180) { st.arm = null; return { ev: 'disarm', why: 'délai dépassé (3 min)', only: null }; }
      return { ev: null, only: st.arm };
    }
    var zs = zones.slice().sort(function (a, b) { return b.idx - a.idx; });
    for (var k = 0; k < zs.length; k++) if (firstCond(zs[k], M, price, atr, cfg)) { st.arm = { side: zs[k].side, low: zs[k].low, high: zs[k].high, t0: now, miss: 0, last: now }; return { ev: 'arm', zone: zs[k], only: st.arm }; }
    return { ev: null, only: null };
  }
  return { CFG: CFG, findZones: findZones, analyze: analyze, pattern: pattern, PATTERN_FR: PATTERN_FR, firstCond: firstCond, overlap: overlap, armStep: armStep };
})();

/* ===== ARACHNE v4 : l’araignée de la stratégie LZ (silencieuse : aucun réseau, aucun son, aucun Telegram, aucun ordre) ===== */
if (window._arachne) return;
var A = window._arachne = { on: true, cal: null, ppm: 0, status: '', mode: 'guard', asset: '', otc: false, locked: false };
var D = document, CANCEL = { cancel: 1 }, noop = function () {};

/* ---------- préférences (mémorisées dans ce navigateur uniquement) ---------- */
function lsGet() { try { return JSON.parse(localStorage.getItem('_ar:cfg') || '{}'); } catch (e) { return {}; } }
function lsSet() { try { localStorage.setItem('_ar:cfg', JSON.stringify({ on: A.on, real: A.real, otcOn: A.otcOn, ovOn: A.ovOn, tfAuto: A.tfAuto, pos: A.pos || null, fabHidden: !!A.fabHidden, drawMode: A.drawMode, tfConsent: A.tfConsent, pull: A.pull })); } catch (e) {} }
var PREF = lsGet();
A.on = PREF.on !== false;
A.real = PREF.real !== false;
A.otcOn = PREF.otcOn === true || (PREF.otcOn === undefined && PREF.realOnly === false);      // ancienne case « réels uniquement » décochée = OTC accepté
A.ovOn = PREF.ovOn !== false; A.tfAuto = PREF.tfAuto !== false; A.fabHidden = PREF.fabHidden === true;
A.drawMode = PREF.drawMode === 'po' ? 'po' : 'own'; A.pos = PREF.pos || null; A.tfConsent = typeof PREF.tfConsent === 'boolean' ? PREF.tfConsent : undefined; A.pull = PREF.pull !== false; A.pullAt = {};
A.calT = 0; A.calSnooze = 0; A.workSnooze = 0; A.learning = false; A.bubTop = false; A.warmAt = {};

/* ---------- flux de prix et résultats de trades : on LIT les messages du WebSocket de la page (lecture seule) ---------- */
var STORE = {}, MAXS5 = 600, MAXM1 = 600;
A.cnt = { ticks: 0, hist: 0, candles: 0, deals: 0, msgs: 0, wk: 0 }; A.ev = {}; A.wkKeys = {};
function mk() { return { o: [], h: [], l: [], c: [], t: [], f: [], g: [] }; }          // f / g : premier / dernier tick vu dans la bougie
function upd(B, i, p, ts) {
  if (p > B.h[i]) B.h[i] = p; if (p < B.l[i]) B.l[i] = p;
  if (ts >= B.g[i]) { B.c[i] = p; B.g[i] = ts; } if (ts < B.f[i]) { B.o[i] = p; B.f[i] = ts; }
}
function ins(B, i, t0, p, ts, max) {
  var v = { t: t0, o: p, h: p, l: p, c: p, f: ts, g: ts };
  for (var k in v) B[k].splice(i, 0, v[k]);
  if (B.t.length > max) for (var k2 in B) B[k2].shift();
}
function bsearch(B, t0) { var lo = 0, hi = B.t.length - 1; while (lo <= hi) { var m = (lo + hi) >> 1; if (B.t[m] === t0) return { i: m, hit: true }; if (B.t[m] < t0) lo = m + 1; else hi = m - 1; } return { i: lo, hit: false }; }
function push(B, t0, p, max, ts) {
  var n = B.t.length;
  if (n && B.t[n - 1] === t0) upd(B, n - 1, p, ts);
  else if (!n || t0 > B.t[n - 1]) ins(B, n, t0, p, ts, max);
  else { var r = bsearch(B, t0); if (r.hit) upd(B, r.i, p, ts); else if (!(r.i === 0 && n >= max)) ins(B, r.i, t0, p, ts, max); }   // tick plus ancien : on complète / insère
}
function store(asset) { return STORE[asset] || (STORE[asset] = { s5: mk(), m1: mk(), last: 0, lm: 0, price: 0 }); }
function tick(asset, ts, p, hist) {
  if (typeof asset !== 'string' || !(p > 0) || !isFinite(p) || !isFinite(ts)) return;
  if (ts > 1e11) ts /= 1000;
  if (ts < 1e9) return;
  var st = store(asset);
  if (ts >= st.last) { st.last = ts; st.price = p; }
  if (!hist) { st.lm = Date.now(); A.cnt.ticks++; }
  push(st.s5, Math.floor(ts / 5) * 5, p, MAXS5, ts);
  push(st.m1, Math.floor(ts / 60) * 60, p, MAXM1, ts);
}
function history(asset, arr) {            // historique de ticks reçu à l’ouverture / au changement de paire ou de bougies : on le FUSIONNE
  var rows = arr.filter(function (r) { return Array.isArray(r) && typeof r[0] === 'number' && typeof r[1] === 'number'; });
  if (!rows.length) return;
  rows.sort(function (a, b) { return a[0] - b[0]; });
  rows.forEach(function (r) { tick(asset, r[0], r[1], true); });
  A.histAt = Date.now();
}
/* bougies toutes faites envoyées par la page (history.candles) : ordre des colonnes deviné par validation (high ≥ open/close ≥ low) */
function detectOrder(rows) {
  var best = null, ords = [{ o: 1, c: 2, h: 3, l: 4 }, { o: 1, h: 2, l: 3, c: 4 }, { o: 1, h: 2, c: 3, l: 4 }];
  ords.forEach(function (od) {
    var ok = 0, cont = 0, n = Math.min(rows.length, 60), i;
    for (i = rows.length - n; i < rows.length; i++) {
      var r = rows[i], o = r[od.o], h = r[od.h], l = r[od.l], c = r[od.c];
      if (h >= Math.max(o, c) - 1e-9 && l <= Math.min(o, c) + 1e-9 && h >= l) ok++;
      if (i > rows.length - n) cont += Math.abs(r[od.o] - rows[i - 1][od.c]);
    }
    var sc = ok / n; if (!best || sc > best.sc + 1e-9 || (Math.abs(sc - best.sc) < 1e-9 && cont < best.cont)) best = { od: od, sc: sc, cont: cont };
  });
  return best && best.sc >= .9 ? best.od : null;
}
function mergeInto(B, cs, max, lastIsLive) {
  cs.forEach(function (q, k) {
    var r = bsearch(B, q.t), live = lastIsLive && k === cs.length - 1;
    if (r.hit) {
      var i = r.i; B.o[i] = q.o; if (q.h > B.h[i]) B.h[i] = q.h; if (q.l < B.l[i]) B.l[i] = q.l; if (!live) B.c[i] = q.c; B.f[i] = -1e12; if (!live) B.g[i] = 1e12;
    } else {
      var v = { t: q.t, o: q.o, h: q.h, l: q.l, c: q.c, f: -1e12, g: live ? q.t : 1e12 };
      for (var key in v) B[key].splice(r.i, 0, v[key]);
      if (B.t.length > max) for (var k2 in B) B[k2].shift();
    }
  });
}
function aggregate(cs, per) {                                                       // bougies fines -> bougies de 'per' secondes (1re et dernière : seulement si complètes au début)
  var out = [], cur = null;
  cs.forEach(function (q) {
    var t0 = Math.floor(q.t / per) * per;
    if (cur && cur.t === t0) { if (q.h > cur.h) cur.h = q.h; if (q.l < cur.l) cur.l = q.l; cur.c = q.c; }
    else { cur = { t: t0, o: q.o, h: q.h, l: q.l, c: q.c, first: q.t }; out.push(cur); }
  });
  if (out.length && out[0].first !== out[0].t) out.shift();                         // 1re bougie incomplète : écartée
  return out;
}
function ingestCandles(asset, period, rows) {
  if (!Array.isArray(rows) || rows.length < 3 || !(period > 0)) return;
  rows = rows.filter(function (r) { return Array.isArray(r) && r.length >= 5 && typeof r[0] === 'number'; });
  var od = detectOrder(rows); if (!od) return;
  var cs = rows.map(function (r) { var t = r[0] > 1e11 ? r[0] / 1000 : r[0]; return { t: t, o: r[od.o], h: r[od.h], l: r[od.l], c: r[od.c] }; }).sort(function (a, b) { return a.t - b.t; });
  ingestCands(asset, period, cs);
}
function ingestCands(asset, period, cs) {
  cs = cs.map(function (q) { return { t: Math.floor(q.t / period) * period, o: q.o, h: q.h, l: q.l, c: q.c }; }).sort(function (a, b) { return a.t - b.t; });          // heures alignées sur la période
  var st = store(asset);
  if (period === 5) mergeInto(st.s5, cs, MAXS5, true);
  if (period === 60) mergeInto(st.m1, cs, MAXM1, true);
  else if (period < 60 && 60 % period === 0) { var m = aggregate(cs, 60); mergeInto(st.m1, m, MAXM1, true); }
  A.cnt.candles += cs.length; A.candAt = Date.now(); A.candPer = period;
}
function plausible(r) { return Array.isArray(r) && typeof r[0] === 'string' && typeof r[1] === 'number' && typeof r[2] === 'number' && r[1] > 1e9; }
function walk(v, d) {
  if (!v || typeof v !== 'object' || d > 3) return;
  if (Array.isArray(v)) {
    if (v.length && Array.isArray(v[0]) && plausible(v[0])) { v.forEach(function (r) { if (plausible(r)) tick(r[0], r[1], r[2]); }); return; }
    if (plausible(v)) { tick(v[0], v[1], v[2]); return; }
    for (var i = 0; i < v.length && i < 6; i++) walk(v[i], d + 1);
  } else {
    var as = typeof v.asset === 'string' ? v.asset : (typeof v.symbol === 'string' ? v.symbol : null);
    if (as && (Array.isArray(v.history) || Array.isArray(v.candles))) {
      if (Array.isArray(v.history)) history(as, v.history);
      if (Array.isArray(v.candles)) ingestCandles(as, +v.period, v.candles);
      A.cnt.hist++; return;
    }
    var tt = v.time != null ? v.time : (v.timestamp != null ? v.timestamp : v.t), pp = v.price != null ? v.price : (v.value != null ? v.value : v.rate);
    if (as && typeof tt === 'number' && typeof pp === 'number') { tick(as, tt, pp); return; }
    for (var k in v) if (v[k] && typeof v[k] === 'object') walk(v[k], d + 1);
  }
}
function parse(txt) {
  if (!txt || txt.length < 8) return;
  var i = txt.search(/[\[{]/); if (i < 0) return;
  var js; try { js = JSON.parse(txt.slice(i)); } catch (e) { return; }
  walk(js, 0);
}
/* résultats de trades (mêmes événements que ceux que la page reçoit déjà : successcloseOrder / updateClosedDeals) */
var DSEEN = {};
function fmtPair(a) { a = String(a || '').replace(/^#/, ''); var otc = /_otc$/i.test(a); a = a.replace(/_otc$/i, '').toUpperCase(); var m = /^([A-Z]{3})([A-Z]{3})$/.exec(a); return (m ? m[1] + '/' + m[2] : a) + (otc ? ' OTC' : ''); }
function deals(name, data) {
  var list = Array.isArray(data) ? data : (data && data.deals) || [data];
  list.forEach(function (d) {
    if (!d || typeof d !== 'object' || d.id == null) return;
    var id = String(d.id); if (DSEEN[id]) return; DSEEN[id] = 1;
    var ct = +d.closeTimestamp || 0;
    if (name === 'updateClosedDeals' && (!ct || Date.now() / 1000 - ct > 25)) return;     // anciens trades : jamais d’overlay
    var pf = +d.profit || 0, res = pf > 0 ? 'W' : pf < 0 ? 'L' : (d.closePrice != null && d.closePrice === d.openPrice ? 'N' : 'L'), p = pf;
    if (res === 'L' && p === 0) p = -(+d.amount || 0);
    tradeDone({ res: res, profit: p, pair: fmtPair(d.asset), stake: +d.amount || 0, payout: Math.round(+d.percentProfit || 0), demo: !!d.isDemo });
  });
}
function handle(name, obj) {
  A.cnt.msgs++; if (name) { A.ev[name] = (A.ev[name] || 0) + 1; }
  if (name === 'updateStream' && A.curWs) A.dataWs = A.curWs;                        // la socket qui porte les prix : c’est elle qu’on interroge
  if (obj && typeof obj === 'object' && !Array.isArray(obj) && obj.index != null && HP.pend[obj.index]) { ingestLH(obj); return; }   // réponse à NOTRE demande d’historique
  if (name === 'successcloseOrder' || name === 'updateClosedDeals') { A.cnt.deals++; deals(name, obj); } else walk(obj, 0);
}
function onMsg(d, st) {
  try {
    A.curWs = st.ws || A.curWs;
    if (typeof d === 'string') {
      var m = /^45\d*-\["([^"]+)"/.exec(d);
      if (m) { st.pend = m[1]; return; }                                              // 451-["nom",{placeholder}] puis trame binaire
      if (d.charAt(0) === '4' && d.charAt(1) === '2' && d.charAt(2) === '[') { var a = JSON.parse(d.slice(2)); handle(a[0], a[1]); return; }
      parse(d); return;
    }
    var nm = st.pend; st.pend = null;
    var run = function (txt) { var i = txt.search(/[\[{]/); if (i < 0) return; var o; try { o = JSON.parse(txt.slice(i)); } catch (e) { return; } handle(nm, o); };
    if (d instanceof ArrayBuffer) run(new TextDecoder().decode(d));
    else if (d && d.buffer instanceof ArrayBuffer) run(new TextDecoder().decode(d));
    else if (typeof Blob !== 'undefined' && d instanceof Blob) d.text().then(run).catch(noop);
  } catch (e) {}
}
var SEEN = typeof WeakSet !== 'undefined' ? new WeakSet() : null, TST = { pend: null };
function attach(ws) {
  try { if (!SEEN || SEEN.has(ws)) return; SEEN.add(ws); var st = { pend: null, ws: ws }; ws.addEventListener('message', function (ev) { onMsg(ev.data, st); }); A.sockets = (A.sockets || 0) + 1; } catch (e) {}
}
try {
  var WS = window.WebSocket, _send = WS.prototype.send;
  WS.prototype.send = function () { attach(this); return _send.apply(this, arguments); };   // capte une socket DÉJÀ ouverte dès son prochain envoi (ping)
} catch (e) {}
try {                                                                               // si la page confie les données à un worker (graphique), on les lit au passage
  var _wp = Worker.prototype.postMessage;
  Worker.prototype.postMessage = function (m) { try { if (m && typeof m === 'object') { A.cnt.wk++; if (m.constructor === Object) Object.keys(m).slice(0, 6).forEach(function (k) { if (Object.keys(A.wkKeys).length < 12) A.wkKeys[k] = (A.wkKeys[k] || 0) + 1; }); walk(m, 0); } } catch (e) {} return _wp.apply(this, arguments); };
} catch (e) {}
/* ---------- historique demandé à Pocket Option : la MÊME requête que la page (loadHistoryPeriod, cf. BinaryOptionsTools), lecture seule ----------
   Requête : 42["loadHistoryPeriod",{asset,period,time,index,offset}] ; réponse : {asset,index,period,data:[{time,price}|{time,open,close,high,low}]}.
   On remonte le temps page par page (depuis la ligne la plus ancienne), avec une pause entre chaque demande (le serveur limite le débit). */
var HP = { idx: 900000000, pend: {}, busy: false, cur: null };
A.hp = { runs: 0, sent: 0, pages: 0, rows: 0, last: '', fmt: '' };
function canPull() { var w = A.dataWs; return !!(w && w.readyState === 1 && typeof _send === 'function'); }
function hpSend(asset, time, pull) {
  var idx = ++HP.idx; HP.pend[idx] = { asset: asset, pull: pull };
  var frame = '42["loadHistoryPeriod",' + JSON.stringify({ asset: asset, period: 60, time: Math.floor(time), index: idx, offset: 1000 }) + ']';
  try { _send.call(A.dataWs, frame); A.hp.sent++; return true; } catch (e) { return false; }
}
function hpFinish(pull, why) {
  if (pull.done) return; pull.done = true; clearTimeout(pull.timer); HP.busy = false; HP.cur = null;
  A.hp.last = why + ' · ' + pull.pages + ' page(s), ' + pull.rows + ' lignes'; if (pull.rows) A.pullFailed = false; else A.pullFailed = true;
  Object.keys(HP.pend).forEach(function (k) { if (HP.pend[k].pull === pull) delete HP.pend[k]; });
}
function hpArm(pull) { clearTimeout(pull.timer); pull.timer = setTimeout(function () { hpFinish(pull, 'sans réponse'); }, 12000); }
function histPull(asset) {
  if (HP.busy || !canPull()) return false;
  var now = Math.floor(Date.now() / 1000), pull = { asset: asset, target: now - 2700, pages: 0, rows: 0, done: false, lastMin: Infinity };
  HP.busy = true; HP.cur = pull; A.hp.runs++; A.hp.last = 'en cours';
  if (!hpSend(asset, now, pull)) { hpFinish(pull, 'envoi impossible'); return false; }
  hpArm(pull); return true;
}
function ingestLH(obj) {
  var pe = HP.pend[obj.index]; if (!pe) return;
  delete HP.pend[obj.index];
  var pull = pe.pull, asset = (typeof obj.asset === 'string' && obj.asset) || pe.asset, rows = Array.isArray(obj.data) ? obj.data : [], ticks = [], cands = [], tmin = Infinity;
  rows.forEach(function (r) {
    var t, p;
    if (Array.isArray(r)) { t = r[0] > 1e11 ? r[0] / 1000 : r[0]; if (typeof t === 'number' && t < tmin) tmin = t; if (typeof r[1] === 'number' && r.length < 5) ticks.push([t, r[1]]); return; }
    if (!r || typeof r.time !== 'number') return;
    t = r.time > 1e11 ? r.time / 1000 : r.time; if (t < tmin) tmin = t;
    if (typeof r.open === 'number' && typeof r.high === 'number' && typeof r.low === 'number' && typeof r.close === 'number') cands.push({ t: t, o: r.open, h: r.high, l: r.low, c: r.close });
    else { p = typeof r.price === 'number' ? r.price : (typeof r.close === 'number' ? r.close : null); if (p != null) ticks.push([t, p]); }
  });
  if (ticks.length) history(asset, ticks);
  if (cands.length) ingestCands(asset, +obj.period || 60, cands);
  A.hp.fmt = (ticks.length ? 'ticks' : '') + (ticks.length && cands.length ? '+' : '') + (cands.length ? 'bougies' : ''); A.hp.pages++; A.hp.rows += rows.length; A.cnt.hist++;
  if (!pull || pull.done) return;
  pull.pages++; pull.rows += rows.length;
  if (rows.length && tmin > pull.target && pull.pages < 8 && tmin < pull.lastMin) {                 // page suivante, 300 ms plus tard (le serveur limite le débit)
    pull.lastMin = tmin; hpArm(pull);
    setTimeout(function () { if (!pull.done) { if (!canPull() || !hpSend(asset, tmin, pull)) hpFinish(pull, 'envoi impossible'); } }, 300);
  } else hpFinish(pull, 'terminé');
}
/* ---------- LECTURE DU GRAPHIQUE PAR SES ORDRES DE DESSIN : même si l’image est illisible, on voit les textes que Pocket Option y écrit (chiffres de l’axe, heures) ---------- */
var CV = { n: 0, np: 0, nt: 0, pb: [], tb: [], last: '' };       // pb / tb : derniers « lots » de prix / d’heures (un lot = un redessin)
function cvPush(list, o) { var b = list[list.length - 1]; if (b && o.t - b.t0 < 150) b.items.push(o); else { list.push({ t0: o.t, items: [o] }); if (list.length > 4) list.shift(); } }
(function () {
  try {
    var P2 = CanvasRenderingContext2D.prototype, PRICE = /^\d{1,6}[.,]\d{2,6}$/, TIME = /^\d{1,2}:\d{2}(:\d{2})?$/;
    function cap(ctx, tx, x, y) {
      if (typeof tx !== 'string' || tx.length > 14) return;
      var isP = PRICE.test(tx), isT = !isP && TIME.test(tx); if (!isP && !isT) return;
      var cn = ctx.canvas; if (!cn || cn.width < 300 || !cn.getBoundingClientRect) return;
      var r = cn.getBoundingClientRect(); if (!r.width) return;
      var fs = parseFloat(/(\d+(?:\.\d+)?)px/.exec(ctx.font || '') ? /(\d+(?:\.\d+)?)px/.exec(ctx.font)[1] : 12), bl = ctx.textBaseline, yy = y;
      yy += bl === 'middle' ? 0 : bl === 'top' ? fs * .5 : bl === 'hanging' ? fs * .4 : bl === 'bottom' ? -fs * .5 : -fs * .35;     // centre du texte
      var m = ctx.getTransform(), dx = m.a * x + m.c * yy + m.e, dy = m.b * x + m.d * yy + m.f, sx = cn.width / r.width, sy = cn.height / r.height;
      var al = ctx.textAlign, w = ctx.measureText(tx).width * Math.abs(m.a) / sx, X = r.left + dx / sx; if (al === 'right' || al === 'end') X -= w; else if (al === 'center') X -= w / 2;       // bord gauche du texte
      var o = { x: X, xc: X + w / 2, y: r.top + dy / sy, t: Date.now(), k: tx };
      if (isP) { var v = parseFloat(tx.replace(',', '.')); if (isFinite(v)) { o.v = v; cvPush(CV.pb, o); CV.np++; } } else { cvPush(CV.tb, o); CV.nt++; }
      CV.n++; CV.last = tx;
    }
    var _ft = P2.fillText, _st = P2.strokeText;
    P2.fillText = function (t, x, y) { try { cap(this, t, x, y); } catch (e) {} return _ft.apply(this, arguments); };
    P2.strokeText = function (t, x, y) { try { cap(this, t, x, y); } catch (e) {} return _st.apply(this, arguments); };
  } catch (e) {}
})();
A.CV = CV;
var GLI = typeof WeakMap !== 'undefined' ? new WeakMap() : null, _tmpC = null, _glq = false;
function glGrab(cn) {                                                                // copie du dessin WebGL dans un canvas 2D lisible
  try {
    var w = cn.width, h = cn.height; if (!w || !h || w * h > 12e6 || cn.clientWidth < 200 || cn.clientHeight < 150) return;
    _tmpC = _tmpC || D.createElement('canvas'); _tmpC.width = w; _tmpC.height = h;
    var g = _tmpC.getContext('2d', { willReadFrequently: true }); g.drawImage(cn, 0, 0);
    GLI.set(cn, { img: g.getImageData(0, 0, w, h), t: Date.now() }); A.glOk = true; A.glErr = '';
  } catch (e) { A.glErr = (e && e.name) || 'erreur'; }
}
(function () {
  try {
    ['WebGLRenderingContext', 'WebGL2RenderingContext'].forEach(function (nm) {
      var P = window[nm] && window[nm].prototype; if (!P) return;
      ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced'].forEach(function (fn) {
        var o = P[fn]; if (!o) return;
        P[fn] = function () {
          var r = o.apply(this, arguments);
          if (A.wantGrab && this.canvas) {
            var tn = performance.now(); if (!A.grabUntil) A.grabUntil = tn + 30;
            if (tn > A.grabUntil) { A.wantGrab = false; A.grabUntil = 0; }
            else if (!_glq) { _glq = true; var cn = this.canvas; Promise.resolve().then(function () { _glq = false; glGrab(cn); }); }          // copie après chaque temps de dessin : la dernière contient tout
          }
          return r;
        };
      });
    });
  } catch (e) {}
})();
A.tick = tick; A.feed = function (x) { onMsg(x, TST); }; A.STORE = STORE;

/* ---------- mémoire : prix et bougies survivent à un rechargement (si moins de 5 min d’écart) ---------- */
function saveStore() {
  try {
    var keys = Object.keys(STORE).filter(function (k) { return Date.now() - STORE[k].lm < 600000; }).sort(function (a, b) { return STORE[b].lm - STORE[a].lm; }).slice(0, 3), out = {};
    var cut = function (B, n) { var s0 = Math.max(0, B.t.length - n); return { t: B.t.slice(s0), o: B.o.slice(s0), h: B.h.slice(s0), l: B.l.slice(s0), c: B.c.slice(s0) }; };
    keys.forEach(function (k) { var st = STORE[k]; out[k] = { last: st.last, price: st.price, m1: cut(st.m1, 300), s5: cut(st.s5, 240) }; });
    if (keys.length) localStorage.setItem('_ar:store', JSON.stringify(out));
  } catch (e) {}
}
function restoreStore() {
  try {
    var o = JSON.parse(localStorage.getItem('_ar:store') || 'null'); if (!o) return; var now = Date.now() / 1000;
    var toC = function (B) { return B.t.map(function (t, i) { return { t: t, o: B.o[i], h: B.h[i], l: B.l[i], c: B.c[i] }; }); };
    Object.keys(o).forEach(function (k) {
      var d = o[k]; if (!d || !d.m1 || now - d.last > 300) return;
      var st = store(k); mergeInto(st.m1, toC(d.m1), MAXM1, true); mergeInto(st.s5, toC(d.s5), MAXS5, true); st.last = d.last; st.price = d.price; A.restored = (A.restored || 0) + d.m1.t.length;
    });
  } catch (e) {}
}
restoreStore(); addEventListener('pagehide', saveStore); setInterval(saveStore, 15000);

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

/* ---------- géométrie : repère prix/écran. cal = { a, b, xl, dx?, per?, tl? } : y = a + b·prix ; x de la dernière bougie = xl ---------- */
var plot = { l: 0, t: 0, r: innerWidth, b: innerHeight }, _plotT = 0, plotEl = null;
function chartRect() {
  if (Date.now() - _plotT < 1000) return plot;
  _plotT = Date.now();
  var best = null, ba = 0, cs = D.querySelectorAll('canvas');
  for (var i = 0; i < cs.length; i++) {
    var r = cs[i].getBoundingClientRect();
    if (r.width < 200 || r.height < 150 || r.bottom < 0 || r.top > innerHeight) continue;
    if (r.width * r.height > ba) { ba = r.width * r.height; best = r; plotEl = cs[i]; }
  }
  plot = best ? { l: best.left, t: Math.max(0, best.top), r: Math.min(innerWidth, best.right), b: Math.min(innerHeight, best.bottom) } : { l: 0, t: 0, r: innerWidth, b: innerHeight };
  return plot;
}
var MASK = { t: 0, ui: [], vb: { l: 0, t: 0, r: innerWidth, b: innerHeight } };
function isChartEl(el) { return !!(el && plotEl && (el === plotEl || plotEl.contains(el) || el.contains(plotEl))); }
function isUiEl(el, cache) {                                                         // l’interface de la page (panneau, bouton, fond opaque) recouvre-t-elle le graphique ici ?
  if (!el || el === D.body || el === D.documentElement || isChartEl(el)) return false;
  if (cache.has(el)) return cache.get(el);
  var res = false, e = el, n = 0;
  while (e && e !== D.body && n++ < 8) {
    if (plotEl && e.contains(plotEl)) break;
    var tg = e.tagName; if (tg === 'BUTTON' || tg === 'INPUT' || tg === 'SELECT' || tg === 'IMG' || tg === 'svg' || tg === 'SVG') { res = true; break; }
    var m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(e).backgroundColor);
    if (m) { var q = m[1].split(',').map(parseFloat); if ((q.length > 3 ? q[3] : 1) > .2) { res = true; break; } }
    e = e.parentElement;
  }
  cache.set(el, res); return res;
}
function chartMask() {
  if (Date.now() - MASK.t < 700) return MASK;
  MASK.t = Date.now();
  var P = chartRect(), cw = 14, W = Math.max(30, P.r - 54 - P.l), cols = Math.ceil(W / cw), rows = Math.max(1, Math.ceil((P.b - P.t) / cw)), ui = [], cache = typeof Map !== 'undefined' ? new Map() : { has: function () { return false; }, get: noop, set: noop }, gx, gy;
  var hv = host.style.visibility; host.style.visibility = 'hidden';
  var bottom = P.b, rowCover = [];
  for (gy = 0; gy < rows; gy++) {
    var run = null, cov = 0;
    for (gx = 0; gx < cols; gx++) {
      var x0 = P.l + gx * cw, y0 = P.t + gy * cw, u = isUiEl(D.elementFromPoint(x0 + cw / 2, y0 + cw / 2), cache);
      if (u) { cov++; if (!run) run = { x0: x0, x1: x0 + cw, y0: y0, y1: y0 + cw }; else run.x1 = x0 + cw; } else if (run) { ui.push(run); run = null; }
    }
    if (run) ui.push(run); rowCover.push(cov / cols);
  }
  host.style.visibility = hv;
  for (gy = 0; gy < rows; gy++) if (rowCover[gy] >= .55) { bottom = P.t + gy * cw; break; }              // le panneau d’achat commence ici
  MASK.ui = ui; MASK.vb = { l: P.l + 4, r: P.r - 56, t: P.t + 4, b: Math.max(P.t + 60, bottom - 4) };
  return MASK;
}
function mkCal(x1, y1, p1, k) { return { a: y1 + k * p1, b: -k, xl: x1, auto: false }; }
function yOf(p) { return A.cal.a + A.cal.b * p; }
function xOfT(t) {
  var c = A.cal, st = STORE[A.asset];
  if (c.pxs) return c.x0 + (t - c.t0) * c.pxs;
  if (c.dx && c.per) return c.xl - (c.tl - t) / c.per * c.dx;
  var P = chartRect(), ppm = A.ppm || Math.max(3, (P.r - P.l) / 80);
  return c.xl - ((st ? st.last : t) - t) / 60 * ppm;
}
function curPrice() { var s = STORE[A.asset]; return s ? s.price : 0; }
function fmt(p) { return p >= 1000 ? p.toFixed(2) : p >= 100 ? p.toFixed(3) : p >= 10 ? p.toFixed(4) : p.toFixed(5); }
function zoneRect(z) {
  if (!A.cal) return null;
  var P = chartRect(), st = STORE[A.asset]; if (!st) return null;
  var c = A.cal, xe = Math.min(P.r - 54, c.xl + (c.dx ? Math.max(10, c.dx * 3) : 26)), x0 = Math.max(P.l + 6, Math.min(xe - 30, xOfT(z.t)));
  var ya = yOf(z.high), yb = yOf(z.low);
  if (yb - ya < 4) { var m = (ya + yb) / 2; ya = m - 2; yb = m + 2; }
  if (yb < P.t + 2 || ya > P.b - 2) return null;
  return { x0: x0, y0: ya, x1: xe, y1: yb };
}
function zoneFade() { var c = A.cal; if (!c) return 0; if (!c.auto) return .55; var age = Date.now() - c.t; return age < 1500 ? 1 : age < 6000 ? .35 : 0; }   // échelle plus à jour (le graphique a bougé, lecture en retard) : on estompe puis on masque
function clampY(y) { var P = chartRect(); return Math.max(P.t + 8, Math.min(P.b - 8, y)); }
/* ---------- DOM isolé dans un shadow root (le reste du script ER ne le voit pas) ---------- */
var host = D.createElement('div');
host.id = '_arachne'; host.setAttribute('contenteditable', 'false');
host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147482000;';
var root = host.attachShadow({ mode: 'open' });
var CSS = [
  ':host{all:initial}*{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}@media(pointer:coarse){select,input,button{font-size:16px!important}}',
  '#cv{position:fixed;left:0;top:0;pointer-events:none;z-index:1}',
  '#lock{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2;display:none;pointer-events:auto;touch-action:none;background:rgba(0,0,0,0)}',
  '#lock.cal{cursor:crosshair;background:rgba(40,120,160,.07)}',
  '#bub{position:fixed;z-index:3;display:none;max-width:230px;padding:6px 9px;border-radius:8px;background:rgba(8,22,34,.94);border:1px solid rgba(110,220,255,.55);color:#dff6ff;font:11px/1.35 system-ui,-apple-system,sans-serif;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.35)}',
  '#bub b{color:#7fe4ff}#bub button{margin-top:5px;margin-right:4px}',
  '#fab{touch-action:none!important;position:fixed;z-index:5;width:30px;height:30px;border-radius:50%;background:rgba(8,22,34,.88);border:1px solid rgba(110,220,255,.6);display:flex;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;box-shadow:0 0 8px rgba(70,200,255,.45)}',
  '#fab.off{opacity:.55;box-shadow:none}',
  '#pan{position:fixed;z-index:5;display:none;width:min(248px,74vw);max-height:84vh;overflow:auto;padding:10px 11px;border-radius:10px;background:rgba(8,22,34,.96);border:1px solid rgba(110,220,255,.5);color:#dff6ff;font:12px/1.4 system-ui,-apple-system,sans-serif;pointer-events:auto;box-shadow:0 8px 28px rgba(0,0,0,.45)}',
  '#pan h4{margin:0 0 5px;font:700 13px system-ui;color:#7fe4ff;display:flex;justify-content:space-between;align-items:center}',
  '#st{min-height:30px;color:#b9d8e6;font-size:11px;margin-bottom:6px}',
  '#chips{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:7px}',
  '#chips span{font-size:10px;padding:1px 7px;border-radius:99px;background:rgba(255,255,255,.07);color:#8aa6b4;border:1px solid rgba(255,255,255,.08)}',
  '#chips span.ok{background:rgba(34,197,94,.16);color:#7be3a2;border-color:rgba(34,197,94,.4)}',
  '.row{display:flex;gap:12px;flex-wrap:wrap;margin:2px 0 6px}',
  'label{display:flex;gap:6px;align-items:center;margin:3px 0;font-size:12px}',
  '#sg,#ss{font-size:11px;margin:2px 0;color:#9fe8b4}#ss{color:#9ab6c4}#dg{font-size:10px;margin:3px 0 6px;color:#6f8fa0;word-break:break-word}',
  'button{font:12px system-ui;color:#dff6ff;background:#12384d;border:1px solid rgba(110,220,255,.5);border-radius:6px;padding:5px 9px;margin:0 4px 4px 0;pointer-events:auto}',
  'button.pri{background:linear-gradient(135deg,#0e6b86,#6a3fb5);border-color:rgba(160,230,255,.7)}',
  'select{font:12px system-ui;color:#dff6ff;background:#12384d;border:1px solid rgba(110,220,255,.5);border-radius:5px;padding:3px;max-width:150px}',
  'button:active{background:#1c5a78}#x{padding:0 6px;margin:0;font-size:15px;background:none;border:0}',
  /* --- overlay gains / pertes : transparent, silencieux, style « héros » --- */
  '#fs{position:fixed;inset:0;pointer-events:none;overflow:hidden;opacity:0;z-index:0;--c:34,197,94;--c2:0,245,212;--t:#d9ffe8;font-family:"Barlow Condensed","Arial Narrow","Roboto Condensed","Helvetica Neue",Arial,sans-serif}',
  '#fs.loss{--c:255,64,96;--c2:150,40,210;--t:#ffdbe2}#fs.gold{--c:255,194,51;--c2:255,120,30;--t:#fff0c2}#fs[hidden]{display:none}',
  '#fs.on{animation:fsLife 2.9s ease forwards}@keyframes fsLife{0%{opacity:0}9%{opacity:1}78%{opacity:1}100%{opacity:0}}',
  '.fg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%,rgba(255,255,255,.07),transparent 42%),radial-gradient(ellipse at center,transparent 38%,rgba(var(--c),.26) 100%);box-shadow:inset 0 0 150px 10px rgba(var(--c),.28)}',
  '.fd{position:absolute;inset:0;opacity:.42;background:radial-gradient(rgba(var(--c),.6) 1.3px,transparent 1.9px) 0 0/11px 11px;-webkit-mask:radial-gradient(ellipse at center,transparent 36%,#000 100%);mask:radial-gradient(ellipse at center,transparent 36%,#000 100%)}',
  '.fr{position:absolute;left:50%;top:46%;width:170vmax;height:170vmax;translate:-50% -50%;background:repeating-conic-gradient(from 0deg,rgba(var(--c),.10) 0 5deg,transparent 5deg 16deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 50%);mask:radial-gradient(circle,#000 0,transparent 50%);animation:fsSpin 16s linear infinite}@keyframes fsSpin{to{rotate:360deg}}',
  '.fk{position:absolute;inset:-20% -50%;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.20) 49%,rgba(var(--c2),.18) 52%,transparent 58%);translate:-70% 0;animation:fsSlash 1s .05s cubic-bezier(.2,.7,.2,1) forwards}@keyframes fsSlash{to{translate:70% 0}}',
  '#fsc{position:absolute;inset:0;width:100%;height:100%}',
  '.fb{position:absolute;left:50%;top:46%;translate:-50% -50%;text-align:center;font-style:italic;white-space:nowrap;animation:fsPop 2.9s cubic-bezier(.2,.9,.25,1) forwards}',
  '@keyframes fsPop{0%{scale:.35;opacity:0;filter:blur(12px)}11%{scale:1.12;opacity:1;filter:blur(0)}19%{scale:1}80%{scale:1.04;opacity:1}100%{scale:1.1;opacity:0}}',
  '.fx{position:absolute;left:50%;top:50%;width:min(88vw,580px);aspect-ratio:1;translate:-50% -50%;z-index:-1;background:linear-gradient(135deg,rgba(var(--c),.32),rgba(var(--c2),.08));animation:fsStar 7s linear infinite}@keyframes fsStar{to{rotate:360deg}}',
  '.ft{font-size:clamp(20px,4.2vw,40px);font-weight:900;letter-spacing:.34em;margin-right:-.34em;text-transform:uppercase;color:var(--t);transform:skewX(-10deg);text-shadow:0 0 18px rgba(var(--c),.95),0 2px 6px rgba(0,0,0,.35)}',
  '.fa{opacity:.94;font-size:clamp(76px,15vw,176px);font-weight:900;line-height:.95;font-variant-numeric:tabular-nums;transform:skewX(-10deg);background:linear-gradient(180deg,#fff 6%,rgb(var(--c)) 72%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.3);filter:drop-shadow(0 0 26px rgba(var(--c),.75)) drop-shadow(0 5px 0 rgba(0,0,0,.22))}',
  '.fs2{font-size:clamp(16px,2.8vw,30px);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.92);text-shadow:0 2px 10px rgba(0,0,0,.55)}',
  '.fq{display:inline-block;margin-top:8px;padding:2px 16px;border-radius:99px;font-weight:900;letter-spacing:.2em;font-size:clamp(14px,2.2vw,24px);background:rgba(var(--c),.16);border:1px solid rgba(var(--c),.55);color:var(--t);transform:skewX(-10deg)}',
  '#fs.loss .fb{animation:fsPop 2.9s cubic-bezier(.2,.9,.25,1) forwards,fsShake .5s .12s}@keyframes fsShake{0%,100%{translate:-50% -50%}20%{translate:calc(-50% - 9px) -50%}40%{translate:calc(-50% + 8px) -50%}60%{translate:calc(-50% - 5px) -50%}80%{translate:calc(-50% + 3px) -50%}}',
  '@media(max-width:600px){.fs2{letter-spacing:.04em;white-space:normal;max-width:92vw;margin:0 auto;font-size:15px}.ft{letter-spacing:.22em}.fq{letter-spacing:.12em}}',
  '@media(prefers-reduced-motion:reduce){#fs *{animation:none!important}}'
].join('');
root.innerHTML = '<style>' + CSS + '</style>' +
  '<div id="fs" hidden><div class="fg"></div><div class="fd"></div><div class="fr"></div><div class="fk"></div><canvas id="fsc"></canvas>' +
  '<div class="fb"><div class="fx" id="fsX"></div><div class="ft" id="fsT"></div><div class="fa" id="fsA"></div><div class="fs2" id="fsS"></div><div class="fq" id="fsR"></div></div></div>' +
  '<canvas id="cv"></canvas><div id="lock"></div><div id="bub"></div>' +
  '<div id="fab"><svg width="20" height="20" viewBox="-12 -12 24 24" fill="none" stroke="#7fe4ff" stroke-width="1.2" stroke-linecap="round">' +
  '<ellipse cx="0" cy="3" rx="3.4" ry="4.2" fill="#7fe4ff" fill-opacity=".35"/><circle cx="0" cy="-2.6" r="2.2" fill="#7fe4ff" fill-opacity=".5"/>' +
  '<path d="M-2 -3L-9 -8M-2.4 -1L-10 -2M-2.4 1L-10 5M-2 4L-8 10M2 -3L9 -8M2.4 -1L10 -2M2.4 1L10 5M2 4L8 10"/></svg></div>' +
  '<div id="pan"><h4><span>Arachne · LZ</span><button id="x">×</button></h4><div id="st"></div>' +
  '<div id="chips"><span id="c1">Calibrage auto</span><span id="c2">Bougies 1 min / 5 s</span><span id="c3">Outil PO</span></div>' +
  '<div class="row"><label><input type="checkbox" id="mr"> Réel</label><label><input type="checkbox" id="mo"> OTC</label><label><input type="checkbox" id="ov"> Overlay</label></div>' +
  '<label>Dessin <select id="dm"><option value="own">Arachne (calque)</option><option value="po">Outil Pocket Option</option></select></label>' +
  '<label><input type="checkbox" id="tf"> Bascule auto 1 min ⇄ 5 s</label>' +
  '<label><input type="checkbox" id="pl"> Demander l’historique (lecture seule)</label>' +
  '<div id="sg"></div><div id="ss"></div><div id="dg"></div>' +
  '<button id="cfg" class="pri">Configurer</button><button id="onb"></button><button id="cal">Calibrer</button><button id="clr">Effacer zones</button><button id="rst">Oublier l’apprentissage</button>' +
  '<div style="margin-top:3px;font-size:10px;color:#7fa3b5">Silencieuse : aucun envoi, aucun son. Elle ne passe aucun ordre.</div></div>';
var $ = function (id) { return root.getElementById(id); };
var cv = $('cv'), ctx = cv.getContext('2d'), lockEl = $('lock'), bub = $('bub'), fab = $('fab'), pan = $('pan');
(function () { var n = 18, pts = []; for (var i = 0; i < n * 2; i++) { var a = i / (n * 2) * 6.28318 - 1.5708, r = i % 2 ? 36 : 50; pts.push((50 + Math.cos(a) * r).toFixed(1) + '% ' + (50 + Math.sin(a) * r).toFixed(1) + '%'); } $('fsX').style.clipPath = 'polygon(' + pts.join(',') + ')'; })();
var taS = D.createElement('style'); taS.id = '_ar_ta'; taS.textContent = 'html,body{touch-action:manipulation}'; try { D.head.appendChild(taS); } catch (e) {}      // pas de zoom au double appui
var fontL = D.createElement('link'); fontL.rel = 'stylesheet'; fontL.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,900;1,900&display=swap'; try { D.head.appendChild(fontL); } catch (e) {}
var DPR = 1;
function resize() { DPR = Math.min(window.devicePixelRatio || 1, 2.5); cv.width = Math.round(innerWidth * DPR); cv.height = Math.round(innerHeight * DPR); cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; }
resize(); addEventListener('resize', function () { resize(); U = TS(); _plotT = 0; placeFab(); });
D.body.appendChild(host);
/* ---------- l’araignée : spécification « Arachne v3 » (repère en unités u ; 1 u = taille de l’araignée en px ; +x devant, +y à droite) ---------- */
var SPEC = {
  legs: [   // id, côté, hanche, pied au repos, fémur, tibia, portée max, sens du genou, groupe d’allure
    ['G1', -1, [.3, -.09], [.88, -.5], .4, .4, .788, [.2, -1], 0],
    ['G2', -1, [.2, -.11], [.52, -.92], .5, .5, .985, [.1, -1], 1],
    ['G3', -1, [.08, -.11], [-.14, -.94], .49, .49, .9653, [-.1, -1], 0],
    ['G4', -1, [-.04, -.1], [-.74, -.72], .54, .54, 1.0638, [-.2, -1], 1],
    ['D1', 1, [.3, .09], [.88, .5], .4, .4, .788, [.2, 1], 1],
    ['D2', 1, [.2, .11], [.52, .92], .5, .5, .985, [.1, 1], 0],
    ['D3', 1, [.08, .11], [-.14, .94], .49, .49, .9653, [-.1, 1], 1],
    ['D4', 1, [-.04, .1], [-.74, .72], .54, .54, 1.0638, [-.2, 1], 0]
  ],
  rmin: .02, wF: .082, wT: .0541, lift: .015, pas: .34, lim: .62, vmax: 11, follow: 18
};
function TS() { return Math.max(26, Math.min(44, Math.min(innerWidth, innerHeight) * .075)); }
var U = TS();                                           // taille de l’araignée en px
var sp = { x: innerWidth * .5, y: -30, h: Math.PI / 2, target: null, legs: [], wave: 0, thread: false };
SPEC.legs.forEach(function (g) {
  sp.legs.push({ id: g[0], s: g[1], hip: g[2], rest: g[3], f: g[4], t: g[5], max: g[6], knee: g[7], grp: g[8], front: /1$/.test(g[0]),
    fx: 0, fy: 0, st: false, tt: 0, q: 0, ax: 0, ay: 0, bx: 0, by: 0, dur: .1 });
});
function loc(lx, ly) { var c = Math.cos(sp.h), s = Math.sin(sp.h); return [sp.x + (lx * c - ly * s) * U, sp.y + (lx * s + ly * c) * U]; }
function placeFeet() { sp.legs.forEach(function (L) { var r = loc(L.rest[0], L.rest[1]); L.fx = r[0]; L.fy = r[1]; L.st = false; }); }
placeFeet();
function angd(a, b) { var d = (a - b) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; }
var T = 0;
function updSpider(dt) {
  T += dt;
  var tg = sp.target, vx = 0, vy = 0, speed = 0;
  if (tg) {
    if (tg.g !== gen) { var rj = tg.rej; sp.target = null; rj(CANCEL); }
    else {
      var dx = tg.x - sp.x, dy = tg.y - sp.y, d = Math.sqrt(dx * dx + dy * dy), tol = tg.fly ? Math.max(4, U * .2) : Math.max(1.5, U * .07);
      if (d < tol) { var rs = tg.res; sp.target = null; rs(); }
      else {
        var v = Math.min(tg.speed, (tg.fly ? SPEC.follow : SPEC.vmax) * U);   // vitesse max : 11 u/s (18 u/s en suivi)
        if (!tg.fly) v = Math.min(v, d * 4);                                   // ralentit à l’approche
        vx = dx / d * v; vy = dy / d * v; sp.x += vx * dt; sp.y += vy * dt; speed = v; if (tg.mv) tg.mv(sp.x, sp.y);
      }
    }
  }
  if (speed > 4) sp.h += angd(Math.atan2(vy, vx), sp.h) * Math.min(1, dt * 9);      // rotation lissée vers la direction du mouvement
  var moving = speed > 4, dir = moving ? [vx / speed, vy / speed] : [0, 0], pas = SPEC.pas * U, stepping = [0, 0];
  sp.legs.forEach(function (L) { if (L.st) stepping[L.grp]++; });
  sp.legs.forEach(function (L) {                         // allure tétrapode : un groupe avance pendant que l’autre reste posé
    var r = loc(L.rest[0], L.rest[1]);
    if (sp.wave > 0 && L.front) { r[0] += Math.sin(T * 22 + L.s) * .14 * U; r[1] += Math.cos(T * 19) * .1 * U - .12 * U; }
    if (!L.st) {
      var ex = r[0] - L.fx, ey = r[1] - L.fy, e = Math.sqrt(ex * ex + ey * ey), th = (sp.wave > 0 && L.front) ? U * .04 : (moving ? pas : U * .06), forced = e > SPEC.lim * U;
      if ((e > th && stepping[1 - L.grp] === 0) || forced) {
        L.st = true; L.tt = 0; L.q = 0; L.ax = L.fx; L.ay = L.fy; L.bx = r[0] + dir[0] * pas * .9; L.by = r[1] + dir[1] * pas * .9;
        L.dur = forced ? .07 : Math.max(.06, Math.min(.2, 2 * pas / Math.max(speed, 60))); stepping[L.grp]++;
      }
    } else {
      L.tt += dt / L.dur; var q = Math.min(1, L.tt), ez = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      L.q = q; L.fx = L.ax + (L.bx - L.ax) * ez; L.fy = L.ay + (L.by - L.ay) * ez;
      if (q >= 1) L.st = false;
    }
  });
}
function legPose(L) {                                    // cinématique inverse à 2 os, calculée dans le repère du corps
  var c = Math.cos(sp.h), s = Math.sin(sp.h), dx = L.fx - sp.x, dy = L.fy - sp.y;
  var fx = (dx * c + dy * s) / U, fy = (-dx * s + dy * c) / U, hx = L.hip[0], hy = L.hip[1], ex = fx - hx, ey = fy - hy;
  var d = Math.sqrt(ex * ex + ey * ey) || 1e-4, ux = ex / d, uy = ey / d, dc = Math.max(SPEC.rmin, Math.min(L.max, d));
  fx = hx + ux * dc; fy = hy + uy * dc; d = dc;          // pied ramené à la portée max
  var a = (L.f * L.f - L.t * L.t + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L.f * L.f - a * a)), px = -uy, py = ux;
  var sg = (px * L.knee[0] + py * L.knee[1]) >= 0 ? 1 : -1;   // genou du côté « extérieur »
  var kx = hx + ux * a + sg * hh * px, ky = hy + uy * a + sg * hh * py;
  function W(x, y) { return [sp.x + (x * c - y * s) * U, sp.y + (x * s + y * c) * U]; }
  return { h: W(hx, hy), k: W(kx, ky), f: W(fx, fy) };
}
function hsl(h, s, l, a) { return 'hsla(' + h.toFixed(0) + ',' + s + '%,' + l + '%,' + a + ')'; }
function drawSpider(c) {
  var hu = 195 + Math.sin(T * .21) * 80 + Math.sin(T * .07) * 40;
  var glow = hsl(hu, 100, 66, .95), contour = hsl(hu, 95, 58, .3), mid = hsl(hu, 85, 74, .92), core = hsl(hu, 55, 94, .85);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  function seg(a, b, w, col, blur) {
    c.shadowBlur = blur || 0; c.shadowColor = glow; c.strokeStyle = col; c.lineWidth = w;
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
  }
  sp.legs.forEach(function (L) {
    var P = legPose(L), lf = L.st ? SPEC.lift * Math.sin(Math.PI * L.q) : 0, wf = (SPEC.wF + lf) * U, wt = (SPEC.wT + lf) * U;
    seg(P.h, P.k, wf * 1.9, contour); seg(P.k, P.f, wt * 1.3, contour);               // halo
    seg(P.h, P.k, wf, mid, 8); seg(P.k, P.f, wt * .66, mid, 8);                         // trait principal (+ lueur)
    seg(P.h, P.k, wf * .3, core); seg(P.k, P.f, wt * .2, core);                         // cœur
    c.shadowBlur = 0; c.fillStyle = mid; c.beginPath(); c.arc(P.k[0], P.k[1], wf * .55, 0, 6.2832); c.fill();   // genou
  });
  c.translate(sp.x, sp.y); c.rotate(sp.h); c.scale(U, U);
  function grad(cx, cy, r) { var g = c.createRadialGradient(cx - r * .25, cy - r * .2, 0, cx, cy, r); g.addColorStop(0, hsl(hu, 70, 93, 1)); g.addColorStop(.6, hsl(hu, 85, 70, 1)); g.addColorStop(1, hsl(hu, 90, 52, 1)); return g; }
  function ell(cx, cy, rx, ry) { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); }
  c.shadowColor = glow; c.shadowBlur = 8 + Math.sin(T * 3) * 3;                          // abdomen (pulsation)
  ell(-.34, 0, .35, .25); c.fillStyle = grad(-.34, 0, .35); c.fill(); c.shadowBlur = 0;
  c.save(); ell(-.34, 0, .35, .25); c.clip();                                           // 3 rayures + tache
  c.strokeStyle = hsl(hu, 90, 42, .35); c.lineWidth = .035; [-.2, 0, .2].forEach(function (dx) { c.beginPath(); c.moveTo(-.34 + dx, -.3); c.lineTo(-.34 + dx, .3); c.stroke(); });
  c.fillStyle = hsl(hu, 90, 38, .4); ell(-.38, 0, .14, .09); c.fill(); c.restore();
  ell(.1, 0, .24, .19); c.fillStyle = grad(.1, 0, .24); c.fill();                       // thorax + tache
  c.fillStyle = hsl(hu, 90, 38, .4); ell(.08, 0, .07, .1); c.fill();
  ell(.33, 0, .11, .1); c.fillStyle = grad(.33, 0, .11); c.fill();                      // tête
  c.strokeStyle = contour; c.lineWidth = .02; ell(-.34, 0, .35, .25); c.stroke(); ell(.1, 0, .24, .19); c.stroke(); ell(.33, 0, .11, .1); c.stroke();
  c.fillStyle = '#021a2a'; [-.04, .04].forEach(function (y) { c.beginPath(); c.arc(.4, y, .022, 0, 6.2832); c.fill(); });   // yeux
  c.restore();
}
var FX = [];
function press(x, y) { FX.push({ x: x, y: y, t0: performance.now() }); }              // « appui » : anneau teinte +153°, 4 → 20 px, 0,55 s

/* ---------- coroutines : l’araignée agit « sous tes yeux » ---------- */
var gen = 0, busy = false, modeG = 0, modeRun = '';
function sleep(ms, g) { return new Promise(function (r) { setTimeout(r, ms); }).then(function () { if (g !== gen) throw CANCEL; }); }
function go(x, y, speed, g, fly, mv) {
  return new Promise(function (res, rej) { if (g !== gen) { rej(CANCEL); return; } if (sp.target) sp.target.rej(CANCEL); sp.target = { x: x, y: y, speed: speed, res: res, rej: rej, g: g, fly: !!fly, mv: mv || null }; });
}
var tapRes = null, lockTimer = 0;
function setLock(on, cal) {
  A.locked = on; lockEl.style.display = on ? 'block' : 'none'; lockEl.className = cal ? 'cal' : '';
  clearTimeout(lockTimer); if (on) lockTimer = setTimeout(function () { cancelAll(); }, 60000);   // garde-fou : jamais bloqué > 60 s
}
function cancelAll() { gen++; busy = false; modeG = 0; if (tapRes) { tapRes(null); tapRes = null; } if (ansRes) { ansRes(null); ansRes = null; } setLock(false); hideBubble(); }
lockEl.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (tapRes) { var r = tapRes; tapRes = null; r({ x: e.clientX, y: e.clientY }); } });
['touchstart', 'touchmove', 'mousedown', 'click', 'wheel'].forEach(function (n) { lockEl.addEventListener(n, function (e) { e.preventDefault(); e.stopPropagation(); }, { passive: false }); });

var bubFollow = true;
function showBubble(html, ms) { bub.innerHTML = html; bub.style.display = 'block'; bub.style.pointerEvents = /<button/.test(html) ? 'auto' : 'none'; if (ms) setTimeout(function () { if (bub.innerHTML === html) hideBubble(); }, ms); }
function hideBubble() { bub.style.display = 'none'; bub.innerHTML = ''; }
function placeBubble() {
  if (bub.style.display === 'none') return;
  if (A.learning) { bub.style.left = Math.max(4, (innerWidth - (bub.offsetWidth || 200)) / 2) + 'px'; if (A.bubTop) { bub.style.top = '8px'; bub.style.bottom = 'auto'; } else { bub.style.top = 'auto'; bub.style.bottom = '12px'; } return; }
  bub.style.bottom = 'auto';
  var w = bub.offsetWidth || 150, h = bub.offsetHeight || 30, x = Math.max(4, Math.min(innerWidth - w - 4, sp.x + U * .6)), y = sp.y - h - U * .95;
  if (y < 4) y = sp.y + U * 1.0;
  bub.style.left = x + 'px'; bub.style.top = y + 'px';
}
bub.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (!b) return; var a = b.dataset.a;
  if (a === 'cancel') cancelAll(); if (a === 'cal') A.calReq = 'full';
  if (a === 'flip') A.bubTop = !A.bubTop;
  if (a === 'next') learnNext(false); if (a === 'skip') learnNext(true);
  if (a === 'lcancel') { if (LRN) learnStop('Apprentissage annulé.'); else { A.learning = false; hideBubble(); } }
  if (/^lw:/.test(a)) learnStart(a.slice(3));
  if (a === 'tfyes') { A.tfConsent = true; lsSet(); A.warmAt = {}; hideBubble(); }
  if (a === 'tfno') { A.tfConsent = false; lsSet(); hideBubble(); showBubble('D’accord. Mets le graphique en M1 puis reviens en S5 quand tu veux.', 5000); }
  if ((a === 'yes' || a === 'no') && ansRes) { var r = ansRes; ansRes = null; r(a === 'yes'); }
});

/* zones : état par clé « côté:temps de la bougie clé » */
var ZN = {}; A.ZN = ZN;
var SIGSEEN = {}, SIG = null, pendingSig = null, ARMS = {};
function nextZone() {
  var ks = Object.keys(ZN).filter(function (k) { return ZN[k].asset === A.asset && ZN[k].state === 'queued' && ZN[k].retry < Date.now(); }).sort(function (a, b) { return ZN[a].t - ZN[b].t; });
  return ks.length ? ZN[ks[0]] : null;
}
async function actDraw(z, g) {
  var R = zoneRect(z);
  if (!R) { z.retry = Date.now() + 4000; return; }                     // hors de l’écran : on réessaie plus tard
  setLock(true); z.state = 'drawing'; z.trace = []; sp.thread = false;
  var Y0 = clampY(R.y0), Y1 = clampY(R.y1), pts = [[R.x0, Y0], [R.x1, Y0], [R.x1, Y1], [R.x0, Y1], [R.x0, Y0]];
  try {
    await go(pts[0][0], pts[0][1], 230, g); z.trace.push(pts[0]); press(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) { await go(pts[i][0], pts[i][1], 170, g, i < pts.length - 1); z.trace.push(pts[i]); press(pts[i][0], pts[i][1]); }
    z.state = 'done'; sp.wave = 1; await sleep(450, g); sp.wave = 0;
  } catch (e) { if (z.state === 'drawing') z.state = 'queued'; throw e; }
}
async function actSignal(s, g) {
  if (!A.cal) { await sleep(1200, g); return; }
  var P = chartRect(), x = Math.min(P.r - 70, A.cal.xl + 14), y = clampY(yOf(s.price));
  await go(x, y, 200, g); press(x, y); sp.wave = 1; await sleep(450, g); press(x, y); await sleep(550, g); sp.wave = 0;
}
async function actWork(g) {                                          // zones à tracer / à effacer : M1 pour tracer, puis retour en S5 pour la confirmation
  var po = A.drawMode === 'po' && profOk(), tf = tfAuto() && !(A.canvasBlocked && !A.axisOk);      // calibrage manuel : on ne change pas les bougies (l’échelle changerait)
  if (po && A.cal && !A.cal.auto && !calOK() && Date.now() > A.calSnooze) { A.calReq = 'one'; return; }       // simple recalage (1 appui) plutôt que tout refaire
  setLock(true); sp.thread = false;
  if (tf) { showBubble('Je passe en <b>bougies de 1 minute</b> pour tracer.'); await runTF('m1', g); await sleep(250, g); hideBubble(); }
  await acNow(g);
  if (!(calOK() || (!po && A.cal))) {                                              // en calque : un calibrage manuel un peu ancien est toléré (bouton Recaler)
    A.workSnooze = Date.now() + 120000;
    if (!A.calHintAt || Date.now() - A.calHintAt > 600000) { A.calHintAt = Date.now(); A.keepBub = true; showBubble('Je ne peux pas lire l’échelle du graphique de Pocket Option.<br>Un calibrage (2 appuis) suffit, il est gardé ensuite.<br><button data-a="cal">Calibrer</button>', 12000); }
  } else {
    for (var n = 0; n < 8; n++) {
      var z = nextZone(), d = (!z && po) ? nextStale() : null; if (!z && !d) break;
      if (z) { if (po) await actNative(z, g); else await actDraw(z, g); } else await actNDel(d, g);
      await acNow(g);                                                // suit l’échelle du graphique entre deux zones
    }
    if (nextZone() || (po && nextStale())) A.workSnooze = Date.now() + 8000;
  }
  if (tf && A.arm) { showBubble('Zone touchée : <b>bougies de 5 secondes</b> pour la confirmation.'); await runTF('s5', g); }
}
async function actWarm(g) {                                          // recharge l’historique : changer de bougies fait renvoyer l’historique par la page
  setLock(true); showBubble('Je recharge l’historique (1 min puis 5 s)…');
  var c0 = A.cnt.hist + A.cnt.candles;
  await runTF('m1', g, true); await sleep(1500, g); await runTF('s5', g, true); await sleep(1200, g); await runTF('m1', g, true); await sleep(600, g);      // on termine sur le graphique 1 min
  if (A.cnt.hist + A.cnt.candles === c0) { A.noHist = true; A.keepBub = true; showBubble('Pocket Option ne me renvoie pas l’historique : j’accumule les prix (30 min de bougies 1 min nécessaires).', 8000); }
}
async function actIntro(g) {
  var P = chartRect(); sp.thread = true; await go(Math.max(30, sp.x), P.t + 70, 120, g); sp.thread = false;
  var seen = false; try { seen = !!localStorage.getItem('_ar:hint'); } catch (e) {}
  if (!seen && !tfOk() && !profOk()) { try { localStorage.setItem('_ar:hint', '1'); } catch (e) {} A.keepBub = true; showBubble('Bonjour ! Touche mon icône puis <b>Configurer</b> (une seule fois, c’est mémorisé).', 9000); }
}
async function actCal(mode, g) {
  try { await actCal0(mode, g); } catch (e) { A.calSnooze = Date.now() + 60000; throw e; }
  if (Date.now() - A.calT > 5000) A.calSnooze = Date.now() + 60000;
}
async function actCal0(mode, g) {
  setLock(true, true); sp.thread = false;
  var p = curPrice(); if (!p) { showBubble('Pas encore de prix reçu.<br><button data-a="cancel">Fermer</button>'); await sleep(2500, g); return; }
  var have = !!A.cal;
  showBubble('<b>' + (mode === 'one' && have ? 'Recalage' : '1/2') + '</b> · touche la <b>ligne du prix actuel</b> (' + fmt(p) + ') sur le graphique.<br><button data-a="cancel">Annuler</button>');
  var t1 = await new Promise(function (r) { tapRes = r; }); if (!t1) throw CANCEL;
  p = curPrice(); go(t1.x, t1.y, 400, g).catch(noop); press(t1.x, t1.y);
  if (mode === 'one' && have) { A.cal = mkCal(t1.x, t1.y, p, -A.cal.b); A.calT = Date.now(); showBubble('Recalé.', 1200); await sleep(900, g); return; }
  showBubble('<b>2/2</b> · touche une <b>autre graduation</b> de l’axe des prix (loin de la première).<br><button data-a="cancel">Annuler</button>');
  var t2 = await new Promise(function (r) { tapRes = r; }); if (!t2) throw CANCEL;
  go(t2.x, t2.y, 400, g).catch(noop); press(t2.x, t2.y);
  var ans = prompt('Prix indiqué à cet endroit de l’axe (ex. ' + fmt(p) + ') :', '');
  var p2 = parseFloat(String(ans || '').replace(',', '.')), dy = t2.y - t1.y, dp = p - p2;
  if (!isFinite(p2) || !dy || !dp || dy / dp <= 0) { showBubble('Calibrage refusé : points trop proches ou prix incohérent.', 3500); await sleep(1500, g); return; }
  A.cal = mkCal(t1.x, t1.y, p, dy / dp); A.calT = Date.now(); showBubble('Calibré. Je dessine.', 1500); await sleep(800, g);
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
      if (A.cal && p) { tx = A.cal.xl + 16 + (Math.random() * 22 - 8); ty = clampY(yOf(p) + (Math.random() * 56 - 28)); }
      else { tx = P.r - 90 + (Math.random() * 40 - 20); ty = P.t + 60 + (Math.random() * 30 - 15); }
      await go(Math.max(20, Math.min(innerWidth - 20, tx)), Math.max(20, Math.min(innerHeight - 20, ty)), 28 + Math.random() * 25, g);
      await sleep(900 + Math.random() * 2200, g);
    }
  } catch (e) { if (e !== CANCEL) console.warn(e); }
}
function runAction(fn) {
  (A.trace = A.trace || []).push([Math.round(performance.now() / 100) / 10, (/return (\w+)\(/.exec(fn.toString()) || [0, '?'])[1], Object.keys(ZN).map(function (k) { return ZN[k].side[0] + ZN[k].state; }).join(',')]); if (A.trace.length > 40) A.trace.shift();
  gen++; busy = true; modeG = 0; var g = gen;
  fn(g).catch(function (e) { if (e !== CANCEL) console.warn(e); }).then(function () {
    if (g !== gen) return;                                            // annulé : cancelAll a déjà tout remis à zéro
    busy = false; if (!A.calReq) setLock(false);
    if (!A.keepBub) hideBubble(); A.keepBub = false;
  });
}
var introDone = false;
function sched() {
  if (!A.on || A.fabHidden || busy || A.learning) return;
  if (!introDone) { introDone = true; sp.x = Math.max(40, Math.min(innerWidth - 40, innerWidth * (.35 + Math.random() * .3))); sp.y = -U; placeFeet(); runAction(function (g) { return actIntro(g); }); return; }
  if (A.testReq) { var kind = A.testReq === true ? 'tool' : A.testReq; A.testReq = false; runAction(function (g) { return actTest(kind, g); }); return; }
  if (A.calReq) { var m = A.calReq; A.calReq = null; runAction(function (g) { return actCal(m, g); }); return; }
  if (A.wantTF && tfAuto()) { var w = A.wantTF; A.wantTF = null; if (A.chartP !== (w === 's5' ? 5 : 60)) { runAction(function (g) { return actTF(w, g); }); return; } }
  var po = A.drawMode === 'po' && profOk(), z = nextZone(), dz = po ? nextStale() : null;
  if ((z || dz) && Date.now() > A.workSnooze && !A.arm) { runAction(function (g) { return actWork(g); }); return; }
  if (A.warmReq && tfAuto()) { A.warmReq = false; runAction(function (g) { return actWarm(g); }); return; }
  if (pendingSig) { var s = pendingSig; pendingSig = null; runAction(function (g) { return actSignal(s, g); }); return; }
  if (!modeG || modeRun !== A.mode) { gen++; modeG = gen; modeRun = A.mode; (A.mode === 'roam' ? loopRoam : loopGuard)(gen); }
}
/* ---------- apprentissage (une seule fois, mémorisé) : bougies 1 min / 5 s et outil rectangle de Pocket Option ---------- */
var DEV = (function () { var tch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window, m = Math.min(screen.width || 0, screen.height || 0); return !tch ? 'ordi' : (m < 700 ? 'tel' : 'ipad'); })();
var LRN = null, ansRes = null, PROF = null;
function profNew() { return { v: 2, tf: { m1: null, s5: null }, tool: [], end: [], del: [], selR: null, rect: null, draw: null, toolOk: false, delOk: false, tfOk: false }; }
function profLoad() {
  try { PROF = JSON.parse(localStorage.getItem('_ar:learn') || 'null'); } catch (e) { PROF = null; }
  if (!PROF) {                                                                       // reprise de l’ancien apprentissage (v3)
    PROF = profNew();
    try { var o = JSON.parse(localStorage.getItem('_ar:tool:' + DEV) || 'null'); if (o && o.draw) { PROF.tool = o.tool || []; PROF.end = o.end || []; PROF.del = o.del || []; PROF.selR = o.selR || null; PROF.rect = o.rect || null; PROF.draw = o.draw; PROF.toolOk = !!o.ok; PROF.delOk = !!o.delOk; } } catch (e) {}
  }
  PROF.tf = PROF.tf || { m1: null, s5: null };
}
function profSave() { try { localStorage.setItem('_ar:learn', JSON.stringify(PROF)); } catch (e) {} }
profLoad();
function profOk() { return !!(PROF.toolOk && PROF.draw); }
function tfOk() { return !!(PROF.tfOk && PROF.tf.m1 && PROF.tf.m1.length && PROF.tf.s5 && PROF.tf.s5.length); }
function tfAuto() { return A.tfAuto && (tfOk() || (A.tfConsent === true && !A.tfBroken)); }       // bascule auto : apprise, ou par simple lecture des textes « S5 / M1 » tant que ça marche
A.lrn = function () { return LRN; }; A.profile = function () { return PROF; }; A.dev = DEV;

/* --- retrouver un bouton de la page à partir de ce que l’utilisateur a touché --- */
function inHost(e) { try { return e.composedPath().indexOf(host) >= 0; } catch (x) { return false; } }
function cssPath(el) {
  var parts = [], n = el, i = 0;
  while (n && n.nodeType === 1 && n !== D.body && i++ < 8) {
    var p = n.tagName.toLowerCase();
    if (n.id && /^[A-Za-z][\w-]*$/.test(n.id)) { parts.unshift(p + '#' + n.id); break; }
    var cl = (n.getAttribute('class') || '').trim().split(/\s+/).filter(function (c) { return c && /^[A-Za-z_-][\w-]*$/.test(c) && c.length < 30; }).slice(0, 2);
    if (cl.length) p += '.' + cl.join('.');
    var par = n.parentElement;
    if (par) { var sib = Array.prototype.filter.call(par.children, function (q) { return q.tagName === n.tagName; }); if (sib.length > 1) p += ':nth-of-type(' + (sib.indexOf(n) + 1) + ')'; }
    parts.unshift(p); n = n.parentElement;
  }
  return parts.join('>');
}
function describe(el) {
  var c = el.closest ? (el.closest('button,[role=button],a,[onclick],li,label,[class*=btn],[class*=button]') || el) : el, r = c.getBoundingClientRect();
  return { sel: cssPath(c), txt: ((c.getAttribute('aria-label') || c.getAttribute('title') || c.textContent || '') + '').trim().slice(0, 40), fx: (r.left + r.width / 2) / innerWidth, fy: (r.top + r.height / 2) / innerHeight };
}
function underPoint(x, y) { host.style.visibility = 'hidden'; var el = D.elementFromPoint(x, y); host.style.visibility = ''; return el; }
function visible(el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
function resolve(d) {
  var el = null; try { el = D.querySelector(d.sel); } catch (e) {}
  if (el && visible(el)) return el;
  var e2 = underPoint(d.fx * innerWidth, d.fy * innerHeight);                         // secours : l’endroit où le bouton se trouvait
  return e2 && e2 !== D.body && e2 !== D.documentElement ? e2 : null;
}
async function waitEl(d, g, ms) { var t0 = Date.now(), el; while (Date.now() - t0 < ms) { el = resolve(d); if (el) return el; await sleep(120, g); } return null; }

/* --- événements synthétiques (mêmes familles que l’appareil : toucher ou souris) --- */
function evt(type, x, y, f, el) {
  var o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, detail: 1 };
  if (type.indexOf('pointer') === 0) { o.pointerId = f === 'touch' ? 7 : 1; o.pointerType = f === 'touch' ? 'touch' : 'mouse'; o.isPrimary = true; o.width = o.height = f === 'touch' ? 20 : 1; o.pressure = type === 'pointerup' ? 0 : .5; o.buttons = type === 'pointerup' ? 0 : 1; return new PointerEvent(type, o); }
  if (type.indexOf('touch') === 0) {
    var t = new Touch({ identifier: 7, target: el, clientX: x, clientY: y, screenX: x, screenY: y, pageX: x + scrollX, pageY: y + scrollY, radiusX: 10, radiusY: 10, force: .5 }), l = type === 'touchend' ? [] : [t];
    return new TouchEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, touches: l, targetTouches: l, changedTouches: [t] });
  }
  o.buttons = (type === 'mouseup' || type === 'click') ? 0 : 1; return new MouseEvent(type, o);
}
function fire(el, type, x, y, f) { try { el.dispatchEvent(evt(type, x, y, f, el)); } catch (e) { A.evErr = String(e); } }
function pDown(el, x, y, f) { fire(el, 'pointerdown', x, y, f); fire(el, f === 'touch' ? 'touchstart' : 'mousedown', x, y, f); }
function pMove(el, x, y, f) { fire(el, 'pointermove', x, y, f); fire(el, f === 'touch' ? 'touchmove' : 'mousemove', x, y, f); }
function pUp(el, x, y, f) { fire(el, 'pointerup', x, y, f); fire(el, f === 'touch' ? 'touchend' : 'mouseup', x, y, f); }
function fam() { return PROF && PROF.draw ? PROF.draw.fam : (PROF && PROF.fam) || ((navigator.maxTouchPoints || 0) > 0 ? 'touch' : 'mouse'); }
async function tapAt(el, x, y, g) {
  var f = fam(); pDown(el, x, y, f); await sleep(70, g); pUp(el, x, y, f);
  if (f === 'touch') { fire(el, 'mousedown', x, y, f); fire(el, 'mouseup', x, y, f); }      // « clics de compatibilité » d’un vrai toucher
  fire(el, 'click', x, y, f);
}
async function doStep(st, R, g) {
  if (st.kind === 'key') {
    var tg = D.activeElement || D.body;
    ['keydown', 'keyup'].forEach(function (t) { try { tg.dispatchEvent(new KeyboardEvent(t, { key: st.key, code: st.code, keyCode: st.kc, which: st.kc, bubbles: true, cancelable: true })); } catch (e) {} });
    await sleep(300, g); return;
  }
  if (st.kind === 'chartTap') {
    var cx = R.x0 + st.rx * (R.x1 - R.x0), cy = R.y0 + st.ry * (R.y1 - R.y0);
    await go(cx, cy, 240, g); press(cx, cy);
    var ce = underPoint(cx, cy); if (!ce) throw new Error('graphique introuvable');
    await tapAt(ce, cx, cy, g); await sleep(300, g); return;
  }
  if (st.kind === 'point') {
    var px = st.fx * innerWidth, py = st.fy * innerHeight; await go(px, py, 260, g); press(px, py);
    var pe = underPoint(px, py); if (pe) await tapAt(pe, px, py, g); await sleep(350, g); return;
  }
  var el = await waitEl(st.d, g, 2000); if (!el) throw new Error('bouton introuvable (' + (st.d.txt || st.d.sel) + ')');
  var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  await go(x, y, 260, g); press(x, y); await tapAt(el, x, y, g); await sleep(350, g);
}

/* --- LECTURE de l’écran : fenêtres / menus ouverts, textes des boutons (elle ne rejoue pas à l’aveugle : elle vérifie et referme) --- */
function setOf(arr) { var m = typeof Set !== 'undefined' ? new Set(arr) : null; return { has: function (e) { return m ? m.has(e) : arr.indexOf(e) >= 0; } }; }
function popups() {                                                                  // grands éléments flottants visibles (menus, fenêtres, fonds assombris)
  var out = [], vw = innerWidth, vh = innerHeight, els = D.body.getElementsByTagName('*'), n = Math.min(els.length, 15000);
  for (var i = 0; i < n; i++) {
    var e = els[i]; if (e === host) continue;
    var r = e.getBoundingClientRect(); if (r.width < vw * .3 || r.height < vh * .12 || r.bottom <= 0 || r.top >= vh) continue;
    var cs = getComputedStyle(e);
    if ((cs.position === 'fixed' || cs.position === 'absolute') && cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > .05) out.push(e);
  }
  return out;
}
function escKey() { ['keydown', 'keyup'].forEach(function (t) { try { (D.activeElement || D.body).dispatchEvent(new KeyboardEvent(t, { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true })); } catch (e) {} }); }
function findClose(extra) {
  for (var i = 0; i < extra.length; i++) {
    var cand = extra[i].querySelectorAll('button,[role=button],[aria-label],[title],[class*=close],[class*=cross],[class*=dismiss]');
    for (var j = 0; j < cand.length; j++) {
      var c = cand[j], r = c.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.width > 90 || r.height > 90) continue;
      var tx = (c.textContent || '').trim(), lab = ((c.getAttribute('aria-label') || '') + ' ' + (c.getAttribute('title') || '') + ' ' + (c.getAttribute('class') || '')).toLowerCase();
      if (/clos|ferm|cross|dismiss|cancel|annul/.test(lab) || /^[×✕✖xX]$/.test(tx)) return c;
    }
  }
  return null;
}
function backdropOf(extra) { var vw = innerWidth, vh = innerHeight; return extra.some(function (e) { var r = e.getBoundingClientRect(); return r.width >= vw * .95 && r.height >= vh * .9; }); }
function outsidePoint(extra) {
  var vw = innerWidth, vh = innerHeight, small = extra.map(function (e) { return e.getBoundingClientRect(); }).filter(function (r) { return r.width < vw * .95 || r.height < vh * .9; });
  var cands = [[vw / 2, 12], [12, vh / 2], [vw - 12, vh / 2], [vw / 2, vh - 12], [12, 12], [vw - 12, 12]];
  for (var i = 0; i < cands.length; i++) { var x = cands[i][0], y = cands[i][1]; if (!small.some(function (r) { return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; })) return { x: x, y: y }; }
  return null;
}
async function tapEl(el, g) { var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; await go(x, y, 260, g); press(x, y); await tapAt(el, x, y, g); }
async function closePopups(base, g) {                                                // referme ce qui est resté ouvert : bouton ×, touche Échap, ou appui sur le fond
  for (var tries = 0; tries < 4; tries++) {
    var extra = popups().filter(function (e) { return !base.has(e); });
    if (!extra.length) return true;
    var btn = tries === 0 ? findClose(extra) : null;
    if (btn) await tapEl(btn, g);
    else if (tries === 1) escKey();
    else {
      var pt = backdropOf(extra) ? outsidePoint(extra) : null;
      if (pt) { await go(pt.x, pt.y, 260, g); press(pt.x, pt.y); var be = underPoint(pt.x, pt.y); if (be) await tapAt(be, pt.x, pt.y, g); } else escKey();
    }
    await sleep(500, g);
  }
  return popups().filter(function (e) { return !base.has(e); }).length === 0;
}
var TFRE = /^(S5|S10|S15|S30|M1|M2|M3|M5|M10|M15|M30|H1|H4|D1)$/;
function textEls(re) {                                                               // éléments visibles dont le texte est exactement … (ex. « S5 », « M1 »)
  var out = [], els = D.body.getElementsByTagName('*'), vw = innerWidth, vh = innerHeight, n = Math.min(els.length, 15000);
  for (var i = 0; i < n; i++) {
    var e = els[i]; if (e === host || e.children.length > 2) continue;
    var tx = (e.textContent || '').trim(); if (tx.length > 40 || !re.test(tx)) continue;
    var r = e.getBoundingClientRect(); if (r.width < 6 || r.height < 6 || r.right < 0 || r.bottom < 0 || r.left > vw || r.top > vh || r.width > vw * .7) continue;
    var cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < .1) continue;
    out.push({ el: e, r: r, tx: tx });
  }
  return out;
}
function domTF() {                                                                   // période lue dans le titre du menu ouvert : « Délais (S5) »
  var t = textEls(/^(Délais|Delais|Delay|Delays|Timeframe|Timeframes|Time frame)\s*\((S5|S10|S15|S30|M1|M2|M3|M5|M10|M15|M30|H1|H4|D1)\)$/i)[0];
  return t ? /\((\w+)\)/.exec(t.tx)[1].toUpperCase() : null;
}
async function selectTFSem(w, g) {                                                   // ouvre le menu (si besoin) et appuie sur le bouton dont le TEXTE est « M1 » / « S5 »
  var lbl = w === 'm1' ? 'M1' : 'S5', re = new RegExp('^' + lbl + '$'), pops = popups();
  var inPop = function (it) { return pops.some(function (q) { return q.contains(it.el); }); };
  var pick = textEls(re).filter(inPop)[0];
  if (!pick) {
    var st0 = PROF.tf[w] && PROF.tf[w][0];
    if (st0) { try { await doStep(st0, null, g); } catch (e) { if (e === CANCEL) throw e; st0 = null; } }
    if (!st0) { var cur = textEls(TFRE).filter(function (it) { return !inPop(it); })[0]; if (cur) await tapEl(cur.el, g); }
    await sleep(800, g); pops = popups(); pick = textEls(re).filter(inPop)[0] || textEls(re)[0];
  }
  if (!pick) return false;
  await tapEl(pick.el, g); await sleep(700, g); return true;
}
/* --- bougies : 1 minute / 5 secondes : rejoue l’appris, LIT le résultat, corrige par le texte des boutons, referme les menus --- */
async function verifyTF(want, g) {
  var lbl = want === 60 ? 'M1' : 'S5';
  for (var k = 0; k < 4; k++) { if (domTF() === lbl) return true; acScan(true); if (A.chartP === want) return true; await sleep(450, g); }
  return false;
}
async function runTF(w, g, force) {
  var steps = PROF.tf[w], want = w === 'm1' ? 60 : 5;
  if (!force && A.chartP === want && A.cal && A.cal.auto && Date.now() - A.cal.t < 15000) return true;
  var base = setOf(popups()), ok = false, i;
  if (steps && steps.length) { try { for (i = 0; i < steps.length; i++) await doStep(steps[i], null, g); await sleep(800, g); ok = await verifyTF(want, g); } catch (e) { if (e === CANCEL) throw e; } }   // appuis appris introuvables : on lit l’écran à la place
  if (!ok) { await selectTFSem(w, g); ok = await verifyTF(want, g); }
  await closePopups(base, g); await sleep(400, g);
  var done = false;
  for (var k = 0; k < 5 && !done; k++) { acScan(true); if (A.chartP === want) done = true; else await sleep(450, g); }
  if (!done && ok && !A.acOk) done = true;
  if (done) A.tfFails = 0; else { A.tfFails = (A.tfFails || 0) + 1; if (A.tfFails >= 2 && !tfOk()) { A.tfBroken = true; A.keepBub = true; showBubble('Je n’arrive pas à changer les bougies toute seule.<br>Fais-le à la main, ou touche <b>Configurer</b> pour me montrer.', 9000); } }
  return done;
}

/* --- outil de tracé natif --- */
async function nativeRect(R, g) {          // R : coins en px écran. Choisit l’outil, trace, puis termine l’outil.
  var f = fam(), d = PROF.draw, i, base = setOf(popups());
  for (i = 0; i < PROF.tool.length; i++) await doStep(PROF.tool[i], null, g);
  await sleep(200, g);
  await go(R.x0, R.y0, 230, g); press(R.x0, R.y0);
  var el = underPoint(R.x0, R.y0); if (!el) throw new Error('graphique introuvable');
  if (!isChartEl(el)) throw new Error('le point de départ n’est pas sur le graphique');
  if (d.style === 'drag') {
    pDown(el, R.x0, R.y0, f); await sleep(90, g);
    await go(R.x1, R.y1, 150, g, false, function (x, y) { pMove(el, x, y, f); });
    pMove(el, R.x1, R.y1, f); await sleep(60, g); pUp(el, R.x1, R.y1, f); press(R.x1, R.y1);
  } else {
    await tapAt(el, R.x0, R.y0, g);
    await go(R.x1, R.y1, 170, g); press(R.x1, R.y1);
    var e2 = underPoint(R.x1, R.y1) || el; await tapAt(e2, R.x1, R.y1, g);
  }
  await sleep(300, g);
  for (i = 0; i < PROF.end.length; i++) await doStep(PROF.end[i], null, g);
  await closePopups(base, g);
}
async function nativeDelete(R, g) {
  var base = setOf(popups());
  if (PROF.selR) await doStep({ kind: 'chartTap', rx: PROF.selR.rx, ry: PROF.selR.ry }, R, g);
  for (var i = 0; i < PROF.del.length; i++) await doStep(PROF.del[i], R, g);
  await closePopups(base, g);
}
function ask(q, g) { return new Promise(function (res, rej) { ansRes = function (v) { if (v === null) rej(CANCEL); else res(v); }; showBubble(q + '<br><button data-a="yes">Oui</button><button data-a="no">Non</button>'); }); }

/* --- zones natives : tracé et effacement --- */
async function actNative(z, g) {
  var P = chartRect(), R = zoneRect(z), st = STORE[A.asset], vb = chartMask().vb;
  if (!R || !st) { z.retry = Date.now() + 4000; return; }
  var h0 = R.y1 - R.y0;                                                              // la zone doit au moins en partie tenir dans la partie VISIBLE du graphique (hors panneau d’achat, axe…)
  R.y0 = Math.max(R.y0, vb.t + 6); R.y1 = Math.min(R.y1, vb.b - 6); R.x0 = Math.max(R.x0, vb.l + 4); R.x1 = Math.min(R.x1, vb.r - 4);
  if (R.y1 - R.y0 < 8 || R.x1 - R.x0 < 20 || (R.y1 - R.y0) < h0 * .4) { z.retry = Date.now() + 8000; A.note = 'zone hors de la vue (mets le graphique en 1 min)'; return; }
  setLock(true); z.state = 'drawing'; z.trace = [];
  try { await nativeRect(R, g); z.state = 'native'; z.nrect = R; z.nt = st.last; z.nper = A.chartP; sp.wave = 1; await sleep(400, g); sp.wave = 0; }
  catch (e) {
    z.state = 'queued'; if (e === CANCEL) throw e;
    z.retry = Date.now() + 60000; A.note = 'tracé natif échoué'; showBubble('Je n’ai pas réussi à tracer avec l’outil : ' + e.message + '.<br>Passe en « Arachne (calque) » ou réapprends l’outil.', 7000); await sleep(1500, g);
  }
}
function staleRect(z) {                                                              // où est la zone native maintenant ? (par le temps de sa bougie si on lit le graphique, sinon par décalage)
  var st = STORE[A.asset], P = chartRect(); if (!z.nrect || !st) return null;
  var R;
  if (A.cal && A.cal.auto && calOK()) {
    var ya = yOf(z.high), yb = yOf(z.low), x0 = xOfT(z.t), w = z.nrect.x1 - z.nrect.x0; R = { x0: x0, x1: x0 + w, y0: Math.min(ya, yb), y1: Math.max(ya, yb) };
    if (R.y1 - R.y0 < 8) { var m = (R.y0 + R.y1) / 2; R.y0 = m - 4; R.y1 = m + 4; }
  } else {
    var dx = (st.last - z.nt) / 60 * (A.ppm || Math.max(3, (P.r - P.l) / 80)); R = { x0: z.nrect.x0 - dx, x1: z.nrect.x1 - dx, y0: z.nrect.y0, y1: z.nrect.y1 };
  }
  return (R.x1 < P.l + 4 || R.x0 > P.r || R.y1 < P.t || R.y0 > P.b) ? null : R;
}
async function actNDel(z, g) {
  var R = staleRect(z);
  if (!R || !(PROF && PROF.delOk)) { delete ZN[z.key]; A.note = 'zone périmée à effacer toi-même'; return; }
  setLock(true);
  try { await nativeDelete(R, g); } catch (e) { if (e === CANCEL) throw e; A.note = 'effacement échoué'; showBubble('Effacement impossible : ' + e.message, 4000); }
  delete ZN[z.key];
}

/* --- assistant d’apprentissage guidé (étapes au choix) --- */
var STG = {
  tf1: '<b>Bougies 1 min</b> — Mets le graphique en <b>bougies de 1 minute</b>, comme d’habitude. Si un menu reste ouvert, ferme-le aussi. Puis <b>Suivant</b>.',
  tf2: '<b>Bougies 5 s</b> — Mets maintenant le graphique en <b>bougies de 5 secondes</b>. Si un menu reste ouvert, ferme-le aussi. Puis <b>Suivant</b>.',
  tool: '<b>Outil</b> — Choisis l’outil <b>rectangle</b> dans Pocket Option (menu, puis rectangle). Puis <b>Suivant</b>.',
  draw: '<b>Tracé</b> — Trace un rectangle sur le graphique, comme d’habitude. Puis <b>Suivant</b>.',
  end: '<b>Fin d’outil</b> — Si l’outil reste actif, touche ce qui le désactive (curseur…). Sinon <b>Passer</b>.',
  del: '<b>Suppression</b> — Touche ton rectangle pour le sélectionner, puis le bouton (ou la touche) qui le supprime. Sinon <b>Passer</b>.'
};
var PLANS = { all: ['tf1', 'tf2', 'tool', 'draw', 'end', 'del'], tf: ['tf1', 'tf2'], tool: ['tool', 'draw', 'end', 'del'] };
function big(el) { var r = el.getBoundingClientRect(); return r.width > innerWidth * .5 && r.height > innerHeight * .35; }
function recArr(P, s) { return s === 'tf1' ? P.tf.m1 : s === 'tf2' ? P.tf.s5 : s === 'tool' ? P.tool : s === 'end' ? P.end : s === 'del' ? P.del : null; }
function learnMenu() {
  if (busy) cancelAll();
  showBubble('<b>Configurer Arachne</b> (une seule fois, mémorisé).<br>Que dois-je apprendre ?<br><button data-a="lw:all">Tout (conseillé)</button><button data-a="lw:tf">Bougies 1 min / 5 s</button><button data-a="lw:tool">Outil rectangle</button><button data-a="lcancel">Fermer</button>');
  A.learning = true; setLock(false);
}
function learnStage(warn) {
  var s = LRN.plan[LRN.i], P = LRN.P;
  if (!warn) {
    if (s === 'tf1') P.tf.m1 = []; if (s === 'tf2') P.tf.s5 = []; if (s === 'tool') P.tool = []; if (s === 'end') P.end = []; if (s === 'del') { P.del = []; P.selR = null; }
    if (s === 'draw') { LRN.pairs = []; LRN.g = null; LRN.sawTouch = false; LRN.tpairs = []; LRN.tg = null; }
  }
  var opt = (s === 'end' || s === 'del');
  showBubble((warn ? '<i>' + warn + '</i><br>' : '') + '<small>' + (LRN.i + 1) + '/' + LRN.plan.length + '</small> ' + STG[s] + '<br><button data-a="next">Suivant</button>' + (opt ? '<button data-a="skip">Passer</button>' : '') + '<button data-a="lcancel">Annuler</button><button data-a="flip" title="Déplacer cette bulle">↕</button>');
}
var REC = {
  click: function (e) {
    if (!LRN || inHost(e)) return; var s = LRN.plan[LRN.i], P = LRN.P, el = e.target; if (s === 'draw' || !el || !el.getBoundingClientRect) return;
    if (big(el)) {
      if (s === 'del' && P.rect) { var R = P.rect, cl = function (v) { return Math.max(0, Math.min(1, v)); }; P.selR = { rx: cl((e.clientX - Math.min(R.x0, R.x1)) / (Math.abs(R.x1 - R.x0) || 1)), ry: cl((e.clientY - Math.min(R.y0, R.y1)) / (Math.abs(R.y1 - R.y0) || 1)) }; return; }
      if (el.tagName === 'CANVAS' || (el.querySelector && el.querySelector('canvas'))) return;        // le graphique lui-même : ignoré
      var arr0 = recArr(P, s); if (arr0 && arr0.length < 6) arr0.push({ kind: 'point', fx: e.clientX / innerWidth, fy: e.clientY / innerHeight });   // fond d’un menu, grande fenêtre : on garde l’endroit touché
      return;
    }
    var arr = recArr(P, s); if (arr && arr.length < 6) arr.push({ kind: 'click', d: describe(el) });
  },
  pd: function (e) { if (!LRN || inHost(e) || LRN.plan[LRN.i] !== 'draw') return; LRN.g = { x: e.clientX, y: e.clientY }; },
  pu: function (e) { if (!LRN || inHost(e) || LRN.plan[LRN.i] !== 'draw' || !LRN.g) return; var q = LRN.g; LRN.g = null; LRN.pairs.push({ x0: q.x, y0: q.y, x1: e.clientX, y1: e.clientY }); },
  ts: function (e) { if (!LRN || inHost(e) || LRN.plan[LRN.i] !== 'draw') return; LRN.sawTouch = true; var t = e.touches && e.touches[0]; if (t) LRN.tg = { x: t.clientX, y: t.clientY }; },
  te: function (e) {                       // un glissement tactile peut finir en « pointercancel » : on lit aussi touchend
    if (!LRN || inHost(e) || LRN.plan[LRN.i] !== 'draw' || !LRN.tg) return; var q = LRN.tg, t = e.changedTouches && e.changedTouches[0]; LRN.tg = null;
    if (t) LRN.tpairs.push({ x0: q.x, y0: q.y, x1: t.clientX, y1: t.clientY });
  },
  key: function (e) { if (!LRN || LRN.plan[LRN.i] !== 'del' || (e.key !== 'Delete' && e.key !== 'Backspace')) return; LRN.P.del.push({ kind: 'key', key: e.key, code: e.code, kc: e.keyCode }); }
};
function learnListen(on) {
  var m = on ? 'addEventListener' : 'removeEventListener';
  D[m]('click', REC.click, true); D[m]('pointerdown', REC.pd, true); D[m]('pointerup', REC.pu, true); D[m]('touchstart', REC.ts, true); D[m]('touchend', REC.te, true); D[m]('keydown', REC.key, true);
}
function learnStart(kind) {
  if (busy) cancelAll();
  if (!A.on) { A.on = true; lsSet(); introDone = false; sp.y = -U; placeFeet(); }
  A.learning = true; setLock(false);
  LRN = { plan: PLANS[kind] || PLANS.all, i: 0, pairs: [], tpairs: [], g: null, tg: null, sawTouch: false, P: JSON.parse(JSON.stringify(PROF)) };
  learnListen(true); learnStage();
}
function learnStop(msg) { learnListen(false); A.learning = false; LRN = null; hideBubble(); if (msg) showBubble(msg, 4000); }
function learnNext(skip) {
  if (!LRN) return; var s = LRN.plan[LRN.i], P = LRN.P;
  if (!skip) {
    if (s === 'tf1' && !P.tf.m1.length) { learnStage('Je n’ai vu aucun appui. Mets le graphique en 1 minute.'); return; }
    if (s === 'tf2' && !P.tf.s5.length) { learnStage('Je n’ai vu aucun appui. Mets le graphique en 5 secondes.'); return; }
    if (s === 'tool' && !P.tool.length) { learnStage('Je n’ai vu aucun appui. Choisis l’outil rectangle.'); return; }
    if (s === 'draw') {
      var pr = LRN.sawTouch && LRN.tpairs.length ? LRN.tpairs : LRN.pairs, p = pr[pr.length - 1];
      if (!p) { learnStage('Je n’ai pas vu de tracé sur le graphique.'); return; }
      var dist = Math.hypot(p.x1 - p.x0, p.y1 - p.y0);
      if (dist > 25) { P.draw = { style: 'drag' }; P.rect = { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.y1 }; }
      else if (pr.length >= 2) { var q = pr[pr.length - 2]; P.draw = { style: 'clicks' }; P.rect = { x0: q.x0, y0: q.y0, x1: p.x0, y1: p.y0 }; }
      else { learnStage('Tracé trop court : fais un rectangle plus grand.'); return; }
      P.draw.fam = LRN.sawTouch ? 'touch' : 'mouse';
    }
  } else { if (s === 'end') P.end = []; if (s === 'del') { P.del = []; P.selR = null; } }
  LRN.i++;
  if (LRN.i < LRN.plan.length) { learnStage(); return; }
  var hasTf = LRN.plan.indexOf('tf1') >= 0, hasTool = LRN.plan.indexOf('tool') >= 0;
  PROF = P; if (hasTf) PROF.tfOk = false; if (hasTool) { PROF.toolOk = false; PROF.delOk = false; }
  profSave(); learnStop(); A.testReq = hasTf && hasTool ? 'all' : hasTf ? 'tf' : 'tool';
}
async function actTest(kind, g) {
  setLock(true); var P = chartRect();
  if (kind !== 'tool') {
    showBubble('<b>Essai</b> · je passe en bougies de 1 minute, puis de 5 secondes. Ne touche à rien.');
    var okTf = false;
    try { await runTF('m1', g); await sleep(700, g); await runTF('s5', g); await sleep(500, g); okTf = A.acOk && A.chartP === 5 ? true : await ask('Le graphique est-il en <b>bougies de 5 secondes</b> ?', g); }
    catch (e) { if (e === CANCEL) throw e; showBubble('Essai impossible : ' + e.message + '.', 6000); await sleep(1500, g); }
    PROF.tfOk = !!okTf; profSave();
    if (!okTf) { showBubble('Je n’arrive pas à changer les bougies. Garde-les à la main (ou réapprends).', 6000); await sleep(1200, g); }
  }
  if (kind === 'tf') { if (PROF.tfOk) { A.tfAuto = true; lsSet(); showBubble('Bougies apprises : je passe en 1 min pour tracer, en 5 s pour confirmer.', 6000); await sleep(1200, g); } return; }
  if (!PROF.draw) return;
  var cx = (P.l + P.r - 56) / 2, cy = (P.t + P.b) / 2, R = { x0: cx - 55, y0: cy - 22, x1: cx + 55, y1: cy + 22 };
  showBubble('<b>Essai</b> — je trace un rectangle avec l’outil. Ne touche à rien.');
  try { await nativeRect(R, g); }
  catch (e) { if (e === CANCEL) throw e; PROF.toolOk = false; profSave(); A.drawMode = 'own'; lsSet(); showBubble('Essai impossible : ' + e.message + '.<br>Je reste en « Arachne (calque) ».', 7000); await sleep(1500, g); return; }
  var ok = await ask('Le rectangle est-il <b>apparu</b> sur le graphique ?', g);
  if (!ok) { PROF.toolOk = false; profSave(); A.drawMode = 'own'; lsSet(); showBubble('Pocket Option ignore mes appuis. Je reste en « Arachne (calque) ».', 7000); await sleep(1500, g); return; }
  PROF.toolOk = true; PROF.delOk = false;
  if (PROF.selR || PROF.del.length) {
    showBubble('Je tente maintenant de l’effacer.');
    try { await nativeDelete(R, g); var gone = await ask('Le rectangle a-t-il <b>disparu</b> ?', g); PROF.delOk = !!gone; } catch (e) { if (e === CANCEL) throw e; PROF.delOk = false; }
  }
  profSave(); A.drawMode = 'po'; lsSet(); A.note = '';
  showBubble(PROF.delOk ? 'Outil appris. Je trace et j’efface les zones moi-même.' : 'Outil appris. Je trace les zones ; efface les zones périmées toi-même.', 6000); await sleep(1200, g);
}
/* ---------- calibrage AUTOMATIQUE : on ajuste les bougies dessinées par la page sur celles que l’on connaît (ticks) ----------
   Résultat : repère prix → pixel (suit l’échelle automatique du graphique), période affichée (5 s, 1 min…) et position des bougies. */
var PERIODS = [5, 10, 15, 30, 60, 120, 300];
function candlesFor(st, p) {
  if (p === 5) return st.s5; if (p === 60) return st.m1;
  var src = p < 60 ? st.s5 : st.m1, out = mk();
  for (var i = 0; i < src.t.length; i++) {
    var t0 = Math.floor(src.t[i] / p) * p, n = out.t.length;
    if (n && out.t[n - 1] === t0) { if (src.h[i] > out.h[n - 1]) out.h[n - 1] = src.h[i]; if (src.l[i] < out.l[n - 1]) out.l[n - 1] = src.l[i]; out.c[n - 1] = src.c[i]; }
    else { out.t.push(t0); out.o.push(src.o[i]); out.h.push(src.h[i]); out.l.push(src.l[i]); out.c.push(src.c[i]); }
  }
  return out;
}
function cvTypeOf(cn) {                                                              // quel type de contexte porte ce canvas ? (getContext d'un autre type renvoie null, sans effet)
  try { if (cn.getContext('webgl2')) return 'webgl2'; } catch (e) {}
  try { if (cn.getContext('webgl')) return 'webgl'; } catch (e) {}
  try { if (cn.getContext('bitmaprenderer')) return 'bitmaprenderer'; } catch (e) {}
  return 'inconnu';
}
function scanCanvas(cn, r) {                                                         // colonnes de « bougies » (pixels verts / rouges en traits verticaux)
  var w = cn.width, h = cn.height, g, img;
  if (!w || !h || w * h > 12e6) return null;
  try {
    g = cn.getContext('2d');
    if (g) img = g.getImageData(0, 0, w, h);
    else {
      var ty = cvTypeOf(cn); A.cvType = ty;
      if (ty !== 'webgl' && ty !== 'webgl2') { A.cvErr = 'contexte ' + ty; return null; }
      A.cvGL = true; A.wantGrab = true;                                              // WebGL : on demande une image au prochain dessin du graphique
      var gi = GLI && GLI.get(cn); if (!gi || Date.now() - gi.t > 3000) { if (A.glErr) { A.cvErr = 'WebGL illisible (' + A.glErr + ')'; return null; } return { n: 0, cl: [], pending: true }; }
      img = gi.img;
    }
  } catch (e) { A.cvErr = (e && e.name) || 'erreur'; return null; }                  // canvas souillé ou illisible
  return scanImg(img, w, h, r);
}
function scanImg(img, w, h, r) {
  var px = new Uint32Array(img.data.buffer), cur = new Int32Array(w), top = new Int32Array(w), best = new Int32Array(w), bt = new Int32Array(w), bb = new Int32Array(w), x, y, v, R, G, B, off;
  for (y = 0; y <= h; y++) {
    off = y * w;
    for (x = 0; x < w; x++) {
      var on = false;
      if (y < h) { v = px[off + x]; R = v & 255; G = (v >> 8) & 255; B = (v >> 16) & 255; on = (G >= R + 30 && G >= B + 10 && G >= 90) || (R >= G + 60 && R >= B + 25 && R >= 110); }
      if (on) { if (cur[x] === 0) top[x] = y; cur[x]++; }
      else if (cur[x] > 0) { if (cur[x] > best[x]) { best[x] = cur[x]; bt[x] = top[x]; bb[x] = y - 1; } cur[x] = 0; }
    }
  }
  var sx = w / r.width, sy = h / r.height, minRun = Math.max(3, Math.round(2 * sy)), cl = [], c = null;
  for (x = 0; x <= w; x++) {
    if (x < w && best[x] >= minRun) { if (!c) c = { x0: x, x1: x, t: bt[x], b: bb[x] }; else { c.x1 = x; if (bt[x] < c.t) c.t = bt[x]; if (bb[x] > c.b) c.b = bb[x]; } }
    else if (c) { cl.push(c); c = null; }
  }
  if (cl.length < 6) return { cl: [], n: 0 };
  var ws = cl.map(function (q) { return q.x1 - q.x0 + 1; }).sort(function (p, q) { return p - q; }), mw = ws[ws.length >> 1];
  cl = cl.filter(function (q) { return q.x1 - q.x0 + 1 <= mw * 3 + 4 * sx && (q.b - q.t) < h * .92; });                // retire étiquettes d’axe, bandes…
  return { n: cl.length, cl: cl.map(function (q) { return { cx: r.left + (q.x0 + q.x1 + 1) / 2 / sx, top: r.top + q.t / sy, bot: r.top + (q.b + 1) / sy }; }) };
}
function lsq(pts) {                                                                  // y = a + b·x  (x = prix, y = pixel)
  var n = pts.length, mx = 0, my = 0, i; for (i = 0; i < n; i++) { mx += pts[i][1]; my += pts[i][0]; } mx /= n; my /= n;
  var sxx = 0, sxy = 0; for (i = 0; i < n; i++) { sxx += (pts[i][1] - mx) * (pts[i][1] - mx); sxy += (pts[i][1] - mx) * (pts[i][0] - my); }
  if (!(sxx > 0)) return null; var b = sxy / sxx, a = my - b * mx;
  return { a: a, b: b };
}
function robust(pts) {                                                               // ajustement robuste : on écarte les points aberrants (traits, zones tracées…)
  var f = lsq(pts); if (!f) return null;
  for (var it = 0; it < 3; it++) {
    var res = pts.map(function (q) { return Math.abs(q[0] - (f.a + f.b * q[1])); }), s = res.slice().sort(function (p, q) { return p - q; }), lim = Math.max(1.5, s[Math.floor(s.length * .7)] * 2.5), keep = pts.filter(function (q, i) { return res[i] <= lim; });
    if (keep.length < 10 || keep.length === pts.length) break; pts = keep; f = lsq(pts) || f;
  }
  var e = 0; pts.forEach(function (q) { var d = q[0] - (f.a + f.b * q[1]); e += d * d; });
  return { a: f.a, b: f.b, rms: Math.sqrt(e / pts.length), n: pts.length };
}
var AC_TAB = {};
function acFit(cl, st) {
  AC_TAB = {};
  cl.sort(function (p, q) { return p.cx - q.cx; });
  var last = cl[cl.length - 1], span = last.cx - cl[0].cx, N = cl.length, bestF = null, g, dxs = [];
  for (g = 0; g <= 3; g++) { var d0 = span / (N - 1 + g); if (d0 >= 2) dxs.push(d0); }       // pas des bougies : étendue / nombre d’intervalles (0 à 3 bougies manquantes)
  dxs.forEach(function (dx) {
    PERIODS.forEach(function (p) {
      var C = candlesFor(st, p); if (C.t.length < 8) return;
      var idx = {}; C.t.forEach(function (t, i) { idx[t] = i; }); var Tl = C.t[C.t.length - 1];
      for (var off = -1; off <= 4; off++) {
        var Tref = Tl - off * p, pts = [];
        cl.forEach(function (c) { var r = Math.round((last.cx - c.cx) / dx), j = idx[Tref - r * p]; if (j !== undefined) { pts.push([c.top, C.h[j]]); pts.push([c.bot, C.l[j]]); } });
        if (pts.length < 14) continue;
        var f = robust(pts); if (!f || f.b >= 0) continue;
        var pen = Math.abs(off) * 1.2;                                              // la bougie la plus à droite est en général la bougie en formation (décalage 0)
        if (off === 0) { var yP = f.a + f.b * C.c[C.c.length - 1]; if (yP < last.top - 4 || yP > last.bot + 4) pen += 3; }       // le prix actuel doit tomber dans cette bougie
        var score = f.rms + pen + (1 - f.n / pts.length) * 4;
        if (!AC_TAB[p] || score < AC_TAB[p].score) AC_TAB[p] = { score: +score.toFixed(2), rms: +f.rms.toFixed(2), n: +(f.n / 2).toFixed(0), off: off, dx: +dx.toFixed(2) };
        if (!bestF || score < bestF.score) bestF = { score: score, rms: f.rms, a: f.a, b: f.b, per: p, tl: Tref, dx: dx, xl: last.cx, n: f.n / 2 };
      }
    });
  });
  return bestF;
}
function textCal() {                                                                 // prix = chiffres de l’axe dessinés ; temps = heures de l’axe dessinées
  var st = STORE[A.asset], now = Date.now(); if (!st || !st.price) return false;
  var pb = CV.pb.slice().reverse().map(function (b) { return { t0: b.t0, items: b.items.filter(function (q) { return now - q.t < 60000 && Math.abs(q.v - st.price) < st.price * .05; }) }; }).filter(function (b) { return b.items.length; });
  var fit = null, newest = pb[0] ? pb[0].items : [];
  for (var bi = 0; bi < Math.min(4, pb.length) && !fit; bi++) {
    var cols = {}; pb[bi].items.forEach(function (q) { var k = Math.round(q.x / 6); (cols[k] = cols[k] || []).push(q); });
    var best = null; Object.keys(cols).forEach(function (k) { if (!best || cols[k].length > best.length) best = cols[k]; });
    if (!best || best.length < 3) continue;
    var f = robust(best.map(function (q) { return [q.y, q.v]; })); if (!f || f.b >= 0 || f.rms > 2.5 || f.n < 3) continue;
    var okNew = newest.every(function (q) { return pb[bi].items.indexOf(q) >= 0 || Math.abs(f.a + f.b * q.v - q.y) < 4; });     // lot plus ancien : accepté seulement si cohérent avec les textes les plus récents
    if (okNew) fit = { f: f, t: pb[bi].t0 };
  }
  if (!fit) return false;
  var P = chartRect(), cal = { a: fit.f.a, b: fit.f.b, xl: P.r - 70, auto: true, t: now, rms: +fit.f.rms.toFixed(2), src: 'texte' };
  var base = st.last, day = Math.floor(base / 86400) * 86400;                          // heures « hh:mm » de l’axe -> secondes
  var tb = CV.tb.slice().reverse().map(function (b) { return { t0: b.t0, items: b.items.filter(function (q) { return /^\d{1,2}:\d{2}(:\d{2})?$/.test(q.k); }) }; }).filter(function (b) { return b.items.length; });
  for (var ti = 0; ti < Math.min(4, tb.length); ti++) {
    if (Math.abs(tb[ti].t0 - fit.t) > 500) continue;                                  // les heures doivent venir du MÊME redessin que les prix (sinon : ancienne échelle)
    var ax = []; tb[ti].items.forEach(function (q) {
      var m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(q.k), sec = (+m[1]) * 3600 + (+m[2]) * 60 + (m[3] ? +m[3] : 0), c0 = day + sec, bt = c0;
      [-86400, 0, 86400].forEach(function (d) { if (Math.abs(c0 + d - base) < Math.abs(bt - base)) bt = c0 + d; });
      if (Math.abs(bt - base) < 43200) ax.push({ t: bt, x: q.xc });
    });
    var cnt = {}; ax.forEach(function (q) { cnt[q.t] = (cnt[q.t] || 0) + 1; }); ax = ax.filter(function (q) { return cnt[q.t] === 1; });        // heures en double : ambiguës, écartées
    if (ax.length < 2) continue; ax.sort(function (p1, q1) { return p1.t - q1.t; });
    var f2 = lsq(ax.map(function (q) { return [q.x, q.t]; }));                         // x = a + b·t
    if (!f2 || !(f2.b > 0)) continue; var e2 = 0; ax.forEach(function (q) { var d = q.x - (f2.a + f2.b * q.t); e2 += d * d; });
    if (Math.sqrt(e2 / ax.length) < 3) { cal.pxs = f2.b; cal.t0 = base; cal.x0 = f2.a + f2.b * base; cal.xl = cal.x0 + (st.last - base) * cal.pxs; break; }
  }
  A.cal = cal; A.calT = now; A.textOk = true; return true;
}
function axisScan() {                                                                // repli quand le canvas est illisible : on lit les chiffres de l’axe des prix (texte de la page)
  var st = STORE[A.asset]; if (!st || !st.price) return false;
  var vw = innerWidth, vh = innerHeight, els = D.body.getElementsByTagName('*'), pts = [], re = /^\d{1,6}[.,]\d{2,6}$/, i, n = Math.min(els.length, 15000);
  for (i = 0; i < n; i++) {
    var e = els[i]; if (e === host || e.children.length > 0) continue;
    var tx = (e.textContent || '').trim(); if (tx.length > 12 || !re.test(tx)) continue;
    var v = parseFloat(tx.replace(',', '.')); if (!isFinite(v) || Math.abs(v - st.price) > st.price * .05) continue;
    var r = e.getBoundingClientRect(); if (r.width < 10 || r.height < 6 || r.left < vw * .5 || r.bottom < 0 || r.top > vh) continue;
    pts.push({ v: v, y: r.top + r.height / 2, x: r.left });
  }
  if (pts.length < 3) return false;
  var cols = {}; pts.forEach(function (q) { var k = Math.round(q.x / 8); (cols[k] = cols[k] || []).push(q); });      // les graduations sont alignées en colonne
  var best = null; Object.keys(cols).forEach(function (k) { if (!best || cols[k].length > best.length) best = cols[k]; });
  if (!best || best.length < 3) return false;
  var f = robust(best.map(function (q) { return [q.y, q.v]; })); if (!f || f.b >= 0 || f.rms > 1.8 || f.n < 3) return false;
  var P = chartRect(); A.cal = { a: f.a, b: f.b, xl: P.r - 70, auto: true, t: Date.now(), rms: +f.rms.toFixed(2), src: 'axe' }; A.calT = Date.now(); A.axisOk = true; return true;
}
var _acT = 0;
function acScan(force, fast) {                                                             // un balayage : met A.cal à jour si l’ajustement est fiable
  if (!A.asset || !STORE[A.asset] || D.hidden) return false;
  if (!force && Date.now() - _acT < (fast ? 150 : 700)) return !!(A.cal && A.cal.auto);
  _acT = Date.now();
  var P = chartRect(), cs = D.querySelectorAll('canvas'), bestS = null, i, big = 0, blocked = 0, pend = false;
  for (i = 0; i < cs.length; i++) {
    var r = cs[i].getBoundingClientRect();
    if (r.width < 200 || r.height < 150 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    big++; var s = scanCanvas(cs[i], r); if (!s) blocked++; if (s && s.pending) pend = true; if (s && s.n >= 6 && (!bestS || s.n > bestS.n)) bestS = s;
  }
  A.canvasBlocked = big > 0 && blocked === big;
  var f = bestS ? acFit(bestS.cl, STORE[A.asset]) : null;
  A.acDbg = { n: bestS ? bestS.n : 0, f: f ? { per: f.per, rms: +f.rms.toFixed(2), n: +f.n.toFixed(1), dx: +f.dx.toFixed(2) } : null };
  if (f && f.rms <= 4.5 && f.n >= 8) {
    A.cal = { a: f.a, b: f.b, xl: f.xl, dx: f.dx, per: f.per, tl: f.tl, auto: true, t: Date.now(), rms: +f.rms.toFixed(2) };
    A.chartP = f.per; A.calT = Date.now(); A.acFail = 0; A.acOk = true; return true;
  }
  if (pend && !bestS) return !!(A.cal && A.cal.auto);                                 // image WebGL pas encore arrivée : on réessaie
  if ((A.canvasBlocked || !bestS) && (textCal() || (A.canvasBlocked && axisScan()))) { A.acFail = 0; return true; }
  A.axisOk = false; A.textOk = false; A.acFail = (A.acFail || 0) + 1; if (A.acFail >= 3) { A.acOk = false; if (A.cal && A.cal.auto && A.cal.src !== 'axe') A.chartP = 0; }
  return false;
}
function calOK() { return !!(A.cal && (A.cal.auto ? Date.now() - A.cal.t < 12000 : Date.now() - A.calT < 90000)); }
async function acNow(g) { acScan(true); if (A.cvGL) { await sleep(450, g); acScan(true); } }   // WebGL : l’image arrive au dessin suivant
function periodName(p) { return p === 5 ? '5 s' : p === 60 ? '1 min' : p < 60 ? p + ' s' : p / 60 + ' min'; }
/* ---------- overlay gains / pertes : apparaît joliment, disparaît en silence (aucun son, aucun clic bloqué) ---------- */
var ST = { w: 0, l: 0, run: 0, pnl: 0 };
try { var _s = JSON.parse(localStorage.getItem('_ar:stats') || 'null'); if (_s) ST = { w: +_s.w || 0, l: +_s.l || 0, run: +_s.run || 0, pnl: +_s.pnl || 0 }; } catch (e) {}
function saveStats() { try { localStorage.setItem('_ar:stats', JSON.stringify(ST)); } catch (e) {} }
function tradeDone(t) {
  if (t.res === 'N') return;                                                         // égalité : rien à célébrer
  if (t.res === 'W') { ST.w++; ST.run++; } else { ST.l++; ST.run = 0; }
  ST.pnl = +(ST.pnl + t.profit).toFixed(2); saveStats(); A.lastTrade = t;
  if (A.ovOn) ovShow(t);
}
var ovRaf = 0, ovTimer = 0, ovCnt = 0;
function ovShow(t) {
  var el = $('fs'), cn = $('fsc'), g = cn.getContext('2d'), win = t.res === 'W', gold = win && ST.run >= 3, amt = Math.abs(t.profit || 0), sign = win ? '+' : '−';
  clearTimeout(ovTimer); cancelAnimationFrame(ovRaf); cancelAnimationFrame(ovCnt);
  el.hidden = false; el.className = win ? (gold ? 'gold' : '') : 'loss'; void el.offsetWidth; el.classList.add('on');
  $('fsT').textContent = win ? (gold ? 'SÉRIE ×' + ST.run : 'TRADE GAGNÉ') : 'TRADE PERDU';
  $('fsS').textContent = [t.pair, t.payout ? 'payout ' + t.payout + ' %' : '', t.stake ? 'mise ' + t.stake.toFixed(2) + ' $' : ''].filter(Boolean).join('  ·  ');
  var tot = ST.w + ST.l; $('fsR').textContent = 'V ' + ST.w + '  ·  D ' + ST.l + (tot ? '  ·  ' + Math.round(ST.w / tot * 100) + ' %' : '');
  var t0 = performance.now(), A_ = $('fsA');
  (function cnt(now) { var k = Math.min(1, (now - t0) / 800); A_.textContent = sign + (amt * (1 - Math.pow(1 - k, 3))).toFixed(2) + ' $'; if (k < 1) ovCnt = requestAnimationFrame(cnt); })(t0);
  if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { ovTimer = setTimeout(ovHide, 2900); return; }
  var dpr = Math.min(2, window.devicePixelRatio || 1), W = cn.width = Math.round(innerWidth * dpr), H = cn.height = Math.round(innerHeight * dpr);
  var cols = win ? (gold ? ['#ffc233', '#ffe08a', '#ffffff', '#ff9f1c'] : ['#22c55e', '#86efac', '#ffffff', '#ffc233', '#00f5d4']) : ['#ff4060', '#ff8aa0', '#7a1030', '#a02ad2'];
  var ps = [], N = win ? 130 : 70, i;
  for (i = 0; i < N; i++) {
    var burst = win && i < 48, a = Math.random() * 6.2832, f = 6 + Math.random() * 12;
    ps.push({ x: burst ? W / 2 : Math.random() * W, y: burst ? H * .46 : -Math.random() * H * .7 - 20,
      vx: (burst ? Math.cos(a) * f : (Math.random() - .5) * (win ? 2.2 : 1.2)) * dpr, vy: (burst ? Math.sin(a) * f - 4 : (win ? 2 : 1.2) + Math.random() * (win ? 4 : 3)) * dpr,
      r: (5 + Math.random() * (win ? 7 : 9)) * dpr, a: Math.random() * 6.28, va: (Math.random() - .5) * .25, c: cols[i % cols.length], coin: win && i % 4 === 0, ph: Math.random() * 6.28 });
  }
  var start = performance.now();
  (function loop(now) {
    var tt = now - start; g.clearRect(0, 0, W, H);
    for (var j = 0; j < ps.length; j++) {
      var p = ps[j]; p.x += p.vx + Math.sin(now / 400 + p.ph) * .5 * dpr; p.y += p.vy; p.vy += (win ? .09 : .05) * dpr; p.vx *= .995; p.a += p.va;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.max(0, 1 - Math.max(0, tt - 2000) / 900) * (win ? 1 : .8);
      if (p.coin) { g.scale(1, Math.abs(Math.cos(p.a * 1.3)) * .9 + .1); g.fillStyle = '#ffc233'; g.beginPath(); g.arc(0, 0, p.r * 1.25, 0, 6.2832); g.fill(); g.strokeStyle = '#b45309'; g.lineWidth = 2 * dpr; g.stroke(); }
      else if (win) { g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); }
      else { g.fillStyle = p.c; g.beginPath(); g.moveTo(0, -p.r); g.lineTo(p.r * .7, p.r * .6); g.lineTo(-p.r * .7, p.r * .5); g.closePath(); g.fill(); }   // éclats
      g.restore();
    }
    if (tt < 2950) ovRaf = requestAnimationFrame(loop); else g.clearRect(0, 0, W, H);
  })(start);
  ovTimer = setTimeout(ovHide, 3000);
}
function ovHide() { var el = $('fs'); el.hidden = true; el.classList.remove('on'); var c2 = $('fsc').getContext('2d'); c2.clearRect(0, 0, $('fsc').width, $('fsc').height); }
window.o = function (v) {                                                           // console : o() active / désactive l’overlay ; o('gain'), o('perte'), o('serie') = aperçu
  if (typeof v === 'string' && /^(win|gain|loss|perte|serie|série)$/i.test(v)) {
    var w = !/^(loss|perte)$/i.test(v), keep = ST.run; if (/^s/i.test(v)) ST.run = Math.max(ST.run, 3); ovShow({ res: w ? 'W' : 'L', profit: w ? 12.5 : -10, pair: 'EUR/USD', stake: 10, payout: 85 }); ST.run = keep;
    return 'Aperçu : ' + (w ? 'gain' : 'perte');
  }
  A.ovOn = typeof v === 'boolean' ? v : !A.ovOn; lsSet(); refreshPanel();
  var m = A.ovOn ? 'Overlay gains/pertes : activé' : 'Overlay gains/pertes : désactivé'; showBubble(m, 2200); return m;
};
/* ---------- analyse : stratégie LZ sur les bougies reconstruites depuis les ticks ---------- */
function slice(B, n) { var s = Math.max(0, B.t.length - n); return { o: B.o.slice(s), h: B.h.slice(s), l: B.l.slice(s), c: B.c.slice(s), t: B.t.slice(s) }; }
function fadeAll() { Object.keys(ZN).forEach(function (k) { if (ZN[k].asset === A.asset) retire(k); }); }
function syncZones(res, M) {
  var seen = {};
  res.zones.forEach(function (z) {
    var t = M.t[z.idx], key = A.asset + '|' + z.side + ':' + t; seen[key] = 1;
    var o = ZN[key];
    if (!o) {                                                                        // même zone déjà tracée sous une autre bougie clé (zone fusionnée qui évolue) ?
      var twin = null;
      Object.keys(ZN).forEach(function (k) {
        var q = ZN[k]; if (twin || q.asset !== A.asset || q.side !== z.side || q.state === 'fading' || seen[k]) return;
        var it = Math.min(q.high, z.high) - Math.max(q.low, z.low), un = Math.max(q.high, z.high) - Math.min(q.low, z.low);
        if (un > 0 && it / un >= .5) twin = k;
      });
      if (twin) { seen[twin] = 1; var q2 = ZN[twin]; q2.low = z.low; q2.high = z.high; q2.core = z.core; q2.merged = z.merged; if (q2.state === 'ndel') q2.state = 'native'; return; }
    }
    if (!o) ZN[key] = { key: key, asset: A.asset, core: z.core, side: z.side, kind: z.kind, low: z.low, high: z.high, t: t, merged: z.merged, state: 'queued', fillA: 0, alpha: 1, retry: 0 };
    else { o.low = z.low; o.high = z.high; o.core = z.core; o.merged = z.merged; if (o.state === 'fading') { o.state = 'done'; o.alpha = 1; } if (o.state === 'ndel') o.state = 'native'; }
  });
  Object.keys(ZN).forEach(function (k) { if (!seen[k] && ZN[k].asset === A.asset) retire(k); });
}
function retire(k) {
  var z = ZN[k]; if (!z) return;
  if (z.state === 'queued') delete ZN[k];
  else if (z.state === 'native') { z.state = 'ndel'; z.retry = 0; }
  else if (z.state !== 'fading' && z.state !== 'ndel' && z.state !== 'drawing') z.state = 'fading';
}
function nextStale() {
  var ks = Object.keys(ZN).filter(function (k) { return ZN[k].asset === A.asset && ZN[k].state === 'ndel' && ZN[k].retry < Date.now(); });
  return ks.length ? ZN[ks[0]] : null;
}
function sayBub(html, ms) { if (!A.learning) showBubble(html, ms); }          // jamais par-dessus l’assistant d’apprentissage
function onArm(z) {                                                                  // 1re condition remplie
  var side = z.side === 'sell' ? 'VENTE' : 'ACHAT';
  sayBub('<b>Zone ' + side + ' touchée</b> (bougie 1 min).<br>' + (tfAuto() ? 'Je passe en bougies de 5 s et j’attends ' : 'Passe en 5 s : j’attends ') + (z.side === 'sell' ? 'la confirmation baissière' : 'la confirmation haussière') + '.', 7000);
  if (tfAuto()) A.wantTF = 's5';
}
function onDisarm(why) { sayBub('Zone laissée : ' + why + '.', 3500); if (tfAuto()) A.wantTF = 'm1'; }
function fireSignal(sg) {                                                            // 2e étape confirmée : l’alerte
  SIG = { dir: sg.dir, price: sg.price, score: sg.score, pattern: LZ.PATTERN_FR[sg.pattern], reason: sg.reason, t0: Date.now() }; pendingSig = SIG; A.lastSignal = SIG;
  sayBub('<b>' + (sg.dir === 'call' ? 'ACHAT (CALL)' : 'VENTE (PUT)') + ' · ' + sg.score + '</b> — ' + SIG.pattern + '<br>expiration 1 min', 9000);
  if (tfAuto()) setTimeout(function () { if (!A.arm) A.wantTF = 'm1'; }, 20000);     // retour en 1 min après l’alerte
}
async function actTF(w, g) { setLock(true); await runTF(w, g); await sleep(200, g); }
function step() {
  if (!A.on || A.fabHidden) return;
  var a = pickAsset();
  if (!a) { A.status = 'En attente du flux de prix (jusqu’à 30 s)…'; A.mode = 'guard'; return; }
  var st = STORE[a], live = Date.now() - st.lm < 12000;
  if (A.asset !== a) { Object.keys(ZN).forEach(function (k) { var q = ZN[k].state; if (q !== 'native' && q !== 'ndel') delete ZN[k]; }); SIG = null; }
  A.asset = a; A.otc = isOtc(a);
  if (!(A.otc ? A.otcOn : A.real)) {                                  // catégorie décochée : elle se promène, rien n’est analysé
    A.mode = 'roam'; fadeAll();
    A.status = a + ' · ' + (A.otc ? 'OTC désactivé : coche « OTC » pour l’analyser.' : 'Réel désactivé : coche « Réel » pour l’analyser.'); return;
  }
  A.mode = 'guard';
  var hasZ = Object.keys(ZN).some(function (k) { return ZN[k].asset === a; });
  if (live && Date.now() - _acT > (hasZ || SIG ? 1400 : 6000)) acScan();      // lecture du graphique : calibrage + bougies affichées
  var nM = st.m1.t.length - 1, need = LZ.CFG.min_htf_candles;
  if (nM < need) {
    var why = A.cnt.ticks === 0 ? 'aucun prix reçu pour l’instant (flux non capté : attends 30 s ou change de paire)' : 'observation M1 ' + Math.max(0, nM) + '/' + need;
    if (A.cnt.ticks && A.noHist) why += ' (≈ ' + Math.max(0, need - Math.max(0, nM)) + ' min restantes, historique non fourni par la page)';
    A.status = a + ' · ' + why + (A.cnt.ticks ? (A.noHist ? '' : tfAuto() ? ' · je recharge l’historique…' : ' · configure-moi (bougies) ou mets le graphique en M1 puis reviens en S5.') : '');
    if (A.pull && !HP.busy && live && canPull() && (!A.pullAt[a] || Date.now() - A.pullAt[a] > (A.pullFailed ? 1800000 : 600000))) { A.pullAt[a] = Date.now(); histPull(a); }
    if (HP.busy) A.status = a + ' · je demande l’historique à Pocket Option…';
    else if (tfAuto() && !A.noHist && (A.pullFailed || !A.pull || !canPull()) && A.cnt.ticks && (!A.warmAt[a] || Date.now() - A.warmAt[a] > 300000)) { A.warmAt[a] = Date.now(); A.warmReq = true; }
    if (A.cnt.ticks && !A.noHist && (A.pullFailed || !A.pull || !canPull()) && !HP.busy && !tfOk() && A.tfConsent === undefined && !A.learning && !busy && (!A.askAt || Date.now() - A.askAt > 600000)) {
      A.askAt = Date.now(); A.keepBub = true;
      showBubble('Il me manque l’historique 1 min (' + Math.max(0, nM) + '/' + need + ').<br>Je peux basculer les bougies en <b>1 min</b> puis revenir en <b>5 s</b> (quelques secondes) ?<br><button data-a="tfyes">Oui</button><button data-a="tfno">Non</button><button data-a="lw:all">Configurer</button>', 20000);
    } else if (A.cnt.ticks && !A.noHist && (A.pullFailed || !A.pull || !canPull()) && !tfAuto() && A.tfConsent !== undefined && (!A.hintAt || Date.now() - A.hintAt > 120000)) { A.hintAt = Date.now(); showBubble('Il me manque l’historique 1 min (' + Math.max(0, nM) + '/' + need + ').<br>Mets le graphique en <b>M1</b> un instant puis reviens en <b>S5</b>, ou touche <b>Configurer</b>.', 9000); }
    return;
  }
  if (!live) { A.status = a + ' · flux inactif.'; return; }
  var S = slice(st.s5, 120), M = slice(st.m1, 300), res;
  try { res = LZ.analyze(S, M, a, true, true, null, A.otc); } catch (e) { A.status = 'Erreur d’analyse : ' + e.message; return; }
  syncZones(res, M);
  A.lastZ = res.zones.map(function (z) { return { cote: z.side === 'sell' ? 'VENTE' : 'ACHAT', type: z.kind, bas: +z.low.toFixed(6), haut: +z.high.toFixed(6), bougie_cle: new Date(M.t[z.idx] * 1000).toISOString().slice(11, 16) + ' UTC', fusion: z.merged }; }); A.lastAtr = res.atr; A.lastPrice = st.price;
  var nz = Object.keys(ZN).filter(function (k) { return ZN[k].asset === a && ZN[k].state !== 'fading' && ZN[k].state !== 'ndel'; }).length;
  A.status = a + (A.otc ? ' (OTC)' : '') + ' · ' + nz + ' zone' + (nz > 1 ? 's' : '') + ' · ' + (A.cal ? (A.cal.auto ? (A.cal.src === 'texte' ? 'échelle lue sur les chiffres dessinés' : A.cal.src === 'axe' ? 'échelle lue sur l’axe' : 'lecture auto ' + (A.chartP ? periodName(A.chartP) : '')) : 'calibrage manuel') : (A.canvasBlocked ? 'graphique illisible : calibrage manuel (2 appuis)' : 'graphique non lu')) + (A.drawMode === 'po' ? ' · outil PO' : '') + (A.note ? ' · ' + A.note : '');
  /* STRATÉGIE LZ, dans l’ordre : (1) la bougie 1 min ENTRE dans la zone sans la casser -> zone ARMÉE, on passe en 5 s ;
     (2) confirmation sur les bougies 5 s (avalement, inside bar, étoile, pin bar) sur CETTE zone seulement ; (3) UNE alerte, puis repos 60 s. */
  var AS = ARMS[a] || (ARMS[a] = { arm: null, cool: 0 }), ar = LZ.armStep(AS, res.zones, res.atr, M, st.price, Date.now());
  A.arm = AS.arm ? { side: AS.arm.side, low: AS.arm.low, high: AS.arm.high, t0: AS.arm.t0, asset: a } : null;
  Object.keys(ZN).forEach(function (k) { var q = ZN[k]; q.armed = !!(AS.arm && q.asset === a && q.side === AS.arm.side && LZ.overlap(q, AS.arm)); });
  if (ar.ev === 'arm') onArm(ar.zone); else if (ar.ev === 'disarm') onDisarm(ar.why);
  if (ar.only) {
    var g2 = null; try { g2 = LZ.analyze(S, M, a, true, true, null, A.otc, { only: function (z) { return LZ.overlap(z, ar.only); } }); } catch (e) {}
    if (g2 && g2.signal) { AS.cool = Date.now() + 60000; AS.arm = null; A.arm = null; Object.keys(ZN).forEach(function (k) { ZN[k].armed = false; }); fireSignal(g2.signal); }
  }
  if (A.arm) A.status += ' · zone ' + (A.arm.side === 'sell' ? 'VENTE' : 'ACHAT') + ' ARMÉE : j’attends la confirmation en 5 s (' + Math.round((Date.now() - A.arm.t0) / 1000) + ' s)';
}

/* ---------- rendu ---------- */
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
var lastF = 0, lastIdle = 0;
function frame(ts) {
  var now = performance.now();
  requestAnimationFrame(frame);
  var dt = Math.min(.05, (ts - lastF) / 1000 || .016); lastF = ts;
  if (!A.on || A.fabHidden) { if (sp.target) { var rj = sp.target.rej; sp.target = null; rj(CANCEL); } return; }
  if (D.hidden) return;
  updSpider(dt);
  var c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight);
  var P = chartRect(), now = performance.now();
  var MK = chartMask(), vb = MK.vb, fade = zoneFade();
  c.save(); c.beginPath(); c.rect(vb.l, vb.t, vb.r - vb.l, vb.b - vb.t);
  MK.ui.forEach(function (q) { var x0 = Math.max(q.x0, vb.l), x1 = Math.min(q.x1, vb.r), y0 = Math.max(q.y0, vb.t), y1 = Math.min(q.y1, vb.b); if (x1 > x0 && y1 > y0) c.rect(x0, y0, x1 - x0, y1 - y0); });   // trous : boutons, fenêtres de la page
  c.clip('evenodd');
  Object.keys(ZN).forEach(function (k) {
    var z = ZN[k], col = z.side === 'sell' ? '255,82,82' : '60,220,130';
    if (z.state === 'queued' || z.state === 'native' || z.state === 'ndel' || z.asset !== A.asset) return;
    if (z.state === 'fading') { z.alpha -= dt * 1.6; if (z.alpha <= 0) { delete ZN[k]; return; } }
    if (z.state === 'drawing') {
      var pts = (z.trace || []).concat([[sp.x, sp.y]]); c.strokeStyle = 'rgba(' + col + ',.95)'; c.lineWidth = 1.2; c.beginPath();
      pts.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); return;
    }
    var R = zoneRect(z); if (!R || fade <= 0) return;
    z.fillA = Math.min(1, z.fillA + dt * 2.5); var al = z.alpha * z.fillA * fade;
    var cy0 = R.y0, cy1 = R.y1, hasCore = z.core && A.cal;
    if (hasCore) { cy0 = Math.max(R.y0, yOf(z.core[1])); cy1 = Math.min(R.y1, yOf(z.core[0])); if (cy1 - cy0 < 3) { var cm = (cy0 + cy1) / 2; cy0 = cm - 1.5; cy1 = cm + 1.5; } }
    var pulse = z.armed ? .65 + .35 * Math.sin(now / 160) : 1, ext = (R.y1 - R.y0) - (cy1 - cy0) > 3;
    c.fillStyle = 'rgba(' + col + ',' + ((ext ? .09 : .2) * al) + ')'; c.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);          // zone agrandie (niveaux voisins)
    if (ext) { c.setLineDash([3, 3]); c.strokeStyle = 'rgba(' + col + ',' + (.55 * al) + ')'; c.lineWidth = 1; c.strokeRect(R.x0 + .5, R.y0 + .5, R.x1 - R.x0 - 1, R.y1 - R.y0 - 1); c.setLineDash([]); }
    if (hasCore) { c.fillStyle = 'rgba(' + col + ',' + (.26 * al) + ')'; c.fillRect(R.x0, cy0, R.x1 - R.x0, cy1 - cy0); }                  // la MÈCHE : de la pointe au début du corps
    c.strokeStyle = 'rgba(' + col + ',' + (.95 * al * pulse) + ')'; c.lineWidth = z.armed ? 2.2 : 1.3; c.strokeRect(R.x0 + .5, (ext ? cy0 : R.y0) + .5, R.x1 - R.x0 - 1, (ext ? cy1 - cy0 : R.y1 - R.y0) - 1);
    c.fillStyle = 'rgba(' + col + ',' + al + ')'; c.font = '600 8px system-ui,sans-serif';
    c.fillText((z.side === 'sell' ? 'VENTE' : 'ACHAT') + (z.merged ? ' +' : '') + (z.armed ? ' · ARMÉE (5 s)' : ''), R.x0 + 3, Math.max(P.t + 9, R.y0 - 2));
  });
  if (SIG && A.cal && fade > 0 && Date.now() - SIG.t0 < 25000) {
    var y = Math.max(vb.t + 18, Math.min(vb.b - 4, yOf(SIG.price))), x = Math.min(vb.r - 70, A.cal.xl + 12), col2 = SIG.dir === 'call' ? '60,220,130' : '255,90,90', txt = (SIG.dir === 'call' ? '▲ CALL ' : '▼ PUT ') + SIG.score;
    c.font = '700 10px system-ui,sans-serif'; var w = c.measureText(txt).width + 10;
    c.fillStyle = 'rgba(8,22,34,.92)'; rr(c, x, y - 18, w, 15, 4); c.fill(); c.strokeStyle = 'rgba(' + col2 + ',.95)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = 'rgb(' + col2 + ')'; c.fillText(txt, x + 5, y - 7);
  }
  c.restore();
  FX = FX.filter(function (f) { return now - f.t0 < 550; });
  var hr = 195 + Math.sin(T * .21) * 80 + Math.sin(T * .07) * 40 + 153;
  FX.forEach(function (f) { var q = (now - f.t0) / 550; c.strokeStyle = hsl(hr, 100, 66, (1 - q) * .95); c.lineWidth = 1.6; c.beginPath(); c.arc(f.x, f.y, 4 + 16 * q, 0, 6.2832); c.stroke(); });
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
  pan.style.top = Math.max(4, Math.min(innerHeight - 220, p.y - 10)) + 'px';
}
function chip(id, ok, txt) { var e = $(id); e.className = ok ? 'ok' : ''; e.textContent = (ok ? '✓ ' : '') + txt; }
function refreshPanel() {
  fab.className = A.on ? '' : 'off'; $('onb').textContent = A.on ? 'Arrêter' : 'Démarrer';
  $('pl').checked = A.pull; $('mr').checked = A.real; $('mo').checked = A.otcOn; $('ov').checked = A.ovOn; $('tf').checked = A.tfAuto; $('dm').value = A.drawMode;
  $('st').textContent = A.on ? (A.status || '…') : 'Arachne est arrêtée.';
  chip('c1', !!(A.cal && A.cal.auto && calOK()), A.chartP ? 'Auto · ' + periodName(A.chartP) : 'Calibrage auto');
  chip('c2', tfOk(), 'Bougies 1 min / 5 s'); chip('c3', profOk(), 'Outil PO');
  var s = A.lastSignal; $('sg').textContent = s ? 'Dernier signal : ' + (s.dir === 'call' ? 'CALL' : 'PUT') + ' ' + s.score + ' · ' + s.pattern + ' (' + new Date(s.t0).toLocaleTimeString() + ')' + (s.reason ? ' — ' + s.reason : '') : '';
  var tot = ST.w + ST.l; $('ss').textContent = tot ? 'Session : ' + ST.w + ' V · ' + ST.l + ' D · ' + Math.round(ST.w / tot * 100) + ' %  ·  ' + (ST.pnl >= 0 ? '+' : '−') + Math.abs(ST.pnl).toFixed(2) + ' $' : '';
  $('cal').style.display = (A.cal && A.cal.auto && calOK()) ? 'none' : '';
  var sx = STORE[A.asset], evn = Object.keys(A.ev).sort(function (p, q) { return A.ev[q] - A.ev[p]; }).slice(0, 4).map(function (k) { return k + '×' + A.ev[k]; }).join(' ');
  $('dg').textContent = 'Flux : ' + A.cnt.ticks + ' ticks · ' + A.cnt.candles + ' bougies serveur · sockets ' + (A.sockets || 0) + ' · worker ' + A.cnt.wk + (A.canvasBlocked ? ' · canvas illisible (' + (A.cvErr || '?') + ')' : '') + (A.cvGL ? ' · WebGL ' + (A.glOk ? 'lu' : 'en attente') : '') + ' · textes dessinés ' + CV.n + ' (prix ' + CV.np + ', heures ' + CV.nt + ')' + (A.acDbg ? ' · lecture : ' + A.acDbg.n + ' colonnes' + (A.acDbg.f ? ' → ' + periodName(A.acDbg.f.per) + ' (écart ' + A.acDbg.f.rms + ' px)' : ' → pas d’ajustement') : '') + (A.restored ? ' · restauré ' + A.restored : '') + (A.hp.runs ? ' · historique : ' + A.hp.last + (A.hp.fmt ? ' (' + A.hp.fmt + ')' : '') : '') + (sx ? ' · ' + A.asset + ' M1 ' + Math.max(0, sx.m1.t.length - 1) + ' · S5 ' + sx.s5.t.length : '') + (evn ? ' · ' + evn : '');
}
(function () {
  var drag = null;
  fab.addEventListener('pointerdown', function (e) { var p0 = A.pos || { x: 8, y: innerHeight * .5 }; drag = { x: e.clientX, y: e.clientY, ox: p0.x, oy: p0.y, moved: false }; try { fab.setPointerCapture(e.pointerId); } catch (x) {} });
  fab.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true; if (drag.moved) { A.pos = { x: drag.ox + dx, y: drag.oy + dy }; placeFab(); } });
  fab.addEventListener('pointerup', function () { if (!drag) return; if (!drag.moved) { panOpen = !panOpen; pan.style.display = panOpen ? 'block' : 'none'; refreshPanel(); } else lsSet(); drag = null; });
})();
function panelClose() { panOpen = false; pan.style.display = 'none'; }
function modeChanged(msg) { lsSet(); step(); refreshPanel(); showBubble(msg || A.status || '…', 4500); }
$('x').addEventListener('click', panelClose);
$('mr').addEventListener('change', function () { A.real = $('mr').checked; A.warmAt = {}; modeChanged(); });
$('mo').addEventListener('change', function () { A.otcOn = $('mo').checked; A.warmAt = {}; modeChanged(); });
$('ov').addEventListener('change', function () { A.ovOn = $('ov').checked; lsSet(); showBubble(A.ovOn ? 'Overlay gains/pertes : activé (o() dans la console)' : 'Overlay gains/pertes : désactivé', 2500); });
$('pl').addEventListener('change', function () { A.pull = $('pl').checked; if (A.pull) { A.pullAt = {}; A.pullFailed = false; } lsSet(); showBubble(A.pull ? 'Je demanderai l’historique à Pocket Option quand il manque.' : 'Je n’enverrai aucune demande à Pocket Option.', 3500); });
$('tf').addEventListener('change', function () { A.tfAuto = $('tf').checked; lsSet(); if (A.tfAuto && !tfOk()) { $('tf').checked = false; A.tfAuto = false; panelClose(); learnMenu(); } });
$('dm').addEventListener('change', function () { var v = $('dm').value; if (v === 'po' && !profOk()) { $('dm').value = 'own'; panelClose(); learnStart('tool'); return; } A.drawMode = v; lsSet(); });
$('cfg').addEventListener('click', function () { panelClose(); learnMenu(); });
$('onb').addEventListener('click', function () {
  A.on = !A.on; lsSet();
  if (!A.on) { cancelAll(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
  else { introDone = false; modeG = 0; sp.y = -U; placeFeet(); }
  refreshPanel();
});
$('cal').addEventListener('click', function () { panelClose(); A.calReq = 'full'; if (busy) cancelAll(); });
$('clr').addEventListener('click', function () { Object.keys(ZN).forEach(function (k) { if (ZN[k].asset === A.asset) delete ZN[k]; }); SIG = null; });
$('rst').addEventListener('click', function () { if (!confirm('Oublier tout ce qu’Arachne a appris (bougies, outil) ?')) return; PROF = profNew(); profSave(); A.drawMode = 'own'; A.tfAuto = true; lsSet(); refreshPanel(); showBubble('Apprentissage effacé.', 2500); });
function applyFab() {
  fab.style.display = A.fabHidden ? 'none' : 'flex';
  if (A.fabHidden) { panelClose(); cancelAll(); if (LRN) learnStop(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }   // icône + araignée + zones masquées, plus aucune action
  else { introDone = false; modeG = 0; sp.y = -U; placeFeet(); }                                                                                       // elle redescend sur son fil
}
A.toggleIcon = function (v) { A.fabHidden = typeof v === 'boolean' ? !v : !A.fabHidden; applyFab(); lsSet(); return A.fabHidden ? 'Arachne masquée (icône + araignée). Tape a() pour la faire revenir.' : 'Arachne visible.'; };
window.a = function (v) { return A.toggleIcon(v); };      // console : a() affiche / masque l’icône (a(true) affiche, a(false) masque)
A.retire = retire; A.setCal = function (c) { A.cal = mkCal(c.x1, c.y1, c.p1, c.k); A.calT = Date.now(); };
A.dbg = function () {                                                              // console : _arachne.dbg() = ce que l’araignée voit du graphique (à m’envoyer si l’échelle n’est pas lue)
  var o = { paire: A.asset, canvas: A.cvType || (plotEl ? 'inconnu' : 'aucun'), webgl_lu: !!A.glOk, erreur_webgl: A.glErr || '', periode_lue: A.chartP || 0, echelle: A.cal ? (A.cal.auto ? 'auto' : 'manuelle') : 'aucune' };
  var cn = plotEl; if (!cn) return o;
  var gi = GLI && GLI.get(cn), r = cn.getBoundingClientRect(); o.age_image_ms = gi ? Date.now() - gi.t : null; o.taille_css = Math.round(r.width) + 'x' + Math.round(r.height); o.taille_px = cn.width + 'x' + cn.height;
  if (gi) {
    var d = gi.img.data, n = 0, op = 0, col = 0, i;
    for (i = 0; i < d.length; i += 388) { n++; if (d[i + 3]) op++; var R = d[i], G = d[i + 1], B = d[i + 2]; if ((G >= R + 30 && G >= B + 10 && G >= 90) || (R >= G + 60 && R >= B + 25 && R >= 110)) col++; }
    o.image = { non_transparents: +(op / n).toFixed(3), vert_ou_rouge: +(col / n).toFixed(4) };
    var sc = scanImg(gi.img, gi.img.width, gi.img.height, r); o.clusters = sc.n; o.derniers_clusters = (sc.cl || []).slice(-8).map(function (c) { return [Math.round(c.cx), Math.round(c.top), Math.round(c.bot)]; });
    if (sc.cl && sc.cl.length > 2) o.pas_moyen_px = +((sc.cl[sc.cl.length - 1].cx - sc.cl[0].cx) / (sc.cl.length - 1)).toFixed(2);
    var st = STORE[A.asset]; if (st && sc.cl && sc.cl.length >= 6) { var f = acFit(sc.cl.slice(), st); o.ajustement = f ? { periode: f.per, rms: +f.rms.toFixed(2), bougies: +f.n.toFixed(0), pas_px: +f.dx.toFixed(2) } : null; o.essais_par_periode = AC_TAB; }
  }
  var s2 = STORE[A.asset]; if (s2) { var m = s2.m1, k = m.t.length; o.m1 = { n: k, derniers: [] }; for (i = Math.max(0, k - 5); i < k; i++) o.m1.derniers.push([new Date(m.t[i] * 1000).toISOString().slice(11, 16), m.o[i], m.h[i], m.l[i], m.c[i]]); o.prix = s2.price; }
  return o;
};
A.explain = function () { return { prix: A.lastPrice, atr_m1: A.lastAtr, zones: A.lastZ, zone_armee: A.arm ? { cote: A.arm.side === 'sell' ? 'VENTE' : 'ACHAT', bas: A.arm.low, haut: A.arm.high, depuis_s: Math.round((Date.now() - A.arm.t0) / 1000) } : null, dernier_signal: A.lastSignal || null }; };
A.tfAutoDbg = function () { return { tfAuto: tfAuto(), consent: A.tfConsent, tfOk: tfOk(), broken: A.tfBroken, chartP: A.chartP, want: A.wantTF || null, canvasBlocked: A.canvasBlocked, axisOk: A.axisOk }; };
A.mask = chartMask; A.zoneRect = zoneRect; A.zoneFade = zoneFade;
A.step = step; A.sched = sched; A.sp = sp; A.acScan = acScan; A.testTF = function (w) { runAction(function (g) { return runTF(w, g, true); }); };

placeFab(); refreshPanel(); applyFab();
A.touchT = 0;
['touchstart', 'touchmove', 'pointerdown', 'pointermove', 'wheel'].forEach(function (n) { addEventListener(n, function () { A.touchT = Date.now(); }, { passive: true, capture: true }); });
setInterval(function () {                                                            // les zones suivent le graphique : lecture ~5 fois / s, ~7 fois / s pendant qu’on le déplace
  if (!A.on || A.fabHidden || D.hidden || !A.asset || !STORE[A.asset]) return;
  var touching = Date.now() - A.touchT < 1500, hasZ = Object.keys(ZN).some(function (k) { return ZN[k].asset === A.asset; });
  if (hasZ || SIG || touching) acScan(false, touching);
}, 200);
setInterval(step, 500); setInterval(sched, 250); setInterval(function () { if (panOpen) refreshPanel(); }, 600);
requestAnimationFrame(frame);

})();
