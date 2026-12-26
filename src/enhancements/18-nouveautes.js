// Fonctionnalités pratiques (décembre 2026) — tout est enregistré sur l'appareil, comme le reste du site.
// (Retirés le 26/12/2026 car jugés inutiles : écoute vocale, prix en euros/dollars, note privée, liste de courses,
//  rappels, paiement en plusieurs fois, budget du panier, salutation et compte à rebours des fêtes.)
// Fiche produit : conseils pour acheter en toute sécurité · bandeau « boutique en congé »
// Compte : mes dépenses et points fidélité
// Vendeur : 16 mode vacances · 17 horaires d'ouverture · 18 message épinglé de boutique
// Confort : 19 économie de données · 20 texte agrandi · 21 contraste renforcé · 22 bouton retour en haut (+ raccourcis clavier sur PC)
{
const X=()=>(D.x22=D.x22||{notes:{},list:[],rem:[],budget:0,shops:{}}),sv=()=>MBF.sv();
const me=()=>D.user?(D.user.boutique||D.user.nom):"",seller=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur");
const ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const sec=(cls,title,body)=>'<section class="x22 '+cls+'"><h3>'+title+'</h3>'+body+'</section>';
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const odate=s=>{s=String(s||"");let m=s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return new Date(+m[3],m[2]-1,+m[1]);m=s.match(/(\d{1,2})\s+([a-zéû]+)\s+(\d{4})/i);if(m){const k=MOIS.indexOf(m[2].toLowerCase());if(k>=0)return new Date(+m[3],k,+m[1])}return null};
const myOrders=()=>D.user?(D.orders||[]).filter(o=>!o.b||o.b==D.user.nom):[];
const shopCfg=n=>X().shops[n]||{};
const DAYS=["Dim","Lun","Mar","Mer","Jeu","Ven","Sam"];
const openNow=h=>{if(!h||!h.o||!h.c)return null;const d=new Date();if((h.days||[1,2,3,4,5,6]).indexOf(d.getDay())<0)return false;const t=d.getHours()*60+d.getMinutes(),[a,b]=h.o.split(":").map(Number),[c,e]=h.c.split(":").map(Number);return t>=a*60+b&&t<c*60+e};
const vacOn=c=>c.vac&&(!c.vacUntil||new Date(c.vacUntil+"T23:59")>=new Date());

/* ---------- 19-21 : préférences d'affichage (Paramètres › Préférences) ---------- */
const applyPrefs=()=>{const p=D.pref||{},h=document.documentElement;h.classList.toggle("x22eco",!!p.eco);h.classList.toggle("x22big",!!p.big);h.classList.toggle("x22hc",!!p.hc)};
applyPrefs();
const rg=V.reglages;V.reglages=()=>{const h=String(rg()),p=D.pref||{};if(h.indexOf('data-v="dark"')<0)return h;
 const s=(on,k)=>'<span class="xsw2'+(on?" xon":"")+'" data-xm="sw" data-v="'+k+'" role="switch" aria-checked="'+(!!on)+'" tabindex="0"><i></i></span>';
 const r=(ic,t,sub,k)=>'<div class="xhr"><span class="xhi">'+ico(ic,20)+'</span><span class="xht"><b>'+t+'</b><small>'+sub+'</small></span>'+s(p[k],k)+'</div>';
 const add=r("globe","Économie de données","Moins d’images, idéal en 3G ou avec peu de forfait","eco")+r("eye","Texte agrandi","Lecture plus confortable","big")+r("sliders","Contraste renforcé","Textes et bordures plus marqués","hc");
 return h.replace(/(data-v="dark"[^>]*><i><\/i><\/span><\/div>)/,"$1"+add)};
document.addEventListener("click",e=>{if(e.target.closest('[data-xm="sw"]'))setTimeout(applyPrefs,0)});
// économie de données : les images ne se chargent qu'en arrivant à l'écran, carrousel d'accueil arrêté
const lazy=()=>{if(!(D.pref||{}).eco)return;app.querySelectorAll("img:not([loading])").forEach(i=>i.loading="lazy")};

/* ---------- 22 : bouton retour en haut + raccourcis clavier ---------- */
const TOP=document.createElement("button");TOP.className="x22top";TOP.type="button";TOP.setAttribute("aria-label","Revenir en haut");TOP.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
TOP.onclick=()=>scrollTo({top:0,behavior:"smooth"});document.body.append(TOP);
addEventListener("scroll",()=>TOP.classList.toggle("on",scrollY>700),{passive:true});
const KD=document.createElement("dialog");KD.className="x22d";KD.innerHTML='<h3>Raccourcis clavier</h3><ul><li><kbd>/</kbd> Rechercher</li><li><kbd>H</kbd> Accueil</li><li><kbd>P</kbd> Panier</li><li><kbd>M</kbd> Messagerie</li><li><kbd>C</kbd> Catégories</li><li><kbd>?</kbd> Cette aide</li></ul><button class="btn" type="button">Fermer</button>';
KD.querySelector("button").onclick=()=>KD.close();KD.addEventListener("click",e=>{if(e.target==KD)KD.close()});document.body.append(KD);
const goV=v=>{const b=document.createElement("button");b.dataset.go=v;b.hidden=true;document.body.append(b);b.click();b.remove()};
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||mob())return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;if(document.querySelector("dialog[open]"))return;
 const k=e.key;if(k=="/"){const i=document.querySelector("#app form.search input:not([type=file]),#sf input,header input[type=search],header input");if(i){e.preventDefault();i.focus()}}
 else if(k=="?"){e.preventDefault();KD.showModal()}else if(k=="h"||k=="H")goV("home");else if(k=="p"||k=="P")goV("panier");else if(k=="m"||k=="M")goV("messages");else if(k=="c"||k=="C")goV("rayons")});


