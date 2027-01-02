(function(){'use strict';
var lisJ=function(i){return JSON.parse(document.getElementById(i).textContent)},C=lisJ('qconf'),Q=lisJ('qdata'),ID={},K='s5-'+C.s,app=document.getElementById('app'),L='ABCD';
Q.forEach(function(q){ID[q.id]=q});
function lis(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function ecris(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function h(t,a){var n=document.createElement(t),i;for(i in a||{}){if(a[i]==null||a[i]===false)continue;if(i==='on')n.addEventListener('click',a[i]);else n.setAttribute(i,a[i]===true?'':a[i])}
 for(i=2;i<arguments.length;i++)[].concat(arguments[i]).forEach(function(c){if(c!=null&&c!==false)n.append(c)});return n}
function coche(){var i=h('i',{class:'c','aria-hidden':'true'});i.innerHTML='<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>';return i}
function mele(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function pct(n,d){return d?Math.round(100*n/d):0}
function pl(n,m){return n+' '+m+(n>1?'s':'')}
function duree(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
ecris('rev.dernier',{s:C.s,k:'quiz'});

/* Progression : mêmes clés et même format que l'ancienne version des quiz. */
var P=lis(K+'.progress.v1',{}),msg='',efface=false;
function note(id,ok){var p=P[id]||{c:0,w:0,l:0};if(ok)p.c++;else p.w++;p.l=ok?1:0;P[id]=p;ecris(K+'.progress.v1',P)}
function ok(l){return l.filter(function(q){return P[q.id]&&P[q.id].l}).length}
function rates(){return Q.filter(function(q){return P[q.id]&&!P[q.id].l}).map(function(q){return q.id})}
function exporte(){var a=h('a',{download:'progression-'+K+'-'+new Date().toISOString().slice(0,10)+'.json'});a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'revisions-'+K,v:1,exportedAt:new Date().toISOString(),p:P,resetAt:lis(K+'.resetAt.v1',0),s:S})],{type:'application/json'}));document.body.append(a);a.click();a.remove();msg='Progression enregistrée dans tes téléchargements.';depart(true)}
function importe(f){var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(d.app!=='revisions-'+K||!d.p)throw 0;Object.keys(d.p).forEach(function(i){var e=d.p[i],o=P[i];if(ID[i]&&e&&Number.isFinite(e.c)&&Number.isFinite(e.w)&&(!o||o.c+o.w<=e.c+e.w))P[i]={c:e.c,w:e.w,l:e.l?1:0}});ecris(K+'.progress.v1',P);msg='Progression importée.'}catch(e){msg='Ce fichier ne correspond pas à ce quiz.'}depart(true)};r.readAsText(f)}

/* Réglages */
var TH=C.parts.map(function(_,t){return Q.filter(function(q){return q.t===t}).map(function(q){return q.th}).filter(function(x,i,a){return a.indexOf(x)===i})}),TY=Q.map(function(q){return q.ty}).filter(function(x,i,a){return a.indexOf(x)===i});
var S=Object.assign({count:20,mode:'train'},lis(K+'.setup.v1',{})),tous=[].concat.apply([],TH);
function garde(l,v){l=Array.isArray(l)?l.filter(function(x){return v.includes(x)}):[];return l.length?l:v.slice()}
S.tests=garde(S.tests,C.parts.map(function(_,i){return i}));S.themes=garde(S.themes,tous);S.types=garde(S.types,TY);
function persiste(){ecris(K+'.setup.v1',S);depart(true)}
function bascule(l,x){return l.includes(x)?l.filter(function(y){return y!==x}):l.concat([x])}
function choisies(){return Q.filter(function(q){return S.tests.includes(q.t)&&S.themes.includes(q.th)&&S.types.includes(q.ty)})}

