/* FICHIER GÉNÉRÉ par build.mjs : ne le modifiez pas à la main.
   Modifiez les fichiers de src/enhancements/ puis lancez « npm run build:legacy ». */
(()=>{
/* ---- 00-core.js ---- */
// Variables partagées (API de l'app, mobile, élément #app, nom de marque)
const {V,D,esc,need}=window.MBF;const mob=()=>matchMedia("(max-width:860px)").matches;
const app=document.getElementById("app");if(!app)return;
const BR=BRAND;const $q=i=>document.getElementById(i),val=i=>$q(i)?$q(i).value:"";

/* ---- 01-trust-strip.js ---- */
// Bandeau de réassurance de l'accueil
const T=[["M12 3 4.5 6v5.5c0 4.8 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.7 7.5-9.5V6zM9 12l2.2 2.2L15.5 10","Vendeurs vérifiés","Boutiques contrôlées"],["M3 6h11v10H3zM14 9h4l3 3v4h-7zM7 18h.01M17 18h.01","Livraison près de chez vous","Dans votre ville"],["M2.5 5h19v14h-19zM2.5 10h19M6 15h4","Paiement à la livraison","Ou Mobile Money"],["M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12z","Commande WhatsApp","Discutez avec le vendeur"]];
const html=`<div class="trust">${T.map(t=>`<div><svg viewBox="0 0 24 24"><path d="${t[0]}"/></svg><span><b>${t[1]}</b>${t[2]}</span></div>`).join("")}</div>`;

/* ---- 02-seller-navigation.js ---- */
// Barre du bas et barre de pastilles de l'espace vendeur
const SELL=["tableau","annonces","vendre","recues","maboutique","portefeuille","promos","devis"],BUY=["home","rayons","rayon","panier","compte","search","produit","boutiques","boutique","favs"];
let sm=false;const bn=document.getElementById("bn");
if(bn)new MutationObserver(()=>{const u=D.user,w=S.view;if(SELL.includes(w))sm=true;else if(BUY.includes(w))sm=false;
 if(!mob()||!u||u.role==="Acheteur"||!sm)return;if(bn.querySelector("[data-sv]"))return;
 bn.innerHTML=[["tableau","Tableau","dash",w=="tableau"],["annonces","Annonces","package",w=="annonces"],["vendre","Publier","plus",w=="vendre"],["recues","Commandes","cart",w=="recues"],["home","Marché","store",false]].map(([k,l,i,o],n)=>`<button ${n==0?"data-sv=\"1\" ":""}class="${o?"on":""}${k=="vendre"?" pub":""}" data-go="${k}"><i>${I(i,k=="vendre"?24:22)}</i>${l}</button>`).join("")}).observe(bn,{childList:true});
const SV=[["tableau","Tableau"],["annonces","Annonces"],["recues","Commandes"],["maboutique","Boutique"],["messages","Messages"],["portefeuille","Portefeuille"],["promos","Promos"],["devis","Devis"]],SW=["tableau","annonces","vendre","recues","maboutique","portefeuille","promos","devis"];
const sbar=()=>{const u=D.user;if(!mob()||!u||u.role==="Acheteur"||!SW.includes(S.view)||app.querySelector(":scope>.svt"))return;const a=S.view=="vendre"?"annonces":S.view;app.insertAdjacentHTML("afterbegin",`<div class="svt">${SV.map(([k,l])=>`<button data-go="${k}" class="${k==a?"on":""}">${l}</button>`).join("")}</div>`);const o=app.querySelector(".svt .on");if(o)o.scrollIntoView({inline:"center",block:"nearest"})};

/* ---- 03-shops-mobile.js ---- */
// Liste des boutiques en cartes (mobile)
const bsh=()=>{const m={};P.forEach(p=>{(m[p.v]=m[p.v]||{n:p.v,c:p.c,l:[]}).l.push(p)});return Object.values(m)};
const ini=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const brender=()=>`<div class="sbh"><b>Boutiques</b><small>Des entrepreneurs près de chez vous</small></div>`+bsh().map(s=>{const st=(s.l.reduce((a,p)=>a+p.s,0)/s.l.length).toFixed(1),fol=(D.follow||[]).includes(s.n);return `<article class="sbr"><div class="sbt" data-x="shop" data-v="${esc(s.n)}"><b class="sba">${ini(s.n)}</b><div class="sbi"><div><b>${esc(s.n)}</b> <span class="sbv">✓ Vérifié</span></div><small>${esc(s.c)} · ★ ${st} · ${s.l.length} produit${s.l.length>1?"s":""}</small></div><button class="btn o sbf" data-x="fol" data-v="${esc(s.n)}">${fol?"Suivi":"+ Suivre"}</button></div><div class="sbp">${s.l.slice(0,3).map(p=>`<div class="amc-t" data-p="${p.id}"><img ${IMG(`assets/produits/${p.i}.webp`)} alt=""><b>${fmt(p.p)}</b></div>`).join("")}</div></article>`}).join("");
const b0=V.boutiques;V.boutiques=()=>mob()?brender():b0();

/* ---- 04-auth-security.js ---- */
// Connexion/inscription : captcha, force du mot de passe, règles, blocage
const EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const WEAK=["12345678","123456789","1234567890","password","motdepasse","azerty123","azertyuiop","qwerty123","00000000","11111111","87654321","abcdefgh","burkina123","marketbf1"];
const SL=["Très faible","Faible","Moyen","Bon","Excellent"];
const sc=p=>{let s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\w\s]/.test(p))s++;return Math.min(4,s)};
const pwErr=p=>{if(p.length<8)return"8 caractères minimum";if(WEAK.includes(p.toLowerCase()))return"Mot de passe trop courant, choisissez-en un autre";if(!(/\d/.test(p)&&/[a-zA-Z]/.test(p)))return"Mélangez des lettres et des chiffres";const f=val("fid").replace(/\s/g,"");if(f&&p.toLowerCase()===f.toLowerCase())return"Ne reprenez pas votre identifiant";return""};
let CAP=0,T0=0;const LK=(()=>{try{return JSON.parse(sessionStorage.getItem("mbf_lk")||"")}catch(e){return{n:0,until:0}}})();
const svLK=()=>{try{sessionStorage.setItem("mbf_lk",JSON.stringify(LK))}catch(e){}};
const newCap=()=>{const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8),o=Math.floor(Math.random()*3);if(o==0){CAP=a+b;return a+" + "+b+" = ?"}if(o==1){const x=Math.max(a,b),y=Math.min(a,b);CAP=x-y;return x+" − "+y+" = ?"}const c=2+Math.floor(Math.random()*4),d=2+Math.floor(Math.random()*4);CAP=c*d;return c+" × "+d+" = ?"};
const fe=(id,m)=>{const el=$q(id);if(!el)return;const host=el.closest("label")||el.parentElement;let e=host.parentElement.querySelector('.xer[data-e="'+id+'"]');if(!e){if(!m)return;e=document.createElement("small");e.className="xer";e.dataset.e=id;host.after(e)}e.textContent=m;el.classList.toggle("xbad",!!m)};
const block=(e,list)=>{let first=null;list.forEach(([id,m])=>{fe(id,m);if(m&&!first)first=id});if(!first)return false;e.stopImmediatePropagation();e.preventDefault();const f=$q(first);if(f){f.focus({preventScroll:true});f.scrollIntoView({block:"center",behavior:"smooth"});f.classList.remove("xshake");void f.offsetWidth;f.classList.add("xshake")}return true};
const capErr=()=>{if(parseInt(val("xcap"),10)===CAP)return"";const q=$q("xcq");if(q){q.textContent=newCap();$q("xcap").value=""}return"Réponse incorrecte, voici un nouveau calcul"};
const addMeter=id=>{const l=$q(id).closest("label");if(l.nextElementSibling&&l.nextElementSibling.classList.contains("xpmw"))return;l.insertAdjacentHTML("afterend",'<div class="xpmw" data-for="'+id+'"><div class="xpm"><i></i><i></i><i></i><i></i></div><small class="xpml">Saisissez un mot de passe</small><ul class="xpq"><li data-r="len">8 caractères minimum</li><li data-r="up">Une majuscule</li><li data-r="dg">Un chiffre</li><li data-r="sy">Un symbole (! @ # …)</li></ul></div>')};
const upM=id=>{const w=document.querySelector('.xpmw[data-for="'+id+'"]');if(!w)return;const p=val(id),s=p?sc(p):0;w.querySelector(".xpm").className="xpm s"+s;w.querySelector(".xpml").textContent=p?"Force : "+SL[s]:"Saisissez un mot de passe";const t={len:p.length>=8,up:/[A-Z]/.test(p),dg:/\d/.test(p),sy:/[^\w\s]/.test(p)};w.querySelectorAll("li").forEach(li=>li.classList.toggle("xok",!!t[li.dataset.r]))};
const addConfirm=(id,id2)=>{if($q(id2))return;const a=document.querySelector('.xpmw[data-for="'+id+'"]')||$q(id).closest("label");a.insertAdjacentHTML("afterend",'<label class="fl">Confirmer le mot de passe<input class="fi" id="'+id2+'" type="password" autocomplete="new-password" placeholder="Retapez le mot de passe"></label><small class="xmm" data-for="'+id2+'"></small><button type="button" class="xgen" data-ap="gen" data-t="'+id+','+id2+'">Générer un mot de passe fort</button>')};
const upC=(id,id2)=>{const m=document.querySelector('.xmm[data-for="'+id2+'"]');if(!m)return;const b=val(id2);if(!b){m.textContent="";m.className="xmm";return}const ok=b===val(id);m.textContent=ok?"✓ Les mots de passe correspondent":"✗ Les mots de passe ne correspondent pas";m.className="xmm "+(ok?"xok":"xko")};
const addGuard=(tos)=>{if($q("xcap"))return;const btn=document.querySelector(".au .fc .btn.go");if(!btn)return;T0=Date.now();btn.insertAdjacentHTML("beforebegin",(tos?'<label class="xtm"><input type="checkbox" id="xtos"><span>J’accepte les <a data-ap="rules">règles et conditions d’utilisation</a> de '+BR+'</span></label>':"")+'<div class="xcapb"><span class="xcq2" id="xcq">'+newCap()+'</span><input class="fi" id="xcap" inputmode="numeric" autocomplete="off" placeholder="Votre réponse" aria-label="Vérification anti-robot"><button type="button" class="xcr" data-ap="cap" aria-label="Nouveau calcul">↻</button></div><input id="xhp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0">')};
const RULES=["Publiez uniquement des annonces vraies : photos réelles, prix exact, état du produit décrit honnêtement.","Sont interdits : armes, drogues, médicaments sans autorisation, produits volés ou contrefaits, animaux protégés, contenus choquants ou illégaux.","Respectez les autres membres : pas d’insultes, de harcèlement ni de menaces.","Évitez les arnaques : ne payez jamais d’avance à un inconnu sans garantie, et privilégiez la remise en main propre dans un lieu public.",BR+" met en relation acheteurs et vendeurs. Le paiement et la livraison se règlent directement entre vous ; chacun reste responsable de ses transactions.","Protégez votre compte : gardez votre mot de passe secret et ne le partagez avec personne, même pas avec "+BR+".","Ne partagez pas les données personnelles d’autrui (téléphone, adresse, photos) sans son accord.","Vous avez 18 ans ou plus, ou l’accord d’un parent ou tuteur.","En cas de non-respect, une annonce peut être retirée et un compte suspendu."];
const RD=document.createElement("dialog");RD.id="xrules";RD.innerHTML='<div class="xr"><h2>Règles et conditions d’utilisation</h2><ol>'+RULES.map(r=>"<li>"+r+"</li>").join("")+'</ol><div class="xb"><button type="button" class="btn o" data-ap="rclose">Fermer</button><button type="button" class="btn" data-ap="raccept">J’ai lu et j’accepte</button></div></div>';document.body.append(RD);
const genPw=()=>{const c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?",a=new Uint32Array(14);crypto.getRandomValues(a);let p=[...a].map(n=>c[n%c.length]).join("");if(!/[A-Z]/.test(p)||!/\d/.test(p)||!/[^\w]/.test(p))p="Mk"+p.slice(2,12)+"7#";return p};
const IDS={fid:"username",fpw:"current-password",rw:"new-password",rw2:"new-password",np:"new-password",np2:"new-password",rp:"given-name",rn:"family-name"};
const authpro=()=>{if(!app.querySelector(".au"))return;
 Object.entries(IDS).forEach(([k,v])=>{const e=$q(k);if(e&&!e.autocomplete)e.autocomplete=v});
 const v=S.view;
 if(v=="inscription"){const f=app.querySelector(".fc"),n=$q("rp")?2:1;if(f&&!f.querySelector(".xstp")){const t=f.querySelector(".atabs");if(t)t.insertAdjacentHTML("afterend",'<small class="xstp">Étape '+n+' sur 2 · '+(n==1?"Votre profil":"Vos informations")+'</small>')}
  if($q("rw")){addMeter("rw");addConfirm("rw","rw2");addGuard(true);upM("rw")}}
 if(v=="oubli"){if($q("fa"))addGuard(false);if($q("np")){addMeter("np");addConfirm("np","np2");upM("np")}}
 if(v=="connexion"){if(LK.n>=2)addGuard(false);const f=app.querySelector(".fc");if(f&&!f.querySelector(".xlgt"))f.insertAdjacentHTML("beforeend",'<small class="xlgt">En vous connectant, vous acceptez les <a data-ap="rules">règles et conditions</a>.</small>')}
 ["fpw","rw","rw2","np","np2"].forEach(id=>{const i=$q(id);if(i&&i.type=="password"&&!i.parentElement.classList.contains("xpw")){const w=document.createElement("div");w.className="xpw";i.before(w);w.append(i);w.insertAdjacentHTML("beforeend",'<button type="button" class="xeye" data-eye aria-label="Afficher ou masquer le mot de passe">'+EYE+'</button><small class="xcaps" hidden>Verrouillage majuscules activé</small>')}else if(i&&i.parentElement.classList.contains("xpw")&&!i.parentElement.querySelector(".xeye"))0});
 if(!mob()&&!app.querySelector(".au :focus")){const f=app.querySelector(".au input[id]:not([type=checkbox]):not(#xhp)");if(f)f.focus({preventScroll:true})}};
document.addEventListener("click",e=>{const eye=e.target.closest("[data-eye]");if(eye){e.preventDefault();const i=eye.parentElement.querySelector("input");i.type=i.type=="password"?"text":"password";eye.classList.toggle("xon",i.type=="text");return}
 const ap=e.target.closest("[data-ap]");if(ap){e.preventDefault();const k=ap.dataset.ap;
  if(k=="rules")RD.showModal();else if(k=="rclose")RD.close();else if(k=="raccept"){const t=$q("xtos");if(t){t.checked=true;fe("xtos","")}RD.close()}
  else if(k=="cap"){$q("xcq").textContent=newCap();$q("xcap").value="";$q("xcap").focus()}
  else if(k=="gen"){const [a,b]=ap.dataset.t.split(","),p=genPw();[a,b].forEach(id=>{const i=$q(id);i.value=p;i.type="text";fe(id,"")});const w=$q(a).parentElement;if(w.classList.contains("xpw")){const y=w.querySelector(".xeye");if(y)y.classList.add("xon")}upM(a);upC(a,b);try{navigator.clipboard.writeText(p).catch(()=>{})}catch(x){}ap.textContent="Mot de passe copié : notez-le bien ✓"}
  return}
 const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
 if(a=="rdone"&&$q("rw2")){if(val("xhp"))return e.stopImmediatePropagation();if(Date.now()-T0<1500)return block(e,[["xcap","Veuillez patienter une seconde puis réessayez"]]);
  block(e,[["rp",val("rp").trim()?"":"Entrez votre prénom"],["rn",val("rn").trim()?"":"Entrez votre nom"],["fid",(()=>{const x=val("fid").trim();if(!x)return"Entrez votre téléphone ou e-mail";if(x.includes("@"))return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x)?"":"Adresse e-mail invalide";return/^\d{8,12}$/.test(x.replace(/[\s.-]/g,""))?"":"Numéro invalide (ex : 70 12 34 56)"})()],["rw",pwErr(val("rw"))],["rw2",val("rw2")===val("rw")?"":"Les mots de passe ne correspondent pas"],["ra",val("ra").trim().length>=3?"":"Réponse de 3 caractères minimum"],["xtos",$q("xtos").checked?"":"Vous devez accepter les règles pour continuer"],["xcap",capErr()]])}
 else if(a=="login"){const s=Math.ceil((LK.until-Date.now())/1000);if(s>0)return block(e,[["fpw","Trop de tentatives. Réessayez dans "+s+" s"]]);
  block(e,[["fid",val("fid").trim()?"":"Entrez votre identifiant"],["fpw",val("fpw")?"":"Entrez votre mot de passe"],["xcap",$q("xcap")?capErr():""]])}
 else if(a=="verif"&&$q("xcap")){if(val("xhp"))return e.stopImmediatePropagation();block(e,[["fid",val("fid").trim()?"":"Entrez votre identifiant"],["fa",val("fa").trim()?"":"Entrez votre réponse"],["xcap",capErr()]])}
 else if(a=="reset"&&$q("np2")){block(e,[["np",pwErr(val("np"))],["np2",val("np2")===val("np")?"":"Les mots de passe ne correspondent pas"]])}
},true);
document.addEventListener("input",e=>{const t=e.target,id=t.id;if(!id)return;if(id)fe(id,"");if(id=="rw"||id=="np")upM(id);if(id=="rw"||id=="rw2")upC("rw","rw2");if(id=="np"||id=="np2")upC("np","np2");
 if(t.type=="password")document.querySelectorAll(".xmm").length||0});
