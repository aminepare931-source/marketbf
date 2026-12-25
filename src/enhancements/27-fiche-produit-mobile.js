// Fiche produit façon Jumia (PC et mobile) + accueil et en-tête mobile façon Jumia (décembre 2026).
// PC : 3 colonnes (photos · infos et prix · encadré Livraison et retours + vendeur), onglets de sections, « Vous aimerez aussi ».
// Mobile : photos bord à bord avec compteur, cœur et partage, barre du haut (retour, recherche, panier),
//          barre d'achat en bas (boutique, discuter, ajouter au panier) ; accueil : bannière d'abord, puis raccourcis et rayons.
{
const mob=()=>matchMedia("(max-width:860px)").matches;
const cN=()=>{try{return Object.keys(S.cart||{}).filter(id=>prod(id)).reduce((n,id)=>n+(+S.cart[id]||0),0)}catch(x){return 0}};
const dF=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"})};
const VL=()=>(window.BF_VILLES||[D.ville||"Ouagadougou"]);
const deliv=p=>{const f=MBF.fee?MBF.fee(p.v):0,loc=(D.ville||"")==p.c;
 return '<div class="fp-box"><h3>Livraison et retours</h3>'
 +'<label class="fp-city">'+I("pin",16)+'<span>Livrer à</span><select id="fpv" aria-label="Ville de livraison">'+VL().map(v=>'<option'+(v==D.ville?' selected':'')+'>'+esc(v)+'</option>').join("")+'</select></label>'
 +'<div class="fp-opt">'+I("truck",20)+'<div><b>Livraison à domicile</b><small>'+(f>0?'Frais : <b>'+fmt(f)+'</b>':loc?'Frais à convenir avec le vendeur (même ville)':'Frais à convenir avec le vendeur')+'</small><small>Prête entre le <b>'+dF(loc?1:2)+'</b> et le <b>'+dF(loc?2:5)+'</b></small></div></div>'
 +'<div class="fp-opt">'+I("store",20)+'<div><b>Retrait chez le vendeur</b><small>Gratuit · '+esc(p.c)+'</small></div></div>'
 +'<div class="fp-opt">'+I("card",20)+'<div><b>Paiement</b><small>À la livraison ou Mobile Money, à convenir avec le vendeur</small></div></div>'
 +'<div class="fp-opt">'+I("shield",20)+'<div><b>Retours</b><small>Signalez un problème sous 7 jours après réception</small></div></div></div>'};
const more=p=>{const l=P.filter(x=>x.id!=p.id&&x.r==p.r).concat(P.filter(x=>x.id!=p.id&&x.r!=p.r&&x.v==p.v)).concat(P.filter(x=>x.id!=p.id&&x.r!=p.r&&x.v!=p.v)).slice(0,12);
 return l.length?'<section class="fp-more" id="fp-more"><h2>Vous aimerez aussi</h2><div class="fp-mr">'+l.map(card).join("")+'</div></section>':""};
const fiche=()=>{if(S.view!="produit")return;const pp=app.querySelector(".pp");if(!pp||pp.dataset.fp)return;const p=prod(S.rid);if(!p)return;pp.dataset.fp=1;pp.classList.add("fp");
 const [g,inf]=pp.children;if(!g||!inf)return;
 // photos : compteur, cœur, partage, balayage
 const gal=g.querySelector(".gal"),n=g.querySelectorAll(".th img").length||1;
 if(gal){gal.insertAdjacentHTML("beforeend",'<span class="fp-cnt"><b id="fpc">1</b>/'+n+'</span><button type="button" class="fp-fv fav '+(S.fav.includes(p.id)?"on":"")+'" data-f="'+p.id+'" aria-label="Favoris">'+I("heart",20,S.fav.includes(p.id)?"fill":"")+'</button><button type="button" class="fp-sh" data-xp="'+(navigator.share?"sh":"wa")+'" aria-label="Partager">'+I("share",19)+'</button>');
  let x0=null;gal.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
  gal.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){const a=gal.querySelector('[data-w="gal"][data-v="'+(dx<0?1:-1)+'"]');if(a)a.click()}},{passive:true})}
 // prix mis en avant sous le titre et les avis
 const h=inf.querySelector("h1"),rt=[...inf.children].find(e=>e.tagName=="DIV"&&/avis/.test(e.textContent)&&!e.className);
 const disc=p.old&&p.old>p.p?Math.round((1-p.p/p.old)*100):0;
 const pr='<div class="fp-pr"><b>'+fmt(p.p)+'</b>'+(disc?'<s>'+fmt(p.old)+'</s><em>-'+disc+'%</em>':'')+'<small>'+(p.g||p.wh?'Prix dégressif selon la quantité ↓':'Prix fixé par le vendeur · négociable en discutant')+'</small></div>';
 (rt||h).insertAdjacentHTML("afterend",pr);if(rt&&h)h.after(rt);
 if(p.v)inf.querySelector(".fp-pr").insertAdjacentHTML("beforebegin",'<div class="fp-br">Vendu par <a data-x="shop" data-v="'+esc(p.v)+'">'+esc(p.v)+'</a> · '+esc(p.c)+'</div>');
 // colonne de droite
 const ibs=inf.querySelectorAll(":scope>.ib"),as=document.createElement("aside");as.className="fp-as";as.innerHTML=deliv(p);
 if(ibs[1]){ibs[1].classList.add("fp-sel");ibs[1].insertAdjacentHTML("afterbegin",'<h3>Informations sur le vendeur</h3>');as.append(ibs[1])}
 if(ibs[0]){ibs[0].classList.add("fp-gar");as.append(ibs[0])}
 pp.append(as);const xf=inf.querySelector(".xfee");if(xf)xf.remove();
 // barre d'achat : bouton boutique (mobile)
 const pab=inf.querySelector(".pab");if(pab&&!pab.querySelector(".fp-ic"))pab.insertAdjacentHTML("afterbegin",'<button type="button" class="btn o fp-ic" data-x="shop" data-v="'+esc(p.v)+'" aria-label="Boutique">'+I("store",20)+'</button>');
 // onglets des sections
 const hs=[...app.querySelectorAll(":scope>h2")],T=[["Description","Description"],["Détails du produit","Caractéristiques"],["Avis","Avis clients"],["Questions","Questions"]];
 const tb=T.map(([k,t])=>{const e=hs.find(x=>x.textContent.trim().startsWith(k));if(!e)return"";e.id=e.id||"fp-"+k.slice(0,4).toLowerCase();return'<button type="button" data-fpt="'+e.id+'">'+t+'</button>'}).join("");
 const after=app.querySelector(":scope>.yqpb")||app.querySelector(":scope>.x22p")||pp;
 if(tb&&!app.querySelector(":scope>.fp-tabs"))after.insertAdjacentHTML("afterend",'<nav class="fp-tabs">'+tb+'<button type="button" data-fpt="fp-more">Vous aimerez aussi</button></nav>');
 if(!app.querySelector(":scope>.fp-more"))app.insertAdjacentHTML("beforeend",more(p));
 // barre du haut mobile
 if(!app.querySelector(":scope>.fp-mt"))app.insertAdjacentHTML("afterbegin",'<div class="fp-mt"><button type="button" data-fpb aria-label="Retour">'+I("chevl",22)+'</button><b>Détails du produit</b><button type="button" data-go="search" aria-label="Rechercher">'+I("search",20)+'</button><button type="button" data-go="panier" aria-label="Panier" class="fp-mc">'+I("cart",21)+'<i>'+(cN()||"")+'</i></button></div>')};