var q0=null,cartes=null,horloge=null,bilanD=null;
function pose(cours,garde){clearInterval(horloge);document.body.classList.toggle('encours',cours);app.classList.toggle('fige',!!garde);app.replaceChildren.apply(app,[].slice.call(arguments,2).filter(Boolean));if(!garde){scrollTo(0,0);app.focus({preventScroll:true})}}
function past(){return h('span',{class:'past'},C.ab)}

function depart(reste){var foc=document.activeElement&&document.activeElement.id,ouverts=[].map.call(app.querySelectorAll('details'),function(d){return d.open});
 cartes=null;var l=choisies(),n=S.count?Math.min(S.count,l.length):l.length,R=rates(),enc=lis(K+'.encours',null),j=Math.round((new Date(C.date+'T00:00:00')-new Date().setHours(0,0,0,0))/864e5);
 if(enc&&!(enc.ids&&enc.ids.every(function(i){return ID[i]})))enc=null;
 var mot=S.mode==='cards'?'carte':'question';
 var modes=[['train','Entraînement','La correction après chaque réponse'],['exam','Examen blanc','Chronométré, correction à la fin'],['cards','Flashcards','Réponds de tête, puis retourne']];
 var dets=[h('details',{class:'w verre'},h('summary',{},'Choisir les thèmes'),h('div',{class:'ligne-t'},h('h3',{},'Thèmes'),h('button',{class:'lien',type:'button',id:'tous',on:function(){var v=[].concat.apply([],S.tests.map(function(t){return TH[t]})),plein=v.every(function(x){return S.themes.includes(x)});S.themes=plein?S.themes.filter(function(x){return !v.includes(x)}):tous.filter(function(x){return S.themes.includes(x)||v.includes(x)});persiste()}},'Tout cocher ou décocher')),
   h('div',{class:'etq'},[].concat.apply([],S.tests.slice().sort().map(function(t){return TH[t]})).map(function(x,i){return h('button',{type:'button',id:'th'+i,'aria-pressed':String(S.themes.includes(x)),on:function(){S.themes=bascule(S.themes,x);persiste()}},x,h('small',{},String(Q.filter(function(q){return q.th===x&&S.types.includes(q.ty)}).length)))})),
   h('h3',{},'Types de questions'),h('div',{class:'etq'},TY.map(function(x,i){return h('button',{type:'button',id:'ty'+i,'aria-pressed':String(S.types.includes(x)),on:function(){S.types=bascule(S.types,x);persiste()}},x)}))),
  h('details',{class:'w verre'},h('summary',{},'Ma progression'),tous.map(function(x){var g=Q.filter(function(q){return q.th===x}),p=pct(ok(g),g.length);return h('div',{class:'th'},h('span',{},x),h('div',{class:'jauge'},h('i',{style:'width:'+p+'%'})),h('b',{},ok(g)+'/'+g.length))}),
   h('p',{class:'second',style:'margin-top:10px'},'Une question est maîtrisée si ta dernière réponse est juste. Tout est gardé dans ce navigateur.'),
   h('div',{class:'bas',style:'margin-top:12px'},efface?[h('button',{class:'btn p',type:'button',id:'oui',on:function(){P={};ecris(K+'.progress.v1',P);ecris(K+'.resetAt.v1',Date.now());efface=false;msg='Progression effacée.';depart(true)}},'Oui, tout effacer'),h('button',{class:'btn',type:'button',on:function(){efface=false;depart(true)}},'Annuler')]:[h('button',{class:'btn',type:'button',id:'export',on:exporte},'Exporter'),h('button',{class:'btn',type:'button',id:'import',on:function(){fich.click()}},'Importer'),h('button',{class:'btn',type:'button',id:'effacer',on:function(){efface=true;depart(true)}},'Effacer')]),
   msg?h('p',{role:'status',style:'margin-top:10px;font-weight:600'},msg):null)];
 var fich=h('input',{type:'file',accept:'.json',hidden:true,'aria-label':'Fichier de progression'});fich.addEventListener('change',function(){if(fich.files[0])importe(fich.files[0])});
 ouverts.forEach(function(o,i){if(dets[i])dets[i].open=o});
 pose(false,reste,h('header',{class:'tete'},past(),h('h1',{},C.titre),h('p',{class:'second'},pl(Q.length,'question')+(j>=0?', examen '+C.quand+(j?' (J-'+j+')':''):''))),
  enc?h('section',{class:'w verre'},h('div',{class:'ligne-t'},h('div',{},h('h2',{},'Série en cours'),h('p',{class:'second'},enc.rep.filter(function(x){return x!=null}).length+' réponses sur '+enc.ids.length)),h('div',{class:'bas'},h('button',{class:'btn p',id:'reprendre',type:'button',on:function(){q0=enc;q0.debut=Date.now()-(enc.ecoule||0);question()}},'Reprendre'),h('button',{class:'btn',type:'button',on:function(){ecris(K+'.encours',null);depart(true)}},'Abandonner')))):null,
  h('section',{class:'w verre'},h('div',{class:'choix',role:'group','aria-label':'Mode'},modes.map(function(m){return h('button',{type:'button',id:'mode-'+m[0],'aria-pressed':String(S.mode===m[0]),on:function(){S.mode=m[0];persiste()}},h('b',{},m[1]),h('span',{},m[2]))})),
   h('div',{class:'seg',role:'group','aria-label':'Nombre de questions'},[10,20,40,0].filter(function(c){return !c||c<Q.length}).map(function(c){return h('button',{type:'button',id:'n'+c,'aria-pressed':String(S.count===c||(!c&&S.count>=Q.length)),on:function(){S.count=c;persiste()}},c?String(c):'Toutes')})),
   h('div',{class:'lancer'},h('button',{class:'btn p',type:'button',id:'start',disabled:!n,on:function(){lance(mele(l).slice(0,n).map(function(q){return q.id}),S.mode)}},n?'Commencer, '+pl(n,mot):'Coche au moins un thème'),R.length?h('button',{class:'btn',type:'button',id:'erreurs',on:function(){lance(mele(R).slice(0,40),'train')}},'Revoir mes erreurs ('+R.length+')'):null)),
  C.parts.length>1?h('section',{class:'w verre'},h('h2',{},'Parties à réviser'),h('div',{},C.parts.map(function(nom,t){var g=Q.filter(function(q){return q.t===t}),p=pct(ok(g),g.length),o=S.tests.includes(t);return h('button',{class:'part',type:'button',id:'p'+t,'aria-pressed':String(o),on:function(){S.tests=bascule(S.tests,t);if(!o)TH[t].forEach(function(x){if(!S.themes.includes(x))S.themes.push(x)});persiste()}},coche(),h('b',{},nom),h('small',{},p+' %'),h('small',{style:'grid-column:2/-1'},pl(g.length,'question')+' : '+TH[t].join(', ')),h('span',{class:'jauge'},h('i',{style:'width:'+p+'%'})))}))):null,
  dets[0],dets[1],fich);
 if(reste&&foc){var f=document.getElementById(foc);if(f)f.focus({preventScroll:true})}}

