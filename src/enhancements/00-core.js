// Variables partagées (API de l'app, mobile, élément #app, nom de marque)
const {V,D,esc,need}=window.MBF;const mob=()=>matchMedia("(max-width:860px)").matches;
const app=document.getElementById("app");if(!app)return;
const BR=BRAND;const $q=i=>document.getElementById(i),val=i=>$q(i)?$q(i).value:"";
