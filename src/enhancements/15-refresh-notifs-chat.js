// 1) Rafraîchir la page garde la page en cours (adresse #v-<page> ou #v-<page>~<détail>)
// 2) Pastille du nombre de notifications non lues sur la cloche de l'en-tête
// 3) Conversation : bouton pour réduire la fiche produit affichée en haut
const VKEEP=w=>w&&w!="home"&&!["produit","boutique","rayon","search","liste"].includes(w)&&typeof V[w]=="function";
const vHash=()=>{try{const w=S.view;if(!VKEEP(w))return;const h="v-"+w+(S.rid!=null&&S.rid!==""?"~"+encodeURIComponent(S.rid):"");if(location.hash.slice(1)!=h)history.replaceState(null,"","#"+h)}catch(e){}};
const vRoute=hs=>{hs=typeof hs=="string"?hs:location.hash;if(!hs.startsWith("#v-"))return false;const raw=hs.slice(3),i=raw.indexOf("~"),w=i<0?raw:raw.slice(0,i),rid=i<0?null:decodeURIComponent(raw.slice(i+1));if(!VKEEP(w))return false;go(w,rid);return true};
window.addEventListener("hashchange",()=>vRoute());

const nbBadge=()=>{const b=document.querySelector("header.top [data-go=notifs]");if(!b)return;const seen=D.seen||0,n=(D.log||[]).filter(x=>x.ts&&x.ts>seen).length;let s=b.querySelector(".nbb");
 if(S.view=="notifs"||!n){if(s)s.remove();return}if(!s){s=document.createElement("i");s.className="nbb";b.append(s)}s.textContent=n>9?"9+":n};

const CVPK="mbf-cvp";
const cvProd=()=>{if(S.view!="chat")return;const c=document.querySelector(".cvw>div[style*='padding:12px 14px']");if(!c||c.querySelector(".cvpt"))return;
 c.classList.add("cvp");const cr=c.querySelector(".cr");if(!cr)return;
 const bt=document.createElement("button");bt.type="button";bt.className="cvpt";bt.setAttribute("aria-label","Réduire ou afficher le produit");bt.innerHTML=I("chevr",18);
 const ap=()=>{const m=localStorage.getItem(CVPK)=="1";c.classList.toggle("cvp-min",m);bt.setAttribute("aria-expanded",m?"false":"true");bt.title=m?"Afficher le produit":"Réduire le produit"};
 bt.addEventListener("click",e=>{e.stopPropagation();localStorage.setItem(CVPK,localStorage.getItem(CVPK)=="1"?"0":"1");ap()});
 cr.addEventListener("click",()=>{if(c.classList.contains("cvp-min")){localStorage.setItem(CVPK,"0");ap()}});
 cr.append(bt);ap()};

const r15=render;render=function(){r15();vHash();nbBadge();cvProd()};
const H0=window.__mbfHash||"";if(!vRoute(H0)){nbBadge();cvProd()}
setInterval(nbBadge,2000);