function lance(ids,mode){if(mode==='cards')return lanceCartes(ids);
 q0={ids:ids,mode:mode,i:0,debut:Date.now(),ordre:ids.map(function(id){var b=ID[id].o.map(function(_,i){return i});return b.length>2?mele(b):b}),rep:ids.map(function(){return null})};sauve();question()}
function sauve(){q0.ecoule=Date.now()-q0.debut;ecris(K+'.encours',q0)}
function lienMemo(q){var m=/p\. (\d+)/.exec(q.s||'');return h('a',{href:'../../memo/'+C.s+'/'+(m?'#p'+m[1]:''),target:'_blank',rel:'noopener'},m?'Revoir dans le mémo, page '+m[1]:'Ouvrir le mémo')}
function repond(k){if(!q0||!document.querySelector('.reps'))return;var i=q0.i,o=q0.ordre[i][k];if(o==null||(q0.mode==='train'&&q0.rep[i]!=null))return;q0.rep[i]=o;if(q0.mode==='train')note(q0.ids[i],o===ID[q0.ids[i]].a);sauve();question(true);var s=document.getElementById('suite');if(s)s.focus({preventScroll:true})}
function va(i){q0.i=i;sauve();question()}
function suite(){if(q0.mode==='train'&&q0.rep[q0.i]==null)return;if(q0.i+1<q0.ids.length)va(q0.i+1);else fin()}
function question(reste){var i=q0.i,q=ID[q0.ids[i]],N=q0.ids.length,tr=q0.mode==='train',r=q0.rep[i],vu=tr&&r!=null,bon=r===q.a,g=0,f=0,vides=q0.rep.filter(function(x){return x==null}).length;
 q0.ids.forEach(function(id,k){if(q0.rep[k]!=null){if(q0.rep[k]===ID[id].a)g++;else f++}});
 var t=h('b',{id:'chrono'},duree(Math.floor((Date.now()-q0.debut)/1000)));
 pose(true,reste,h('div',{class:'suivi'},h('span',{},h('b',{},(i+1)+' / '+N)),tr?h('span',{class:'second'},pl(g,'juste')+', '+pl(f,'erreur')):h('span',{class:'second'},'Examen blanc ',t),h('button',{class:'btn verre',type:'button',id:'arreter',on:function(){arret()}},'Arrêter')),
  N<=60?h('div',{class:'pas','aria-hidden':'true'},q0.ids.map(function(id,k){var x=q0.rep[k];return h('i',{class:(x==null?'':tr?(x===ID[id].a?'ok':'mal'):'fait')+(k===i?' ici':'')})})):h('div',{class:'jauge',style:'margin:0 4px 14px'},h('i',{style:'width:'+pct(N-vides,N)+'%'})),
  h('section',{class:'w verre carte'},h('div',{class:'ligne-t'},h('span',{class:'second'},q.th),past()),h('h1',{class:'sujet'},q.q),
   h('ul',{class:'reps'},q0.ordre[i].map(function(o,k){return h('li',{},h('button',{type:'button',class:vu?(o===q.a?'ok':o===r?'mal':''):o===r?'pris':'',disabled:vu,'aria-pressed':tr?null:String(o===r),on:function(){repond(k)}},h('i',{'aria-hidden':'true'},vu&&o===q.a?'✓':vu&&o===r?'✕':L[k]),h('span',{},q.o[o])))})),
   vu?h('div',{class:'avisq'+(bon?'':' mal'),role:'status'},h('b',{},bon?'Juste':'Raté'),bon?null:h('span',{},'Bonne réponse : '+q.o[q.a]),q.e?h('span',{},q.e):null,lienMemo(q)):null),
  h('div',{class:'actions verre'},!tr&&i?h('button',{class:'btn court',type:'button',id:'avant',on:function(){va(i-1)}},'Précédente'):null,h('button',{class:'btn p',type:'button',id:'suite',disabled:tr&&r==null,on:suite},i+1<N?(tr?(r==null?'Choisis une réponse':'Question suivante'):r==null?'Passer':'Suivante'):tr?'Voir mon score':vides?'Terminer ('+vides+' sans réponse)':'Terminer et corriger')),
  tr?null:h('section',{class:'w verre'},h('h2',{},'Aller à une question'),h('div',{class:'grille-n'},q0.ids.map(function(_,k){return h('button',{type:'button',class:q0.rep[k]!=null?'fait':'','aria-current':k===i?'true':null,'aria-label':'Question '+(k+1)+(q0.rep[k]!=null?', répondue':', sans réponse'),on:function(){va(k)}},String(k+1))}))));
 if(!tr)horloge=setInterval(function(){t.textContent=duree(Math.floor((Date.now()-q0.debut)/1000))},1000)}
