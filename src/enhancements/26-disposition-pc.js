// Disposition PC façon Jumia / AliExpress (décembre 2026) — uniquement au-dessus de 860 px, le mobile ne change pas.
// • En-tête : logo, grande recherche au centre, compte (menu déroulant), panier avec compteur.
// • Barre de navigation : « Toutes les catégories » (menu déroulant avec sous-rayons) + liens rapides.
// • Plus de menu fixe à gauche ni de panier ouvert à droite (sauf l'espace vendeur, qui garde son menu).
// • Accueil : colonne des catégories à gauche de la bannière, cartes de services à droite.
{
const pc=()=>matchMedia("(min-width:861px)").matches;
const GR=[["Téléphones",["telephones","accessoires-tel"]],["Électronique",["ordinateurs","tv-audio","gadgets","jeux-video","solaire-energie"]],["Mode",["mode-femme","mode-homme","mode-enfant","chaussures","sacs-bijoux","tissus-pagnes"]],["Beauté et santé",["beaute-soins","coiffure","sante-bien-etre"]],["Maison et cuisine",["meubles","electromenager","cuisine","deco-linge","bricolage-outils"]],["Alimentation et agro",["agro-cereales","fruits-legumes","boissons-epicerie","elevage","agri-materiel"]],["Véhicules",["motos","voitures"]],["Immobilier",["immobilier"]],["Services et emploi",["services","emploi-formation"]],["Bébés et enfants",["bebes-puericulture"]],["Sport et loisirs",["sport-loisirs","livres-papeterie"]],["Art et fêtes",["art-artisanat","evenements-fetes"]]];
const rnm=id=>{const r=R.find(x=>x.id==id);return r?r.n:id};
const ri=id=>'<img src="'+A("assets/rayons/rayon-"+id+"-s.webp")+'" alt="" loading="lazy">';
const catList=()=>'<ul class="jz-cl">'+GR.map(([g,ids])=>'<li><button type="button" data-r="'+ids[0]+'">'+ri(ids[0])+'<span>'+g+'</span>'+(ids.length>1?I("chevr",14):'')+'</button>'
 +(ids.length>1?'<div class="jz-fly"><b>'+g+'</b><div>'+ids.map(id=>'<button type="button" data-r="'+id+'">'+ri(id)+'<span>'+esc(rnm(id))+'</span></button>').join("")+'</div></div>':'')+'</li>').join("")
 +'<li><button type="button" data-go="rayons">'+I("grid",18)+'<span>Toutes les catégories</span></button></li></ul>';
const cartN=()=>{try{return Object.keys(S.cart||{}).filter(id=>prod(id)).reduce((n,id)=>n+(+S.cart[id]||0),0)}catch(x){return 0}};
const NAV=[["bonsplans","flame","Ventes flash"],["lives","play","En direct"],["bonsplans","star","Bons plans"],["boutiques","store","Boutiques"],["affiliation","users","Gagner de l’argent"]];
const accMenu=()=>{const u=D.user,sel=u&&u.role&&u.role!="Acheteur";
 return (u?'<div class="jz-hi">Bonjour, <b>'+esc(u.nom||"")+'</b></div>':'<div class="jz-in"><button type="button" class="btn" data-go="connexion">Se connecter</button><button type="button" class="btn o" data-go="inscription">Créer un compte</button></div>')
 +[["compte","user","Mon compte"],["commandes","package","Mes commandes"],["messages","msg","Messagerie"],["favs","heart","Mes favoris"],["prix","trend","Suivi des prix"]].concat(sel?[["tableau","store","Espace vendeur"]]:[["vendre","plus","Ouvrir ma boutique"]]).map(([k,i,t])=>'<button type="button" data-go="'+k+'">'+I(i,17)+t+'</button>').join("")
 +'<button type="button" data-z="th">'+I("moon",17)+'Mode sombre</button>'};
const build=()=>{const top=document.querySelector("header.top");if(!top||top.querySelector(".jz-sh"))return;
 const lg=top.querySelector(".logo");const ld=lg&&lg.parentElement;if(ld){ld.classList.add("jz-brand");ld.insertAdjacentHTML("afterend",'<div class="jz-sh"></div>')}
 const av=top.querySelector(".av");if(av){const w=document.createElement("div");w.className="jz-acc";av.replaceWith(w);w.append(av);w.insertAdjacentHTML("beforeend",'<div class="jz-dd" id="jzacc"></div>');w.insertAdjacentHTML("afterend",'<button type="button" class="jz-cart" data-go="panier" aria-label="Panier">'+I("cart",24)+'<b id="jzcc">0</b><span>Panier</span></button>')}
 top.insertAdjacentHTML("afterend",'<nav class="jz-nav" aria-label="Rayons"><div class="jz-in2"><div class="jz-all"><button type="button" class="jz-allb">'+I("list",18)+' Toutes les catégories '+I("chevr",14)+'</button><div class="jz-alld">'+catList()+'</div></div>'
  +NAV.map(([k,i,t],n)=>'<button type="button" '+(n==0?'data-hp="flash"':'data-go="'+k+'"')+'>'+I(i,16)+t+'</button>').join("")+'<span class="jz-sp"></span><button type="button" class="jz-sell" data-go="vendre">'+I("store",16)+' Vendre sur '+esc(BR)+'</button></div></nav>');
 const sp=document.querySelector('.jz-sell'),pn=top.querySelector('.pn'),hv=top.querySelector('.hv');if(sp&&hv){const c=document.createElement('div');c.className='jz-city';if(pn)c.append(pn);c.append(hv);sp.before(c)}};
const hero=()=>{if(S.view!="home"||!pc())return;app.classList.add("jzh");const hb=app.querySelector(":scope>.hb");if(!hb)return;
 if(!app.querySelector(":scope>.jz-cats"))hb.insertAdjacentHTML("beforebegin",'<aside class="jz-cats">'+catList()+'</aside>');
 if(!app.querySelector(":scope>.jz-rc"))hb.insertAdjacentHTML("beforebegin",'<aside class="jz-rc">'
  +'<button type="button" data-go="vendre"><span style="--c:#ea5800">'+I("store",22)+'</span><b>Vendez sur '+esc(BR)+'</b><small>Ouvrez votre boutique gratuitement</small></button>'
  +'<button type="button" data-xl="setup"><span style="--c:#e11d48">'+I("camera",22)+'</span><b>Vendez en direct</b><small>Lancez votre live en 1 minute</small></button>'
  +'<button type="button" data-go="affiliation"><span style="--c:#15803d">'+I("users",22)+'</span><b>Gagnez de l’argent</b><small>Partagez des produits, touchez une commission</small></button>'
  +'<div class="jz-rcl"><span>'+I("truck",18)+' Livraison près de chez vous</span><span>'+I("card",18)+' Paiement à la livraison</span><span>'+I("shield",18)+' Vendeurs vérifiés</span></div></aside>')};
const place=()=>{build();const sf=document.getElementById("sf"),sh=document.querySelector(".jz-sh"),acc=document.getElementById("jzacc"),cc=document.getElementById("jzcc");
 document.documentElement.classList.toggle("jzpc",pc());
 if(acc)acc.innerHTML=accMenu();if(cc){const n=cartN();cc.textContent=n;cc.hidden=!n}
 if(pc()&&sf&&sh&&sf.parentElement!==sh)sh.append(sf);
 if(!pc())app.classList.remove("jzh");else if(S.view!="home")app.classList.remove("jzh");hero()};
const rj=render;render=function(){rj();place()};
const bj=badges;badges=function(){bj();const cc=document.getElementById("jzcc");if(cc){const n=cartN();cc.textContent=n;cc.hidden=!n}};
let wpc=pc(),tj;window.addEventListener("resize",()=>{clearTimeout(tj);tj=setTimeout(()=>{if(pc()!=wpc){wpc=pc();render()}},150)});
let qj=0;new MutationObserver(()=>{if(qj)return;qj=requestAnimationFrame(()=>{qj=0;hero()})}).observe(app,{childList:true});
document.addEventListener("click",e=>{const b=e.target.closest(".jz-alld button,.jz-dd button,.jz-cats button");if(b){const d=document.activeElement;if(d&&d.blur)d.blur();document.documentElement.classList.add("jzcl");setTimeout(()=>document.documentElement.classList.remove("jzcl"),400)}});
place();
}
