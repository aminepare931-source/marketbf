// Sur PC, sur toutes les pages : masquer / réafficher le menu de gauche et le panier de droite
// Boutons dans l'en-tête + languettes « Menu » / « Panier » sur les bords quand un panneau est masqué.
// Le choix est mémorisé dans le navigateur (clé « mbf-lvp »). Sur mobile et tablette rien ne change.
const LVP={l:0,r:0};try{Object.assign(LVP,JSON.parse(localStorage.getItem("mbf-lvp")||"{}"))}catch(x){}
const lvpSave=()=>{try{localStorage.setItem("mbf-lvp",JSON.stringify(LVP))}catch(x){}};
const lvpIco={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',hideL:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 10l-2 2 2 2"/>',showL:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M13 10l2 2-2 2"/>',hideR:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16M9 10l2 2-2 2"/>',showR:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16M11 10l-2 2 2 2"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 8H6"/>'};
const lvpApply=()=>{const sh=document.querySelector(".shell"),sd=document.getElementById("side"),rp=document.getElementById("rp"),top=document.querySelector("header.top");if(!sh||!sd||!rp)return;
 sh.classList.remove("lvhl","lvhr");document.querySelectorAll(".lvpt").forEach(t=>t.remove());
 // on regarde ce que la mise en page affiche normalement (sans nos classes)
 const hasL=getComputedStyle(sd).display!="none",hasR=getComputedStyle(rp).display!="none";
 const hl=hasL&&LVP.l,hr=hasR&&LVP.r;sh.classList.toggle("lvhl",!!hl);sh.classList.toggle("lvhr",!!hr);sh.classList.toggle("lvr",hasR);
 if(top){let b=top.querySelector(".lvpb");
  if(!hasL&&!hasR){if(b)b.remove()}else{
   if(!b){const bell=top.querySelector('[data-go="notifs"]');(bell||top.lastElementChild).insertAdjacentHTML("beforebegin",'<div class="lvpb" role="group" aria-label="Affichage des panneaux"></div>');b=top.querySelector(".lvpb")}
   b.innerHTML=(hasL?'<button type="button" class="ic lvpbtn'+(hl?" xon":"")+'" data-lvp="l" aria-pressed="'+!!hl+'" title="'+(hl?"Afficher":"Masquer")+' le menu" aria-label="'+(hl?"Afficher":"Masquer")+' le menu">'+IC(hl?lvpIco.showL:lvpIco.hideL,20)+'</button>':"")
    +(hasR?'<button type="button" class="ic lvpbtn'+(hr?" xon":"")+'" data-lvp="r" aria-pressed="'+!!hr+'" title="'+(hr?"Afficher":"Masquer")+' le panier" aria-label="'+(hr?"Afficher":"Masquer")+' le panier">'+IC(hr?lvpIco.showR:lvpIco.hideR,20)+'</button>':"")}}
 // languettes sur les bords pour faire réapparaître le panneau masqué
 if(hl)document.body.insertAdjacentHTML("beforeend",'<button type="button" class="lvpt lvptl" data-lvp="l" aria-label="Afficher le menu">'+IC(lvpIco.menu,20)+'<span>Menu</span></button>');
 if(hr)document.body.insertAdjacentHTML("beforeend",'<button type="button" class="lvpt lvptr" data-lvp="r" aria-label="Afficher le panier">'+IC(lvpIco.cart,20)+'<span>Panier</span></button>')};
document.addEventListener("click",e=>{const b=e.target.closest("[data-lvp]");if(!b)return;const k=b.dataset.lvp;LVP[k]=LVP[k]?0:1;lvpSave();lvpApply()});
if(app){new MutationObserver(()=>lvpApply()).observe(app,{childList:true});lvpApply()}
let lvpT;window.addEventListener("resize",()=>{clearTimeout(lvpT);lvpT=setTimeout(lvpApply,120)});