function arret(){var b=document.getElementById('arreter'),n=cartes?Object.keys(cartes.un).length:q0.rep.filter(function(x){return x!=null}).length;
 var z=h('span',{style:'margin-left:auto;display:flex;gap:8px;flex-wrap:wrap'},n?h('button',{class:'btn p',type:'button',id:'bilan',style:'margin:0',on:function(){cartes?finCartes():fin()}},'Voir mon score'):null,h('button',{class:'btn verre',type:'button',id:'plustard',style:'margin:0',on:function(){if(q0&&!n)ecris(K+'.encours',null);q0=null;depart()}},!cartes&&n?'Finir plus tard':'Quitter'),h('button',{class:'btn verre',type:'button',style:'margin:0',on:function(){z.replaceWith(b);b.focus()}},'Continuer'));b.replaceWith(z);z.firstChild.focus()}

function fin(){var ex=q0.mode==='exam',it=q0.ids.map(function(id,k){return{q:ID[id],r:q0.rep[k]}}),s=Math.floor((Date.now()-q0.debut)/1000);
 if(ex)it.forEach(function(x){if(x.r!=null)note(x.q.id,x.r===x.q.a)});else it=it.filter(function(x){return x.r!=null});
 ecris(K+'.encours',null);q0=null;var g=it.filter(function(x){return x.r===x.q.a}).length,p=pct(g,it.length),F=it.filter(function(x){return x.r!==x.q.a}),T={};
 it.forEach(function(x){var t=T[x.q.th]||(T[x.q.th]=[0,0]);t[1]++;if(x.r===x.q.a)t[0]++});
 resultat(ex?'Examen blanc terminé':'Série terminée',p,pl(g,'bonne réponse').replace('bonne réponses','bonnes réponses')+' sur '+it.length+', en '+duree(s),p>=90?'Ces thèmes sont acquis.':p>=75?'C’est solide. Reprends juste les erreurs.':p>=50?'En bonne voie. Refais tes erreurs, puis relance une série sur les thèmes les plus faibles.':'Relis d’abord les thèmes du haut de la liste dans le mémo, puis refais tes erreurs.',F.map(function(x){return x.q.id}),[
  h('section',{class:'w verre'},h('h2',{},'Par thème'),h('div',{},Object.keys(T).sort(function(a,b){return T[a][0]/T[a][1]-T[b][0]/T[b][1]}).map(function(t){return h('div',{class:'th'},h('span',{},t),h('div',{class:'jauge'},h('i',{style:'width:'+pct(T[t][0],T[t][1])+'%'})),h('b',{},T[t][0]+'/'+T[t][1]))}))),
  F.length?h('section',{class:'w verre'},h('h2',{},'Corrections'),h('div',{},F.map(function(x){return h('div',{class:'erreur'},h('b',{},x.q.q),h('span',{class:'faux'},x.r==null?'Sans réponse':'Ta réponse : '+x.q.o[x.r]),h('span',{class:'juste'},'Bonne réponse : '+x.q.o[x.q.a]),x.q.e?h('span',{class:'second'},x.q.e):null,lienMemo(x.q))}))):null])}
