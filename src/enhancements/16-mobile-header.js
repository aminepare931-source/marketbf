// Mobile : la barre orange du haut (logo + cloche) reste seulement sur l'accueil.
// On note la page en cours sur <html data-mv="…"> ; le CSS cache l'en-tête ailleurs (écrans ≤ 860 px).
const mvTag=()=>{try{document.documentElement.dataset.mv=S.view||"home"}catch(e){}};
const r16=render;render=function(){r16();mvTag()};
mvTag();