// en-tête mobile (accueil) : compte + panier
const mhead=()=>{const top=document.querySelector("header.top");if(!top||top.querySelector(".mh-ic"))return;
 top.insertAdjacentHTML("beforeend",'<button type="button" class="ic mh-ic" data-go="compte" aria-label="Mon compte">'+I("user",21)+'</button><button type="button" class="ic mh-ic mh-cart" data-go="panier" aria-label="Panier">'+I("cart",21)+'<i id="mhcc" hidden></i></button>')};
const cnt=()=>{const n=cN();const a=document.getElementById("mhcc");if(a){a.textContent=n;a.hidden=!n}const b=app.querySelector(".fp-mc i");if(b)b.textContent=n||""};
// accueil mobile : bannière en premier, puis raccourcis, puis rayons
const mhome=()=>{if(S.view!="home"||!mob())return;const hb=app.querySelector(":scope>.hb"),st=app.querySelector(":scope>.strip");if(!hb||!st||app.dataset.mh)return;
 const h2=st.previousElementSibling;const sc=app.querySelector(":scope>.hp-sc");if(!sc)return;app.dataset.mh=1;
 const sf=app.querySelector(":scope>#sf");if(sf)sf.after(hb);else app.prepend(hb);if(h2&&h2.tagName=="H2")sc.after(h2);(h2&&h2.tagName=="H2"?h2:sc).after(st);st.classList.add("mh-strip")};
const run=()=>{try{mhead();cnt();fiche();mhome()}catch(e){console.warn(e)}};
const HS=[];const r27=render;render=function(){delete app.dataset.mh;r27();const k=S.view+"|"+(S.rid||"");if(HS[HS.length-1]!=k){if(HS[HS.length-2]==k)HS.pop();else HS.push(k);if(HS.length>30)HS.shift()}run();setTimeout(run,0)};
const b27=badges;badges=function(){b27();cnt()};
let q27=0;new MutationObserver(()=>{if(q27)return;q27=requestAnimationFrame(()=>{q27=0;run()})}).observe(app,{childList:true});
document.addEventListener("click",e=>{const t=e.target.closest("[data-fpt]");if(t){const el=document.getElementById(t.dataset.fpt);if(el){const y=el.getBoundingClientRect().top+scrollY-(mob()?64:130);scrollTo({top:y,behavior:"smooth"})}return}
 if(e.target.closest("[data-fpb]")){HS.pop();const pv=HS.pop();if(pv){const [v,r]=pv.split("|");go(v,r?(isNaN(+r)?r:+r):null)}else go("home");return}
 const gw=e.target.closest('.pp [data-w="gal"]');if(gw)setTimeout(()=>{const ts=[...document.querySelectorAll(".pp .th img")],i=ts.findIndex(x=>x.classList.contains("on")),c=document.getElementById("fpc");if(c&&i>=0)c.textContent=i+1},0)});
document.addEventListener("change",e=>{if(e.target.id=="fpv"){const h=document.getElementById("hv");if(h){h.value=e.target.value;h.dispatchEvent(new Event("change",{bubbles:true}))}else D.ville=e.target.value;const pp=app.querySelector(".pp.fp");const p=prod(S.rid);const b=pp&&pp.querySelector(".fp-as .fp-box");if(b&&p){b.outerHTML=deliv(p)}}});
run();
}
