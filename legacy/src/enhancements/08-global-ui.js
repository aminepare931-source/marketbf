// Éléments globaux : retour en haut, hors ligne
/* ===== Global ===== */
const TOP=document.createElement("button");TOP.id="xtop";TOP.type="button";TOP.setAttribute("aria-label","Retour en haut");TOP.textContent="↑";document.body.append(TOP);
TOP.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});addEventListener("scroll",()=>TOP.classList.toggle("xshow",scrollY>700),{passive:true});
const OFF=document.createElement("div");OFF.id="xoff";OFF.textContent="Vous êtes hors ligne : vos données restent enregistrées sur cet appareil.";document.body.append(OFF);
const onl=()=>OFF.classList.toggle("xshow",!navigator.onLine);addEventListener("online",onl);addEventListener("offline",onl);onl();
const homeRV=()=>{if(S.view!="home"||app.querySelector(":scope>.xrv"))return;const a=app.querySelector(":scope>.amh")||app.querySelector(":scope>.trust");const r=rvHTML(null,"Vus récemment");if(a&&r)a.insertAdjacentHTML("afterend",r)};
