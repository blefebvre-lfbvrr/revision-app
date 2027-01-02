(function(){'use strict';
var C=JSON.parse(document.getElementById('cat').textContent),M=C.matieres,T=C.memos,vue=document.getElementById('vue'),banque=null,mots={};
function lis(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function ecris(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function h(t,a){var n=document.createElement(t),i;for(i in a||{}){if(a[i]==null||a[i]===false)continue;if(i==='on')n.addEventListener('click',a[i]);else if(i==='svg')n.innerHTML=a[i];else n.setAttribute(i,a[i])}
 for(i=2;i<arguments.length;i++)[].concat(arguments[i]).forEach(function(c){if(c!=null&&c!==false)n.append(c)});return n}
function ico(d){var s=h('span',{style:'display:contents',svg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'});return s}
var FLECHE='M5 12h14M13 6l6 6-6 6',COCHE='m5 12 5 5 9-10';
function jours(m){var n=new Date();n.setHours(0,0,0,0);return Math.round((new Date(m.date+'T00:00:00')-n)/864e5)}
function fini(m){return !!m.date&&new Date()>new Date(m.date+'T'+m.fin+':00')}
function jt(m){var d=jours(m);return fini(m)?'Passé':d===0?'Auj.':'J-'+d}
function style(m){return '--cl:'+m.c+';--cs:'+m.cs}
function mat(id){return M.find(function(m){return m.id===id})}
var Z=M.filter(function(m){return !m.date}),D=T.filter(function(t){return t.q});
function ordre(){return M.filter(function(m){return m.date}).sort(function(a,b){return fini(a)-fini(b)||(a.date<b.date?-1:1)})}
function de(id){return T.filter(function(t){return t.m===id})}
function score(t){var p=lis('s5-'+t.s+'.progress.v1',{}),k=Object.values(p);return{vu:k.length,ok:k.filter(function(x){return x&&x.l}).length}}
function pl(n,x){return n+' '+x+(n>1?'s':'')}
function pct(l){var o=0,n=0;l.forEach(function(t){o+=score(t).ok;n+=t.q});return n?Math.min(100,Math.round(100*o/n)):0}
function lus(){return lis('rev.lus',{})}
function avis(t){var a=document.getElementById('avis');a.textContent=t;a.hidden=false;clearTimeout(a.t);a.t=setTimeout(function(){a.hidden=true},2600)}
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function past(m){return h('span',{class:'past'},m.ab)}
function jauge(p,nom){return h('div',{class:'jauge',role:'img','aria-label':nom+' : '+p+' % maîtrisé'},h('i',{style:'width:'+p+'%'}))}

function entete(o){var m=ordre().find(function(m){return !fini(m)}),j=document.getElementById('jours'),q=document.getElementById('quoi');
 if(!m){j.textContent=o==='memos'?'Mémos':o==='quiz'?'Quiz':'Terminé';q.textContent='Tous les examens sont passés';return}
 var d=jours(m),x=d===0?'Aujourd’hui':'J-'+d;j.textContent=o==='memos'?'Mémos':o==='quiz'?'Quiz':x;q.textContent=(o==='accueil'?(d?'avant ':''):x+(d?' avant ':' : '))+m.nom+', '+m.quand}

function question(w){w.replaceChildren(h('h2',{},'Une question au hasard'),h('p',{class:'second'},'Chargement…'));
 function pose(){var k=banque[Math.floor(Math.random()*banque.length)],t=T.find(function(t){return t.s===k.s}),m=mat(t.m);
  var o=k.o.map(function(x,i){return{x:x,ok:i===k.a}}).sort(function(){return Math.random()-.5}),suite=h('div',{class:'bas','aria-live':'polite'});
  var bs=o.map(function(r){return h('button',{type:'button',on:function(){bs.forEach(function(b,i){b.disabled=true;if(o[i].ok)b.className='ok'});if(!r.ok)this.className='mal';
   suite.append(h('p',{style:'width:100%'},h('b',{},r.ok?'Juste. ':'Raté. '),k.e),h('button',{class:'btn p',type:'button',on:pose},'Une autre'),h('a',{class:'btn',href:'memo/'+t.s+'/'},'Voir le mémo'))}},r.x)});
  w.replaceChildren(h('div',{class:'mat-h mat',style:style(m)},h('h2',{style:'flex:1'},'Une question au hasard'),past(m)),h('p',{style:'font-weight:600'},k.q),h('div',{class:'rep'},bs),suite)}
 if(banque)return pose();
 fetch('app/questions.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(b){banque=b;pose()}).catch(function(){w.replaceChildren(h('h2',{},'Une question au hasard'),h('p',{class:'second'},'La question n’a pas pu être chargée.'),h('div',{class:'bas'},h('button',{class:'btn',type:'button',on:function(){question(w)}},'Réessayer')))})}

function partage(){var u=location.href.split('#')[0];if(navigator.share)navigator.share({title:'Révision S5',text:'Mémos et quiz pour les examens du S5',url:u}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){avis('Lien copié')},function(){prompt2(u)});else prompt2(u)}
function prompt2(u){avis(u)}

function accueil(){var g=h('div',{class:'grille'}),nq=T.reduce(function(a,t){return a+t.q},0);
 g.append(h('a',{class:'porte',href:'#memos'},h('span',{},h('b',{},'Tous les mémos et les quiz'),h('span',{},T.length+' mémos, '+D.length+' quiz, '+nq+' questions')),ico(FLECHE)));
 g.append(h('section',{class:'w verre w-ex'},h('h2',{},'Examens'),h('div',{},ordre().map(function(m){return h('a',{class:'ligne'+(fini(m)?' passe':''),href:'#memos/'+m.id,style:style(m)},h('b',{},jt(m)),h('span',{},m.nom,h('small',{},m.quand)),past(m))})),h('p',{class:'second'},'Horaires à vérifier sur ton emploi du temps.')));
 var w=h('section',{class:'w verre w-q'});g.append(w);question(w);
 var d=lis('rev.dernier',null),t=d&&T.find(function(t){return t.s===d.s}),re=!!t;
 if(!t){var m=ordre()[0];t=de(m.id)[0];d={k:'memo'}}
 g.append(h('section',{class:'w verre w-re'},h('h2',{},re?'Reprendre':'Par où commencer'),h('p',{},h('b',{},t.t),h('br'),h('span',{class:'second'},mat(t.m).nom)),h('div',{class:'bas'},h('a',{class:'btn'+(d.k==='quiz'?'':' p'),href:'memo/'+t.s+'/'},'Mémo'),t.q?h('a',{class:'btn'+(d.k==='quiz'?' p':''),href:'quiz/'+t.s+'/'},'Quiz'):null)));
 g.append(h('section',{class:'w verre w-pa'},h('h2',{},'Partager avec la promo'),h('p',{class:'second'},'Le lien suffit, sans compte ni installation.'),h('div',{class:'bas'},h('button',{class:'btn p',type:'button',on:partage},'Partager le lien'))));
 g.append(h('div',{class:'tuiles'},ordre().map(function(m){var l=de(m.id),p=pct(l),L=lus(),n=l.filter(function(t){return L[t.s]}).length;return h('a',{class:'w verre tuile mat',href:'#memos/'+m.id,style:style(m)+';margin:0'},past(m),h('h2',{},m.nom),h('p',{class:'second'},pl(n,'mémo')+' '+(n>1?'lus':'lu')+' sur '+l.length),h('div',{class:'bas',style:'display:block'},jauge(p,m.nom),h('p',{class:'second',style:'margin-top:6px'},p+' % maîtrisé au quiz')))})));
 g.append(h('section',{class:'w verre w-au'},h('h2',{},'Autres matières du semestre'),h('p',{class:'second'},'Sans examen en janvier : les mémos seuls, sans quiz.'),h('div',{class:'bas'},Z.map(function(m){return h('a',{class:'btn',href:'#memos/'+m.id},m.nom,h('small',{},' '+de(m.id).length))}))));
 vue.replaceChildren(g)}

function liste(onglet,filtre){var ch=h('input',{class:'cherche verre',type:'search',placeholder:'Chercher : Student, hacheur, PSSI…','aria-label':'Chercher un sujet'}),z=h('div',{});
 var pu=h('nav',{class:'puces verre','aria-label':'Matières'},[{id:'',ab:'Tout'}].concat(ordre(),onglet==='memos'?Z:[]).map(function(m){return h('a',{href:'#'+onglet+(m.id?'/'+m.id:''),'aria-current':(m.id===(filtre||''))?'true':null,title:m.nom||null},m.ab)}));
 function rend(){var q=norm(ch.value.trim()).split(/\s+/).filter(Boolean),L=lus(),S=[];
  ordre().concat(Z).forEach(function(m){if(filtre&&m.id!==filtre)return;
   var tt=de(m.id).filter(function(t){return onglet==='memos'||t.q}),ch0='',l=tt.map(function(t){if(!q.length)return{t:t};var tout=norm(t.t+' '+t.c+' '+m.nom+' '+m.ab+' '+t.k.join(' '))+' '+(mots[t.s]||'');if(!q.every(function(x){return tout.includes(x)}))return null;
     return{t:t,k:t.k.filter(function(k){var n=norm(k);return q.some(function(x){return x.length>1&&n.includes(x)})}).slice(0,3)}}).filter(Boolean);
   if(!l.length)return;var p=pct(tt);
   S.push(h('section',{class:'w verre mat',style:style(m),id:'m-'+m.id},h('div',{class:'mat-h'},past(m),h('h2',{},m.nom),h('p',{class:'second'},m.date?[h('b',{},jt(m)),' · '+m.quand]:pl(tt.length,'mémo'))),h('div',{},[].concat.apply([],l.map(function(r){var t=r.t,ti=t.c!==ch0?h('h3',{class:'chap'},ch0=t.c):null,s=score(t),pc=t.q?Math.min(100,Math.round(100*s.ok/t.q)):0;
    var g=onglet==='memos'?h('button',{class:'lu',type:'button','aria-pressed':String(!!L[t.s]),'aria-label':'Marquer comme lu : '+t.t,on:function(){var x=lus();if(x[t.s])delete x[t.s];else x[t.s]=Date.now();ecris('rev.lus',x);this.setAttribute('aria-pressed',String(!!x[t.s]))}},h('i',{},ico(COCHE))):h('span',{class:'pc','aria-label':pc+' % maîtrisé'},s.vu?pc+' %':'–');
    var det=r.k&&r.k.length?r.k.join(' · '):onglet==='memos'?(t.p>1||t.u==='pages'?t.p+' '+t.u:'1 page')+(t.n?' · '+t.n:''):t.q+' questions'+(s.vu?' · '+s.ok+' maîtrisée'+(s.ok>1?'s':''):'');
    var a=h('a',{class:'btn'+(onglet==='memos'?' p':''),href:'memo/'+t.s+'/','aria-label':'Mémo : '+t.t},'Mémo'),b=!!t.q&&h('a',{class:'btn'+(onglet==='quiz'?' p':''),href:'quiz/'+t.s+'/','aria-label':'Quiz : '+t.t},'Quiz');
    return [ti,h('div',{class:'item'},g,h('div',{},h('h4',{},h('a',{href:(onglet==='memos'?'memo/':'quiz/')+t.s+'/'},t.t)),h('small',{},det)),h('div',{class:'act'},onglet==='memos'?[a,b]:[b,a]))]}))),onglet==='quiz'?jauge(p,m.nom):null))});
  z.replaceChildren.apply(z,S.length?S:[h('p',{class:'w verre rien'},'Rien ne correspond. Essaie un mot plus court, ou choisis « Tout ».')])}
 ch.addEventListener('input',rend);if(!mots.ok)fetch('app/recherche.json').then(function(r){return r.json()}).then(function(x){mots=x;mots.ok=1;if(ch.value)rend()}).catch(function(){});rend();vue.replaceChildren(h('div',{class:'outils'},ch,pu),z)}

function route(e){var p=location.hash.slice(1).split('/'),o=['memos','quiz'].includes(p[0])?p[0]:'accueil',f=mat(p[1])?p[1]:'';
 entete(o);if(o==='accueil')accueil();else liste(o,f);
 document.querySelectorAll('.barre a').forEach(function(a){if(a.hash==='#'+o)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(o==='memos'?'Mémos · ':o==='quiz'?'Quiz · ':'')+'Révision S5';if(e){scrollTo(0,0);vue.focus({preventScroll:true})}}
addEventListener('hashchange',route);addEventListener('pageshow',function(e){if(e.persisted)route()});
document.getElementById('theme').addEventListener('click',function(){var r=document.documentElement,s=r.dataset.theme?r.dataset.theme==='sombre':matchMedia('(prefers-color-scheme:dark)').matches,n=s?'clair':'sombre';r.dataset.theme=n;try{localStorage.setItem('rev.theme',n)}catch(e){}});
route()})();