document.addEventListener("focusout",e=>{const t=e.target;if(t.id=="rp"||t.id=="rn")t.value=t.value.trim().toLowerCase().replace(/(^|[\s\-'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase())});
["keydown","keyup"].forEach(ev=>document.addEventListener(ev,e=>{const t=e.target;if(t.type!="password"||!e.getModifierState)return;const c=t.parentElement.querySelector(".xcaps");if(c)c.hidden=!e.getModifierState("CapsLock")}));
document.addEventListener("keydown",e=>{if(e.key!="Enter"||!e.target.closest||!e.target.closest(".au")||e.target.tagName!="INPUT"||e.target.type=="checkbox")return;const b=document.querySelector(".au .fc .btn.go");if(b){e.preventDefault();b.click()}});
let lt=0;const tt=$q("toast");if(tt)new MutationObserver(()=>{if(/incorrect/i.test(tt.textContent)&&S.view=="connexion"&&Date.now()-lt>500){lt=Date.now();LK.n++;if(LK.n>=5){LK.until=Date.now()+60000;LK.n=0}svLK();authpro()}}).observe(tt,{childList:true,characterData:true,subtree:true});

/* ---- 05-seller-dashboard.js ---- */
// Tableau de bord vendeur : analyses de ventes
const MOS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const pd=s=>{if(!s)return null;let m=String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return new Date(+m[3],m[2]-1,+m[1]);m=String(s).toLowerCase().match(/(\d{1,2})\s+([a-zéû]+)\s+(\d{4})/);if(m){const k=MOS.indexOf(m[2]);if(k>=0)return new Date(+m[3],k,+m[1])}return null};
let TP=30;const gk=()=>"mbf_goal_"+MBF.shop();const gget=()=>{try{return+localStorage.getItem(gk())||0}catch(e){return 0}};
const SOLD=["Confirmée","Expédiée","Terminée"],sd=(a,b)=>a&&b&&a.getFullYear()==b.getFullYear()&&a.getMonth()==b.getMonth()&&a.getDate()==b.getDate();
const drawD=()=>{const w=app.querySelector(".xdb");if(!w)return;
 const sh=MBF.shop(),ords=D.orders.filter(o=>o.v==sh),ads=D.ads.filter(a=>a.v==sh),now=new Date(),td=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const t0=TP?new Date(td.getTime()-(TP-1)*864e5):null,pv=TP?new Date(t0.getTime()-TP*864e5):null;
 const inR=(o,a,b)=>{const d=pd(o.d);return !!d&&(!a||d>=a)&&(!b||d<b)};
 const cur=ords.filter(o=>inR(o,t0,null)),prv=TP?ords.filter(o=>inR(o,pv,t0)):[];
 const ca=l=>l.filter(o=>SOLD.includes(o.s)).reduce((a,o)=>a+(o.t||0),0),nS=l=>l.filter(o=>SOLD.includes(o.s)).length;
 const C=ca(cur),P0=ca(prv),pct=P0?Math.round((C-P0)/P0*100):null;
 const st=id=>D.stats[id]||{v:0,c:0},vues=ads.reduce((a,x)=>a+st(x.id).v,0),cts=ads.reduce((a,x)=>a+st(x.id).c,0);
 const avg=nS(cur)?Math.round(C/nS(cur)):0,rate=vues?(cts/vues*100):0,todo=ords.filter(o=>o.s=="Envoyée");
 /* graphique */
 let B=[];if(TP==7)for(let i=0;i<7;i++){const d=new Date(t0.getTime()+i*864e5);B.push({l:d.getDate(),v:ca(ords.filter(o=>sd(pd(o.d),d)))})}
 else if(TP==30)for(let i=0;i<10;i++){const a=new Date(t0.getTime()+i*3*864e5),b=new Date(a.getTime()+3*864e5);B.push({l:a.getDate(),v:ca(ords.filter(o=>inR(o,a,b)))})}
 else for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);B.push({l:MOS[d.getMonth()].slice(0,3),v:ca(ords.filter(o=>{const x=pd(o.d);return x&&x.getMonth()==d.getMonth()&&x.getFullYear()==d.getFullYear()}))})}
 const mx=Math.max(1,...B.map(b=>b.v)),bw=300/B.length;
 const svg=B.every(b=>!b.v)?'<div class="xdn">Aucune vente confirmée sur cette période</div>':'<svg viewBox="0 0 320 140" role="img" aria-label="Chiffre d’affaires">'+B.map((b,i)=>{const h=Math.round(b.v/mx*100),x=10+i*bw+bw*.2;return '<g><title>'+b.l+' : '+fmt(b.v)+'</title><rect x="'+x+'" y="'+(112-h)+'" width="'+bw*.6+'" height="'+Math.max(h,b.v?2:0)+'" rx="3" fill="var(--pri)" opacity="'+(b.v?1:.15)+'"/><text x="'+(x+bw*.3)+'" y="130" text-anchor="middle" font-size="9" fill="var(--mut)">'+b.l+'</text></g>'}).join("")+'</svg>';
 /* objectif */
 const goal=gget(),mCA=ca(ords.filter(o=>{const d=pd(o.d);return d&&d.getMonth()==now.getMonth()&&d.getFullYear()==now.getFullYear()})),gp=goal?Math.min(100,Math.round(mCA/goal*100)):0;
 /* produits */
 const top=ads.map(a=>({a,v:st(a.id).v,c:st(a.id).c})).sort((x,y)=>y.v-x.v).slice(0,5),tv=Math.max(1,...top.map(t=>t.v));
 const best={};ords.filter(o=>SOLD.includes(o.s)).forEach(o=>{const k=o.b||"Client";best[k]=(best[k]||0)+(o.t||0)});const bc=Object.entries(best).sort((a,b)=>b[1]-a[1])[0];
 const rec=Object.values(ords.reduce((m,o)=>{const k=o.b||"Client";m[k]=(m[k]||0)+1;return m},{})).filter(n=>n>1).length;
 const exp=ads.filter(a=>a.exp&&a.exp-Date.now()>0&&a.exp-Date.now()<7*864e5).length,nocon=ads.filter(a=>st(a.id).v>=10&&!st(a.id).c);
 const ins=[];if(!ads.length)ins.push("Publiez votre première annonce pour recevoir des visites.");if(todo.length)ins.push(todo.length+" commande(s) attendent votre confirmation : répondez vite, c’est ce que les clients regardent le plus.");if(nocon.length)ins.push("« "+esc(nocon[0].n)+" » a des vues mais aucun contact : revoyez le prix ou ajoutez de meilleures photos.");if(vues>50&&rate<3)ins.push("Votre taux de contact est faible ("+rate.toFixed(1)+" %) : détaillez vos descriptions.");if(exp)ins.push(exp+" annonce(s) expirent dans moins de 7 jours.");if(!goal)ins.push("Fixez un objectif mensuel ci-dessous pour suivre votre progression.");
 const fun=[["Vues",vues],["Contacts",cts],["Commandes",ords.length],["Ventes confirmées",nS(ords)]];
 w.innerHTML='<div class="xdh"><b>Analyses de vos ventes</b><div class="xdp">'+[[7,"7 jours"],[30,"30 jours"],[0,"Tout"]].map(([v,l])=>'<button data-xd="tp" data-v="'+v+'" class="'+(TP==v?"on2":"")+'">'+l+'</button>').join("")+'</div></div>'
 +'<div class="xdk"><div><small>Chiffre d’affaires</small><b>'+fmt(C)+'</b>'+(pct===null?'<em>—</em>':'<em class="'+(pct>=0?"up":"dn")+'">'+(pct>=0?"▲ ":"▼ ")+Math.abs(pct)+' % vs période précédente</em>')+'</div><div><small>Panier moyen</small><b>'+fmt(avg)+'</b><em>'+nS(cur)+' vente(s)</em></div><div><small>Taux de contact</small><b>'+rate.toFixed(1)+' %</b><em>'+cts+' contact(s) / '+vues+' vue(s)</em></div><div><small>À traiter</small><b>'+todo.length+'</b><em>commande(s) en attente</em></div></div>'
 +'<div class="xdg"><div class="xdc"><b>Chiffre d’affaires</b>'+svg+'</div><div class="xdc"><b>Parcours client</b>'+fun.map(([l,v],i)=>'<div class="xdf"><span>'+l+'</span><i style="width:'+Math.max(4,fun[0][1]?Math.round(v/fun[0][1]*100):4)+'%"></i><b>'+v+'</b></div>').join("")+'</div></div>'
 +(todo.length?'<div class="xdc"><b>Commandes à confirmer</b>'+todo.slice(0,3).map(o=>{const i=D.orders.indexOf(o);return '<div class="xdl"><span><b>N° '+esc(String(o.no||"—"))+'</b> · '+esc(o.b||"Client")+'<small>'+fmt(o.t||0)+' · '+esc(o.d||"")+'</small></span><button class="btn" data-y="st" data-v="'+i+'|Confirmée">Confirmer</button></div>'}).join("")+'</div>':"")
 +'<div class="xdg"><div class="xdc"><b>Produits les plus vus</b>'+(top.length?top.map(t=>'<div class="xdf"><span>'+esc(t.a.n).slice(0,22)+'</span><i style="width:'+Math.max(4,Math.round(t.v/tv*100))+'%"></i><b>'+t.v+'</b></div>').join(""):'<div class="xdn">Pas encore d’annonce</div>')+'</div>'
 +'<div class="xdc"><b>Objectif du mois</b><div class="xdo"><i style="width:'+gp+'%"></i></div><small>'+fmt(mCA)+(goal?' sur '+fmt(goal)+' ('+gp+' %)':' · aucun objectif fixé')+'</small><div class="xdg2"><input id="xgoal" inputmode="numeric" placeholder="Objectif en F CFA" value="'+(goal||"")+'"><button class="btn" data-xd="goal">Enregistrer</button></div>'+(bc?'<small>Meilleur client : <b>'+esc(bc[0])+'</b> ('+fmt(bc[1])+')'+(rec?' · '+rec+' client(s) fidèle(s)':'')+'</small>':'')+'</div></div>'
 +(ins.length?'<div class="xdc xdi"><b>Conseils pour vous</b><ul>'+ins.slice(0,4).map(t=>'<li>'+t+'</li>').join("")+'</ul></div>':"")
 +'<div class="xde"><button class="btn o" data-xd="csv">Exporter mes commandes (CSV)</button></div>'};
const dash=()=>{if(S.view!="tableau"||!D.user||app.querySelector(":scope>.xdb"))return;const kp=app.querySelector(".kp");if(!kp)return;kp.insertAdjacentHTML("afterend",'<section class="xdb"></section>');drawD();const h=app.querySelector("h1");if(h&&new Date().getHours()>=18)h.textContent=h.textContent.replace(/^Bonjour/,"Bonsoir")};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xd]");if(!b)return;const k=b.dataset.xd;
 if(k=="tp"){TP=+b.dataset.v;drawD()}
 else if(k=="goal"){const v=parseInt((val("xgoal")||"").replace(/\D/g,""),10)||0;try{localStorage.setItem(gk(),v)}catch(x){}drawD()}
 else if(k=="csv"){const sh=MBF.shop(),r=[["N°","Date","Client","Statut","Articles","Total (F CFA)"]].concat(D.orders.filter(o=>o.v==sh).map(o=>[o.no||"",o.d||"",o.b||"",o.s||"",(o.l||[]).map(x=>x.q+"x "+x.n).join(" ; "),o.t||0]));const csv="\ufeff"+r.map(l=>l.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(";")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="commandes-"+BR+".csv";document.body.append(a);a.click();a.remove()}});
new MutationObserver(()=>{if(S.view=="tableau")setTimeout(()=>{const w=app.querySelector(".xdb");if(w&&D.orders)drawD()},250)}).observe(document.getElementById("toast")||document.body,{childList:true,characterData:true,subtree:true});

/* ---- 06-seller-listings.js ---- */
// Mes annonces : recherche, filtres, actions groupées, qualité
/* ===== Mes annonces : outils vendeur ===== */
const AF={q:"",st:"Toutes",so:"def",sel:new Set(),cf:0};
const adKey=a=>a.sold?"Vendues":a.res?"Réservées":(a.st||"En ligne");
const qual=a=>{const im=(a.imgs&&a.imgs.length)||(a.img?1:0),d=(a.d||"").length,car=a.a?Object.keys(a.a).filter(k=>a.a[k]).length:0;let s=0,t="";
 if(im>=1)s+=25;else t="Ajoutez une photo nette";if(im>=3)s+=15;else if(!t)t="Ajoutez au moins 3 photos";
 if(d>=80)s+=25;else{if(d>=30)s+=15;if(!t)t="Rédigez une description d’au moins 80 caractères"}
 if(car>=3)s+=20;else{if(car>=1)s+=10;if(!t)t="Renseignez au moins 3 caractéristiques"}
 if((a.n||"").length>=15)s+=10;else if(!t)t="Précisez le titre (marque, modèle, taille)";if(a.c)s+=5;return{s,t}};
const sts=id=>D.stats[id]||{v:0,c:0};
const mineAds=()=>D.ads.filter(a=>a.v==MBF.shop());
const annx=()=>{if(S.view!="annonces"||!D.user)return;const cards=[...app.querySelectorAll(":scope>.ad")];if(!cards.length)return;
 let tb=app.querySelector(":scope>.xan");
 if(!tb){cards[0].insertAdjacentHTML("beforebegin",'<section class="xan"><div class="xas"></div><div class="xar"><input id="xaq" type="search" placeholder="Rechercher dans mes annonces" aria-label="Rechercher une annonce"><select id="xaso" aria-label="Trier"><option value="def">Tri : par défaut</option><option value="vues">Plus vues</option><option value="moins">Moins vues</option><option value="pa">Prix croissant</option><option value="pd">Prix décroissant</option><option value="nom">Nom A–Z</option></select></div><div class="xac"></div><div class="xab" hidden></div></section>');tb=app.querySelector(":scope>.xan");tb.querySelector("#xaq").value=AF.q;tb.querySelector("#xaso").value=AF.so}
 const ads=mineAds();
 cards.forEach((c,i)=>{const id=(c.querySelector("[data-j=edit]")||{dataset:{}}).dataset.v;if(!id)return;c.dataset.id=id;if(c.dataset.i===undefined)c.dataset.i=i;
  const a=ads.find(x=>x.id==id);if(!a)return;
  if(!c.dataset.xa){c.dataset.xa=1;const info=c.querySelector(".in>div[style*='flex:1']"),q=qual(a),s=sts(a.id),rate=s.v?(s.c/s.v*100):0,days=a.exp?Math.ceil((a.exp-Date.now())/864e5):null;
   c.insertAdjacentHTML("afterbegin",'<label class="xsel"><input type="checkbox" data-xa="sel" data-v="'+id+'" aria-label="Sélectionner cette annonce"></label>');
   const pr=info&&info.querySelector("b");if(pr){pr.dataset.xa="price";pr.dataset.v=id;pr.classList.add("xedit");pr.title="Cliquez pour modifier le prix"}
   if(info)info.insertAdjacentHTML("beforeend",'<div class="xam"><span class="xq q'+(q.s>=80?3:q.s>=50?2:1)+'" title="Qualité de l’annonce">Qualité '+q.s+'/100</span>'+(s.v?'<span class="xq">Contact '+rate.toFixed(0)+' %</span>':'')+(s.v>=30&&!s.c?'<span class="xq q1">Peu performante</span>':'')+(days!==null?'<span class="xq '+(days<=7?"q1":"")+'" data-exp="'+id+'">'+(days>0?"Expire dans "+days+" j":"Expirée")+'</span><button type="button" class="xl" data-xa="renew" data-v="'+id+'">Renouveler</button>':'')+'</div>'+(q.s<100?'<div class="xtip">💡 '+q.t+'</div>':'')+'<div class="xam"><button type="button" class="xl" data-xa="wa" data-v="'+id+'">Partager sur WhatsApp</button></div>')}
  const ck=c.querySelector("[data-xa=sel]");if(ck)ck.checked=AF.sel.has(id)});
 /* résumé */
 const on=ads.filter(a=>adKey(a)=="En ligne"),vt=ads.reduce((x,a)=>x+sts(a.id).v,0),val=on.reduce((x,a)=>x+(a.p||0),0);
 tb.querySelector(".xas").innerHTML=[[ads.length,"annonces"],[on.length,"en ligne"],[vt.toLocaleString("fr-FR"),"vues"],[fmt(val),"valeur du catalogue"]].map(([v,l])=>'<div><b>'+v+'</b><small>'+l+'</small></div>').join("");
 /* filtres */
 const cnt={Toutes:ads.length};ads.forEach(a=>{const k=adKey(a);cnt[k]=(cnt[k]||0)+1});
 tb.querySelector(".xac").innerHTML=["Toutes","En ligne","Pause","En attente","Réservées","Vendues"].map(k=>'<button type="button" data-xa="st" data-v="'+k+'" class="'+(AF.st==k?"xon":"")+'">'+k+' <i>'+(cnt[k]||0)+'</i></button>').join("");
 /* filtrage + tri */
 const q=AF.q.trim().toLowerCase();let vis=0;
 cards.forEach(c=>{const a=ads.find(x=>x.id==c.dataset.id);const ok=a&&(AF.st=="Toutes"||adKey(a)==AF.st)&&(!q||(a.n||"").toLowerCase().includes(q));c.classList.toggle("xhid",!ok);if(ok)vis++});
 const key={def:c=>+c.dataset.i,vues:c=>-sts(c.dataset.id).v,moins:c=>sts(c.dataset.id).v,pa:c=>(ads.find(x=>x.id==c.dataset.id)||{}).p,pd:c=>-(ads.find(x=>x.id==c.dataset.id)||{}).p,nom:c=>(ads.find(x=>x.id==c.dataset.id)||{}).n||""}[AF.so];
 const sorted=[...cards].sort((x,y)=>{const a=key(x),b=key(y);return typeof a=="string"?a.localeCompare(b,"fr"):a-b});
 const sig=sorted.map(c=>c.dataset.id).join();if(tb.dataset.sig!==sig){tb.dataset.sig=sig;let ref=tb;sorted.forEach(c=>{ref.after(c);ref=c})}
 let em=app.querySelector(":scope>.xaem");if(!vis){if(!em)tb.insertAdjacentHTML("afterend",'<div class="xaem">Aucune annonce ne correspond à votre recherche.</div>')}else if(em)em.remove();
 /* barre groupée */
 const n=AF.sel.size,bb=tb.querySelector(".xab");bb.hidden=!n;if(n)bb.innerHTML='<b>'+n+' sélectionnée(s)</b><button type="button" data-xa="all">Tout sélectionner</button><button type="button" data-xa="bp">Mettre en pause</button><button type="button" data-xa="br">Reprendre</button><button type="button" data-xa="bpr">Promo −10 %</button><button type="button" class="xdanger" data-xa="bd">'+(AF.cf?"Confirmer la suppression ("+n+")":"Supprimer")+'</button><button type="button" data-xa="clr">Annuler</button>'};
const rerenderAds=()=>{const b=document.createElement("button");b.dataset.go="annonces";document.body.append(b);b.click();b.remove()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xa]");if(!b)return;const k=b.dataset.xa,v=b.dataset.v;
 if(k=="sel"){b.checked?AF.sel.add(v):AF.sel.delete(v);AF.cf=0;annx()}
 else if(k=="st"){AF.st=v;annx()}
 else if(k=="all"){app.querySelectorAll(":scope>.ad:not(.xhid)").forEach(c=>AF.sel.add(c.dataset.id));annx()}
 else if(k=="clr"){AF.sel.clear();AF.cf=0;annx()}
 else if(k=="bp"||k=="br"||k=="bpr"){const want=k=="bp"?"En ligne":k=="br"?"Pause":null;[...AF.sel].forEach(id=>{const a=D.ads.find(x=>x.id==id);if(!a)return;if(k=="bpr"?!a.old:(a.st||"En ligne")==want){const btn=app.querySelector('[data-j="'+(k=="bpr"?"promo":"pause")+'"][data-v="'+id+'"]');if(btn)btn.click()}})}
 else if(k=="bd"){if(!AF.cf){AF.cf=1;annx();clearTimeout(AF.t);AF.t=setTimeout(()=>{AF.cf=0;annx()},4000)}else{[...AF.sel].forEach(id=>{const btn=app.querySelector('[data-j="del"][data-v="'+id+'"]');if(btn)btn.click()});AF.sel.clear();AF.cf=0}}
 else if(k=="price"&&b.tagName=="B"){const a=D.ads.find(x=>x.id==v);if(!a)return;b.outerHTML='<input class="xpi" data-xa="pin" data-v="'+v+'" inputmode="numeric" value="'+a.p+'" aria-label="Nouveau prix">';const i=app.querySelector(".xpi");i.focus();i.select()}
 else if(k=="renew"){const a=D.ads.find(x=>x.id==v);if(a){a.exp=Date.now()+30*864e5;MBF.sv();const t=app.querySelector('[data-exp="'+v+'"]');if(t){t.textContent="Expire dans 30 j";t.classList.remove("q1")}b.textContent="Renouvelée ✓"}}
 else if(k=="wa"){const a=D.ads.find(x=>x.id==v);if(a)window.open("https://wa.me/?text="+encodeURIComponent(a.n+" — "+fmt(a.p)+(a.c?" · "+a.c:"")+" sur "+BR),"_blank","noopener")}
 else if(k=="csv"){const r=[["ID","Titre","Prix","Statut","Vues","Contacts","Qualité"]].concat(mineAds().map(a=>[a.id,a.n,a.p,adKey(a),sts(a.id).v,sts(a.id).c,qual(a).s]));dlCsv(r,"annonces-"+BR+".csv")}});
