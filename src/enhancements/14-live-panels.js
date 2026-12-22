// Sur PC, sur toutes les pages : un seul bouton dans le menu de gauche masque le menu ET le panier.
// Une languette « Menu » sur le bord gauche fait tout réapparaître.
// Le choix est mémorisé dans le navigateur (clé « mbf-lvp2 »). Sur mobile et tablette rien ne change.
let LVPANH=0;try{LVPANH=localStorage.getItem("mbf-lvp2")=="1"?1:0}catch(x){}
const lvpSave=()=>{try{localStorage.setItem("mbf-lvp2",LVPANH?"1":"0")}catch(x){}};
const lvpIco={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',hide:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/><path d="M5.5 10.5 7 12l-1.5 1.5M18.5 10.5 17 12l1.5 1.5"/>'};
const lvpApply=()=>{const sh=document.querySelector(".shell"),sd=document.getElementById("side"),rp=document.getElementById("rp");if(!sh||!sd||!rp)return;
 sh.classList.remove("lvhl","lvhr");document.querySelectorAll(".lvpt").forEach(t=>t.remove());
 // bouton en haut du menu de gauche (remis en place si le menu est redessiné)
 if(!sd.querySelector(".lvps"))sd.insertAdjacentHTML("afterbegin",'<button type="button" class="lvps" data-lvp="1" title="Masquer le menu et le panier" aria-label="Masquer le menu et le panier">'+IC(lvpIco.hide,20)+'</button>');
 // on regarde ce que la mise en page affiche normalement (sans nos classes)
 const hasL=getComputedStyle(sd).display!="none",hasR=getComputedStyle(rp).display!="none";
 const on=hasL&&LVPANH;sh.classList.toggle("lvhl",!!on);sh.classList.toggle("lvhr",!!(on&&hasR));sh.classList.toggle("lvr",hasR);
 if(on)document.body.insertAdjacentHTML("beforeend",'<button type="button" class="lvpt lvptl" data-lvp="1" aria-label="Afficher le menu et le panier" title="Afficher le menu et le panier">'+IC(lvpIco.menu,20)+'<span>Menu</span></button>')};
document.addEventListener("click",e=>{const b=e.target.closest("[data-lvp]");if(!b)return;LVPANH=LVPANH?0:1;lvpSave();lvpApply()});
if(app){new MutationObserver(()=>lvpApply()).observe(app,{childList:true});lvpApply()}
{const sd=document.getElementById("side");if(sd)new MutationObserver(()=>{if(!sd.querySelector(".lvps"))lvpApply()}).observe(sd,{childList:true})}
let lvpT;window.addEventListener("resize",()=>{clearTimeout(lvpT);lvpT=setTimeout(lvpApply,120)});