/* ---------- Mes dépenses et points fidélité ---------- */
const lvl=pts=>pts>=500?["Or","#d4a017",null]:pts>=150?["Argent","#94a3b8",500]:["Bronze","#c2703d",150];
V.depenses=()=>need(()=>{const os=myOrders(),tot=os.reduce((a,o)=>a+(o.t||0),0),pts=Math.floor(tot/1000),[lv,col,nx]=lvl(pts);
 const now=new Date(),mm=[];for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);mm.push({k:d.getFullYear()+"-"+d.getMonth(),l:MOIS[d.getMonth()].slice(0,4)+".",v:0})}
 os.forEach(o=>{const d=odate(o.d);if(!d)return;const m=mm.find(x=>x.k==d.getFullYear()+"-"+d.getMonth());if(m)m.v+=o.t||0});const mx=Math.max(1,...mm.map(m=>m.v));
 const byShop={};os.forEach(o=>{if(o.v)byShop[o.v]=(byShop[o.v]||0)+(o.t||0)});const top=Object.entries(byShop).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return '<h1 class="x22h">Mes dépenses et fidélité</h1><p class="x22s">Le total de vos commandes et vos points fidélité.</p>'
 +'<div class="x22c x22fid" style="--lv:'+col+'"><div><small>Niveau</small><b>'+lv+'</b></div><div><small>Points</small><b>'+pts+'</b></div><div><small>Total dépensé</small><b>'+fmt(tot)+'</b></div>'
 +'<div class="x22bar"><i style="width:'+(nx?Math.min(100,pts/nx*100):100)+'%"></i></div><small class="x22full">'+(nx?"Encore "+(nx-pts)+" points pour le niveau "+(nx==150?"Argent":"Or"):"Niveau maximum atteint, bravo !")+' · 1 point par tranche de 1 000 F commandée.</small></div>'
 +'<div class="x22c"><b>6 derniers mois</b><div class="x22ch">'+mm.map(m=>'<div><span style="height:'+Math.round(m.v/mx*100)+'%" title="'+fmt(m.v)+'"></span><small>'+m.l+'</small></div>').join("")+'</div>'
 +(top.length?'<b style="display:block;margin-top:14px">Vos boutiques préférées</b>'+top.map(([n,v])=>'<div class="x22row"><span>'+esc(n)+'</span><b>'+fmt(v)+'</b></div>').join(""):'<p class="x22e">Aucune commande pour le moment.</p>')+'</div>'});
const cp=V.compte;V.compte=()=>{const h=String(cp()),i=h.indexOf('<div class="xmsv">');if(i<0)return h;const j=h.indexOf("</div></div>",i);if(j<0)return h;
 const b=(go,ic,l)=>'<button type="button" data-go="'+go+'"><span class="xmi2">'+ico(ic,24)+'</span><small>'+l+'</small></button>';
 return h.slice(0,j)+b("depenses","wallet","Dépenses et points")+h.slice(j)};

/* ---------- 1-7 et 16 : fiche produit ---------- */
const SAFE={"Ouagadougou":"devant une agence bancaire de Kwame N’Krumah, au Rond-point des Nations Unies ou dans une station-service fréquentée","Bobo-Dioulasso":"près du Grand Marché, devant la gare ou dans une station-service fréquentée"};
const prodBox=p=>{const c=shopCfg(p.v);
 return (vacOn(c)?'<div class="x22vac">'+ico("clock",18)+'<span><b>'+esc(p.v)+' est en congé</b>'+(c.vacUntil?" jusqu’au "+new Date(c.vacUntil).toLocaleDateString("fr-FR"):"")+(c.vacMsg?" · "+esc(c.vacMsg):" · les réponses peuvent prendre plus de temps.")+'</span></div>':"")
 +'<section class="x22 x22p"><details class="x22det"><summary>'+ico("shield",16)+' Acheter en toute sécurité</summary><ul class="x22tips"><li>Rencontrez le vendeur en journée, dans un lieu public'+(SAFE[p.c]?" : "+SAFE[p.c]:"")+'.</li><li>Vérifiez le produit (allumage, état, accessoires) avant de payer.</li><li>Ne payez jamais d’avance par Orange Money ou Moov Money à un inconnu.</li><li>Venez accompagné pour les achats importants.</li></ul></details></section>'};