const dlCsv=(r,name)=>{const csv="\ufeff"+r.map(l=>l.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(";")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download=name;document.body.append(a);a.click();a.remove()};
const commitPrice=i=>{if(!i.isConnected||i.dataset.done)return;i.dataset.done=1;const a=D.ads.find(x=>x.id==i.dataset.v),n=parseInt(String(i.value).replace(/\D/g,""),10);if(a&&n>0&&n!==a.p){a.p=n;MBF.sv()}const b=document.createElement("b");b.className="xedit";b.dataset.xa="price";b.dataset.v=i.dataset.v;b.style.color="var(--ok)";b.title="Cliquez pour modifier le prix";b.textContent=fmt(a?a.p:0);i.replaceWith(b);annx()};
document.addEventListener("keydown",e=>{if(e.target.classList&&e.target.classList.contains("xpi")){if(e.key=="Enter"){e.preventDefault();commitPrice(e.target)}else if(e.key=="Escape"){e.target.value="";commitPrice(e.target)}}});
document.addEventListener("focusout",e=>{if(e.target.classList&&e.target.classList.contains("xpi")&&e.target.isConnected)commitPrice(e.target)});
document.addEventListener("input",e=>{if(e.target.id=="xaq"){AF.q=e.target.value;annx()}});
document.addEventListener("change",e=>{if(e.target.id=="xaso"){AF.so=e.target.value;annx()}});

/* ---- 07-product-page.js ---- */
// Fiche produit : partage, questions rapides, vus récemment
/* ===== Fiche produit ===== */
const RVK="mbf_rv";const rvGet=()=>{try{return JSON.parse(localStorage.getItem(RVK)||"[]")}catch(e){return[]}};
const rvAdd=id=>{try{const l=rvGet().filter(x=>x!=id);l.unshift(id);localStorage.setItem(RVK,JSON.stringify(l.slice(0,12)))}catch(e){}};
const rvHTML=(cur,t)=>{const l=rvGet().filter(x=>x!=cur).map(id=>P.find(p=>p.id==id)).filter(Boolean).slice(0,8);if(!l.length)return"";return'<section class="xrv"><h2>'+t+'</h2><div class="xrr">'+l.map(p=>'<div class="amc-t xrt" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><b>'+fmt(p.p)+'</b><span>'+esc(p.n)+'</span></div>').join("")+'</div></section>'};
document.addEventListener("keydown",e=>{if(S.view=="produit"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!document.getElementById("zm")){const g=e.key=="ArrowRight"?"1":e.key=="ArrowLeft"?"-1":null;if(g){const a=app.querySelector('.gal [data-w="gal"][data-v="'+g+'"]');if(a)a.click()}}});
const shTxt=()=>{const h=app.querySelector("h1"),pt=document.getElementById("pt");return(h?h.textContent:"")+(pt?" — "+pt.textContent.trim():"")+" · "+BR+"\n"+location.href.split("#")[0]};
const prodx=()=>{if(S.view!="produit")return;const pp=app.querySelector(".pp");if(!pp||pp.dataset.xp)return;pp.dataset.xp=1;
 if(S.rid)rvAdd(S.rid);
 const h=pp.querySelector("h1");if(h)h.insertAdjacentHTML("afterend",'<div class="xsh"><button type="button" data-xp="wa">WhatsApp</button><button type="button" data-xp="cp">Copier le lien</button>'+(navigator.share?'<button type="button" data-xp="sh">Partager…</button>':"")+'</div>');
 const stk=pp.querySelector(".stk");if(stk){const m=stk.textContent.match(/(\d+)\s*disponible/);if(m&&+m[1]<=5&&+m[1]>0){stk.textContent="⚠ Plus que "+m[1]+" en stock !";stk.classList.add("xlow")}}
 const ib=pp.querySelector(".ib"),sh=pp.querySelector("[data-x=shop]");if(ib&&sh&&MBF.fee){const f=MBF.fee(sh.dataset.v);if(f>0)ib.insertAdjacentHTML("afterend",'<div class="xfee">🚚 Livraison estimée vers '+esc(D.ville)+' : <b>'+fmt(f)+'</b></div>')}
 const pab=pp.querySelector(".pab");if(pab){pab.insertAdjacentHTML("afterend",'<div class="xqq"><small>Question rapide au vendeur :</small>'+["Est-il toujours disponible ?","Quel est votre dernier prix ?","Livrez-vous à ma ville ?","Puis-je le voir avant d’acheter ?"].map(q=>'<button type="button" data-xp="q" data-v="'+q+'">'+q+'</button>').join("")+'</div>')}
 const d=[...pp.parentElement.querySelectorAll("h2")].find(x=>/^Description/.test(x.textContent));if(d&&d.nextElementSibling&&d.nextElementSibling.scrollHeight>170){const el=d.nextElementSibling;el.classList.add("xclamp");el.insertAdjacentHTML("afterend",'<button type="button" class="xl" data-xp="more">Voir plus</button>')}
 if(!app.querySelector(":scope>.xrv")){const r=rvHTML(S.rid,"Vus récemment");if(r)app.insertAdjacentHTML("beforeend",r)}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xp]");if(b){const k=b.dataset.xp;
  if(k=="wa")window.open("https://wa.me/?text="+encodeURIComponent(shTxt()),"_blank","noopener");
  else if(k=="cp"){try{navigator.clipboard.writeText(shTxt()).catch(()=>{})}catch(x){}b.textContent="Copié ✓";setTimeout(()=>b.textContent="Copier le lien",1800)}
  else if(k=="sh"){navigator.share({title:BR,text:shTxt()}).catch(()=>{})}
  else if(k=="more"){const el=b.previousElementSibling;el.classList.toggle("xclamp");b.textContent=el.classList.contains("xclamp")?"Voir plus":"Voir moins"}
  else if(k=="q"){const x=app.querySelector('[data-x="chat"]');if(x){x.click();setTimeout(()=>{const i=document.getElementById("mt");if(i){i.value=b.dataset.v;i.focus();i.dispatchEvent(new Event("input",{bubbles:true}))}},350)}}
  return}
});