function resultat(titre,p,l,avis,F,blocs){pose.apply(null,[false,false,h('header',{class:'tete'},past(),h('h1',{},titre)),h('section',{class:'w verre'},h('div',{class:'score'},h('div',{class:'anneau',style:'--p:'+p},h('b',{},p+' %')),h('div',{style:'flex:1 1 220px;display:grid;gap:6px'},h('h2',{},l),h('p',{},avis))),h('div',{class:'lancer'},F.length?h('button',{class:'btn p',type:'button',id:'refaire',on:function(){lance(mele(F),'train')}},'Refaire mes erreurs ('+F.length+')'):null,h('button',{class:'btn'+(F.length?'':' p'),type:'button',id:'encore',on:function(){depart()}},'Nouvelle série'),C.suiv?h('a',{class:'btn',href:'../'+C.suiv+'/'},'Quiz suivant'):null))].concat(blocs))}

function lanceCartes(ids){q0=null;cartes={file:ids.slice(),i:0,dos:false,un:{},re:{}};carte()}
function retourne(){if(!cartes||cartes.dos)return;cartes.dos=true;var f=document.querySelector('.fc');f.classList.add('dos');f.querySelector('.a').setAttribute('aria-hidden','true');f.querySelector('.r').removeAttribute('aria-hidden');document.querySelector('.actions').replaceWith(boutons());document.getElementById('su').focus({preventScroll:true})}
function juge(b){if(!cartes||!cartes.dos)return;var id=cartes.file[cartes.i];note(id,b);if(!(id in cartes.un))cartes.un[id]=b;if(!b){cartes.re[id]=1;cartes.file.push(id)}cartes.i++;cartes.dos=false;if(cartes.i>=cartes.file.length)finCartes();else carte()}
function boutons(){return h('div',{class:'actions verre'},cartes.dos?[h('button',{class:'btn revoir',type:'button',id:'revoir',on:function(){juge(false)}},'À revoir'),h('button',{class:'btn su',type:'button',id:'su',on:function(){juge(true)}},'Je savais')]:h('button',{class:'btn p',type:'button',id:'flip',on:retourne},'Retourner la carte'))}
function carte(){var q=ID[cartes.file[cartes.i]],n=cartes.file.length,su=Object.keys(cartes.un).filter(function(i){return cartes.un[i]}).length;
 pose(true,false,h('div',{class:'suivi'},h('b',{},pl(n-cartes.i,'carte')),h('span',{class:'second'},pl(su,'sue')+', '+Object.keys(cartes.re).length+' à revoir'),h('button',{class:'btn verre',type:'button',id:'arreter',on:arret},'Arrêter')),h('div',{class:'jauge',style:'margin:0 4px 14px'},h('i',{style:'width:'+pct(cartes.i,n)+'%'})),
  h('button',{class:'fc',type:'button',on:retourne},h('span',{},h('span',{class:'face a'},h('span',{class:'ligne-t'},h('small',{},q.th),past()),h('span',{class:'m'},h('span',{class:'sujet'},q.q)),h('small',{},'Touche la carte pour voir la réponse')),h('span',{class:'face r','aria-hidden':'true'},h('small',{},q.q),h('span',{class:'m'},h('span',{class:'sujet'},q.o[q.a]),q.e?h('span',{},q.e):null),h('small',{},q.s||'')))),boutons())}
function finCartes(){var c=cartes,ids=Object.keys(c.un),su=ids.filter(function(i){return c.un[i]}).length,F=Object.keys(c.re);cartes=null;resultat('Série terminée',pct(su,ids.length),pl(su,'carte')+' sue'+(su>1?'s':'')+' du premier coup sur '+ids.length,F.length?'Refais les cartes ratées en questions pour vérifier.':'Toutes les cartes sont sues.',F,F.length?[h('section',{class:'w verre'},h('h2',{},'À revoir'),h('div',{},F.map(function(i){return h('div',{class:'erreur'},h('b',{},ID[i].q),h('span',{class:'juste'},ID[i].o[ID[i].a]),lienMemo(ID[i]))})))]:[])}

addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;var k=e.key.toLowerCase(),b=document.activeElement&&/^(BUTTON|A)$/.test(document.activeElement.tagName);
 if(q0){var i='abcd'.indexOf(k);if(i<0&&/^[1-4]$/.test(k))i=k-1;if(i>=0&&k.length===1)repond(i);else if(k==='enter'&&!b)suite()}
 else if(cartes){if(k===' '&&!b){e.preventDefault();retourne()}else if(k==='arrowleft')juge(false);else if(k==='arrowright')juge(true)}});
depart()})();