/* ---------- 16-18 : vendeur ---------- */
const sellerBox=()=>{const c=shopCfg(me()),h=c.h||{};const days=h.days||[1,2,3,4,5,6];
 return sec("x22sel",ico("store",18)+" Ma boutique : disponibilité",
 '<label class="x22tg"><input type="checkbox" id="x22vac" '+(c.vac?"checked":"")+'><span><b>Mode vacances</b><small>Un bandeau prévient vos clients sur la boutique et les fiches produit.</small></span></label>'
 +'<div class="x22g2"><label>Jusqu’au<input class="fi" type="date" id="x22vu" value="'+esc(c.vacUntil||"")+'"></label><label>Message<input class="fi" id="x22vm" maxlength="80" placeholder="Ex. : retour le 3 janvier" value="'+esc(c.vacMsg||"")+'"></label></div>'
 +'<b class="x22lb">Horaires d’ouverture</b><div class="x22days">'+[1,2,3,4,5,6,0].map(d=>'<label><input type="checkbox" class="x22dd" value="'+d+'" '+(days.indexOf(d)>=0?"checked":"")+'><span>'+DAYS[d]+'</span></label>').join("")+'</div>'
 +'<div class="x22g2"><label>Ouverture<input class="fi" type="time" id="x22ho" value="'+esc(h.o||"08:00")+'"></label><label>Fermeture<input class="fi" type="time" id="x22hc" value="'+esc(h.c||"19:00")+'"></label></div>'
 +'<b class="x22lb">Message épinglé</b><input class="fi" id="x22pin" maxlength="120" placeholder="Ex. : -10 % sur tout le rayon jusqu’à dimanche" value="'+esc(c.pin||"")+'">'
 +'<button class="btn" data-x22="ssave">Enregistrer</button>')};
const shopBanner=n=>{const c=shopCfg(n),o=openNow(c.h);let s="";
 if(vacOn(c))s+='<div class="x22vac">'+ico("clock",18)+'<span><b>Boutique en congé</b>'+(c.vacUntil?" jusqu’au "+new Date(c.vacUntil).toLocaleDateString("fr-FR"):"")+(c.vacMsg?" · "+esc(c.vacMsg):"")+'</span></div>';
 if(c.pin)s+='<div class="x22pin">📌 '+esc(c.pin)+'</div>';
 if(o!==null)s+='<div class="x22open '+(o?"on":"")+'"><i></i>'+(o?"Ouvert maintenant":"Fermé pour le moment")+' · '+(c.h.days||[1,2,3,4,5,6]).map(d=>DAYS[d]).join(", ")+' · '+esc(c.h.o)+' – '+esc(c.h.c)+'</div>';
 return s?'<div class="x22sb">'+s+'</div>':""};

/* ---------- Injection dans les pages ---------- */
const deco=()=>{const v=S.view;lazy();
 if(v=="produit"){const p=prod(S.rid),pp=app.querySelector(":scope>.pp");if(p&&pp&&!app.querySelector(".x22p")){pp.insertAdjacentHTML("afterend",prodBox(p));}}
 if(v=="boutique"&&!app.querySelector(".x22sb")){const a=app.querySelector(":scope>.sg")||app.querySelector(":scope>.sb");if(a){const h=shopBanner(S.rid);if(h)a.insertAdjacentHTML("afterend",h)}}
 if(v=="tableau"&&seller()&&!app.querySelector(".x22sel")){const a=app.querySelector(":scope>.xdb")||app.querySelector(":scope>.kp");if(a)a.insertAdjacentHTML("afterend",sellerBox())}};
let dq=0;const dsch=()=>{if(dq)return;dq=requestAnimationFrame(()=>{dq=0;try{deco()}catch(e){console.error(e)}})};
const r18=render;render=function(){r18();dsch()};new MutationObserver(dsch).observe(app,{childList:true});dsch();

/* ---------- Actions ---------- */
const share=(title,text)=>{if(navigator.share)navigator.share({title,text}).catch(()=>{});else open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener")};
document.addEventListener("click",e=>{const b=e.target.closest("[data-x22]");if(!b)return;const k=b.dataset.x22,x=X();
 if(k=="ssave"){const n=me();if(!n)return;const c=x.shops[n]=x.shops[n]||{};c.vac=$q("x22vac").checked;c.vacUntil=val("x22vu");c.vacMsg=val("x22vm").trim();c.pin=val("x22pin").trim();
  c.h={o:val("x22ho"),c:val("x22hc"),days:[...app.querySelectorAll(".x22dd:checked")].map(i=>+i.value)};sv();toast("Disponibilité enregistrée")}});
}