/* ---- 08-global-ui.js ---- */
// Éléments globaux : retour en haut, hors ligne
/* ===== Global ===== */
const TOP=document.createElement("button");TOP.id="xtop";TOP.type="button";TOP.setAttribute("aria-label","Retour en haut");TOP.textContent="↑";document.body.append(TOP);
TOP.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});addEventListener("scroll",()=>TOP.classList.toggle("xshow",scrollY>700),{passive:true});
const OFF=document.createElement("div");OFF.id="xoff";OFF.textContent="Vous êtes hors ligne : vos données restent enregistrées sur cet appareil.";document.body.append(OFF);
const onl=()=>OFF.classList.toggle("xshow",!navigator.onLine);addEventListener("online",onl);addEventListener("offline",onl);onl();
const homeRV=()=>{if(S.view!="home"||app.querySelector(":scope>.xrv"))return;const a=app.querySelector(":scope>.amh")||app.querySelector(":scope>.trust");const r=rvHTML(null,"Vus récemment");if(a&&r)a.insertAdjacentHTML("afterend",r)};

/* ---- 09-filters-page.js ---- */
// Page Filtres façon Alibaba
/* ===== Filtres façon Alibaba ===== */
const PRE=[["Moins de 10 000","",10000],["10 000 – 50 000",10000,50000],["50 000 – 200 000",50000,200000],["200 000 – 500 000",200000,500000],["Plus de 500 000",500000,""]];
const fev=(el)=>{["input","change"].forEach(t=>el.dispatchEvent(new Event(t,{bubbles:true})))};
const frf=()=>{const q=()=>app.querySelector("[data-t=et]");if(q()){q().click();if(q())q().click()}};
const filx=()=>{if(S.view!="filtres")return;const fc=app.querySelector(".fc"),mn=$q("fmn"),mx=$q("fmx");if(!fc||!mn||!mx)return;
 if(!app.querySelector(":scope>.xfh")){const h=app.querySelector(":scope>h1");if(h)h.insertAdjacentHTML("beforebegin",'<div class="xfh"><b>Filtres</b><button type="button" data-xf="rst">Réinitialiser</button></div>')}
 mn.placeholder="Min";mx.placeholder="Max";
 const g=mn.closest(".g2");if(g&&!g.querySelector(".xdash")){g.classList.add("xprow");g.firstElementChild.insertAdjacentHTML("afterend",'<span class="xdash">—</span>');g.insertAdjacentHTML("afterend",'<div class="xcg xpre">'+PRE.map((p,i)=>'<button type="button" class="xc" data-xf="pre" data-i="'+i+'">'+p[0]+'</button>').join("")+'</div>')}
 const pv=(mn.value||"")+"|"+(mx.value||"");fc.querySelectorAll(".xpre .xc").forEach((b,i)=>b.classList.toggle("xon",pv==(PRE[i][1]+"|"+PRE[i][2])));
 let n=0;fc.querySelectorAll("select.fi").forEach(sel=>{if(sel.dataset.xc)return;sel.dataset.xc=1;sel.dataset.xid=++n;const o=[...sel.options],many=o.length>9;sel.classList.add("xhs");
  sel.insertAdjacentHTML("afterend",'<div class="xcg" data-for="'+sel.dataset.xid+'">'+o.map((x,i)=>'<button type="button" class="xc'+(sel.value==x.value?" xon":"")+(many&&i>=8&&sel.value!=x.value?" xh":"")+'" data-xf="chip" data-sel="'+sel.dataset.xid+'" data-v="'+esc(x.value)+'">'+esc(x.textContent)+'</button>').join("")+(many?'<button type="button" class="xc xmo" data-xf="more">Voir plus ⌄</button>':"")+'</div>')});
 const rs=app.querySelector("[data-t=rst]");if(rs){const bar=rs.parentElement;bar.classList.add("xfb");app.classList.add("xfp")}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xf]");if(!b)return;e.preventDefault();const k=b.dataset.xf;
 if(k=="chip"){const sel=app.querySelector('select[data-xid="'+b.dataset.sel+'"]');if(!sel)return;sel.value=b.dataset.v;fev(sel);const grp=b.parentElement;grp.querySelectorAll(".xc").forEach(c=>c.classList.toggle("xon",c==b));frf()}
 else if(k=="more"){const grp=b.parentElement;grp.classList.toggle("xexp");b.textContent=grp.classList.contains("xexp")?"Réduire ⌃":"Voir plus ⌄"}
 else if(k=="pre"){const p=PRE[+b.dataset.i],mn=$q("fmn"),mx=$q("fmx"),on=mn.value==String(p[1])&&mx.value==String(p[2]);mn.value=on?"":p[1];mx.value=on?"":p[2];fev(mn);fev(mx);b.parentElement.querySelectorAll(".xc").forEach(c=>c.classList.toggle("xon",c==b&&!on));frf()}
 else if(k=="rst"){const r=app.querySelector("[data-t=rst]");if(r)r.click()}});

