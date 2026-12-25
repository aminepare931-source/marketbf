// Espace vendeur (décembre 2026) sur le modèle de Jumia Vendor Center, Amazon Seller Central et TikTok Shop Seller Center :
// santé du compte (note sur 100, indicateurs et seuils), centre des tâches « À faire », niveau vendeur, gestion du stock,
// avis clients avec réponse, retours à traiter, campagnes de la plateforme (on s'inscrit avec une remise, le prix baisse
// pendant la campagne puis revient tout seul) et page acheteur « Bons plans ».
{
const sv=()=>MBF.sv(),ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const isSel=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur"),sh=()=>MBF.shop();
D.camp=D.camp||{};D.campo=D.campo||{};D.ret=D.ret||[];
const box=h=>'<div class="x22c">'+h+'</div>',kpi=(l,v,s)=>'<div class="xak"><small>'+l+'</small><b>'+v+'</b>'+(s?'<small>'+s+'</small>':"")+'</div>';
const pill=(s,c)=>'<span class="xap" style="--c:'+c+'">'+s+'</span>';
const mineA=()=>D.ads.filter(a=>a.v==sh());
const myP=()=>P.filter(p=>p.v==sh());
const ords=()=>D.orders.filter(o=>o.v==sh());
const revs=()=>(D.rev||[]).filter(r=>r.v==sh());
const rets=()=>D.ret.filter(r=>r.v==sh());
const pimg=p=>p.img&&!/^assets\//.test(p.img)?p.img:A("assets/produits/"+p.i+".webp");
const LOW=3;
/* ---------- Santé du compte ---------- */
const health=()=>{const o=ords(),n=o.length,canc=o.filter(x=>x.s=="Annulée").length,late=o.filter(x=>x.s=="Envoyée").length,done=o.filter(x=>["Terminée","Livrée"].includes(x.s)).length,rv=revs(),avg=rv.length?rv.reduce((a,r)=>a+(+r.s||0),0)/rv.length:0,rt=rets().length,unread=Object.values(D.unread||{}).reduce((a,b)=>a+(+b||0),0);
 const M=[
  {k:"Taux d’annulation",v:n?canc/n*100:0,u:"%",goal:"moins de 5 %",ok:x=>x<5,warn:x=>x<10,why:"Commandes annulées par rapport au total. Annuler souvent fait perdre la confiance des clients."},
  {k:"Commandes non confirmées",v:n?late/n*100:0,u:"%",goal:"moins de 10 %",ok:x=>x<10,warn:x=>x<25,why:"Commandes encore « Envoyée » : confirmez-les vite, c’est ce que les clients regardent le plus."},
  {k:"Note moyenne",v:avg,u:"/5",goal:"4,0 ou plus",ok:x=>!rv.length||x>=4,warn:x=>x>=3.5,why:"Moyenne des avis laissés par vos clients."},
  {k:"Taux de retour",v:n?rt/n*100:0,u:"%",goal:"moins de 5 %",ok:x=>x<5,warn:x=>x<10,why:"Demandes de retour par rapport aux commandes : décrivez et photographiez fidèlement vos produits."},
  {k:"Messages non lus",v:unread,u:"",goal:"0",ok:x=>x==0,warn:x=>x<=3,why:"Répondez à vos clients en moins de 24 h."}];
 let sc=100;M.forEach(m=>{m.st=m.ok(m.v)?"ok":m.warn(m.v)?"warn":"bad";if(m.st=="warn")sc-=10;if(m.st=="bad")sc-=22});sc=Math.max(0,sc);
 const lv=done>=50&&sc>=85?["Top vendeur","#7c3aed"]:done>=15&&sc>=75?["Vendeur pro","#ca8a04"]:done>=3?["Vendeur confirmé","#1d4ed8"]:["Nouveau vendeur","#64748b"];
 return{M,sc,lv,done,col:sc>=80?"#15803d":sc>=60?"#b45309":"#b91c1c",lab:sc>=80?"Excellente":sc>=60?"À surveiller":"À risque"}};
const fmtv=m=>(m.u=="/5"?(m.v?m.v.toFixed(1):"–"):m.u=="%"?(Math.round(m.v*10)/10):m.v)+(m.u&&!(m.u=="/5"&&!m.v)?" "+m.u:"");
const SC={ok:"#15803d",warn:"#b45309",bad:"#b91c1c"};
const todo=()=>{const o=ords(),a=mineA();return[
 ["À confirmer",o.filter(x=>x.s=="Envoyée").length,"recues","clock"],["À expédier",o.filter(x=>x.s=="Confirmée").length,"recues","package"],["Retours à traiter",rets().filter(r=>["Demandée","Article renvoyé","Litige"].includes(r.st)).length,"retourssv","back"],["Messages non lus",Object.values(D.unread||{}).reduce((x,y)=>x+(+y||0),0),"messages","msg"],["Avis sans réponse",revs().filter(r=>!r.rep).length,"avisv","star"],["Stock faible",myP().filter(p=>p.stock!=null&&p.stock<=LOW).length,"stock","bell"],["Annonces en attente",a.filter(x=>x.st=="En attente").length,"annonces","file"],["Devis à envoyer",(D.quotes||[]).filter(q=>q.v==sh()&&!q.rep&&!q.st).length,"devis","file"]]};
const card=()=>{const h=health(),t=todo();return '<section class="yzsc"><div class="x22c yzhc"><div class="yzring" style="--p:'+h.sc+';--c:'+h.col+'"><b>'+h.sc+'</b><small>/100</small></div><div><b>Santé du compte : <span style="color:'+h.col+'">'+h.lab+'</span></b><div><span class="yqtier" style="--c:'+h.lv[1]+'">'+h.lv[0]+'</span></div><small class="x22e">'+(h.M.filter(m=>m.st!="ok").map(m=>m.k+" à améliorer").join(" · ")||"Tous vos indicateurs sont au vert.")+'</small><button class="btn o" data-go="sante">Voir le détail</button></div></div>'
 +'<div class="x22c"><b>À faire</b><div class="yztd">'+t.map(([l,n,g,i])=>'<button data-go="'+g+'" class="'+(n?"hot":"")+'"><span>'+ico(i,18)+'</span><b>'+n+'</b><small>'+l+'</small></button>').join("")+'</div></div></section>'};
V.sante=()=>need(()=>{const h=health();return '<div class="yqw" style="max-width:900px"><h1 class="x22h">Santé du compte</h1><p class="x22s">Comme sur les grandes places de marché : de bons indicateurs mettent vos produits en avant ; de mauvais peuvent limiter votre visibilité.</p>'
 +box('<div class="yzhc"><div class="yzring" style="--p:'+h.sc+';--c:'+h.col+'"><b>'+h.sc+'</b><small>/100</small></div><div><b style="font-size:1.2rem;color:'+h.col+'">'+h.lab+'</b><div><span class="yqtier" style="--c:'+h.lv[1]+'">'+h.lv[0]+'</span> · '+h.done+' commande(s) livrée(s)</div></div></div>')
 +'<div class="yzml">'+h.M.map(m=>box('<div class="x22row"><span><b>'+m.k+'</b><br><small>Objectif : '+m.goal+'</small></span><b style="font-size:1.3rem;color:'+SC[m.st]+'">'+fmtv(m)+'</b></div><small class="x22e">'+m.why+'</small>')).join("")+'</div>'
 +box('<b>Niveaux vendeur</b><div class="yzlv"><span><b>Nouveau vendeur</b><small>Pour démarrer</small></span><span><b style="color:#1d4ed8">Vendeur confirmé</b><small>3 commandes livrées</small></span><span><b style="color:#ca8a04">Vendeur pro</b><small>15 livrées et santé ≥ 75</small></span><span><b style="color:#7c3aed">Top vendeur</b><small>50 livrées et santé ≥ 85 · badge sur vos produits</small></span></div>')+'</div>'});
/* ---------- Stock ---------- */
let SF="all";
V.stock=()=>need(()=>{const l=myP(),f={all:()=>1,low:p=>p.stock!=null&&p.stock>0&&p.stock<=LOW,out:p=>p.stock===0,none:p=>p.stock==null}[SF],L=l.filter(f);
 return '<div class="yqw"><h1 class="x22h">Gestion du stock</h1><p class="x22s">Mettez à jour vos quantités : un produit à 0 s’affiche « épuisé » et vous êtes prévenu dès qu’il reste '+LOW+' pièces ou moins.</p><div class="yqk6">'+kpi("Produits",l.length)+kpi("En stock",l.filter(p=>p.stock==null||p.stock>LOW).length)+kpi("Stock faible",l.filter(p=>p.stock!=null&&p.stock>0&&p.stock<=LOW).length)+kpi("Épuisés",l.filter(p=>p.stock===0).length)+kpi("Pièces au total",l.reduce((a,p)=>a+(+p.stock||0),0))+kpi("Valeur du stock",fmt(l.reduce((a,p)=>a+(+p.stock||0)*p.p,0)))+'</div>'
 +'<div class="yqpp">'+[["all","Tous"],["low","Stock faible"],["out","Épuisés"],["none","Quantité non renseignée"]].map(([k,t])=>'<button data-zv="sf" data-v="'+k+'" class="'+(SF==k?"on":"")+'">'+t+'</button>').join("")+'</div>'
 +(L.length?'<div class="x22c yqtbl"><table><thead><tr><th>Produit</th><th>Prix</th><th>Stock</th><th>Modifier</th></tr></thead><tbody>'+L.map(p=>'<tr><td><span class="yztp"><img src="'+pimg(p)+'" alt=""><b data-p="'+p.id+'">'+esc(p.n)+'</b></span></td><td>'+fmt(p.p)+'</td><td>'+(p.stock==null?'<small>–</small>':p.stock===0?pill("Épuisé","#b91c1c"):p.stock<=LOW?pill(p.stock+" restant(s)","#b45309"):'<b>'+p.stock+'</b>')+'</td><td><span class="yzqty"><button data-zv="dec" data-v="'+p.id+'" aria-label="Moins">−</button><input class="fi" data-zv="qty" data-v="'+p.id+'" inputmode="numeric" value="'+(p.stock==null?"":p.stock)+'" placeholder="–"><button data-zv="inc" data-v="'+p.id+'" aria-label="Plus">+</button></span></td></tr>').join("")+'</tbody></table></div>':box('<p class="x22e">Aucun produit dans ce filtre.</p>'))+'</div>'});
const setStock=(id,n)=>{const p=prod(id);if(!p)return;p.stock=n;const a=D.ads.find(x=>x.id==p.id);if(a&&a!==p)a.stock=n;if(n!=null&&n<=LOW)MBF.note((n?"Stock faible : ":"Épuisé : ")+p.n+(n?" ("+n+")":""));sv()};
/* ---------- Avis clients ---------- */
let AF=0;
V.avisv=()=>need(()=>{const l=revs(),avg=l.length?l.reduce((a,r)=>a+(+r.s||0),0)/l.length:0,L=l.filter(r=>!AF||(AF==9?!r.rep:Math.round(r.s)==AF));
 return '<div class="yqw" style="max-width:900px"><h1 class="x22h">Avis clients</h1><p class="x22s">Répondez publiquement à vos clients : une réponse polie rassure les prochains acheteurs.</p><div class="yq2"><div class="x22c"><div class="yzavg"><b>'+(avg?avg.toFixed(1):"–")+'</b><span>'+"★".repeat(Math.round(avg))+"☆".repeat(5-Math.round(avg))+'<small>'+l.length+' avis</small></span></div></div><div class="x22c">'+[5,4,3,2,1].map(s=>{const n=l.filter(r=>Math.round(r.s)==s).length;return '<div class="xdf"><span>'+s+' ★</span><i style="width:'+Math.max(3,l.length?n/l.length*100:3)+'%"></i><b>'+n+'</b></div>'}).join("")+'</div></div>'
 +'<div class="yqpp">'+[[0,"Tous"],[9,"Sans réponse"],[5,"5 ★"],[4,"4 ★"],[3,"3 ★"],[2,"2 ★"],[1,"1 ★"]].map(([k,t])=>'<button data-zv="af" data-v="'+k+'" class="'+(AF==k?"on":"")+'">'+t+'</button>').join("")+'</div>'
 +(L.length?L.map(r=>{const i=D.rev.indexOf(r);return box('<div class="x22row"><span><b>'+esc(r.by||"Client")+'</b> · <span style="color:#ca8a04">'+"★".repeat(Math.round(r.s))+'</span><br><small>Commande '+esc(String(r.no||""))+(r.d?' · '+new Date(r.d).toLocaleDateString("fr-FR"):'')+'</small></span></div><p>'+esc(r.t||"")+'</p>'+(r.rep?'<div class="yzrep"><b>Votre réponse</b><p>'+esc(r.rep)+'</p></div>':'<div class="yzrf"><textarea class="fi" id="zrep'+i+'" rows="2" maxlength="400" placeholder="Répondre à ce client"></textarea><button class="btn" data-zv="rep" data-v="'+i+'">Publier la réponse</button></div>'))}).join(""):box('<p class="x22e">Aucun avis ici pour le moment.</p>'))+'</div>'});
/* ---------- Retours (vendeur) ---------- */
V.retourssv=()=>need(()=>{const l=rets(),H=(window.MBF.ret||{}).hist;
 return '<div class="yqw" style="max-width:900px"><h1 class="x22h">Retours clients</h1><p class="x22s">Répondez sous 48 h. Si vous refusez, le client peut ouvrir un litige auprès de l’équipe '+BR+'.</p>'
 +(l.length?l.map(r=>box('<div class="x22row"><span><b>'+esc(r.by)+'</b> · commande N° '+esc(String(r.no))+'<br><small>'+r.items.map(esc).join(", ")+'</small><br><small>Motif : '+esc(r.reason)+' · souhait : <b>'+esc(r.sol)+'</b>'+(r.amt?' · '+fmt(r.amt):'')+'</small>'+(r.detail?'<br><small>« '+esc(r.detail)+' »</small>':'')+'</span><span class="pl">'+esc(r.st)+'</span></div><div class="yzhist">'+r.hist.map(h=>'<span><b>'+esc(h.s)+'</b> '+new Date(h.ts).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+(h.m?' — '+esc(h.m):'')+'</span>').join("")+'</div><div class="yzbtns">'
  +(r.st=="Demandée"?'<button class="btn" data-zv="racc" data-v="'+r.id+'">Accepter le retour</button><button class="btn o" data-zv="rref" data-v="'+r.id+'">Refuser</button>':'')
  +(["Acceptée","Article renvoyé","Litige"].includes(r.st)?'<button class="btn" data-zv="rdone" data-v="'+r.id+'">'+(r.sol=="Échange"?"Article échangé":"Remboursement effectué")+'</button>':'')
  +'<button class="btn o" data-zv="chat" data-v="'+esc(r.by)+'">'+ico("msg",14)+' Écrire au client</button></div>')).join(""):box('<p class="x22e">Aucune demande de retour. Bravo !</p>'))+'</div>'});
/* ---------- Campagnes ---------- */
const Y=new Date().getFullYear(),d0=(m,d,y)=>new Date(y==null?Y:y,m-1,d).getTime();
const wk=()=>{const n=new Date(),f=new Date(n);f.setHours(0,0,0,0);const dd=(5-f.getDay()+7)%7;f.setDate(f.getDate()+(n.getDay()==6||n.getDay()==0?-((n.getDay()+2)%7):dd));const t=new Date(f);t.setDate(f.getDate()+3);return[f.getTime(),t.getTime()]};
const CAMPS=()=>{const w=wk();return[
 {id:"wk",n:"Ventes flash du week-end",d:"Chaque vendredi, samedi et dimanche : vos produits dans la sélection flash.",min:10,from:w[0],to:w[1],c:"#dc2626"},
 {id:"indep",n:"Fête de l’indépendance",d:"Du 5 au 11 décembre : les meilleures offres du pays.",min:10,from:d0(12,5),to:d0(12,12),c:"#15803d"},
 {id:"fin",n:"Fêtes de fin d’année",d:"Cadeaux et repas de fête, jusqu’au 2 janvier.",min:15,from:d0(12,15),to:d0(1,3,Y+1),c:"#ca8a04"},
 {id:"valent",n:"Saint-Valentin",d:"Bijoux, parfums, mode et cadeaux.",min:10,from:d0(2,7,Y+(new Date().getMonth()>1?1:0)),to:d0(2,15,Y+(new Date().getMonth()>1?1:0)),c:"#db2777"},
 {id:"femme",n:"Journée de la femme",d:"Autour du 8 mars : beauté, mode, pagnes.",min:10,from:d0(3,1,Y+(new Date().getMonth()>2?1:0)),to:d0(3,9,Y+(new Date().getMonth()>2?1:0)),c:"#7c3aed"},
 {id:"rentree",n:"Rentrée scolaire",d:"Fournitures, sacs, téléphones et ordinateurs.",min:10,from:d0(9,1,Y+(new Date().getMonth()>9?1:0)),to:d0(10,6,Y+(new Date().getMonth()>9?1:0)),c:"#1d4ed8"},
 {id:"bf",n:"Black Friday",d:"La plus grosse semaine de réductions.",min:20,from:d0(11,24,Y+(new Date().getMonth()>10?1:0)),to:d0(12,2,Y+(new Date().getMonth()>10?1:0)),c:"#111827"}].sort((a,b)=>a.from-b.from)};
const cst=c=>Date.now()<c.from?"À venir":Date.now()>=c.to?"Terminée":"En cours";
const disc=(o,p)=>Math.round(o*(1-p/100)/100)*100;
const applyC=()=>{const live={};Object.entries(D.camp).forEach(([s,l])=>(l||[]).forEach(j=>{const c=CAMPS().find(x=>x.id==j.cid);if(c&&cst(c)=="En cours")j.pids.forEach(id=>{if(!live[id]||live[id].pct<j.pct)live[id]={pct:j.pct,c}})}));let ch=0;
 Object.keys(D.campo).forEach(id=>{if(!live[id]){const p=prod(id);if(p){p.p=D.campo[id];delete p.old;delete p.camp;const a=D.ads.find(x=>x.id==p.id);if(a&&a!==p){a.p=p.p;delete a.old;delete a.camp}}delete D.campo[id];ch=1}});
 Object.entries(live).forEach(([id,x])=>{const p=prod(id);if(!p)return;if(D.campo[id]==null){D.campo[id]=p.p;ch=1}const np=disc(D.campo[id],x.pct);if(p.p!=np||p.camp!=x.c.n){p.p=np;p.old=D.campo[id];p.camp=x.c.n;const a=D.ads.find(y=>y.id==p.id);if(a&&a!==p){a.p=np;a.old=p.old;a.camp=p.camp}ch=1}});if(ch)sv();return live};
setTimeout(applyC,0);setInterval(applyC,60000);
const CD=document.createElement("dialog");CD.className="x22d";document.body.append(CD);CD.addEventListener("click",e=>{if(e.target==CD)CD.close()});
const join=c=>{const j=(D.camp[sh()]||[]).find(x=>x.cid==c.id)||{pct:c.min,pids:[]},l=myP().filter(p=>!p.ds);
 CD.innerHTML='<h3>'+esc(c.n)+'</h3><p class="x22e">'+new Date(c.from).toLocaleDateString("fr-FR")+' → '+new Date(c.to-1).toLocaleDateString("fr-FR")+' · remise minimum '+c.min+' %</p><label>Remise accordée<select class="fi" id="zcp">'+[5,10,15,20,25,30,40,50].filter(n=>n>=c.min).map(n=>'<option value="'+n+'"'+(n==j.pct?" selected":"")+'>-'+n+' %</option>').join("")+'</select></label><b>Produits inscrits</b><div class="yzrl">'+(l.length?l.map(p=>'<label class="x22tg"><input type="checkbox" class="yzcpk" value="'+p.id+'"'+(j.pids.some(x=>x==p.id)?" checked":"")+'><span><b>'+esc(p.n)+'</b><small>'+fmt(D.campo[p.id]!=null?D.campo[p.id]:p.p)+'</small></span></label>').join(""):'<p class="x22e">Publiez d’abord des produits.</p>')+'</div><small class="x22e">Pendant la campagne, le prix baisse automatiquement, avec le badge de la campagne et le prix barré. Il revient tout seul à la fin.</small><div class="x22row"><button class="btn o" data-zv="cx">Annuler</button>'+(j.pids.length?'<button class="btn o" data-zv="cleave" data-v="'+c.id+'">Se désinscrire</button>':'')+'<button class="btn" data-zv="cok" data-v="'+c.id+'">Valider</button></div>';CD.showModal()};
V.campagnes=()=>need(()=>{const my=D.camp[sh()]||[],cs=CAMPS().filter(c=>cst(c)!="Terminée");
 return '<div class="yqw"><h1 class="x22h">Campagnes '+BR+'</h1><p class="x22s">Inscrivez vos produits aux opérations commerciales du site : ils apparaissent dans « Bons plans » avec un badge et le prix barré.</p><div class="yqgrid yzcg">'+cs.map(c=>{const j=my.find(x=>x.cid==c.id),st=cst(c);return '<div class="yqc"><div class="yzch" style="--c:'+c.c+'"><b>'+esc(c.n)+'</b><small>'+new Date(c.from).toLocaleDateString("fr-FR",{day:"numeric",month:"short"})+' → '+new Date(c.to-1).toLocaleDateString("fr-FR",{day:"numeric",month:"short"})+'</small></div><div class="yqbody"><small style="white-space:normal">'+esc(c.d)+'</small><small>Remise minimum : '+c.min+' %</small>'+(j&&j.pids.length?'<b style="color:#15803d">Inscrit · '+j.pids.length+' produit(s) à -'+j.pct+' %</b>':'')+'</div><div class="yqa">'+pill(st,st=="En cours"?"#15803d":"#1d4ed8")+'<button class="btn'+(j&&j.pids.length?" o":"")+'" data-zv="cj" data-v="'+c.id+'">'+(j&&j.pids.length?"Modifier":"Participer")+'</button></div></div>'}).join("")+'</div></div>'});
let BP="";
V.bonsplans=()=>{const live=applyC(),cs=CAMPS().filter(c=>cst(c)=="En cours"),ids=Object.keys(live);const l=ids.map(prod).filter(Boolean).filter(p=>!BP||p.camp==BP);
 const left=c=>{const s=Math.max(0,c.to-Date.now()),d=Math.floor(s/864e5),h=Math.floor(s%864e5/36e5);return(d?d+" j ":"")+h+" h"};
 return '<h1 class="x22h">Bons plans</h1><p class="x22s">Les réductions des campagnes en cours, choisies par les boutiques.</p>'+(cs.length?'<div class="yqchips"><button data-zv="bp" data-v="" class="'+(!BP?"on":"")+'">Tout</button>'+cs.map(c=>'<button data-zv="bp" data-v="'+esc(c.n)+'" class="'+(BP==c.n?"on":"")+'">'+esc(c.n)+' · fin dans '+left(c)+'</button>').join("")+'</div>':'')
 +(l.length?'<div class="yqgrid">'+l.map(p=>'<div class="yqc"><div class="yqi"><img src="'+pimg(p)+'" alt="" data-p="'+p.id+'"><span class="yqb2" style="left:8px;right:auto">-'+Math.round((1-p.p/p.old)*100)+' %</span></div><div class="yqbody"><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>'+esc(p.v)+' · '+esc(p.camp||"")+'</small><span class="yqpr">'+fmt(p.p)+' <s style="color:var(--mut);font-weight:400;font-size:.82rem">'+fmt(p.old)+'</s></span></div><div class="yqa"><button class="btn" data-zv="cart" data-v="'+p.id+'">'+ico("cart",14)+' Ajouter</button></div></div>').join("")+'</div>':box('<p class="x22e">Aucun bon plan en ce moment. Revenez pendant les ventes flash du week-end !</p>'))};
/* badge de campagne sur la fiche produit */
const pdeco=()=>{if(S.view!="produit")return;const p=prod(S.rid),pp=app.querySelector(".pp");if(!p||!p.camp||!p.old||!pp||app.querySelector(".yzcb"))return;pp.insertAdjacentHTML("afterbegin",'<div class="yzcb">'+ico("flame",16)+' <b>'+esc(p.camp)+'</b> · -'+Math.round((1-p.p/p.old)*100)+' % · au lieu de <s>'+fmt(p.old)+'</s></div>')};
/* ---------- Navigation ---------- */
const NEW=[["sante","Santé du compte","shield"],["stock","Stock","package"],["retourssv","Retours","back"],["avisv","Avis clients","star"],["campagnes","Campagnes","flame"],["dropship","Dropshipping","truck"],["affprog","Affiliation","users"]];
if(typeof VD!="undefined")NEW.forEach(([k])=>{if(!VD.includes(k))VD.push(k)});
if(typeof SV!="undefined")NEW.slice(0,5).forEach(([k,l])=>{if(!SV.some(x=>x[0]==k)){SV.push([k,l]);SW.push(k);SELL.push(k)}});
const side=()=>{const sd=document.getElementById("side");if(!sd)return;const r=sd.querySelector('.si[data-go="recues"]');
 if(r&&!sd.querySelector(".yzsl")){r.insertAdjacentHTML("afterend",'<div class="sl yzsl">PERFORMANCE ET CROISSANCE</div>'+NEW.map(([k,l,i])=>'<button class="si" data-go="'+k+'"><i>'+ico(i,20)+'</i>'+l+'</button>').join(""))}
 if(r)sd.querySelectorAll(".yzsl~.si").forEach(x=>x.classList.toggle("on",x.dataset.go==S.view));
 if(!r){const c=sd.querySelector('.si[data-go="boutiques"]');if(c&&!sd.querySelector('[data-go=bonsplans]'))c.insertAdjacentHTML("afterend",'<button class="si" data-go="bonsplans"><i>'+ico("flame",20)+'</i>Bons plans</button>');const b=sd.querySelector('[data-go=bonsplans]');if(b)b.classList.toggle("on",S.view=="bonsplans")}};
const dash=()=>{if(S.view!="tableau"||!D.user||!isSel()||app.querySelector(".yzsc"))return;const kp=app.querySelector(".kp")||app.querySelector(":scope>h1");if(kp)kp.insertAdjacentHTML(kp.classList.contains("kp")?"beforebegin":"afterend",card())};
const deco=()=>{try{side();dash();pdeco()}catch(e){console.error(e)}};
let q=0;const sch=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;deco()})};new MutationObserver(sch).observe(app,{childList:true});{const sd=document.getElementById("side");if(sd)new MutationObserver(sch).observe(sd,{childList:true})}sch();
const rr=()=>render_keep();
document.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.zv=="qty"){const v=t.value.replace(/\D/g,"");setStock(t.dataset.v,v===""?null:+v);rr()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-zv]");if(!b)return;const k=b.dataset.zv,v=b.dataset.v;
 if(k=="chat"){go("chat",v)}
 else if(k=="sf"){SF=v;rr()}else if(k=="af"){AF=+v;rr()}else if(k=="bp"){BP=v;rr()}
 else if(k=="inc"||k=="dec"){const p=prod(v);if(!p)return;const n=Math.max(0,(+p.stock||0)+(k=="inc"?1:-1));setStock(v,n);rr()}
 else if(k=="rep"){const t=val("zrep"+v).trim();if(!t)return toast("Écrivez votre réponse");D.rev[+v].rep=t;sv();toast("Réponse publiée");rr()}
 else if(k=="racc"||k=="rref"||k=="rdone"){const r=D.ret.find(x=>x.id==v),H=(window.MBF.ret||{}).hist;if(!r||!H)return;
  if(k=="racc")H(r,"Acceptée","Renvoyez l’article à la boutique");else if(k=="rref"){const m=prompt("Motif du refus (visible par le client) :","");if(m===null)return;H(r,"Refusée",m)}else H(r,r.sol=="Échange"?"Échangée":"Remboursée");
  (D.msgs[r.by]=D.msgs[r.by]||[]).push({me:1,t:"[Retour] Commande "+r.no+" : "+r.st+"."});MBF.note("Retour "+r.no+" : "+r.st);sv();rr()}
 else if(k=="cj"){const c=CAMPS().find(x=>x.id==v);if(c)join(c)}
 else if(k=="cx")CD.close();
 else if(k=="cok"||k=="cleave"){const l=D.camp[sh()]=(D.camp[sh()]||[]).filter(x=>x.cid!=v);if(k=="cok"){const pids=[...CD.querySelectorAll(".yzcpk:checked")].map(c=>+c.value||c.value);if(pids.length){l.push({cid:v,pct:+val("zcp"),pids});toast("Inscription enregistrée")}}else toast("Désinscription enregistrée");sv();applyC();CD.close();rr()}
 else if(k=="cart"){S.cart[v]=(S.cart[v]||0)+1;sv();if(typeof badges=="function")badges();toast("Ajouté au panier")}});
window.MBF.camps={CAMPS,cst,applyC};
}