/* ---- 10-filters-advanced-categories.js ---- */
// Filtres avancés (boutique, commande min, facettes) et page Catégories
const items=(q,id)=>R.filter(r=>!q||r.n.toLowerCase().includes(q)).map(r=>`<button class="amc-i ${r.id==id?"on":""}" data-ac="${r.id}">${r.n}</button>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-ac]");if(!b)return;S.ac=b.dataset.ac;const l=document.querySelector(".amc-l"),t=l?l.scrollTop:0;document.getElementById("app").innerHTML=V.rayons();const l2=document.querySelector(".amc-l");if(l2)l2.scrollTop=t});
document.addEventListener("input",e=>{if(e.target.id!="rq2")return;S.rq2=e.target.value;const l=document.querySelector(".amc-l");if(l)l.innerHTML=items(S.rq2.toLowerCase(),S.ac||R[0].id)});
/* ===== Filtres avancés + sous-catégories ===== */
const FF=()=>S.f=S.f||{min:"",max:"",ville:"",rayon:"",etat:"",note:"",gros:0,promo:0,a:{}};
const SORTS=[["r","Plus récents"],["a","Prix croissant"],["d","Prix décroissant"],["n","Mieux notés"],["p","Plus proches"]],MOQS=[["1","1 pièce"],["5","Jusqu’à 5 pièces"],["10","Jusqu’à 10 pièces"],["50","Jusqu’à 50 pièces"]];
const xch=(on,attrs,label,n)=>'<button type="button" class="xc'+(on?" xon":"")+'" '+attrs+'>'+label+(n!=null?' <i class="xn">'+n+'</i>':"")+'</button>';
const xgrp=(t,body)=>'<div class="fl xfs"><div class="xft">'+t+'</div><div class="xcg">'+body+'</div></div>';
const facets=()=>{const m={};P.forEach(p=>Object.entries(p.a||{}).forEach(([k,v])=>{if(!v)return;const o=m[k]=m[k]||{};o[v]=(o[v]||0)+1}));return Object.entries(m).map(([k,o])=>[k,Object.entries(o).sort((a,b)=>b[1]-a[1]),Object.values(o).reduce((a,b)=>a+b,0)]).filter(x=>x[1].length>=2).sort((a,b)=>b[2]-a[2]).slice(0,6)};
const filx2=()=>{if(S.view!="filtres")return;const fc=app.querySelector(".fc");if(!fc||!$q("fmn")||app.querySelector(":scope>.xfx"))return;const f=FF();
 const vs={};P.forEach(p=>vs[p.v]=(vs[p.v]||0)+1);const vend=f.vend||[];
 let h=xgrp("Trier par",SORTS.map(([k,l])=>xch((S.so||"r")==k,'data-xf="sort" data-v="'+k+'"',l)).join(""));
 h+=xgrp("Boutique",Object.entries(vs).sort((a,b)=>b[1]-a[1]).map(([v,n],i)=>xch(vend.includes(v),'data-xf="vend" data-v="'+esc(v)+'"',esc(v),n)).join(""));
 h+=xgrp("Commande minimale",MOQS.map(([k,l])=>xch(String(f.moq||"")==k,'data-xf="moq" data-v="'+k+'"',l)).join(""));
 h+=xgrp("Services",xch(!!f.top,'data-xf="top"',"Mis en avant"));
 if(!f.rayon)facets().forEach(([k,o])=>{const sel=(f.a&&f.a[k])||[],many=o.length>8;h+='<div class="fl xfs"><div class="xft">'+esc(k)+'</div><div class="xcg">'+o.map(([v,n],i)=>xch(sel.includes(v),'data-xf="fa" data-k="'+esc(k)+'" data-v="'+esc(v)+'"'+(many&&i>=8&&!sel.includes(v)?' style="display:none" data-xh="1"':''),esc(v),n)).join("")+(many?'<button type="button" class="xc xmo" data-xf="more2">Voir plus ⌄</button>':"")+'</div></div>'});
 fc.insertAdjacentHTML("afterend",'<div class="fc xfx">'+h+'</div>')};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xf]");if(!b)return;const k=b.dataset.xf,f=FF(),v=b.dataset.v;
 if(k=="sort"){S.so=v;frf()}
 else if(k=="vend"){const l=f.vend=f.vend||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);frf()}
 else if(k=="moq"){f.moq=String(f.moq||"")==v?"":v;frf()}
 else if(k=="top"){f.top=f.top?0:1;frf()}
 else if(k=="fa"){const a=f.a=f.a||{},l=a[b.dataset.k]=a[b.dataset.k]||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);frf()}
 else if(k=="more2"){const g=b.parentElement,ex=g.classList.toggle("xexp");g.querySelectorAll("[data-xh]").forEach(c=>c.style.display=ex?"":"none");b.textContent=ex?"Réduire ⌃":"Voir plus ⌄"}});
/* ----- Catégories façon Alibaba ----- */
const COLX={Noir:"#111827",Blanc:"#ffffff",Gris:"#9ca3af",Bleu:"#2563eb",Rouge:"#dc2626",Vert:"#16a34a",Jaune:"#facc15",Orange:"#f97316",Rose:"#ec4899",Marron:"#92400e",Beige:"#e7d3b5",Multicolore:"conic-gradient(#ef4444,#facc15,#22c55e,#3b82f6,#a855f7,#ef4444)"};
const hue=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%360;
const ini2=v=>{const m=String(v).match(/^\d+([.,]\d+)?/);return m?m[0]:String(v).replace(/[^A-Za-zÀ-ÿ0-9 ]/g,"").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()};
const tile=(rid,k,v)=>{const mp=P.filter(p=>p.r==rid&&(p.a||{})[k]==v).sort((a,b)=>(b.s||0)-(a.s||0)||b.id-a.id),n=mp.length,av=mp.length?'<span class="xsa xsp"><img '+IMG("assets/produits/"+mp[0].i+".webp")+' alt="" loading="lazy"></span>':k=="Couleur"&&COLX[v]?'<span class="xsa xsw" style="background:'+COLX[v]+'"></span>':'<span class="xsa" style="background:hsl('+hue(v)+' 80% 94%);color:hsl('+hue(v)+' 55% 32%)">'+esc(ini2(v))+'</span>';
 return'<button type="button" class="xst'+(n?"":" xz")+'" data-xk="tile" data-xrid="'+rid+'" data-xkey="'+esc(k)+'" data-xval="'+esc(v)+'">'+av+'<small>'+esc(v)+'</small>'+(n?'<em>'+n+'</em>':"")+'</button>'};
const crender=()=>{const id=R.some(r=>r.id==S.ac)?S.ac:R[0].id,cur=R.find(r=>r.id==id),ps=P.filter(p=>p.r==id),q=(S.rq2||"").toLowerCase(),sch=(MBF.SCH[id]||[]).slice(0,5);
 const groups=sch.map(([k,vs])=>'<section class="xsc"><div class="amc-h"><b>'+esc(k)+'</b><button type="button" data-xk="all" data-xrid="'+id+'">Tout voir ›</button></div><div class="xsg">'+[...vs].map((v,j)=>[v,P.filter(p=>p.r==id&&(p.a||{})[k]==v).length,j]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(([v],i)=>tile(id,k,v).replace('class="xst','class="xst'+(i>=6?" xsh":""))).join("")+(vs.length>6?'<button type="button" class="xst xsm" data-xk="more">Voir plus ⌄</button>':"")+'</div></section>').join("");
 return '<div class="search" style="max-width:none;margin-bottom:10px;padding-left:16px;background:var(--card)"><input id="rq2" placeholder="Rechercher une catégorie" value="'+(S.rq2||"").replace(/"/g,"&quot;")+'" aria-label="Rechercher une catégorie"></div>'
 +'<div class="amc"><nav class="amc-l">'+items(q,id)+'</nav><div class="amc-r"><div class="amc-ban"><img '+IMG("assets/rayons/rayon-"+id+".webp")+' alt=""><div><b>'+cur.n+'</b><small>'+ps.length+' annonce'+(ps.length>1?"s":"")+'</small></div></div>'
 +groups
 +'<div class="amc-h"><b>Produits populaires</b><button type="button" data-xk="all" data-xrid="'+id+'">Tout voir ›</button></div>'
 +(ps.length?'<div class="amc-g">'+ps.map(p=>'<div class="amc-t" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><span>'+esc(p.n)+'</span><b>'+fmt(p.p)+'</b></div>').join("")+'</div>':'<div class="amc-e">Pas encore d’annonce dans ce rayon.<button class="btn" data-go="vendre">Publier une annonce</button></div>')+'</div></div>'};
V.rayons=()=>crender();
const openSearch=(rid,k,v)=>{S.f={min:"",max:"",ville:"",rayon:rid,etat:"",note:"",gros:0,promo:0,a:k?{[k]:[v]}:{}};S.q="";S.sl=8;const b=document.createElement("button");b.dataset.go="search";document.body.append(b);b.click();b.remove()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xk]");if(!b)return;const k=b.dataset.xk;
 if(k=="tile")openSearch(b.dataset.xrid,b.dataset.xkey,b.dataset.xval);else if(k=="all")openSearch(b.dataset.xrid);
 else if(k=="more"){const g=b.parentElement,ex=g.classList.toggle("xexp");b.textContent=ex?"Réduire ⌃":"Voir plus ⌄"}});

/* ---- 11-account-settings.js ---- */
// Page Compte et Paramètres
/* ===== Compte et Paramètres façon Alibaba ===== */
const XI={help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8M12 17h.01"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8h14v-8M8 8a2.5 2.5 0 1 1 4-2c0 1-1 2-4 2zm8 0a2.5 2.5 0 1 0-4-2c0 1 1 2 4 2z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H4zM17 14h3v5h-3z"/>',cmp:'<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>'};
const xi=(n,s)=>{s=s||22;return XI[n]?'<svg class="i" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+XI[n]+'</svg>':I(n,s)};
const gov=v=>{const b=document.createElement("button");b.dataset.go=v;document.body.append(b);b.click();b.remove()};
const FAQ=[["Comment passer une commande ?","Ajoutez le produit au panier, puis envoyez votre demande au vendeur. Le paiement et la livraison se règlent directement avec lui."],["Comment contacter un vendeur ?","Sur la fiche produit, touchez « Discuter ici » : la discussion s’ouvre avec le vendeur. Vous devez être connecté."],["Comment publier une annonce ?","Avec un compte vendeur, touchez « Publier », choisissez un rayon, remplissez les informations et ajoutez vos photos."],["J’ai oublié mon mot de passe","Sur la page de connexion, touchez « Mot de passe oublié » puis répondez à votre question secrète."],["Qu’est-ce que le prix de gros ?","Certains vendeurs proposent des prix dégressifs : plus vous commandez de pièces, plus le prix à la pièce baisse."],["Comment éviter les arnaques ?","Ne payez jamais d’avance à un inconnu, rencontrez le vendeur dans un lieu public et vérifiez le produit avant de payer."],["Où sont enregistrées mes données ?","Sur cet appareil. Pensez à exporter une sauvegarde dans Paramètres › Données et confidentialité."]];
const mkd=(id,html)=>{const d=document.createElement("dialog");d.id=id;d.innerHTML='<div class="xr">'+html+'<div class="xb"><button type="button" class="btn" data-xm="close">Fermer</button></div></div>';d.addEventListener("click",e=>{if(e.target==d)d.close()});document.body.append(d);return d};
const HD=mkd("xhelp",'<h2>Centre d’aide</h2><div class="xfaq">'+FAQ.map(([q,a])=>"<details><summary>"+q+"</summary><p>"+a+"</p></details>").join("")+"</div>");
const AD=mkd("xabout",'<h2>À propos de '+BR+'</h2><p class="xabt">'+BR+' est le marché en ligne du Burkina Faso : achetez et vendez près de chez vous, produits, boutiques et services.</p><p class="xabt"><b>Version 1.0</b><br>Vos données (compte, annonces, commandes) sont enregistrées sur votre appareil.</p>');
const shareApp=()=>{const t="Découvrez "+BR+", le marché en ligne du Burkina Faso\n"+location.href.split("#")[0];if(navigator.share)navigator.share({title:BR,text:t}).catch(()=>{});else window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")};
const supportGo=()=>{const w=String((D.cfg||{}).wa||"").replace(/\D/g,"");if(w)window.open("https://wa.me/"+w,"_blank","noopener");else HD.showModal()};
const cmpte=()=>{const u=D.user,od=D.orders||[],cn=a=>od.filter(o=>a.includes(o.s)).length,sel=u.role&&u.role!=="Acheteur",vus=(D.vus||[]).map(id=>P.find(p=>p.id==id)).filter(Boolean);
 const rs=new Set([...vus,...(S.fav||[]).map(id=>P.find(p=>p.id==id)).filter(Boolean)].map(p=>p.r));let rec=P.filter(p=>rs.has(p.r)&&!vus.includes(p));rec=[...rec,...[...P].filter(p=>!rec.includes(p)&&!vus.includes(p)).sort((a,b)=>(b.s||0)-(a.s||0))].slice(0,8);
 const ini=((u.nom||"?").split(/\s+/).map(w=>w[0]).join("").slice(0,2)).toUpperCase();
 const mc=(n,b)=>b?'<i class="xmbd">'+b+'</i>':"";
 const ordBtn=(ic,l,v,n)=>'<button type="button" data-xm="ord" data-v="'+v+'"><span class="xmi2">'+xi(ic,24)+mc(0,n)+'</span><small>'+l+'</small></button>';
 const svc=[["messages","msg","Messagerie"],["favs","heart","Favoris"],["adresses","pin","Adresses"],["notifs","bell","Notifications"],["avis","star","Mes avis"],["prix","trend","Suivi des prix"],["compare","cmp","Comparateur"],["mesdevis","file","Mes devis"],["recherches","search","Recherches"],["_share","gift","Parrainer un ami"],["_help","help","Centre d’aide"],["reglages","cog","Paramètres"]];
 const row=(ic,t,s,a)=>'<button type="button" class="xmr" '+a+'>'+xi(ic,20)+'<span><b>'+t+'</b>'+(s?'<small>'+s+'</small>':"")+'</span>'+I("chevr",16)+'</button>';
 return '<section class="xme"><div class="xmh"><div class="xmt"><button type="button" data-go="reglages" aria-label="Paramètres">'+I("cog",22)+'</button><button type="button" data-go="notifs" aria-label="Notifications">'+I("bell",22)+'</button></div>'
 +'<div class="xmu"><div class="xmav">'+esc(ini)+'</div><div class="xmin"><b>'+esc(u.nom||"")+'</b><div class="xmb"><span>'+(sel?"Vendeur":"Acheteur")+'</span><span>'+I("pin",12)+" "+esc(u.ville||D.ville||"")+'</span></div><button type="button" class="xml" data-xm="prof">Modifier mon profil ›</button></div></div>'
 +'<div class="xmst"><button type="button" data-go="favs"><b>'+(S.fav||[]).length+'</b><small>Favoris</small></button><button type="button" data-go="boutiques"><b>'+(D.follow||[]).length+'</b><small>Boutiques suivies</small></button><button type="button" data-xm="vus"><b>'+vus.length+'</b><small>Vus récemment</small></button><button type="button" data-go="avis"><b>'+(D.rev||[]).filter(r=>r.by==u.nom).length+'</b><small>Mes avis</small></button></div></div>'
 +'<div class="xmc"><div class="xmch"><b>Mes commandes</b><button type="button" data-xm="ord" data-v="Toutes">Voir tout ›</button></div><div class="xmos">'+ordBtn("clock","En cours","En cours",cn(["Envoyée","Confirmée"]))+ordBtn("truck","Expédiées","En cours",cn(["Expédiée"]))+ordBtn("check","Terminées","Terminées",0)+ordBtn("x","Annulées","Annulées",0)+'<button type="button" data-go="mesdevis"><span class="xmi2">'+xi("file",24)+mc(0,(D.quotes||[]).filter(q=>q.by==u.nom).length)+'</span><small>Devis</small></button></div></div>'
 +'<div class="xmc"><div class="xmch"><b>Mes services</b></div><div class="xmsv">'+svc.map(([go,ic,l])=>'<button type="button" '+(go=="_share"?'data-xm="share"':go=="_help"?'data-xm="help"':'data-go="'+go+'"')+'><span class="xmi2">'+xi(ic,24)+'</span><small>'+l+'</small></button>').join("")+'</div></div>'
 +(sel?'<button type="button" class="xmsl" data-go="tableau"><span>'+xi("store",26)+'</span><div><b>Mon espace vendeur</b><small>Tableau de bord, annonces et commandes reçues</small></div>'+I("chevr",18)+'</button>':'<button type="button" class="xmsl" data-go="vendre"><span>'+xi("store",26)+'</span><div><b>Vendez sur '+BR+'</b><small>Ouvrez votre boutique gratuitement</small></div>'+I("chevr",18)+'</button>')
 +(vus.length?'<div class="xmc" id="xvus"><div class="xmch"><b>Vus récemment</b></div><div class="xrr">'+vus.slice(0,8).map(p=>'<div class="amc-t xrt" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><b>'+fmt(p.p)+'</b><span>'+esc(p.n)+'</span></div>').join("")+'</div></div>':"")
 +'<div class="xmc"><div class="xmch"><b>Recommandés pour vous</b></div><div class="xrec">'+rec.map(p=>'<div class="xrc" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><span>'+esc(p.n)+'</span><b>'+fmt(p.p)+'</b><small>'+esc(p.c||"")+'</small></div>').join("")+'</div></div>'
 +'<div class="xmc xmlist">'+row("help","Centre d’aide","Questions fréquentes",'data-xm="help"')+row("headset","Contacter le support","",'data-xm="support"')+row("file","Conditions d’utilisation","",'data-xm="rules"')+row("info","À propos de "+BR,"Version 1.0",'data-xm="about"')+'</div>'
 +'<button type="button" class="xmout" data-a="out">'+I("logout",18)+' Se déconnecter</button></section>'};
const c0=V.compte;V.compte=()=>need(()=>{const old=c0(),i=old.indexOf("<h2>Sauvegarde</h2>");return cmpte()+(i>0?'<div class="xmdata">'+old.slice(i)+'</div>':"")});
/* ----- Paramètres : liste ----- */
const sw=(on,k)=>'<span class="xsw2'+(on?" xon":"")+'" data-xm="sw" data-v="'+k+'" role="switch" aria-checked="'+(!!on)+'" tabindex="0"><i></i></span>';
const hrow=(ic,t,sub,attr,right)=>'<div class="xhr" '+attr+'><span class="xhi">'+xi(ic,20)+'</span><span class="xht"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':"")+'</span>'+(right||I("chevr",16))+'</div>';
const hub=()=>{const u=D.user,pf=D.pref||{},sel=u.role&&u.role!=="Acheteur",dark=document.documentElement.dataset.theme=="dark";
 return '<h1 class="xhh">Paramètres</h1><input id="impf" type="file" accept="application/json" hidden>'
 +'<div class="xhg"><div class="xhgt">Compte</div>'+hrow("user","Informations du compte",esc(u.email||""),'data-xm="tab" data-v="Compte"')+hrow("users","Profil public","",'data-xm="tab" data-v="Profil"')+(sel?hrow("store","Ma boutique","",'data-xm="tab" data-v="Boutique"'):"")+hrow("lock","Sécurité du compte","Mot de passe",'data-xm="tab" data-v="Sécurité"')+hrow("pin","Adresses de livraison",(D.addr||[]).length+" enregistrée(s)",'data-go="adresses"')+hrow("wallet","Paiement mobile",esc(pf.pay||""),'data-xm="tab" data-v="Compte"')+'</div>'
 +'<div class="xhg"><div class="xhgt">Préférences</div>'+hrow("globe","Langue",esc(pf.lang||"Français"),'data-xm="tab" data-v="Compte"')+hrow("package","Notifications de commandes","",'',sw(pf.nc,"nc"))+hrow("msg","Notifications de messages","",'',sw(pf.nm,"nm"))+hrow("moon","Mode sombre","",'',sw(dark,"dark"))+'</div>'
 +'<div class="xhg"><div class="xhgt">Données et confidentialité</div>'+hrow("flag","Utilisateurs bloqués",(D.blk||[]).length+" bloqué(s)",'data-go="compte"')+hrow("file","Exporter mes données","",'data-l="exp"')+hrow("copy","Importer une sauvegarde","",'data-l="imp"')+'<div class="xhr xdng" data-l="wipe"><span class="xhi">'+I("trash",20)+'</span><span class="xht"><b>Supprimer toutes mes données</b></span>'+I("chevr",16)+'</div></div>'
 +'<div class="xhg"><div class="xhgt">Aide et informations</div>'+hrow("help","Centre d’aide","",'data-xm="help"')+hrow("headset","Contacter le support","",'data-xm="support"')+hrow("file","Conditions d’utilisation","",'data-xm="rules"')+hrow("share","Partager "+BR,"",'data-xm="share"')+hrow("info","À propos","Version 1.0",'data-xm="about"')+'</div>'
 +'<button type="button" class="xmout" data-a="out">'+I("logout",18)+' Se déconnecter</button>'};
const r0s=V.reglages;V.reglages=()=>need(()=>S.xh===false?r0s():hub());
const acctx=()=>{if(S.view!="reglages")S.xh=true;else if(S.xh===false&&!app.querySelector(":scope>.xsbk")){const h=app.querySelector(":scope>h1");(h||app.firstElementChild).insertAdjacentHTML("beforebegin",'<div class="xsbk"><button type="button" data-xm="hub">'+I("back",18)+' Paramètres</button></div>')}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xm]");if(!b)return;const k=b.dataset.xm,v=b.dataset.v;
 if(k=="ord"){S.ot=v;gov("commandes")}
 else if(k=="prof"){S.xh=false;gov("reglages");const t=app.querySelector('[data-a=rtab][data-v="Profil"]');if(t)t.click()}
 else if(k=="tab"){S.xh=false;gov("reglages");{const t=app.querySelector('[data-a=rtab][data-v="'+v+'"]');if(t)t.click()}}
 else if(k=="hub"){S.xh=true;gov("reglages")}
 else if(k=="vus"){const t=document.getElementById("xvus");if(t)t.scrollIntoView({behavior:"smooth",block:"center"})}
 else if(k=="help")HD.showModal();else if(k=="about")AD.showModal();else if(k=="rules")document.getElementById("xrules").showModal();
 else if(k=="support")supportGo();else if(k=="share")shareApp();else if(k=="close")b.closest("dialog").close();
 else if(k=="sw"){D.pref=D.pref||{};if(v=="dark"){const t=document.getElementById("th");if(t)t.click();b.classList.toggle("xon",document.documentElement.dataset.theme=="dark")}else{D.pref[v]=!D.pref[v];sv_();b.classList.toggle("xon",!!D.pref[v])}b.setAttribute("aria-checked",b.classList.contains("xon"))}});
const sv_=()=>MBF.sv();

/* ---- 12-shopping-live.js ---- */
// Shopping en direct (live de vente)
/* ===== Shopping en direct ===== */
const LVN="Shopping en direct",LVL="shopping en direct",lvLogo='<span class="xlg0">Shopping <b>en direct</b></span>';
D.lives=D.lives||[];D.lvRem=D.lvRem||[];D.lives.forEach(l=>{if(l.st=="live")l.st="ended"});
const LVC=("BroadcastChannel" in window)?new BroadcastChannel("mbf-live"):null;
const LV={host:null,stream:null,pcs:{},rec:null,chunks:[],remote:{},vid:Math.random().toString(36).slice(2,9),vpc:null,vq:[],mode:null,cur:null,hbT:null,tmT:null,joinT:null,facing:"user",st:{peak:0,likes:0,comments:0,carts:0},tries:0,seen:{},tap:0};
window.MBF.LV=LV;
const lvSend=m=>{try{LVC&&LVC.postMessage(m)}catch(e){}};
const lvMe=()=>D.user?D.user.nom:"Invité",lvShop=()=>MBF.shop(),lvProd=id=>P.find(p=>p.id==id);
const lvAlive=()=>{const n=Date.now(),l=Object.values(LV.remote).filter(x=>!x.ended&&n-x.hb<9000);if(LV.host)l.unshift(Object.assign({},LV.host,{hb:n,viewers:lvCount(),likes:LV.st.likes,local:1}));return l};
const lvCount=()=>Object.values(LV.pcs).filter(pc=>pc.connectionState=="connected").length;
const IC=(p,s)=>'<svg class="i" width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const LI=(n,s)=>({cam:IC('<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l6-3v10l-6-3z"/>',s),flip:IC('<path d="M4 8a8 8 0 0 1 14-2M20 4v4h-4M20 16a8 8 0 0 1-14 2M4 20v-4h4"/>',s),mic:IC('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',s),bag:IC('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',s),smile:IC('<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',s)})[n];
/* --- messages entre onglets --- */
const lvRefresh=()=>{if(S.view=="lives"&&!LV.mode)lvRefreshList();lvBadges()};
if(LVC)LVC.onmessage=async e=>{const m=e.data||{};
 if(m.t=="hb"){if(m.ended){delete LV.remote[m.id]}else LV.remote[m.id]=Object.assign({},m,{hb:Date.now()});if(LV.mode=="view"&&LV.cur&&LV.cur.id==m.id&&!m.ended){const keep=LV.cur.items;LV.cur=Object.assign(LV.cur,m);LV.cur.items=(m.items||[]).map(x=>{const o=keep&&keep.find(y=>y.id==x.id);return o&&o.img?Object.assign({},x,{img:o.img}):x});lvViewMeta()}lvRefresh();return}
 if(m.id!=(LV.cur&&LV.cur.id))return;
 if(LV.mode=="host"){
  if(m.t=="join"){if(!LV.seen[m.vid]){LV.seen[m.vid]=1;const t=(m.name||"Un spectateur")+" a rejoint le live";lvFeed("",t,1);lvSend({t:"sys",id:m.id,text:t})}lvSend({t:"items",id:m.id,vid:m.vid,items:LV.host.items,pin:LV.host.pin});lvOffer(m.vid)}
  else if(m.t=="answer"){const pc=LV.pcs[m.vid];if(pc)try{await pc.setRemoteDescription(m.sdp)}catch(x){}}
  else if(m.t=="ice"&&m.from=="v"){const pc=LV.pcs[m.vid];if(pc)try{await pc.addIceCandidate(m.c)}catch(x){}}
  else if(m.t=="leave"){const pc=LV.pcs[m.vid];if(pc){pc.close();delete LV.pcs[m.vid]}lvHostMeta()}
  else if(m.t=="chat"){LV.st.comments++;lvFeed(m.name,m.text)}
  else if(m.t=="like"){LV.st.likes++;lvHeart("❤");lvHostMeta()}
  else if(m.t=="react")lvHeart(m.e);
  else if(m.t=="cart"){LV.st.carts++}
  else if(m.t=="want"){LV.st.carts++;const t="🛒 "+m.name+" veut : "+m.item;lvFeed("",t,1);lvSend({t:"sys",id:m.id,text:t})}}
 else if(LV.mode=="view"){
  if(m.t=="offer"&&m.vid==LV.vid)lvAnswer(m);
  else if(m.t=="ice"&&m.from=="h"&&m.vid==LV.vid){if(LV.vpc&&LV.vpc.remoteDescription)try{await LV.vpc.addIceCandidate(m.c)}catch(x){}else LV.vq.push(m.c)}
  else if(m.t=="chat"){if(m.rel&&m.name==lvMe()&&m.fromme)return;lvFeed(m.name,m.text)}
  else if(m.t=="sys")lvFeed("",m.text,1);
  else if(m.t=="like")lvHeart("❤");else if(m.t=="react")lvHeart(m.e);
  else if(m.t=="pin"){LV.cur.pin=m.pid;lvPin()}
  else if(m.t=="items"&&(!m.vid||m.vid==LV.vid)){LV.cur.items=m.items;if(m.pin)LV.cur.pin=m.pin;lvPin();lvBagRefresh()}
  else if(m.t=="pinc")lvPinC(m.name,m.text);
  else if(m.t=="end")lvEnded()}};
/* --- WebRTC hôte / spectateur --- */
const lvOffer=async vid=>{const id=LV.cur.id;if(LV.pcs[vid])try{LV.pcs[vid].close()}catch(x){}
 const pc=new RTCPeerConnection({iceServers:[]});LV.pcs[vid]=pc;LV.stream.getTracks().forEach(t=>pc.addTrack(t,LV.stream));
 pc.onicecandidate=e=>{if(e.candidate)lvSend({t:"ice",id,vid,from:"h",c:e.candidate.toJSON()})};pc.onconnectionstatechange=()=>{if(["failed","closed"].includes(pc.connectionState))delete LV.pcs[vid];LV.st.peak=Math.max(LV.st.peak,lvCount());lvHostMeta()};
 const o=await pc.createOffer();await pc.setLocalDescription(o);lvSend({t:"offer",id,vid,sdp:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}})};
const lvAnswer=async m=>{if(LV.vpc)try{LV.vpc.close()}catch(x){}const pc=LV.vpc=new RTCPeerConnection({iceServers:[]}),v=document.getElementById("xlvid");LV.vq=[];
 pc.ontrack=e=>{v.srcObject=e.streams[0];v.play().catch(()=>{});const mg=document.getElementById("xlmsg");if(mg)mg.hidden=true;clearInterval(LV.joinT)};
 pc.onicecandidate=e=>{if(e.candidate)lvSend({t:"ice",id:LV.cur.id,vid:LV.vid,from:"v",c:e.candidate.toJSON()})};
 await pc.setRemoteDescription(m.sdp);for(const c of LV.vq)try{await pc.addIceCandidate(c)}catch(x){}LV.vq=[];
 const a=await pc.createAnswer();await pc.setLocalDescription(a);lvSend({t:"answer",id:LV.cur.id,vid:LV.vid,sdp:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}})};
/* --- interface commune --- */
const lvOv=html=>{let o=document.getElementById("xlv");if(!o){o=document.createElement("div");o.id="xlv";document.body.append(o);document.body.classList.add("xlock")}o.innerHTML=html;return o};
const lvClean=()=>{clearInterval(LV.hbT);clearInterval(LV.tmT);clearInterval(LV.joinT);Object.values(LV.pcs).forEach(pc=>{try{pc.close()}catch(x){}});LV.pcs={};LV.seen={};if(LV.vpc){try{LV.vpc.close()}catch(x){}LV.vpc=null}if(LV.stream){LV.stream.getTracks().forEach(t=>t.stop());LV.stream=null}if(LV.rec&&LV.rec.state!="inactive")try{LV.rec.stop()}catch(x){}};
const lvClose=()=>{if(LV.mode=="view")lvSend({t:"leave",id:LV.cur&&LV.cur.id,vid:LV.vid});lvClean();LV.mode=null;LV.cur=null;LV.host=null;const o=document.getElementById("xlv");if(o)o.remove();document.body.classList.remove("xlock");gov(S.view)};
const lvFeed=(n,t,sys)=>{const f=document.getElementById("xlfeed");if(!f)return;f.insertAdjacentHTML("beforeend",sys?'<div class="xlm sys">'+esc(t)+'</div>':'<div class="xlm" data-xl="'+(LV.mode=="host"?"pinc":"")+'" data-n="'+esc(n)+'" data-t="'+esc(t)+'"><b>'+esc(n)+'</b> '+esc(t)+'</div>');while(f.children.length>40)f.firstChild.remove();f.scrollTop=f.scrollHeight};
const lvHeart=e=>{const o=document.getElementById("xlv");if(!o)return;const h=document.createElement("i");h.className="xlhr";h.textContent=e||"❤";h.style.right=(14+Math.random()*60)+"px";o.append(h);setTimeout(()=>h.remove(),1800)};
const LVPH="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='80' height='80' fill='%23fff1e6'/><text x='40' y='54' font-size='36' text-anchor='middle'>🛍</text></svg>";
const lvAttr=it=>it.img?'src="'+it.img+'"':lvProd(it.id)?IMG("assets/produits/"+lvProd(it.id).i+".webp"):'src="'+LVPH+'"';
const lvItems=()=>(LV.cur&&LV.cur.items)||[];
const mkItem=p=>({id:p.id,n:p.n,p:p.p,old:p.old||0,stock:p.stock,cat:1});
const lvDisc=it=>it.old&&it.old>it.p?Math.round((1-it.p/it.old)*100):0;
const lvCard2=it=>{const d=lvDisc(it);return '<img '+lvAttr(it)+' alt=""><div><small>En vedette'+(it.stock!=null&&it.stock<=5&&it.stock>0?' · plus que '+it.stock+' !':'')+'</small><b>'+esc(it.n)+'</b><span>'+fmt(it.p)+(d?' <s>'+fmt(it.old)+'</s> <em>-'+d+'%</em>':'')+'</span></div><button type="button" data-xl="'+(it.cat&&lvProd(it.id)?'cart':'want')+'" data-pid="'+it.id+'">'+(it.cat&&lvProd(it.id)?'Ajouter':'Je le veux')+'</button>'};
const lvShrink=(f,max)=>new Promise(res=>{if(!f)return res("");const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,(max||640)/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.72))};im.onerror=()=>res("");im.src=r.result};r.onerror=()=>res("");r.readAsDataURL(f)});
const lvRange=l=>l.pmin?(l.pmax&&l.pmax>l.pmin?"De "+fmt(l.pmin)+" à "+fmt(l.pmax):"Dès "+fmt(l.pmin)):"";
const lvInfo=l=>(l.cats||[]).map(id=>'<span>'+esc((R.find(r=>r.id==id)||{}).n||id)+'</span>').join("")+(lvRange(l)?'<span class="xlpx">'+lvRange(l)+'</span>':"");
const lvCover=l=>l.thumb?'src="'+l.thumb+'"':(l.items&&l.items[0])?lvAttr(l.items[0]):IMG("assets/rayons/rayon-"+((l.cats||[])[0]||"telephones")+".webp");
const lvFull=()=>(LV.host?LV.host.items:[]);
const lvPin=()=>{const b=document.getElementById("xlpin");if(!b||!LV.cur)return;const its=lvItems(),it=its.find(x=>x.id==LV.cur.pin)||its[0];b.innerHTML=it?lvCard2(it):""};
const lvTray=l=>(l.items||[]).map(it=>'<button type="button" data-xl="pin" data-pid="'+it.id+'" class="'+(l.pin==it.id?"xon":"")+'"><img '+lvAttr(it)+' alt=""><small>'+esc(it.n)+'</small><small class="xtp">'+fmt(it.p)+'</small></button>').join("");
const lvPinC=(n,t)=>{const b=document.getElementById("xlpc");if(b)b.innerHTML=t?'📌 <b>'+esc(n)+'</b> '+esc(t):""};
const lvViewMeta=()=>{const c=LV.cur,s=document.getElementById("xlsub"),t=document.getElementById("xlttl");if(s)s.textContent=(c.viewers||0)+" spectateur"+((c.viewers||0)>1?"s":"")+" · ❤ "+(c.likes||0);if(t)t.textContent=c.title||"";const inf=document.getElementById("xlinfo");if(inf)inf.innerHTML=lvInfo(c);lvPin()};
const lvHostMeta=()=>{const s=document.getElementById("xlsub");if(s)s.textContent=lvCount()+" spectateur"+(lvCount()>1?"s":"")+" · ❤ "+LV.st.likes};
const lvBeat=()=>{if(!LV.host)return;lvSend({t:"hb",id:LV.host.id,title:LV.host.title,shop:LV.host.shop,items:LV.host.items.map(({img,...r})=>r),pin:LV.host.pin,cats:LV.host.cats,pmin:LV.host.pmin,pmax:LV.host.pmax,thumb:LV.host.thumb,viewers:lvCount(),likes:LV.st.likes,started:LV.host.started,by:LV.host.by})};
const lvPush=()=>{lvSend({t:"items",id:LV.host.id,items:LV.host.items,pin:LV.host.pin});lvBeat()};
const lvDur=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+" h ":"")+m+" min "+(s%60)+" s"};
const lvFol=sh=>(D.follow||[]).includes(sh);
const lvBagHTML=l=>(l.items||[]).map(it=>{const d=lvDisc(it),ok=it.cat&&lvProd(it.id);return '<div class="xlbi"><img '+lvAttr(it)+' alt=""><div><b>'+esc(it.n)+'</b><span>'+fmt(it.p)+(d?' <s>'+fmt(it.old)+'</s> <em>-'+d+'%</em>':'')+'</span>'+(it.stock!=null?'<small>'+(it.stock>0?it.stock+' en stock':'Épuisé')+'</small>':'')+'</div><button type="button" data-xl="'+(ok?"cart":"want")+'" data-pid="'+it.id+'">'+(ok?"Ajouter":"Je le veux")+'</button></div>'}).join("")||'<small>Aucun produit pour le moment.</small>';
const lvBagRefresh=()=>{const b=document.getElementById("xlbag");if(!b||!LV.cur)return;const n=(LV.cur.items||[]).length;b.querySelector(".xlbs").innerHTML='<div class="xlbh"><b>Produits du live ('+n+')</b><button type="button" data-xl="bagx">✕</button></div>'+lvBagHTML(LV.cur);const c=document.querySelector(".xlbg2 i");if(c)c.textContent=n};
/* --- salle spectateur --- */
const lvWatch=id=>{const l=lvAlive().find(x=>x.id==id);if(!l)return;if(LV.mode=="view"){lvSend({t:"leave",id:LV.cur.id,vid:LV.vid});if(LV.vpc){try{LV.vpc.close()}catch(x){}LV.vpc=null}clearInterval(LV.joinT)}if(l.local)return lvHostOpen();LV.mode="view";LV.cur=Object.assign({},l);const n=(l.items||[]).length,multi=lvAlive().filter(x=>!x.local).length>1;
 lvOv('<video id="xlvid" class="xlvid" autoplay playsinline muted></video><div id="xlmsg" class="xlmsg">Connexion au live…</div><div class="xltop"><div class="xlsh"><b class="xlav">'+esc((l.shop||"?").slice(0,2).toUpperCase())+'</b><div><b>'+esc(l.shop||"")+'</b><small id="xlsub"></small></div><button type="button" class="xlfo'+(lvFol(l.shop)?" on":"")+'" data-xl="follow">'+(lvFol(l.shop)?"Suivi ✓":"+ Suivre")+'</button></div><span class="xlbadge">● EN DIRECT</span><button type="button" class="xlx" data-xl="sharel" aria-label="Partager">'+I("share",18)+'</button><button type="button" class="xlx" data-xl="unmute" aria-label="Son">🔇</button><button type="button" class="xlx" data-xl="close" aria-label="Quitter">✕</button></div><div class="xlttl" id="xlttl"></div><div class="xlinfo" id="xlinfo"></div><div class="xlpc" id="xlpc"></div><div id="xlfeed" class="xlfeed"></div><div id="xlpin" class="xlpin"></div><div class="xlrx" id="xlrx" hidden>'+["🔥","👏","😍","😂","💰"].map(e=>'<button type="button" data-xl="react" data-e="'+e+'">'+e+'</button>').join("")+'</div><div class="xlcb"><input id="xlin" placeholder="Dites quelque chose…" autocomplete="off"><button type="button" class="xlsd" data-xl="send" aria-label="Envoyer">➤</button><button type="button" data-xl="rxt" aria-label="Réactions">'+LI("smile",22)+'</button><button type="button" class="xlbg2" data-xl="bag" aria-label="Produits du live">'+LI("bag",22)+'<i>'+n+'</i></button><button type="button" data-xl="like" aria-label="J’aime">❤</button></div><div class="xlbag" id="xlbag" hidden><div class="xlbs"><div class="xlbh"><b>Produits du live ('+n+')</b><button type="button" data-xl="bagx">✕</button></div>'+lvBagHTML(l)+'</div></div>'+(multi?'<div class="xlhint">Glissez vers le haut pour un autre live ↑</div>':""));
 lvViewMeta();lvFeed("","Bienvenue ! Ajoutez les produits au panier directement depuis le live.",1);LV.tries=0;const join=()=>{if(++LV.tries>7){const m=document.getElementById("xlmsg");if(m&&!m.hidden)m.textContent="Vidéo indisponible sur cet appareil. Les lives publics demandent un serveur de streaming. Le chat reste actif.";clearInterval(LV.joinT);return}lvSend({t:"join",id:l.id,vid:LV.vid,name:lvMe()})};join();LV.joinT=setInterval(join,2000);setTimeout(()=>{const h=document.querySelector(".xlhint");if(h)h.remove()},4000)};
const lvSwitch=d=>{if(LV.mode!="view")return;const al=lvAlive().filter(x=>!x.local);if(al.length<2)return;const i=al.findIndex(x=>x.id==LV.cur.id),nx=al[(i+d+al.length)%al.length];if(nx&&nx.id!=LV.cur.id)lvWatch(nx.id)};
const lvEnded=()=>{const o=document.getElementById("xlv");if(!o)return;clearInterval(LV.joinT);lvOv('<div class="xlend"><h2>Le live est terminé</h2><p>Merci d’avoir suivi cette vente en direct.</p><button type="button" class="btn" data-xl="close">Fermer</button></div>')};
/* --- salle vendeur --- */
const lvHostOpen=()=>{const l=LV.host;LV.mode="host";LV.cur=l;
 lvOv('<video id="xlvid" class="xlvid" autoplay playsinline muted></video><div class="xltop"><div class="xlsh"><b class="xlav">'+esc((l.shop||"?").slice(0,2).toUpperCase())+'</b><div><b>'+esc(l.shop)+'</b><small id="xlsub"></small></div></div><span class="xlbadge">● EN DIRECT <i id="xltm">0:00</i></span><button type="button" class="xlx" data-xl="stop" aria-label="Terminer">✕</button></div><div class="xlttl">'+esc(l.title)+'</div><div class="xlinfo" id="xlinfo">'+lvInfo(l)+'</div><div class="xlpc" id="xlpc"></div><div id="xlfeed" class="xlfeed"></div><div class="xltray" id="xltray">'+lvTray(l)+'</div><div id="xlpin" class="xlpin"></div><div class="xlhc"><button type="button" class="xlpl" data-xl="addp" aria-label="Ajouter un produit">＋</button><button type="button" data-xl="mic" aria-label="Micro">'+LI("mic")+'</button><button type="button" data-xl="cam" aria-label="Caméra">'+LI("cam")+'</button><button type="button" data-xl="flip" aria-label="Retourner la caméra">'+LI("flip")+'</button><button type="button" data-xl="sharel" aria-label="Partager">'+I("share",20)+'</button></div><div class="xlhint">Touchez un commentaire pour l’épingler · ＋ pour ajouter un produit</div>');
 document.getElementById("xlvid").srcObject=LV.stream;lvPin();lvHostMeta();
 LV.hbT=setInterval(lvBeat,3000);lvBeat();LV.tmT=setInterval(()=>{const t=document.getElementById("xltm");if(t){const s=Math.floor((Date.now()-l.started)/1000);t.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}},1000);setTimeout(()=>{const h=document.querySelector(".xlhint");if(h)h.remove()},5000)};
const lvStop=()=>{const l=LV.host;if(!l)return lvClose();lvSend({t:"end",id:l.id});lvSend({t:"hb",id:l.id,ended:1});const rec=LV.rec;const fin=()=>{const blob=LV.chunks.length?new Blob(LV.chunks,{type:"video/webm"}):null;l.st="ended";l.ended=Date.now();Object.assign(l,{peak:LV.st.peak,likes:LV.st.likes,comments:LV.st.comments,carts:LV.st.carts});MBF.sv();lvClean();const url=blob?URL.createObjectURL(blob):"";
  lvOv('<div class="xlend"><h2>Live terminé</h2><div class="xlstat"><div><b>'+lvDur(l.ended-l.started)+'</b><small>durée</small></div><div><b>'+l.peak+'</b><small>pic de spectateurs</small></div><div><b>'+l.likes+'</b><small>cœurs</small></div><div><b>'+l.comments+'</b><small>commentaires</small></div><div><b>'+l.carts+'</b><small>ajouts au panier</small></div></div>'+(url?'<a class="btn o" id="xldl" href="'+url+'" download="live-'+esc(l.shop)+'.webm">Télécharger l’enregistrement</a>':"")+'<button type="button" class="btn" data-xl="close">Terminer</button></div>');LV.mode=null;LV.cur=null;LV.host=null;lvRefresh()};
 if(rec&&rec.state!="inactive"){rec.onstop=fin;try{rec.stop()}catch(x){fin()}}else fin()};
/* --- lancer un live --- */
const lvSetup=()=>{const sh=lvShop(),ps=P.filter(p=>p.v==sh);LV.cov="";lvOv('<div class="xlsetup"><button type="button" class="xlx dark" data-xl="close" aria-label="Fermer">✕</button><h2>Lancer un '+LVL+'</h2><p class="xlsub2">Dites simplement ce que vous vendez : les gens verront à peu près ce qui les attend avant d’entrer. Vous pourrez présenter vos produits un par un pendant le direct.</p><label class="fl">Titre du direct <small>(facultatif)</small><input class="fi" id="xlt" maxlength="80" placeholder="Direct de '+esc(sh)+'"></label><div class="fl">Que vendez-vous ? <small>(1 à 3 catégories)</small></div><div class="xcg" id="xlcats">'+R.map((r,i)=>'<button type="button" class="xc'+(i>=8?" xh":"")+'" data-xl="tc" data-rid="'+r.id+'">'+esc(r.n)+'</button>').join("")+'<button type="button" class="xc xmo" data-xf="more">Voir plus ⌄</button></div><div class="fl">Vos prix <small>(en F CFA)</small></div><div class="xlapg"><label class="fl">À partir de<input class="fi" id="xlpmin" inputmode="numeric" placeholder="5 000"></label><label class="fl">Jusqu’à <small>(facultatif)</small><input class="fi" id="xlpmax" inputmode="numeric" placeholder="50 000"></label></div><div class="fl">Photo de couverture <small>(facultatif)</small></div><div class="xlapw"><div class="xlprev" id="xlcovp"><span>📷<br>Une photo de vos produits</span></div><div class="xlapb"><button type="button" class="btn o" data-xl="covpick">📷 Prendre / choisir</button></div></div><input type="file" id="xlcov" accept="image/*" hidden><div class="fl">Quand ?</div><div class="xcg"><button type="button" class="xc xon" data-xl="when" data-v="now">Maintenant</button><button type="button" class="xc" data-xl="when" data-v="later">Programmer</button></div><label class="fl" id="xlwl" hidden>Date et heure<input class="fi" id="xld" type="datetime-local"></label>'+(ps.length?'<div class="fl">Produits déjà en ligne à présenter <small>(facultatif)</small></div><div class="xlpl2" id="xlps">'+ps.map(p=>'<button type="button" class="xlpr" data-xl="tp" data-pid="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><span><b>'+esc(p.n)+'</b><small>'+fmt(p.p)+(p.stock!=null?' · '+p.stock+' en stock':'')+'</small></span><i class="xlck"></i></button>').join("")+'</div>':"")+'<p class="xlnote">Version démo : les spectateurs doivent ouvrir '+BR+' dans le même navigateur sur cet appareil. Pour des lives publics, il faut brancher un serveur de streaming.</p><div class="xlerr" id="xlerr"></div><button type="button" class="btn go" data-xl="go">Démarrer le direct</button></div>')};
const lvStart=async()=>{const t=(val("xlt")||"").trim()||"Direct de "+lvShop(),er=document.getElementById("xlerr"),cats=[...document.querySelectorAll("#xlcats .xc.xon")].map(b=>b.dataset.rid),pmin=parseInt(String(val("xlpmin")).replace(/\D/g,""),10)||0,pmax=parseInt(String(val("xlpmax")).replace(/\D/g,""),10)||0,items=[...document.querySelectorAll("#xlps .xlpr.xon")].map(b=>lvProd(+b.dataset.pid)).filter(Boolean).map(mkItem),later=document.querySelector('[data-xl=when].xon').dataset.v=="later";
 if(!cats.length){er.textContent="Choisissez au moins une catégorie.";return}if(!pmin){er.textContent="Indiquez à partir de quel prix vous vendez.";return}if(pmax&&pmax<pmin){er.textContent="Le prix maximum doit être supérieur au prix minimum.";return}
 const thumb=LV.cov?await lvShrink(await (await fetch(LV.cov)).blob(),320):"";
 if(later){const d=val("xld");if(!d||new Date(d)<Date.now()){er.textContent="Choisissez une date future.";return}D.lives.unshift({id:Date.now(),shop:lvShop(),by:lvMe(),title:t,cats,pmin,pmax,thumb,items,ts:new Date(d).getTime(),st:"scheduled"});MBF.sv();lvClose();return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){er.textContent="Votre navigateur ne permet pas l’accès à la caméra.";return}
 try{LV.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:LV.facing},audio:true})}catch(e){er.textContent="Autorisez la caméra et le micro pour démarrer le direct.";return}
 const l={id:Date.now(),shop:lvShop(),by:lvMe(),title:t,cats,pmin,pmax,thumb,items,pin:items[0]&&items[0].id,st:"live",started:Date.now()};D.lives.unshift(l);LV.host=l;LV.st={peak:0,likes:0,comments:0,carts:0};LV.chunks=[];LV.seen={};
 try{LV.rec=new MediaRecorder(LV.stream);LV.rec.ondataavailable=e=>{if(e.data.size)LV.chunks.push(e.data)};LV.rec.start(2000)}catch(e){LV.rec=null}
 lvHostOpen()};
const lvApPrev=()=>{const p=document.getElementById("xlprev");if(p)p.innerHTML=LV.apImg?'<img src="'+LV.apImg+'" alt="">':'<span>📷<br>Photo du produit</span>'};
const lvAddOpen=()=>{let a=document.getElementById("xlap");if(!a){document.getElementById("xlv").insertAdjacentHTML("beforeend",'<div class="xlbag" id="xlap" hidden><div class="xlbs"><div class="xlbh"><b>Nouveau produit</b><button type="button" data-xl="addc">✕</button></div><div class="xlapw"><div class="xlprev" id="xlprev"></div><div class="xlapb"><button type="button" class="btn o" data-xl="apsnap">📷 Photo du direct</button><button type="button" class="btn o" data-xl="apfile">🖼 Galerie</button></div></div><input type="file" id="xlfile" accept="image/*" hidden><label class="fl">Nom du produit<input class="fi" id="xlname" maxlength="60" placeholder="Ex : Robe en pagne"></label><div class="xlapg"><label class="fl">Prix (F CFA)<input class="fi" id="xlprice" inputmode="numeric" placeholder="15000"></label><label class="fl">Stock <small>(facultatif)</small><input class="fi" id="xlstock" inputmode="numeric" placeholder="10"></label></div><div class="xlerr" id="xlaerr"></div><button type="button" class="btn go" data-xl="apsave">Ajouter et mettre en vedette</button></div></div>');a=document.getElementById("xlap")}LV.apImg="";lvApPrev();["xlname","xlprice","xlstock"].forEach(i=>document.getElementById(i).value="");document.getElementById("xlaerr").textContent="";a.hidden=false};
const lvAddSave=()=>{const n=val("xlname").trim(),p=parseInt(String(val("xlprice")).replace(/\D/g,""),10),er=document.getElementById("xlaerr");if(!n){er.textContent="Donnez un nom au produit.";return}if(!p){er.textContent="Indiquez le prix.";return}const st=parseInt(val("xlstock"),10),it={id:Date.now(),n,p,old:0,stock:st>=0?st:undefined,img:LV.apImg||""};LV.host.items.push(it);LV.host.pin=it.id;document.getElementById("xlap").hidden=true;document.getElementById("xltray").innerHTML=lvTray(LV.host);lvPin();lvPush();lvFeed("","Produit ajouté : "+n+" — "+fmt(p),1);lvSend({t:"pin",id:LV.host.id,pid:it.id})};
document.addEventListener("change",async e=>{if(e.target.id=="xlfile"){LV.apImg=await lvShrink(e.target.files[0]);lvApPrev()}else if(e.target.id=="xlcov"){LV.cov=await lvShrink(e.target.files[0],640);const p=document.getElementById("xlcovp");if(p)p.innerHTML=LV.cov?'<img src="'+LV.cov+'" alt="">':'<span>📷</span>'}});
/* --- page LiveBF --- */
let LTAB="live";
const lvCard=(l,k)=>{const p=((l.items||[])[0]),dt=l.ts?new Date(l.ts).toLocaleString("fr-FR",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"";
 return '<article class="xlc"><div class="xlci">'+('<img '+lvCover(l)+' alt="">')+(k=="live"?'<span class="xlbadge"><u class="xleq"><i></i><i></i><i></i></u> LIVE</span><span class="xlvw">👁 '+(l.viewers||0)+'</span>':k=="soon"?'<span class="xlbadge soon">'+dt+'</span>':'<span class="xlbadge off">Terminé</span>')+'</div><div class="xlcb2"><b>'+esc(l.title)+'</b>'+((l.cats||[]).length?'<div class="xlinfo2">'+lvInfo(l)+'</div>':"")+'<small>'+esc(l.shop)+(k=="end"?" · "+(l.peak||0)+" spectateurs max · ❤ "+(l.likes||0):"")+'</small>'+(k=="live"?'<button type="button" class="btn" data-xl="watch" data-id="'+l.id+'">Regarder</button>':k=="soon"?(l.by==lvMe()&&l.shop==lvShop()?'<button type="button" class="btn o" data-xl="delsch" data-id="'+l.id+'">Annuler</button>':'<button type="button" class="btn '+(D.lvRem.includes(l.id)?"":"o")+'" data-xl="rem" data-id="'+l.id+'">'+(D.lvRem.includes(l.id)?"Rappel activé ✓":"Me rappeler")+'</button>'):"")+'</div></article>'};
const lvList=()=>{const live=lvAlive(),soon=D.lives.filter(l=>l.st=="scheduled"&&l.ts>Date.now()-36e5).sort((a,b)=>a.ts-b.ts),end=D.lives.filter(l=>l.st=="ended");
 const sel=D.user&&D.user.role&&D.user.role!=="Acheteur",k=LTAB,l=k=="live"?live:k=="soon"?soon:end;
 return'<div class="xlpg"><div class="xlh"><h1>'+lvLogo+'</h1>'+(sel?'<button type="button" class="btn" data-xl="setup">'+LI("cam",18)+' Lancer mon direct</button>':"")+'</div><div class="xac">'+[["live","En direct",live.length],["soon","À venir",soon.length],["end","Terminés",end.length]].map(([a,b,n])=>'<button type="button" data-xl="tab" data-v="'+a+'" class="'+(LTAB==a?"xon":"")+'">'+b+' <i>'+n+'</i></button>').join("")+'</div><div class="xlg">'+(l.length?l.map(x=>lvCard(x,k)).join(""):'<div class="xaem">'+(k=="live"?"Aucun "+LVL+" pour le moment."+(sel?" Lancez le vôtre !":""):k=="soon"?"Aucun live programmé.":"Aucun live terminé.")+'</div>')+'</div></div>'};
V.lives=()=>lvList();
const lvRefreshList=()=>{const w=app.querySelector(".xlpg");if(w)w.outerHTML=lvList()};
/* --- animation LIVE sur les produits d'un vendeur en direct --- */
const lvBadges=()=>{if(!app)return;const al=lvAlive(),by={};al.forEach(l=>by[l.shop]=l);
 app.querySelectorAll(".xlbg").forEach(b=>{if(!by[b.dataset.shop])b.remove()});
 app.querySelectorAll("[data-p]").forEach(el=>{const p=lvProd(el.dataset.p);if(!p||!by[p.v])return;const host=el.classList.contains("card")?el.firstElementChild:el;if(!host||host.querySelector(".xlbg"))return;if(getComputedStyle(host).position=="static")host.style.position="relative";host.insertAdjacentHTML("beforeend",'<span class="xlbg" data-xl="watch" data-id="'+by[p.v].id+'" data-shop="'+esc(p.v)+'" role="button" aria-label="Voir le live de '+esc(p.v)+'"><u class="xleq"><i></i><i></i><i></i></u>LIVE</span>')});
 const sh=app.querySelector("[data-x=shop]"),pp=app.querySelector(".pp");if(S.view=="produit"&&pp&&sh&&by[sh.dataset.v]&&!app.querySelector(":scope>.xlbn,.pp .xlbn"))pp.insertAdjacentHTML("afterbegin",'<button type="button" class="xlbn" data-xl="watch" data-id="'+by[sh.dataset.v].id+'"><u class="xleq"><i></i><i></i><i></i></u><span><b>'+esc(sh.dataset.v)+' est en direct</b><small>Rejoindre le '+LVL+' · '+esc(by[sh.dataset.v].title||"")+'</small></span>'+I("chevr",16)+'</button>')};
document.addEventListener("click",e=>{const g=e.target.closest(".xlbg");if(g){e.stopImmediatePropagation();e.preventDefault();lvWatch(+g.dataset.id)}},true);
const lvx=()=>{lvBadges();if(S.view=="home"&&!app.querySelector(":scope>.xlvs")){const a=app.querySelector(":scope>.amh")||app.querySelector(":scope>.trust");if(a){const n=lvAlive().length;a.insertAdjacentHTML("afterend",'<button type="button" class="xlvs" data-go="lives"><span>'+LI("cam",26)+'</span><div><b>'+lvLogo+'</b><small>'+(n?n+" en direct maintenant":"Achetez et vendez en direct")+'</small></div>'+(n?'<i class="xlbadge"><u class="xleq"><i></i><i></i><i></i></u> '+n+'</i>':"")+I("chevr",18)+'</button>')}}
 const sd=document.getElementById("side");if(sd&&!sd.querySelector('[data-go=lives]')){const b=sd.querySelector('[data-go=boutiques]');if(b)b.insertAdjacentHTML("afterend",'<button type="button" class="si" data-go="lives">'+LI("cam",20)+'<span>Shopping en direct</span></button>')}
 const de=app.querySelector(".xde");if(S.view=="tableau"&&de&&!de.querySelector(".xlvb"))de.insertAdjacentHTML("beforeend",'<button type="button" class="btn xlvb" data-xl="setup">'+LI("cam",18)+' Lancer mon direct</button>')};
setInterval(()=>{if(app)lvBadges()},4000);
document.addEventListener("click",e=>{const b=e.target.closest("[data-xl]");if(!b)return;const k=b.dataset.xl;
 if(k=="tab"){LTAB=b.dataset.v;lvRefreshList()}
 else if(k=="setup"){if(!D.user)return gov("connexion");lvSetup()}
 else if(k=="close")lvClose();
 else if(k=="tp")b.classList.toggle("xon");
 else if(k=="when"){document.querySelectorAll("[data-xl=when]").forEach(c=>c.classList.toggle("xon",c==b));document.getElementById("xlwl").hidden=b.dataset.v!="later";document.querySelector("[data-xl=go]").textContent=b.dataset.v=="later"?"Programmer le live":"Démarrer le direct"}
 else if(k=="go")lvStart();
 else if(k=="watch")lvWatch(+b.dataset.id);
 else if(k=="rem"){const id=+b.dataset.id,i=D.lvRem.indexOf(id);i<0?D.lvRem.push(id):D.lvRem.splice(i,1);MBF.sv();lvRefreshList()}
 else if(k=="delsch"){D.lives=D.lives.filter(l=>l.id!=+b.dataset.id);MBF.sv();lvRefreshList()}
 else if(k=="stop"){if(b.dataset.c){lvStop()}else{b.dataset.c=1;b.textContent="Terminer ?";setTimeout(()=>{b.dataset.c="";b.textContent="✕"},3000)}}
 else if(k=="pin"){LV.host.pin=+b.dataset.pid;document.querySelectorAll("#xltray [data-xl=pin]").forEach(x=>x.classList.toggle("xon",x==b));lvPin();lvSend({t:"pin",id:LV.host.id,pid:LV.host.pin});lvBeat()}
 else if(k=="want"){const it=lvItems().find(x=>x.id==b.dataset.pid);if(!it)return;lvSend({t:"want",id:LV.cur.id,name:lvMe(),item:it.n+" ("+fmt(it.p)+")"});lvFeed("","Votre demande est envoyée au vendeur : "+it.n,1);b.textContent="Demande envoyée ✓";setTimeout(()=>b.textContent="Je le veux",2500)}
 else if(k=="addp")lvAddOpen()
 else if(k=="tc"){const on=document.querySelectorAll("#xlcats .xc.xon");if(!b.classList.contains("xon")&&on.length>=3)return;b.classList.toggle("xon")}
 else if(k=="covpick")document.getElementById("xlcov").click()
 else if(k=="addc")document.getElementById("xlap").hidden=true
 else if(k=="apsnap"){const v=document.getElementById("xlvid");if(v&&v.videoWidth){const c=document.createElement("canvas"),w=Math.min(640,v.videoWidth);c.width=w;c.height=Math.round(w*v.videoHeight/v.videoWidth);c.getContext("2d").drawImage(v,0,0,c.width,c.height);LV.apImg=c.toDataURL("image/jpeg",.72);lvApPrev()}}
 else if(k=="apfile")document.getElementById("xlapf").click()
 else if(k=="apsave")lvAddSave()
 else if(k=="pinc"){lvPinC(b.dataset.n,b.dataset.t);lvSend({t:"pinc",id:LV.host.id,name:b.dataset.n,text:b.dataset.t})}
 else if(k=="mic"){const t=LV.stream.getAudioTracks()[0];if(t){t.enabled=!t.enabled;b.classList.toggle("xoff",!t.enabled)}}
 else if(k=="cam"){const t=LV.stream.getVideoTracks()[0];if(t){t.enabled=!t.enabled;b.classList.toggle("xoff",!t.enabled)}}
 else if(k=="flip"){(async()=>{LV.facing=LV.facing=="user"?"environment":"user";try{const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:LV.facing}}),nt=ns.getVideoTracks()[0],old=LV.stream.getVideoTracks()[0];Object.values(LV.pcs).forEach(pc=>{const s=pc.getSenders().find(x=>x.track&&x.track.kind=="video");if(s)s.replaceTrack(nt)});LV.stream.removeTrack(old);old.stop();LV.stream.addTrack(nt);document.getElementById("xlvid").srcObject=LV.stream}catch(x){}})()}
 else if(k=="like"){LV.st.likes++;lvHeart("❤");lvSend({t:"like",id:LV.cur.id})}
 else if(k=="react"){lvHeart(b.dataset.e);lvSend({t:"react",id:LV.cur.id,e:b.dataset.e})}
 else if(k=="rxt"){const r=document.getElementById("xlrx");r.hidden=!r.hidden}
 else if(k=="send"){const i=document.getElementById("xlin"),t=i.value.trim();if(!t)return;i.value="";lvFeed(lvMe(),t);lvSend({t:"chat",id:LV.cur.id,name:lvMe(),text:t,fromme:1})}
 else if(k=="follow"){D.follow=D.follow||[];const sh=LV.cur.shop,i=D.follow.indexOf(sh);i<0?D.follow.push(sh):D.follow.splice(i,1);MBF.sv();b.classList.toggle("on",i<0);b.textContent=i<0?"Suivi ✓":"+ Suivre"}
 else if(k=="bag")document.getElementById("xlbag").hidden=false;
 else if(k=="bagx")document.getElementById("xlbag").hidden=true;
 else if(k=="unmute"){const v=document.getElementById("xlvid");v.muted=!v.muted;b.textContent=v.muted?"🔇":"🔊"}
 else if(k=="sharel"){const t=(LV.cur.title||"Live")+" · "+LVN+" sur "+BR+"\n"+location.href.split("#")[0];if(navigator.share)navigator.share({title:BR,text:t}).catch(()=>{});else window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")}
 else if(k=="cart"){const id=b.dataset.pid;S.cart[id]=(S.cart[id]||0)+1;MBF.sv();lvSend({t:"cart",id:LV.cur.id});b.textContent="Ajouté ✓";setTimeout(()=>b.textContent="Ajouter",1500)}});
/* gestes façon TikTok : double-touche = cœur, glisser = autre live */
document.addEventListener("click",e=>{if(LV.mode!="view"||!e.target.classList||!e.target.classList.contains("xlvid"))return;const n=Date.now();if(n-LV.tap<350){LV.st.likes++;lvHeart("❤");lvSend({t:"like",id:LV.cur.id});LV.tap=0}else LV.tap=n});
let ty=0,tx=0;document.addEventListener("touchstart",e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});document.addEventListener("touchend",e=>{if(LV.mode!="view")return;const dy=e.changedTouches[0].clientY-ty,dx=e.changedTouches[0].clientX-tx;if(Math.abs(dy)>90&&Math.abs(dy)>Math.abs(dx)*1.5&&!e.target.closest("#xlfeed,#xlbag,.xlcb"))lvSwitch(dy<0?1:-1)});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.id=="xlin"){e.preventDefault();document.querySelector("[data-xl=send]").click()}else if(LV.mode=="view"&&!/INPUT|TEXTAREA/.test(e.target.tagName)){if(e.key=="ArrowDown")lvSwitch(1);else if(e.key=="ArrowUp")lvSwitch(-1)}});
window.addEventListener("beforeunload",()=>{if(LV.mode=="host")lvSend({t:"end",id:LV.cur.id})});

/* ---- 13-page-hooks.js ---- */
// Branchement de toutes les fonctions après chaque affichage de page
const BV=["Soutenez les entrepreneurs","Vendez en quelques minutes","Discutez et négociez"];
const authx=()=>{const bv=app.querySelector(".bv");if(bv&&!bv.querySelector(".dts")){const h=bv.querySelector("h1"),i=Math.max(0,BV.indexOf(h.textContent));h.insertAdjacentHTML("beforebegin",`<div class="dts">${BV.map((_,k)=>`<i class="${k==i?"on":""}"></i>`).join("")}</div>`)}
 const f=app.querySelector(".au .fc");if(f&&!f.querySelector(".atabs")&&["connexion","inscription"].includes(S.view))f.insertAdjacentHTML("afterbegin",`<div class="atabs"><button data-go="connexion" class="${S.view=="connexion"?"on":""}">Connexion</button><button data-go="inscription" class="${S.view=="inscription"?"on":""}">Inscription</button></div>`)};
const deals=()=>{const l=[...P].sort((a,b)=>b.s-a.s).slice(0,8);return `<section class="amh"><div class="amh-h"><b>Offres du jour</b><a data-go="rayons">Tout voir ›</a></div><div class="amh-r">${l.map(p=>`<div class="amc-t amh-i" data-p="${p.id}"><img ${IMG(`assets/produits/${p.i}.webp`)} alt=""><b>${fmt(p.p)}</b><span>${p.n}</span></div>`).join("")}</div></section>`};
const fix=()=>{const h=app.querySelector(":scope>.hb");if(h&&!app.querySelector(":scope>.trust"))h.insertAdjacentHTML("afterend",html);const t=app.querySelector(":scope>.trust");if(t&&!app.querySelector(":scope>.amh"))t.insertAdjacentHTML("afterend",deals());sbar();authx();authpro();dash();annx();prodx();homeRV();filx();filx2();acctx();lvx()};
new MutationObserver(fix).observe(app,{childList:true});fix();

/* ---- 14-live-panels.js ---- */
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

/* ---- 15-refresh-notifs-chat.js ---- */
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

/* ---- 16-mobile-header.js ---- */
// Mobile : la barre orange du haut (logo + cloche) reste seulement sur l'accueil.
// On note la page en cours sur <html data-mv="…"> ; le CSS cache l'en-tête ailleurs (écrans ≤ 860 px).
const mvTag=()=>{try{document.documentElement.dataset.mv=S.view||"home"}catch(e){}};
const r16=render;render=function(){r16();mvTag()};
mvTag();
})();
