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
// Cloudflare Turnstile : actif dès que la clé de site est fournie (variable NEXT_PUBLIC_TURNSTILE_SITE_KEY, voir app/layout.tsx).
// Le jeton est vérifié côté serveur par app/api/turnstile/route.ts avec TURNSTILE_SECRET_KEY. Sans clé : ancien calcul.
const TSK=window.__TS_KEY||"";let TSOK=false,TSW=0,tsLoad=null;
const tsLib=()=>tsLoad||(tsLoad=new Promise((ok,ko)=>{if(window.turnstile)return ok();window.__tsReady=()=>ok();const sc=document.createElement("script");sc.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsReady";sc.async=true;sc.onerror=()=>{tsLoad=null;ko()};document.head.append(sc)}));
const tsRender=()=>{const el=$q("xcap");if(!el||el.dataset.ts)return;el.dataset.ts="1";TSOK=false;
 tsLib().then(()=>{if(!el.isConnected)return;TSW=turnstile.render(el,{sitekey:TSK,language:"fr",theme:document.documentElement.dataset.theme=="dark"?"dark":"light",
  callback:tk=>{TSOK="wait";fetch("/api/turnstile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:tk})}).then(r=>r.json()).then(j=>{TSOK=!!(j.success||j.error=="not-configured");fe("xcap",TSOK?"":"Vérification refusée, réessayez");if(!TSOK)turnstile.reset(TSW)}).catch(()=>{TSOK=false;fe("xcap","Vérification impossible : vérifiez votre connexion");turnstile.reset(TSW)})},
  "expired-callback":()=>{TSOK=false},"error-callback":()=>{TSOK=false;fe("xcap","La vérification n’a pas pu se charger, réessayez")}})}).catch(()=>fe("xcap","La vérification n’a pas pu se charger : vérifiez votre connexion"))};
const capErr=()=>{if(TSK)return TSOK===true?"":TSOK=="wait"?"Vérification en cours, patientez une seconde":"Cochez « Je ne suis pas un robot »";if(parseInt(val("xcap"),10)===CAP)return"";const q=$q("xcq");if(q){q.textContent=newCap();$q("xcap").value=""}return"Réponse incorrecte, voici un nouveau calcul"};
const addMeter=id=>{const l=$q(id).closest("label");if(l.nextElementSibling&&l.nextElementSibling.classList.contains("xpmw"))return;l.insertAdjacentHTML("afterend",'<div class="xpmw" data-for="'+id+'"><div class="xpm"><i></i><i></i><i></i><i></i></div><small class="xpml">Saisissez un mot de passe</small><ul class="xpq"><li data-r="len">8 caractères minimum</li><li data-r="up">Une majuscule</li><li data-r="dg">Un chiffre</li><li data-r="sy">Un symbole (! @ # …)</li></ul></div>')};
const upM=id=>{const w=document.querySelector('.xpmw[data-for="'+id+'"]');if(!w)return;const p=val(id),s=p?sc(p):0;w.querySelector(".xpm").className="xpm s"+s;w.querySelector(".xpml").textContent=p?"Force : "+SL[s]:"Saisissez un mot de passe";const t={len:p.length>=8,up:/[A-Z]/.test(p),dg:/\d/.test(p),sy:/[^\w\s]/.test(p)};w.querySelectorAll("li").forEach(li=>li.classList.toggle("xok",!!t[li.dataset.r]))};
const addConfirm=(id,id2)=>{if($q(id2))return;const a=document.querySelector('.xpmw[data-for="'+id+'"]')||$q(id).closest("label");a.insertAdjacentHTML("afterend",'<label class="fl">Confirmer le mot de passe<input class="fi" id="'+id2+'" type="password" autocomplete="new-password" placeholder="Retapez le mot de passe"></label><small class="xmm" data-for="'+id2+'"></small><button type="button" class="xgen" data-ap="gen" data-t="'+id+','+id2+'">Générer un mot de passe fort</button>')};
const upC=(id,id2)=>{const m=document.querySelector('.xmm[data-for="'+id2+'"]');if(!m)return;const b=val(id2);if(!b){m.textContent="";m.className="xmm";return}const ok=b===val(id);m.textContent=ok?"✓ Les mots de passe correspondent":"✗ Les mots de passe ne correspondent pas";m.className="xmm "+(ok?"xok":"xko")};
const addGuard=(tos)=>{if($q("xcap"))return;const btn=document.querySelector(".au .fc .btn.go");if(!btn)return;T0=Date.now();btn.insertAdjacentHTML("beforebegin",(tos?'<label class="xtm"><input type="checkbox" id="xtos"><span>J’accepte les <a data-ap="rules">règles et conditions d’utilisation</a> de '+BR+'</span></label>':"")+(TSK?'<div class="xtsw"><div id="xcap" class="xts" tabindex="-1" aria-label="Vérification anti-robot"></div></div>':'<div class="xcapb"><span class="xcq2" id="xcq">'+newCap()+'</span><input class="fi" id="xcap" inputmode="numeric" autocomplete="off" placeholder="Votre réponse" aria-label="Vérification anti-robot"><button type="button" class="xcr" data-ap="cap" aria-label="Nouveau calcul">↻</button></div>')+'<input id="xhp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0">');if(TSK)tsRender()};
const RULES=["Publiez uniquement des annonces vraies : photos réelles, prix exact, état du produit décrit honnêtement.","Sont interdits : armes, drogues, médicaments sans autorisation, produits volés ou contrefaits, animaux protégés, contenus choquants ou illégaux.","Respectez les autres membres : pas d’insultes, de harcèlement ni de menaces.","Évitez les arnaques : ne payez jamais d’avance à un inconnu sans garantie, et privilégiez la remise en main propre dans un lieu public.",BR+" met en relation acheteurs et vendeurs. Le paiement et la livraison se règlent directement entre vous ; chacun reste responsable de ses transactions.","Protégez votre compte : gardez votre mot de passe secret et ne le partagez avec personne, même pas avec "+BR+".","Ne partagez pas les données personnelles d’autrui (téléphone, adresse, photos) sans son accord.","Vous avez 18 ans ou plus, ou l’accord d’un parent ou tuteur.","En cas de non-respect, une annonce peut être retirée et un compte suspendu."];
const RD=document.createElement("dialog");RD.id="xrules";RD.innerHTML='<div class="xr"><h2>Règles et conditions d’utilisation</h2><ol>'+RULES.map(r=>"<li>"+r+"</li>").join("")+'</ol><div class="xb"><button type="button" class="btn o" data-ap="rclose">Fermer</button><button type="button" class="btn" data-ap="raccept">J’ai lu et j’accepte</button></div></div>';document.body.append(RD);
const genPw=()=>{const c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?",a=new Uint32Array(14);crypto.getRandomValues(a);let p=[...a].map(n=>c[n%c.length]).join("");if(!/[A-Z]/.test(p)||!/\d/.test(p)||!/[^\w]/.test(p))p="Mk"+p.slice(2,12)+"7#";return p};
const IDS={fid:"username",fpw:"current-password",rw:"new-password",rw2:"new-password",np:"new-password",np2:"new-password",rp:"given-name",rn:"family-name"};
const authpro=()=>{if(!app.querySelector(".au"))return;
 Object.entries(IDS).forEach(([k,v])=>{const e=$q(k);if(e&&!e.autocomplete)e.autocomplete=v});
 const v=S.view;
 if(v=="inscription"){const f=app.querySelector(".fc"),n=$q("rw")?2:1;if(f&&!f.querySelector(".xstp")){const t=f.querySelector(".atabs");if(t)t.insertAdjacentHTML("afterend",'<small class="xstp">Étape '+n+' sur 2 · '+(n==1?"Votre profil":"Vos informations")+'</small>')}
  if($q("rw")){addMeter("rw");addConfirm("rw","rw2");addGuard(true);upM("rw")}}
 if(v=="oubli"){if($q("fa"))addGuard(false);if($q("np")){addMeter("np");addConfirm("np","np2");upM("np")}}
 if(v=="connexion"){if(LK.n>=2||TSK)addGuard(false);const f=app.querySelector(".fc");if(f&&!f.querySelector(".xlgt"))f.insertAdjacentHTML("beforeend",'<small class="xlgt">En vous connectant, vous acceptez les <a data-ap="rules">règles et conditions</a>.</small>')}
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

/* ---- 17-messagerie-devis.js ---- */
// Messagerie : plus de boutons « Envoyer un devis » / « Proposer un prix » sous la conversation.
// Le devis reste un outil vendeur : un raccourci « Devis à préparer » apparaît en haut de la messagerie, seulement pour les vendeurs.
{
const isSeller=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur");
const ch17=V.chat;V.chat=()=>String(ch17()).replace(/<div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap"><button class="btn o" data-m="devis">[\s\S]*?<\/button><button class="btn o" data-m="prix">[\s\S]*?<\/button><\/div>/,"");
const ms17=V.messages;V.messages=()=>{const h=String(ms17());if(!isSeller()||typeof V.devis!="function")return h;
 const me=(window.MBF.shop&&window.MBF.shop())||"",l=(D.quotes||[]).filter(q=>q.v==me),n=l.filter(q=>!q.reply).length;
 const card=`<button class="xdq" data-go="devis"><span class="xdqi">${typeof I=="function"?I("file",20):""}</span><span class="xdqt"><b>Devis clients</b><small>${n?n+" demande"+(n>1?"s":"")+" à chiffrer":"Répondez aux demandes de devis de vos clients"}</small></span>${n?`<span class="bd">${n}</span>`:""}<span class="xdqa">›</span></button>`;
 return h.replace(/(Vos échanges, vos bonnes affaires\.<\/p>)/,"$1"+card)};
}

/* ---- 18-nouveautes.js ---- */
// 22 nouvelles fonctionnalités (décembre 2026) — tout est enregistré sur l'appareil, comme le reste du site.
// Fiche produit : 1 prix en euros/dollars · 2 paiement en plusieurs fois · 3 note privée · 4 écouter la fiche · 5 me le rappeler · 6 liste de courses · 7 conseils de rendez-vous
// Panier : 8 budget · 9 partager mon panier · 10 rappel de panier oublié
// Accueil : 11 salutation · 12 compte à rebours des fêtes
// Compte : 13 liste de courses · 14 mes dépenses · 15 points fidélité
// Vendeur : 16 mode vacances · 17 horaires d'ouverture · 18 message épinglé de boutique
// Confort : 19 économie de données · 20 texte agrandi · 21 contraste renforcé · 22 bouton retour en haut (+ raccourcis clavier sur PC)
{
const X=()=>(D.x22=D.x22||{notes:{},list:[],rem:[],budget:0,shops:{}}),sv=()=>MBF.sv();
const me=()=>D.user?(D.user.boutique||D.user.nom):"",seller=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur");
const ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const sec=(cls,title,body)=>'<section class="x22 '+cls+'"><h3>'+title+'</h3>'+body+'</section>';
const fmtE=n=>(n/655.957).toLocaleString("fr-FR",{maximumFractionDigits:0})+" €",fmtD=n=>(n/600).toLocaleString("fr-FR",{maximumFractionDigits:0})+" $";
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

/* ---------- 5 / 10 : rappels ---------- */
const checkRem=()=>{const x=X(),now=Date.now(),due=x.rem.filter(r=>r.at<=now);if(due.length){x.rem=x.rem.filter(r=>r.at>now);due.forEach(r=>{const p=prod(r.id);if(p)MBF.note("Rappel : « "+p.n+" » vous attend toujours")});sv();const p=prod(due[0].id);if(p)setTimeout(()=>toast("Rappel : « "+p.n+" »"),1200)}
 try{const last=+localStorage.getItem("mbf_x22seen")||0,n=Object.values(S.cart||{}).reduce((a,b)=>a+b,0);if(n&&last&&now-last>3600e3)setTimeout(()=>toast("Vous avez "+n+" article"+(n>1?"s":"")+" dans votre panier"),2600);localStorage.setItem("mbf_x22seen",now)}catch(e){}};
setTimeout(checkRem,800);

/* ---------- 13 / 14 / 15 : pages Liste de courses, Mes dépenses ---------- */
V.courses=()=>{const l=X().list;return '<h1 class="x22h">Ma liste de courses</h1><p class="x22s">Notez ce qu’il vous faut, cochez au fur et à mesure.</p>'
 +'<div class="x22c"><div class="x22add"><input class="fi" id="x22li" placeholder="Ex. : sac de riz 25 kg" maxlength="80"><button class="btn" data-x22="ladd">'+ico("plus",16)+' Ajouter</button></div>'
 +(l.length?'<ul class="x22l">'+l.map((it,i)=>{const p=it.id?prod(it.id):null;return '<li class="'+(it.ok?"ok":"")+'"><label><input type="checkbox" data-x22="lok" data-i="'+i+'" '+(it.ok?"checked":"")+'><span>'+esc(it.t)+(p?' <small>· '+fmt(p.p)+'</small>':"")+'</span></label>'+(p?'<button class="x22lk" data-p="'+p.id+'">Voir</button>':"")+'<button class="x22del" data-x22="ldel" data-i="'+i+'" aria-label="Retirer">'+ico("x",16)+'</button></li>'}).join("")+'</ul>'
 +'<div class="x22row"><small>'+l.filter(x=>x.ok).length+' / '+l.length+' fait(s)</small><span><button class="btn o" data-x22="lshare">'+ico("share",16)+' Partager</button> <button class="btn o" data-x22="lclr">Retirer les cochés</button></span></div>'
 :'<p class="x22e">Votre liste est vide. Ajoutez un article ici ou depuis une fiche produit.</p>')+'</div>'};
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
 return h.slice(0,j)+b("courses","list","Liste de courses")+b("depenses","wallet","Dépenses et points")+h.slice(j)};

/* ---------- 8 / 9 : panier ---------- */
const cartTot=()=>Object.entries(S.cart||{}).reduce((a,[id,q])=>{const p=prod(id);return a+(p?p.p*q:0)},0);
const cartBox=()=>{const x=X(),t=cartTot(),b=x.budget||0,pc=b?Math.round(t/b*100):0;
 return sec("x22cart",ico("wallet",18)+" Mon budget",(b?'<div class="x22bar'+(t>b?" over":"")+'"><i style="width:'+Math.min(100,pc)+'%"></i></div><small>'+fmt(t)+' sur '+fmt(b)+' · '+(t>b?"dépassé de "+fmt(t-b):"reste "+fmt(b-t))+'</small>':'<small>Fixez un budget pour savoir où vous en êtes.</small>')
 +'<div class="x22add"><input class="fi" id="x22bud" inputmode="numeric" placeholder="Budget en F" value="'+(b||"")+'"><button class="btn o" data-x22="bud">OK</button></div>'
 +'<button class="btn o x22w" data-x22="cshare">'+ico("share",16)+' Partager mon panier</button>')};

/* ---------- 1-7 et 16 : fiche produit ---------- */
const SAFE={"Ouagadougou":"devant une agence bancaire de Kwame N’Krumah, au Rond-point des Nations Unies ou dans une station-service fréquentée","Bobo-Dioulasso":"près du Grand Marché, devant la gare ou dans une station-service fréquentée"};
const prodBox=p=>{const x=X(),c=shopCfg(p.v),inL=x.list.some(i=>i.id==p.id),rem=x.rem.find(r=>r.id==p.id);
 return (vacOn(c)?'<div class="x22vac">'+ico("clock",18)+'<span><b>'+esc(p.v)+' est en congé</b>'+(c.vacUntil?" jusqu’au "+new Date(c.vacUntil).toLocaleDateString("fr-FR"):"")+(c.vacMsg?" · "+esc(c.vacMsg):" · les réponses peuvent prendre plus de temps.")+'</span></div>':"")
 +'<section class="x22 x22p"><div class="x22tools">'
 +'<button class="btn o" data-x22="list" data-v="'+p.id+'">'+ico(inL?"check":"list",16)+(inL?" Dans ma liste":" Liste de courses")+'</button>'
 +'<button class="btn o" data-x22="rem" data-v="'+p.id+'">'+ico("clock",16)+(rem?" Rappel le "+new Date(rem.at).toLocaleDateString("fr-FR"):" Me le rappeler")+'</button>'
 +('speechSynthesis' in window?'<button class="btn o" data-x22="tts" data-v="'+p.id+'">'+ico("play",16)+' Écouter</button>':"")+'</div>'
 +'<details class="x22det"><summary>'+ico("wallet",16)+' Payer en plusieurs fois</summary><div class="x22pay">'+[2,3,4].map(n=>'<button data-x22="inst" data-n="'+n+'" class="'+(n==2?"on":"")+'">'+n+' fois</button>').join("")+'</div><div class="x22inst" data-p="'+p.p+'">'+inst(p.p,2)+'</div><small>À convenir avec le vendeur avant l’achat : proposez-lui cet échéancier dans la messagerie.</small></details>'
 +'<details class="x22det"><summary>'+ico("pencil",16)+' Ma note privée'+(x.notes[p.id]?' <i class="x22dot"></i>':"")+'</summary><textarea class="fi" id="x22note" data-v="'+p.id+'" rows="3" maxlength="500" placeholder="Visible par vous seul : taille, couleur, question à poser…">'+esc(x.notes[p.id]||"")+'</textarea><small id="x22ns"></small></details>'
 +'<details class="x22det"><summary>'+ico("shield",16)+' Acheter en toute sécurité</summary><ul class="x22tips"><li>Rencontrez le vendeur en journée, dans un lieu public'+(SAFE[p.c]?" : "+SAFE[p.c]:"")+'.</li><li>Vérifiez le produit (allumage, état, accessoires) avant de payer.</li><li>Ne payez jamais d’avance par Orange Money ou Moov Money à un inconnu.</li><li>Venez accompagné pour les achats importants.</li></ul></details></section>'};
const inst=(t,n)=>{const a=Math.ceil(t/n/100)*100,d=new Date();return '<ol>'+Array.from({length:n},(_,i)=>{const dd=new Date(d.getFullYear(),d.getMonth()+i,d.getDate());return '<li><span>'+(i?dd.toLocaleDateString("fr-FR",{day:"numeric",month:"short"}):"Aujourd’hui")+'</span><b>'+fmt(i<n-1?a:t-a*(n-1))+'</b></li>'}).join("")+'</ol>'};

/* ---------- 11 / 12 : accueil ---------- */
const FETES=[[1,1,"le Nouvel An"],[2,14,"la Saint-Valentin"],[3,8,"la Journée de la femme"],[5,1,"la Fête du travail"],[10,1,"la rentrée"],[12,11,"la Fête de l’indépendance"],[12,25,"Noël"]];
const nextFete=()=>{const n=new Date(),t0=new Date(n.getFullYear(),n.getMonth(),n.getDate());let best=null;FETES.forEach(([m,d,l])=>{[0,1].forEach(y=>{const dt=new Date(n.getFullYear()+y,m-1,d),j=Math.round((dt-t0)/864e5);if(j>=0&&(!best||j<best.j))best={j,l}})});return best};
const homeBar=()=>{const h=new Date().getHours(),nm=D.user?esc((D.user.prenom||D.user.nom||"").split(" ")[0]):"",f=nextFete();
 return '<div class="x22hi"><b>'+(h<12?"Bonjour":h<18?"Bon après-midi":"Bonsoir")+(nm?" "+nm:"")+' 👋</b>'+(f&&f.j<=30?'<span>'+(f.j==0?"C’est "+f.l+" aujourd’hui ! Bonnes fêtes 🎉":"J-"+f.j+" avant "+f.l+" : pensez à vos achats")+'</span>':"")+'</div>'};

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
 if(v=="produit"){const p=prod(S.rid),pp=app.querySelector(":scope>.pp");if(p&&pp&&!app.querySelector(".x22p")){pp.insertAdjacentHTML("afterend",prodBox(p));
  const info=pp.lastElementChild;if(info&&!info.querySelector(".x22fx")){const t=fmt(p.p),el=[...info.querySelectorAll("*")].find(e=>!e.children.length&&e.textContent.trim()==t);if(el)el.insertAdjacentHTML("afterend",'<small class="x22fx">≈ '+fmtE(p.p)+' · ≈ '+fmtD(p.p)+'</small>')}}}
 if(v=="panier"&&Object.keys(S.cart||{}).length&&!app.querySelector(".x22cart")){const c=app.querySelectorAll(":scope>.cb");if(c.length)c[c.length-1].insertAdjacentHTML("afterend",cartBox())}
 if(v=="home"&&!app.querySelector(".x22hi")){const a=app.querySelector(":scope>.hb")||app.querySelector(":scope>.pills");if(a)a.insertAdjacentHTML(a.classList.contains("hb")?"afterend":"afterend",homeBar())}
 if(v=="boutique"&&!app.querySelector(".x22sb")){const a=app.querySelector(":scope>.sg")||app.querySelector(":scope>.sb");if(a){const h=shopBanner(S.rid);if(h)a.insertAdjacentHTML("afterend",h)}}
 if(v=="tableau"&&seller()&&!app.querySelector(".x22sel")){const a=app.querySelector(":scope>.xdb")||app.querySelector(":scope>.kp");if(a)a.insertAdjacentHTML("afterend",sellerBox())}};
let dq=0;const dsch=()=>{if(dq)return;dq=requestAnimationFrame(()=>{dq=0;try{deco()}catch(e){console.error(e)}})};
const r18=render;render=function(){r18();dsch()};new MutationObserver(dsch).observe(app,{childList:true});dsch();

/* ---------- Actions ---------- */
const share=(title,text)=>{if(navigator.share)navigator.share({title,text}).catch(()=>{});else open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener")};
let ntm=0;document.addEventListener("input",e=>{if(e.target.id!="x22note")return;clearTimeout(ntm);const t=e.target;ntm=setTimeout(()=>{const x=X(),v=t.value.trim();if(v)x.notes[t.dataset.v]=v;else delete x.notes[t.dataset.v];sv();const s=$q("x22ns");if(s)s.textContent="✓ Enregistré"},500)});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.id=="x22li"){e.preventDefault();const b=document.querySelector('[data-x22="ladd"]');if(b)b.click()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-x22]");if(!b)return;const k=b.dataset.x22,x=X();
 if(k=="list"){const id=+b.dataset.v,i=x.list.findIndex(it=>it.id==id);if(i>=0){x.list.splice(i,1);toast("Retiré de votre liste de courses")}else{x.list.unshift({t:prod(id).n,id,ok:false});toast("Ajouté à votre liste de courses")}sv();b.innerHTML=ico(i>=0?"list":"check",16)+(i>=0?" Liste de courses":" Dans ma liste")}
 else if(k=="rem"){const id=+b.dataset.v,i=x.rem.findIndex(r=>r.id==id);if(i>=0){x.rem.splice(i,1);toast("Rappel annulé");b.innerHTML=ico("clock",16)+" Me le rappeler"}else{const at=Date.now()+864e5;x.rem.push({id,at});toast("Je vous le rappelle demain");b.innerHTML=ico("clock",16)+" Rappel le "+new Date(at).toLocaleDateString("fr-FR")}sv()}
 else if(k=="tts"){const ss=speechSynthesis;if(ss.speaking){ss.cancel();return}const p=prod(+b.dataset.v),d=(MBF.desc&&MBF.desc(p))||"";const u=new SpeechSynthesisUtterance(p.n+". Prix : "+p.p.toLocaleString("fr-FR")+" francs CFA. Vendu par "+p.v+", à "+p.c+". "+String(d).replace(/<[^>]+>/g," ").slice(0,600));u.lang="fr-FR";ss.speak(u)}
 else if(k=="inst"){const w=b.closest("details");w.querySelectorAll("[data-x22=inst]").forEach(o=>o.classList.toggle("on",o==b));const z=w.querySelector(".x22inst");z.innerHTML=inst(+z.dataset.p,+b.dataset.n)}
 else if(k=="ladd"){const i=$q("x22li"),t=i.value.trim();if(!t)return i.focus();x.list.push({t,ok:false});sv();render_keep();setTimeout(()=>{const n=$q("x22li");if(n)n.focus()},50)}
 else if(k=="lok"){const it=x.list[+b.dataset.i];if(it){it.ok=b.checked;sv();b.closest("li").classList.toggle("ok",b.checked);render_keep()}}
 else if(k=="ldel"){x.list.splice(+b.dataset.i,1);sv();render_keep()}
 else if(k=="lclr"){x.list=x.list.filter(i=>!i.ok);sv();render_keep()}
 else if(k=="lshare")share("Ma liste de courses","Ma liste de courses :\n"+x.list.map(i=>(i.ok?"✓ ":"• ")+i.t).join("\n"));
 else if(k=="bud"){x.budget=parseInt(String(val("x22bud")).replace(/\D/g,""),10)||0;sv();const o=app.querySelector(".x22cart");if(o)o.outerHTML=cartBox()}
 else if(k=="cshare"){const l=Object.entries(S.cart||{}).map(([id,q])=>{const p=prod(id);return p?"• "+p.n+" × "+q+" — "+fmt(p.p*q):""}).filter(Boolean);share("Mon panier "+BR,"Mon panier sur "+BR+" :\n"+l.join("\n")+"\nTotal : "+fmt(cartTot())+"\n"+location.origin)}
 else if(k=="ssave"){const n=me();if(!n)return;const c=x.shops[n]=x.shops[n]||{};c.vac=$q("x22vac").checked;c.vacUntil=val("x22vu");c.vacMsg=val("x22vm").trim();c.pin=val("x22pin").trim();
  c.h={o:val("x22ho"),c:val("x22hc"),days:[...app.querySelectorAll(".x22dd:checked")].map(i=>+i.value)};sv();toast("Disponibilité enregistrée")}});
}

/* ---- 19-affiliation-dropshipping.js ---- */
// Affiliation et dropshipping (décembre 2026) — enregistré sur l'appareil, comme le reste du site.
// Affiliation : chaque membre obtient un lien de parrainage (?ref=CODE). Une commande passée après un clic sur ce lien
//   rapporte une commission fixée par la boutique (5 % par défaut). Page « Affiliation » : lien, produits à partager,
//   ventes, commissions, demande de retrait Orange Money / Moov Money. Côté vendeur : taux de commission et commissions à payer.
// Dropshipping : un vendeur importe dans sa boutique, sans stock, les produits d'autres boutiques (fournisseurs) au prix de gros,
//   fixe son prix de vente, et chaque commande est transmise automatiquement au fournisseur qui livre le client.
{
const XA=()=>{const a=D.xad=D.xad||{};a.codes=a.codes||{};a.clicks=a.clicks||{};a.earn=a.earn||[];a.wd=a.wd||[];a.shops=a.shops||{};return a},sv=()=>MBF.sv();
const ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const isSel=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur"),myShop=()=>D.user?(D.user.boutique||D.user.nom):"";
const cfg=n=>{const c=XA().shops[n]||{};return{aff:c.aff==null?5:+c.aff,ds:c.ds!==false,dsd:c.dsd==null?15:+c.dsd}};
const setCfg=(n,o)=>{const s=XA().shops;s[n]=Object.assign(s[n]||{},o);sv()};
const myCode=()=>{if(!D.user)return"";const a=XA(),em=D.user.email||D.user.nom;return Object.keys(a.codes).find(c=>a.codes[c]==em)||""};
const newCode=()=>{const a=XA(),base=String(D.user.prenom||D.user.nom||"MBF").normalize("NFD").replace(/[^A-Za-z]/g,"").toUpperCase().slice(0,5)||"MBF";let c;do{c=base+Math.floor(100+Math.random()*900)}while(a.codes[c]);a.codes[c]=D.user.email||D.user.nom;sv();return c};
const refLink=(c,pid)=>location.origin+"/?ref="+encodeURIComponent(c)+(pid?"&p="+pid:"");
const com=p=>Math.round(p.p*cfg(p.v).aff/100);
const share=(title,text)=>{if(navigator.share)navigator.share({title,text}).catch(()=>{});else open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener")};
const copy=t=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Lien copié"),()=>{prompt("Copiez le lien :",t)})};
const pimg=p=>A("assets/produits/"+p.i+".webp");
const ord=e=>D.orders.find(o=>o.no==e.no&&o.v==e.v);
const est=e=>{const o=ord(e);if(e.paid)return"Payée";if(!o||o.s=="Annulée")return"Annulée";return o.s=="Terminée"?"Validée":"En attente"};
const ESTC={"En attente":"#b45309","Validée":"#15803d","Payée":"#1d4ed8","Annulée":"#b91c1c"};
const pill=s=>'<span class="xap" style="--c:'+(ESTC[s]||"var(--mut)")+'">'+s+'</span>';
const kpi=(l,v,s)=>'<div class="xak"><small>'+l+'</small><b>'+v+'</b>'+(s?'<small>'+s+'</small>':"")+'</div>';
const tabs=(cur,list)=>'<div class="tb xat">'+list.map(([k,l])=>'<button data-xa="tab" data-v="'+k+'" class="'+(cur==k?"on":"")+'">'+l+'</button>').join("")+'</div>';

/* L’affiliation (liens, attribution, commissions) est gérée par 20-centre-affiliation.js */
const curRef=()=>"";
/* ---------- Prix de gros et produits importés ---------- */
const gros=p=>Math.round(p.p*(1-cfg(p.v).dsd/100)/100)*100;
const dsSrc=a=>a&&a.ds?prod(a.ds.src):null;
const dsCost=a=>{const s=dsSrc(a);return s?gros(s):a.ds.cost||0};

/* ---------- Commande : commissions et transmission au fournisseur ---------- */
let snap=null;
document.addEventListener("click",e=>{const t=e.target.closest('[data-k="ord"]');if(!t||!D.user)return;snap={cart:Object.assign({},S.cart),vr:Object.assign({},S.vr||{}),last:S.last,promo:S.promo};
 setTimeout(()=>{const s=snap;snap=null;if(!s||S.last===s.last||!Array.isArray(S.last))return;const a=XA(),rc=curRef();let fw=0;
  S.last.forEach(o=>{const ids=Object.keys(s.cart).filter(id=>{const p=prod(id);return p&&p.v==o.v});
   if(rc&&a.codes[rc]&&a.codes[rc]!=(D.user.email||D.user.nom)){const r=cfg(o.v).aff;if(r>0){o.aff=rc;a.earn.unshift({code:rc,no:o.no,v:o.v,t:o.t,r,com:Math.round(o.t*r/100),d:o.d,ts:Date.now()})}}
   const dl=ids.map(id=>({p:prod(id),q:s.cart[id]})).filter(x=>x.p.ds&&dsSrc(x.p));const by={};
   dl.forEach(x=>{const src=dsSrc(x.p);if(src.stock)src.stock=Math.max(0,src.stock-x.q);(by[src.v]=by[src.v]||[]).push({n:src.n+(s.vr[x.p.id]?" ("+s.vr[x.p.id]+")":""),q:x.q,p:gros(src),sell:x.p.p})});
   Object.entries(by).forEach(([sup,l])=>{const t=l.reduce((z,x)=>z+x.p*x.q,0),marg=l.reduce((z,x)=>z+(x.sell-x.p)*x.q,0);
    const so={no:o.no+"-DS",d:o.d,v:sup,l:l.map(({n,q,p})=>({n,q,p})),t,s:"Envoyée",b:o.v,ds:{rev:o.v,cli:D.user.nom,ville:D.ville,ref:o.no,marg}};D.orders.unshift(so);o.dsf=(o.dsf||[]).concat(sup);
    (D.msgs[sup]=D.msgs[sup]||[]).push({me:1,t:"[Dropshipping] Commande "+so.no+" pour le compte de "+o.v+" : "+l.map(x=>x.q+"× "+x.n).join(", ")+" ("+fmt(t)+" au prix de gros). À livrer directement au client "+D.user.nom+" à "+D.ville+"."});
    MBF.note("Dropshipping : commande transmise à "+sup);fw++})});
  if(rc)MBF.note("Commande passée via un lien partenaire");sv();if(fw)setTimeout(()=>toast("Commande transmise au fournisseur pour livraison"),400)},0)},true);

let ATAB="apercu",AQ="";
/* ---------- Page Dropshipping ---------- */
let DTAB="catalogue",DQ="",DR="",IMP=null;
V.dropship=()=>need(()=>{const head='<h1 class="x22h">Dropshipping</h1><p class="x22s">Vendez les produits d’autres boutiques sans stock : le fournisseur livre votre client, vous gardez la marge.</p>';
 if(!isSel())return head+'<div class="x22c"><b>Réservé aux vendeurs</b><p class="x22e">Créez un compte vendeur (ou « Les deux ») pour importer des produits dans votre boutique.</p><button class="btn" data-go="vendre">Commencer à vendre</button></div>';
 const sh=myShop(),mine=D.ads.filter(a=>a.ds&&a.v==sh),c=cfg(sh);let body="";
 if(DTAB=="catalogue"){const have=new Set(mine.map(a=>a.ds.src+""));const l=P.filter(p=>!p.ds&&p.v!=sh&&cfg(p.v).ds&&(!DR||p.r==DR)&&(!DQ||(p.n+" "+p.v).toLowerCase().includes(DQ)));
  body='<div class="xadf"><div class="search xas">'+ico("search",18)+'<input id="xdq" placeholder="Chercher un produit ou un fournisseur" value="'+esc(DQ)+'"></div><select class="fi" id="xdr" aria-label="Rayon"><option value="">Tous les rayons</option>'+R.filter(r=>P.some(p=>p.r==r.id)).map(r=>'<option value="'+r.id+'" '+(r.id==DR?"selected":"")+'>'+r.n+'</option>').join("")+'</select></div>'
  +'<div class="xag">'+(l.slice(0,60).map(p=>{const g=gros(p),on=have.has(p.id+"");return '<div class="xapr"><img src="'+pimg(p)+'" alt="" loading="lazy" data-p="'+p.id+'"><div><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>Fournisseur : '+esc(p.v)+' · '+esc(p.c)+'</small><span class="xagain">Prix de gros '+fmt(g)+' <small>· conseillé '+fmt(p.p)+' · marge '+fmt(p.p-g)+'</small></span></div><div class="xabt">'+(on?'<span class="xap" style="--c:#15803d">'+ico("check",14)+' Importé</span>':'<button class="btn" data-xa="imp" data-v="'+p.id+'">'+ico("plus",16)+' Importer</button>')+'</div></div>'}).join("")||'<p class="x22e">Aucun produit disponible avec ces filtres.</p>')+'</div>'}
 else if(DTAB=="mes"){body=mine.length?'<div class="xag">'+mine.map(a=>{const s=dsSrc(a),cost=dsCost(a),sold=D.orders.filter(o=>o.v==sh&&o.s!="Annulée").reduce((z,o)=>z+o.l.filter(x=>x.n.startsWith(a.n)).reduce((y,x)=>y+x.q,0),0);
   return '<div class="xapr"><img src="'+A(a.img)+'" alt="" data-p="'+a.id+'"><div><b data-p="'+a.id+'">'+esc(a.n)+'</b><small>'+(s?"Fournisseur : "+esc(s.v):'<span style="color:#b91c1c">Produit retiré par le fournisseur</span>')+' · '+sold+' vendu(s)</small><span class="xagain">Vente '+fmt(a.p)+' · coût '+fmt(cost)+' · <b style="color:'+(a.p-cost>0?"#15803d":"#b91c1c")+'">marge '+fmt(a.p-cost)+'</b></span></div><div class="xabt"><button class="btn o" data-xa="edit" data-v="'+a.id+'">'+ico("pencil",16)+' Prix</button><button class="btn o" data-xa="rm" data-v="'+a.id+'" aria-label="Retirer">'+ico("trash",16)+'</button></div></div>'}).join("")+'</div>'
   :'<div class="x22c"><p class="x22e">Vous n’avez encore importé aucun produit.</p><button class="btn" data-xa="tab" data-v="catalogue">Parcourir le catalogue</button></div>'}
 else if(DTAB=="cmd"){const l=D.orders.filter(o=>o.ds&&o.ds.rev==sh),tot=l.filter(o=>o.s!="Annulée").reduce((z,o)=>z+(o.ds.marg||0),0);
  body='<div class="xakp">'+kpi("Commandes transmises",l.length)+kpi("Marge totale",fmt(tot))+kpi("Produits importés",mine.length)+'</div><div class="x22c">'+(l.length?'<div class="xal">'+l.map(o=>'<div class="x22row"><span><b>'+esc(o.v)+'</b> · N° '+esc(o.no)+'<br><small>'+o.d+' · client '+esc(o.ds.cli)+' ('+esc(o.ds.ville)+') · '+o.l.map(x=>x.q+"× "+esc(x.n)).join(", ")+'</small></span><span>marge <b>'+fmt(o.ds.marg||0)+'</b> <span class="pl">'+esc(o.s)+'</span> <button class="btn o" data-x="chat" data-v="'+esc(o.v)+'">'+ico("msg",16)+'</button></span></div>').join("")+'</div>':'<p class="x22e">Quand un client commande un produit importé, la commande est transmise ici au fournisseur.</p>')+'</div>'}
 else{const rs=new Set(D.ads.filter(a=>a.ds&&(dsSrc(a)||{}).v==sh).map(a=>a.v)),recv=D.orders.filter(o=>o.ds&&o.v==sh);
  body='<div class="x22c"><b>'+ico("truck",18)+' Je suis fournisseur</b><label class="x22tg"><input type="checkbox" id="xdo" '+(c.ds?"checked":"")+'><span><b>Ouvrir mes produits au dropshipping</b><small>D’autres vendeurs pourront les revendre ; vous livrez leurs clients.</small></span></label>'
  +'<label>Remise de gros accordée aux revendeurs<select class="fi" id="xdd">'+[5,10,15,20,25,30].map(n=>'<option value="'+n+'" '+(n==c.dsd?"selected":"")+'>'+n+' %</option>').join("")+'</select></label><button class="btn" data-xa="sup">Enregistrer</button></div>'
  +'<div class="xakp">'+kpi("Revendeurs",rs.size)+kpi("Commandes à livrer",recv.filter(o=>!["Terminée","Annulée"].includes(o.s)).length)+kpi("Ventes revendeurs",fmt(recv.filter(o=>o.s!="Annulée").reduce((z,o)=>z+o.t,0)))+'</div>'
  +(recv.length?'<div class="x22c"><small>Ces commandes apparaissent aussi dans « Commandes reçues » pour les faire avancer.</small><div class="xal">'+recv.map(o=>'<div class="x22row"><span>N° '+esc(o.no)+' · pour <b>'+esc(o.ds.rev)+'</b><br><small>Livrer '+esc(o.ds.cli)+' à '+esc(o.ds.ville)+' · '+o.l.map(x=>x.q+"× "+esc(x.n)).join(", ")+'</small></span><span><b>'+fmt(o.t)+'</b> <span class="pl">'+esc(o.s)+'</span></span></div>').join("")+'</div></div>':"")}
 return head+tabs(DTAB,[["catalogue","Catalogue fournisseurs"],["mes","Mes produits ("+mine.length+")"],["cmd","Commandes"],["fourn","Fournisseur"]])+body});

/* fenêtre d'import / modification du prix */
const DLG=document.createElement("dialog");DLG.className="x22d xadlg";document.body.append(DLG);DLG.addEventListener("click",e=>{if(e.target==DLG)DLG.close()});
const openImp=(src,ad)=>{const g=gros(src);IMP={src:src.id,ad:ad?ad.id:null};const pv=ad?ad.p:src.p;
 DLG.innerHTML='<h3>'+(ad?"Modifier le prix":"Importer dans ma boutique")+'</h3><div class="xapr" style="border:0;padding:0"><img src="'+pimg(src)+'" alt=""><div><b>'+esc(src.n)+'</b><small>Fournisseur : '+esc(src.v)+'</small></div></div>'
 +(ad?"":'<label>Titre dans ma boutique<input class="fi" id="xdn" maxlength="80" value="'+esc(src.n)+'"></label>')
 +'<label>Mon prix de vente (F)<input class="fi" id="xdp" inputmode="numeric" value="'+pv+'" data-g="'+g+'"></label><div class="xamg" id="xdm"></div><small class="x22e">Prix de gros '+fmt(g)+' · prix conseillé '+fmt(src.p)+'. Le fournisseur livre votre client, vous encaissez la différence.</small>'
 +'<div class="x22row"><button class="btn o" type="button" data-xa="dlgx">Annuler</button><button class="btn" type="button" data-xa="dlgok">'+(ad?"Enregistrer":"Ajouter à ma boutique")+'</button></div>';mg();DLG.showModal()};
const mg=()=>{const i=$q("xdp"),m=$q("xdm");if(!i||!m)return;const p=parseInt(String(i.value).replace(/\D/g,""),10)||0,g=+i.dataset.g,d=p-g;m.innerHTML='Votre marge : <b style="color:'+(d>0?"#15803d":"#b91c1c")+'">'+fmt(d)+'</b>'+(p?' ('+Math.round(d/p*100)+' %)':"")};
document.addEventListener("input",e=>{const id=e.target.id;
 if(id=="xdp")mg();
 else if(id=="xaq"||id=="xdq"){const v=e.target.value,pos=e.target.selectionStart;if(id=="xaq")AQ=v.trim().toLowerCase();else DQ=v.trim().toLowerCase();render_keep();const n=$q(id);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}}});
document.addEventListener("change",e=>{if(e.target.id=="xdr"){DR=e.target.value;render_keep()}});

document.addEventListener("click",e=>{const b=e.target.closest("[data-xa]");if(!b)return;const k=b.dataset.xa,v=b.dataset.v,a=XA();
 if(k=="tab"){if(S.view=="dropship")DTAB=v;else ATAB=v;render_keep()}
 else if(k=="join"){const cb=$q("xacg");if(cb&&!cb.checked)return toast("Acceptez les règles pour continuer");const c=newCode();MBF.note("Bienvenue dans le programme d’affiliation · code "+c);toast("Votre code partenaire : "+c);ATAB="apercu";render_keep()}
 else if(k=="copy"||k=="share"){const c=myCode();if(!c){ATAB="apercu";return go("affiliation")}const p=v?prod(v):null,l=refLink(c,p?p.id:"");
  if(k=="copy")copy(l);else share(p?p.n:BR,p?p.n+" à "+fmt(p.p)+" chez "+p.v+" sur "+BR+" 👉 "+l:"Achetez et vendez près de chez vous sur "+BR+" 👉 "+l)}
 else if(k=="wd"){const c=myCode(),amt=parseInt(String(val("xawa")).replace(/\D/g,""),10)||0,tel=val("xawt").replace(/\s/g,"");
  const mine=a.earn.filter(x=>x.code==c),ok=mine.filter(x=>["Validée","Payée"].includes(est(x))).reduce((z,x)=>z+x.com,0)-a.wd.filter(w=>w.code==c&&w.s!="Refusée").reduce((z,w)=>z+w.amt,0);
  if(amt<5000)return toast("Minimum 5 000 F");if(amt>ok)return toast("Montant supérieur à votre solde disponible");if(!/^\d{8}$/.test(tel))return toast("Numéro à 8 chiffres");
  a.wd.unshift({code:c,amt,op:val("xawo"),tel,d:new Date().toLocaleDateString("fr-FR"),s:"Demandée"});sv();MBF.note("Demande de retrait de "+fmt(amt)+" envoyée");toast("Demande de retrait envoyée");render_keep()}
 else if(k=="rate"){setCfg(myShop(),{aff:+val("xart")});toast("Commission enregistrée");render_keep()}
 else if(k=="pay"){const e2=a.earn.find(x=>x.no==v&&x.v==myShop());if(e2){e2.paid=1;sv();toast("Commission marquée comme payée");render_keep()}}
 else if(k=="imp"){const p=prod(v);if(p)openImp(p)}
 else if(k=="edit"){const ad=prod(v),s=dsSrc(ad);if(!s)return toast("Le fournisseur a retiré ce produit");openImp(s,ad)}
 else if(k=="rm"){if(!confirm("Retirer ce produit de votre boutique ?"))return;D.ads=D.ads.filter(x=>x.id!=v);const i=P.findIndex(p=>p.id==v);if(i>=0)P.splice(i,1);sv();toast("Produit retiré");render_keep()}
 else if(k=="dlgx")DLG.close();
 else if(k=="dlgok"){const src=prod(IMP.src),p=parseInt(String(val("xdp")).replace(/\D/g,""),10)||0;if(!src)return DLG.close();if(p<gros(src))return toast("Le prix doit couvrir le prix de gros ("+fmt(gros(src))+")");
  if(IMP.ad){const ad=prod(IMP.ad);ad.p=p;const st=D.ads.find(x=>x.id==ad.id);if(st)st.p=p;sv();DLG.close();toast("Prix mis à jour");return render_keep()}
  const id=Date.now(),n=(val("xdn").trim()||src.n),ad={id,n,r:src.r,p,v:myShop(),c:src.c,s:src.s||5,i:"d"+id,img:pimg(src),ds:{src:src.id,sup:src.v}};
  D.ads.push(ad);ASSETS["assets/produits/"+ad.i+".webp"]=ad.img;P.unshift(ad);MBF.note("Produit importé en dropshipping : "+n);sv();DLG.close();toast("Ajouté à votre boutique");render_keep()}
 else if(k=="sup"){setCfg(myShop(),{ds:$q("xdo").checked,dsd:+val("xdd")});toast("Réglages fournisseur enregistrés");render_keep()}});

/* ---------- Intégration : menu, compte, fiche produit ---------- */
if(typeof SV!="undefined"&&Array.isArray(SV)&&!SV.some(x=>x[0]=="dropship")){SV.push(["dropship","Dropshipping"]);SW.push("dropship");SELL.push("dropship")}
const cp=V.compte;V.compte=()=>{const h=String(cp()),i=h.indexOf('<div class="xmsv">');if(i<0)return h;const j=h.indexOf("</div></div>",i);if(j<0)return h;
 const t=(go,ic,l)=>'<button type="button" data-go="'+go+'"><span class="xmi2">'+ico(ic,24)+'</span><small>'+l+'</small></button>';
 return h.slice(0,j)+t("affiliation","users","Affiliation")+(isSel()?t("dropship","truck","Dropshipping"):"")+h.slice(j)};
const side=()=>{const sd=document.getElementById("side");if(!sd)return;const af=sd.querySelector('[data-go=affiliation]'),ds=sd.querySelector('[data-go=dropship]');
 const anc=sd.querySelector('[data-go=lives]')||sd.querySelector('[data-go=boutiques]');if(!anc)return;
 if(!af)anc.insertAdjacentHTML("afterend",'<button type="button" class="si" data-go="affiliation"><i>'+ico("users",20)+'</i><span>Affiliation</span></button>');
 if(isSel()&&!ds){const a2=sd.querySelector('[data-go=affiliation]');a2.insertAdjacentHTML("afterend",'<button type="button" class="si" data-go="dropship"><i>'+ico("truck",20)+'</i><span>Dropshipping</span></button>')}else if(!isSel()&&ds)ds.remove();
 sd.querySelectorAll('[data-go=affiliation],[data-go=dropship]').forEach(x=>x.classList.toggle("on",x.dataset.go==S.view))};
const deco=()=>{side();if(S.view!="produit")return;const p=prod(S.rid),pp=app.querySelector(":scope>.pp");if(!p||!pp||app.querySelector(".xapb"))return;
 const after=app.querySelector(":scope>.x22p")||pp;let h="";
 if(p.ds&&dsSrc(p))h+='<div class="xads">'+ico("truck",18)+'<span>Expédié par un partenaire de '+esc(p.v)+' · livraison habituelle sous 2 à 5 jours</span></div>';
 h+='<span class="xapb" hidden></span>';
 after.insertAdjacentHTML("afterend",h)};
let dq=0;const dsch=()=>{if(dq)return;dq=requestAnimationFrame(()=>requestAnimationFrame(()=>{dq=0;try{deco()}catch(e){console.error(e)}}))};
const r19=render;render=function(){r19();dsch()};new MutationObserver(dsch).observe(app,{childList:true});
{const sd=document.getElementById("side");if(sd)new MutationObserver(()=>{if(!sd.querySelector('[data-go=affiliation]'))dsch()}).observe(sd,{childList:true})}
dsch();
}

/* ---- 20-centre-affiliation.js ---- */
// Centre d'affiliation (refonte décembre 2026), sur le modèle des grands programmes : Amazon Partenaires, AliExpress Portals,
// TikTok Shop Affiliés, Jumia KOL. Côté affilié : tableau de bord avec graphique et période, place de marché des produits
// (filtres, tris, pagination), boutiques partenaires, campagnes à commission boostée, générateur de liens avec identifiants de suivi,
// QR code, kit de partage, vitrine publique, rapports exportables en CSV, niveaux avec bonus, classement, paiements Mobile Money, profil.
// Côté vendeur : plan ouvert (taux de la boutique + durée d'attribution), taux par produit, campagnes, plans ciblés par affilié,
// blocage, suivi des affiliés et paiement des commissions. Données enregistrées sur l'appareil, comme le reste du site.
{
const XA=()=>{const a=D.xad=D.xad||{};["codes","clicks","shops","prof","tids","vit"].forEach(k=>a[k]=a[k]||{});["earn","wd","ck","links","camps"].forEach(k=>a[k]=a[k]||[]);return a},sv=()=>MBF.sv();
const ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const isSel=()=>!!(D.user&&D.user.role&&D.user.role!="Acheteur"),myShop=()=>D.user?(D.user.boutique||D.user.nom):"";
const me=()=>D.user?(D.user.email||D.user.nom):"";
const myCode=()=>{const a=XA(),m=me();return m?Object.keys(a.codes).find(c=>a.codes[c]==m)||"":""};
const DAY=864e5,now=()=>Date.now(),today=()=>new Date().toISOString().slice(0,10);
const scfg=n=>{const c=XA().shops[n]||{};return{aff:c.aff==null?5:+c.aff,win:c.win==null?30:+c.win,pr:c.pr||{},tg:c.tg||{},bl:c.bl||[]}};
const setS=(n,o)=>{const s=XA().shops;s[n]=Object.assign(s[n]||{},o);sv()};
const dts=s=>new Date(s+"T00:00:00").getTime();
const cStat=c=>now()<dts(c.from)?"À venir":now()>=dts(c.to)+DAY?"Terminée":"En cours";
const campsFor=p=>XA().camps.filter(c=>c.v==p.v&&cStat(c)=="En cours"&&(!c.pids.length||c.pids.some(x=>x==p.id)));
const rate=(p,code)=>{if(!p||p.ds)return{r:0,src:""};const c=scfg(p.v);if(code&&c.bl.includes(code))return{r:0,src:"Bloqué"};
 let r=c.pr[p.id]!=null?+c.pr[p.id]:c.aff,src=c.pr[p.id]!=null?"Produit":"Boutique";
 if(r>0&&code&&c.tg[code]!=null&&+c.tg[code]>r){r=+c.tg[code];src="Plan ciblé"}
 campsFor(p).forEach(k=>{if(+k.r>r){r=+k.r;src="Campagne"}});return{r,src}};
const gain=(p,code)=>Math.round(p.p*rate(p,code).r/100);
const TIERS=[["Bronze",0,0,"#b45309"],["Argent",5,1,"#64748b"],["Or",20,2,"#ca8a04"],["Platine",50,3,"#7c3aed"]];
const cancelled=e=>{const o=D.orders.find(o=>o.no==e.no&&o.v==e.v);return !o||o.s=="Annulée"};
const est=e=>{if(e.paid)return"Payée";const o=D.orders.find(o=>o.no==e.no&&o.v==e.v);if(!o||o.s=="Annulée")return"Annulée";return o.s=="Terminée"?"Validée":"En attente"};
const tot=e=>e.com+(e.bonus||0);
const tierOf=c=>{const n=XA().earn.filter(e=>e.code==c&&e.ts>now()-30*DAY&&!cancelled(e)).length;let i=0;TIERS.forEach((t,k)=>{if(n>=t[1])i=k});return{i,n,t:TIERS[i],nx:TIERS[i+1]}};
const ESTC={"En attente":"#b45309","Validée":"#15803d","Payée":"#1d4ed8","Annulée":"#b91c1c","Demandée":"#b45309","Versée":"#15803d","Refusée":"#b91c1c","En cours":"#15803d","À venir":"#1d4ed8","Terminée":"#64748b"};
const pill=s=>'<span class="xap" style="--c:'+(ESTC[s]||"var(--mut)")+'">'+s+'</span>';
const kpi=(l,v,s)=>'<div class="xak"><small>'+l+'</small><b>'+v+'</b>'+(s?'<small>'+s+'</small>':"")+'</div>';
const tabs=(cur,list,k)=>'<div class="yqt" role="tablist">'+list.map(([v,l,i])=>'<button data-af="'+k+'" data-v="'+v+'" class="'+(cur==v?"on":"")+'">'+(i?ico(i,16)+" ":"")+l+'</button>').join("")+'</div>';
const pimg=p=>p.img&&!/^assets\//.test(p.img)?p.img:A("assets/produits/"+p.i+".webp");
const opt=(l,cur)=>l.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)==String(cur)?" selected":"")+'>'+esc(t)+'</option>').join("");
const mask=c=>c.slice(0,3)+"•••"+c.slice(-2);
const pname=c=>{const p=XA().prof[c];return p&&p.nom?p.nom:mask(c)};
const sold=p=>D.orders.filter(o=>o.v==p.v&&o.s!="Annulée").reduce((z,o)=>z+o.l.filter(x=>x.n==p.n||x.n.startsWith(p.n+" (")).reduce((y,x)=>y+x.q,0),0);
const pct=(a,b)=>b?Math.round(a/b*1000)/10+" %":"–";
const shops=()=>[...new Set(P.filter(p=>!p.ds).map(p=>p.v))];
const copyT=(t,m)=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(m||"Lien copié"),()=>prompt("Copiez :",t))};
const csv=(name,rows)=>{const s="\ufeff"+rows.map(r=>r.map(x=>'"'+String(x==null?"":x).replace(/"/g,'""')+'"').join(";")).join("\n"),b=new Blob([s],{type:"text/csv;charset=utf-8"}),u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};

/* ---------- Liens ---------- */
// type : h accueil · p produit · b boutique · r rayon · v vitrine
const link=(c,k,v,t)=>{const q=new URLSearchParams({ref:c});if(t&&t!="defaut")q.set("t",t);if(k=="p")q.set("p",v);else if(k=="b")q.set("b",v);else if(k=="r")q.set("r",v);else if(k=="v")q.set("vit","1");return location.origin+"/?"+q.toString()};
const lname=(k,v)=>k=="p"?((prod(v)||{}).n||"Produit"):k=="b"?"Boutique "+v:k=="r"?"Rayon "+((R.find(r=>r.id==v)||{}).n||v):k=="v"?"Ma vitrine":"Page d’accueil";
const tidsOf=c=>{const a=XA();return a.tids[c]=a.tids[c]||["defaut","whatsapp","facebook","tiktok"]};
const RK="mbf_ref";
try{const q=new URLSearchParams(location.search),c=(q.get("ref")||"").toUpperCase(),pid=q.get("p"),b=q.get("b"),r=q.get("r"),vit=q.get("vit"),t=q.get("t")||"defaut";
 if(c||pid){if(c){const a=XA();if(a.codes[c]&&myCode()!=c){localStorage.setItem(RK,JSON.stringify({c,ts:now(),t}));a.clicks[c]=(a.clicks[c]||0)+1;
   a.ck.push({c,ts:now(),t,k:vit?"v":pid?"p":b?"b":r?"r":"h",v:pid||b||r||""});if(a.ck.length>5000)a.ck.splice(0,a.ck.length-5000);sv()}}
  history.replaceState(null,"",location.pathname+location.hash);
  if(!(window.__mbfHash||"").startsWith("#v-"))setTimeout(()=>{try{if(vit&&c)go("vitrine",c);else if(b)go("boutique",b);else if(r&&R.some(x=>x.id==r))go("rayon",r);else if(pid&&prod(pid))showP(+pid||pid)}catch(e){}},90)}}catch(e){}
const curRef=shop=>{try{const r=JSON.parse(localStorage.getItem(RK));if(r&&now()-r.ts<scfg(shop).win*DAY&&r.c!=myCode())return r}catch(e){}return null};

/* ---------- Commande : calcul des commissions (ligne par ligne) ---------- */
let snap=null;
document.addEventListener("click",e=>{const t=e.target.closest('[data-k="ord"]');if(!t||!D.user)return;snap={cart:Object.assign({},S.cart),last:S.last};
 setTimeout(()=>{const s=snap;snap=null;if(!s||S.last===s.last||!Array.isArray(S.last))return;const a=XA();let n=0;
  S.last.forEach(o=>{const ref=curRef(o.v);if(!ref||!a.codes[ref.c]||a.codes[ref.c]==me())return;
   const l=Object.keys(s.cart).map(id=>({p:prod(id),q:s.cart[id]})).filter(x=>x.p&&x.p.v==o.v).map(x=>{const {r,src}=rate(x.p,ref.c),m=x.p.p*x.q;return{id:x.p.id,n:x.p.n,q:x.q,m,r,src,com:Math.round(m*r/100)}}).filter(x=>x.r>0);
   if(!l.length)return;const ti=tierOf(ref.c).t,base=l.reduce((z,x)=>z+x.m,0),com=l.reduce((z,x)=>z+x.com,0);
   o.aff=ref.c;a.earn.unshift({code:ref.c,no:o.no,v:o.v,t:o.t,r:Math.round(com/base*1000)/10,com,bonus:Math.round(base*ti[2]/100),tier:ti[0],d:o.d,ts:now(),tid:ref.t||"defaut",l});n++});
  if(n){MBF.note("Commande passée via un lien partenaire");sv()}},0)},true);

/* ---------- Graphique ---------- */
const buckets=per=>{const d=new Date();d.setHours(0,0,0,0);const t0=d.getTime();
 if(per=="7"||per=="30"){const n=+per;return[...Array(n)].map((_,i)=>{const s=t0-(n-1-i)*DAY;return{s,e:s+DAY,l:new Date(s).toLocaleDateString("fr-FR",{day:"numeric",month:"short"})}})}
 if(per=="90")return[...Array(13)].map((_,i)=>{const s=t0-(12-i)*7*DAY-6*DAY;return{s,e:s+7*DAY,l:new Date(s).toLocaleDateString("fr-FR",{day:"numeric",month:"short"})}});
 return[...Array(12)].map((_,i)=>{const m=new Date(d.getFullYear(),d.getMonth()-11+i,1),e=new Date(d.getFullYear(),d.getMonth()-10+i,1);return{s:m.getTime(),e:e.getTime(),l:m.toLocaleDateString("fr-FR",{month:"short"})}})};
const chart=(bk,vals,money)=>{const mx=Math.max(1,...vals),w=100/bk.length,step=Math.ceil(bk.length/6);
 return '<div class="yqch"><svg viewBox="0 0 100 50" preserveAspectRatio="none" role="img" aria-label="Graphique">'+[0,25,50].map(y=>'<line x1="0" x2="100" y1="'+(y?y-.2:.2)+'" y2="'+(y?y-.2:.2)+'"/>').join("")+vals.map((v,i)=>{const h=v/mx*46;return '<rect x="'+(i*w+w*.18)+'" width="'+w*.64+'" y="'+(50-h)+'" height="'+h+'" rx=".6"><title>'+bk[i].l+" : "+(money?fmt(v):v)+'</title></rect>'}).join("")+'</svg>'
 +'<div class="yqax"><span>'+(money?fmt(mx):mx)+'</span></div><div class="yqlb">'+bk.map((b,i)=>'<span style="width:'+w+'%">'+(i%step==0||i==bk.length-1?b.l:"")+'</span>').join("")+'</div></div>'};
const PERS=[["7","7 jours"],["30","30 jours"],["90","90 jours"],["tout","12 mois"]];
const perFrom=p=>p=="tout"?buckets("tout")[0].s:now()-(+p)*DAY;
const perSel=(cur,k)=>'<div class="yqpp">'+PERS.map(([v,l])=>'<button data-af="'+k+'" data-v="'+v+'" class="'+(cur==v?"on":"")+'">'+l+'</button>').join("")+'</div>';

/* ---------- Fenêtre « Obtenir le lien » ---------- */
const DLG=document.createElement("dialog");DLG.className="x22d xadlg yqdlg";document.body.append(DLG);DLG.addEventListener("click",e=>{if(e.target==DLG)DLG.close()});
let LK=null;
const postTxt=(k,v,u)=>{const p=k=="p"?prod(v):null;return p?"🔥 "+p.n+" à "+fmt(p.p)+" chez "+p.v+" ("+p.c+").\nCommandez ici 👉 "+u:k=="b"?"🛍️ Découvrez la boutique "+v+" sur "+BR+" 👉 "+u:k=="v"?"⭐ Ma sélection de produits sur "+BR+" 👉 "+u:"Achetez et vendez près de chez vous sur "+BR+" 👉 "+u};
const openLink=(k,v,t)=>{const c=myCode();if(!c){ATAB="tdb";return go("affiliation")}const ts=tidsOf(c);t=t&&ts.includes(t)?t:ts[0];LK={k,v,t};const u=link(c,k,v,t),p=k=="p"?prod(v):null,{r}=p?rate(p,c):{r:0};
 DLG.innerHTML='<h3>Obtenir le lien</h3>'+(p?'<div class="xapr" style="border:0;padding:0"><img src="'+pimg(p)+'" alt=""><div><b>'+esc(p.n)+'</b><small>'+esc(p.v)+' · '+fmt(p.p)+'</small><span class="xagain">Commission '+r+' % · vous gagnez '+fmt(gain(p,c))+'</span></div></div>':'<p class="x22e">'+esc(lname(k,v))+'</p>')
 +'<label>Identifiant de suivi<select class="fi" id="yqlt">'+opt(ts.map(x=>[x,x]),t)+'</select></label><div class="xacode"><input class="fi" id="yqlu" readonly value="'+esc(u)+'" aria-label="Lien"><button class="btn" data-af="lcopy">'+ico("copy",16)+' Copier</button></div>'
 +'<div class="yqsh"><button class="btn o" data-af="lsh" data-v="wa">WhatsApp</button><button class="btn o" data-af="lsh" data-v="fb">Facebook</button><button class="btn o" data-af="lsh" data-v="tg">Telegram</button><button class="btn o" data-af="lsh" data-v="x">X</button><button class="btn o" data-af="lqr">'+ico("grid",16)+' QR code</button></div><div id="yqlq" class="yqqr" hidden></div>'
 +'<label>Texte de publication<textarea class="fi" id="yqlx" rows="3">'+esc(postTxt(k,v,u))+'</textarea></label><div class="x22row"><small class="x22e">Attribution : '+(p?scfg(p.v).win:30)+' jours après le clic.</small><button class="btn o" data-af="lcopyt">'+ico("copy",16)+' Copier le texte</button></div><div class="x22row" style="justify-content:flex-end"><button class="btn o" data-af="lx">Fermer</button></div>';
 DLG.showModal()};
const saveLink=()=>{if(!LK)return;const a=XA(),c=myCode();if(!a.links.some(l=>l.c==c&&l.k==LK.k&&l.v==LK.v&&l.t==LK.t)){a.links.unshift({id:now(),c,k:LK.k,v:LK.v,t:LK.t,ts:now()});sv()}};
const lkStats=(c,f)=>{const a=XA(),ck=a.ck.filter(x=>x.c==c&&f(x)).length;return ck};

/* ---------- Page Affiliation (affilié) ---------- */
let ATAB="tdb",PER="30",MET="com",PQ="",PR="",PV="",PC="0",PS="com",PP="",PB=0,PMODE="p",PN=24,RG="cmd",RS="",RT="",RPER="30";
const HEAD=(c)=>{const ti=tierOf(c);return '<div class="yqhd"><div><h1 class="x22h">Centre d’affiliation</h1><p class="x22s">Recommandez les produits de '+esc(BR)+' et touchez une commission sur chaque vente.</p></div><div class="yqid"><span class="yqtier" style="--c:'+ti.t[3]+'">'+ico("star",14)+' '+ti.t[0]+'</span><span>Code <b>'+esc(c)+'</b></span><button class="btn o" data-af="open" data-k="h" data-v="">'+ico("share",16)+' Mon lien</button></div></div>'};
const elig=c=>P.filter(p=>!p.ds&&rate(p,c).r>0);
const landing=()=>{const l=elig(""),mx=Math.max(0,...l.map(p=>rate(p,"").r)),ns=new Set(l.map(p=>p.v)).size;
 return '<div class="yqland"><div class="yqhero"><span class="yqtag">Programme partenaires '+esc(BR)+'</span><h1>Gagnez de l’argent en recommandant des produits</h1><p>Partagez vos liens sur WhatsApp, Facebook, TikTok ou votre statut. Quand quelqu’un achète, vous touchez une commission. Gratuit, sans stock, sans boutique.</p>'
 +'<div class="yqhs">'+[[l.length,"produits éligibles"],[ns,"boutiques partenaires"],["jusqu’à "+mx+" %","de commission"],["30 j","d’attribution"]].map(([v,t])=>'<div><b>'+v+'</b><small>'+t+'</small></div>').join("")+'</div></div>'
 +'<div class="xa3">'+[["users","1. Inscrivez-vous","Créez votre compte partenaire en 1 minute."],["share","2. Partagez","Choisissez parmi tous les produits et boutiques, créez vos liens suivis."],["cart","3. Ils achètent","Chaque commande dans les 30 jours après le clic vous est attribuée."],["wallet","4. Vous êtes payé","Retrait Orange Money, Moov Money ou Wave dès 5 000 F."]].map(([i,t,s])=>'<div><span>'+ico(i,22)+'</span><b>'+t+'</b><small>'+s+'</small></div>').join("")+'</div>'
 +'<div class="x22c yqjoin"><b style="font-size:1.1rem">Créer mon compte partenaire</b><label>Nom public (affiché sur votre vitrine)<input class="fi" id="yqjn" maxlength="40" value="'+esc(D.user?((D.user.prenom||"")+" "+(D.user.nom||"")).trim():"")+'"></label>'
 +'<div><small>Où allez-vous partager ?</small><div class="yqchk">'+CH.map(x=>'<label><input type="checkbox" class="yqjc" value="'+x+'"> '+x+'</label>').join("")+'</div></div>'
 +'<label>Taille de votre audience<select class="fi" id="yqja">'+opt(AUD.map(x=>[x,x]),AUD[0])+'</select></label>'
 +'<label class="x22tg"><input type="checkbox" id="yqjr"><span><small>J’accepte les règles du programme : pas de spam, pas de faux avis, pas de commande sur mon propre lien, pas de publicité mensongère.</small></span></label><button class="btn" data-af="join">'+ico("users",18)+' Devenir partenaire</button></div>'
 +'<div class="x22c"><b>Les meilleures commissions du moment</b><div class="yqgrid">'+l.sort((x,y)=>gain(y,"")-gain(x,"")).slice(0,4).map(p=>pcard(p,"",1)).join("")+'</div></div>'+FAQ()+'</div>'};
const CH=["WhatsApp","Facebook","TikTok","Instagram","YouTube","Site ou blog","Bouche-à-oreille"],AUD=["Moins de 500 personnes","500 à 5 000","5 000 à 50 000","Plus de 50 000"];
const FAQ=()=>'<div class="x22c yqfaq"><b>Questions fréquentes</b>'+[["Combien je gagne ?","Chaque boutique fixe son taux (souvent 3 à 30 %). Des campagnes boostent temporairement certains produits. Votre niveau ajoute un bonus de 1 à 3 % payé par "+BR+"."],["Quand une vente est-elle comptée ?","Quand la personne commande dans la durée d’attribution (30 jours en général) après avoir cliqué sur votre lien, même si elle achète un autre produit de la même boutique."],["Quand suis-je payé ?","La commission est « en attente » jusqu’à la livraison, puis « validée ». Vous pouvez demander un retrait dès 5 000 F validés."],["Qu’est-ce qu’un identifiant de suivi ?","Une étiquette ajoutée à vos liens (whatsapp, tiktok…) pour savoir quel canal vous rapporte le plus."],["Qu’est-ce qui est interdit ?","Commander sur son propre lien, le spam, les faux avis et les promesses mensongères. Les commissions concernées sont annulées."]].map(([q,r])=>'<details><summary>'+q+'</summary><p class="x22e">'+r+'</p></details>').join("")+'</div>';
const pcard=(p,c,ro)=>{const {r,src}=rate(p,c),inV=c&&(XA().vit[c]||[]).some(x=>x==p.id),so=sold(p);
 return '<div class="yqc"><div class="yqi"><img src="'+pimg(p)+'" alt="" loading="lazy" data-p="'+p.id+'"><span class="yqb">'+r+' %</span>'+(src=="Campagne"?'<span class="yqb2">'+ico("flame",12)+' Boost</span>':src=="Plan ciblé"?'<span class="yqb2" style="background:#7c3aed">Exclusif</span>':"")+'</div><div class="yqbody"><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>'+esc(p.v)+' · '+esc(p.c||"")+'</small><div class="yqpr">'+fmt(p.p)+'</div><div class="yqg">Gagnez <b>'+fmt(gain(p,c))+'</b></div><small>'+(so?so+" vendu"+(so>1?"s":""):"Nouveau")+' · ★ '+String(p.s||"–").replace(".",",")+'</small></div>'
 +(ro?"":'<div class="yqa"><button class="btn" data-af="open" data-k="p" data-v="'+p.id+'">'+ico("share",16)+' Lien</button><button class="btn o" data-af="vadd" data-v="'+p.id+'" aria-label="'+(inV?"Retirer de":"Ajouter à")+' ma vitrine" title="'+(inV?"Dans ma vitrine":"Ajouter à ma vitrine")+'">'+ico(inV?"check":"plus",16)+'</button></div>')+'</div>'};
const myEarn=c=>XA().earn.filter(e=>e.code==c);
const bal=c=>{const a=XA(),m=myEarn(c),s=st=>m.filter(e=>est(e)==st).reduce((z,e)=>z+tot(e),0),wd=a.wd.filter(w=>w.code==c&&w.s!="Refusée").reduce((z,w)=>z+w.amt,0),wv=a.wd.filter(w=>w.code==c&&w.s=="Versée").reduce((z,w)=>z+w.amt,0);
 return{att:s("En attente"),val:s("Validée")+s("Payée"),wd,wv,dispo:Math.max(0,s("Validée")+s("Payée")-wd)}};

const T_TDB=c=>{const a=XA(),f=perFrom(PER),ck=a.ck.filter(x=>x.c==c&&x.ts>=f),m=myEarn(c).filter(e=>e.ts>=f),ok=m.filter(e=>!cancelled(e)),b=bal(c),ti=tierOf(c);
 const bk=buckets(PER),vals=bk.map(x=>MET=="ck"?a.ck.filter(k=>k.c==c&&k.ts>=x.s&&k.ts<x.e).length:MET=="cmd"?myEarn(c).filter(e=>e.ts>=x.s&&e.ts<x.e&&!cancelled(e)).length:myEarn(c).filter(e=>e.ts>=x.s&&e.ts<x.e&&!cancelled(e)).reduce((z,e)=>z+tot(e),0));
 const top={};ok.forEach(e=>e.l&&e.l.forEach(x=>{const t=top[x.id]=top[x.id]||{n:x.n,q:0,com:0};t.q+=x.q;t.com+=x.com}));const tl=Object.entries(top).sort((x,y)=>y[1].com-x[1].com).slice(0,5);
 const lb={};a.earn.filter(e=>e.ts>now()-30*DAY&&!cancelled(e)).forEach(e=>lb[e.code]=(lb[e.code]||0)+tot(e));const lbl=Object.entries(lb).sort((x,y)=>y[1]-x[1]).slice(0,5);
 const camps=a.camps.filter(k=>cStat(k)=="En cours").slice(0,3),rec=elig(c).sort((x,y)=>gain(y,c)-gain(x,c)).slice(0,4);
 return perSel(PER,"per")+'<div class="yqk6">'+kpi("Clics",ck.length)+kpi("Commandes",ok.length,"conversion "+pct(ok.length,ck.length))+kpi("Ventes générées",fmt(ok.reduce((z,e)=>z+e.t,0)))+kpi("Commissions",fmt(ok.reduce((z,e)=>z+tot(e),0)),"dont bonus "+fmt(ok.reduce((z,e)=>z+(e.bonus||0),0)))+kpi("En attente",fmt(b.att))+kpi("Disponible",fmt(b.dispo),'<a data-af="tab" data-v="pay">Retirer</a>')+'</div>'
 +'<div class="x22c yqwide"><div class="x22row"><b>Performance</b><div class="yqpp sm">'+[["ck","Clics"],["cmd","Commandes"],["com","Commissions"]].map(([v,l])=>'<button data-af="met" data-v="'+v+'" class="'+(MET==v?"on":"")+'">'+l+'</button>').join("")+'</div></div>'+chart(bk,vals,MET=="com")+'</div>'
 +'<div class="yq2">'
 +'<div class="x22c"><b>'+ico("trend",18)+' Vos meilleurs produits</b>'+(tl.length?'<div class="xal">'+tl.map(([id,t])=>'<div class="x22row"><span data-p="'+id+'" style="cursor:pointer">'+esc(t.n)+'<br><small class="x22e">'+t.q+' vendu(s)</small></span><b>'+fmt(t.com)+'</b></div>').join("")+'</div>':'<p class="x22e">Vos ventes apparaîtront ici.</p>')+'</div>'
 +'<div class="x22c"><b>'+ico("star",18)+' Niveau '+ti.t[0]+'</b><p class="x22e">'+ti.n+' commande(s) sur 30 jours · bonus actuel +'+ti.t[2]+' %</p>'+(ti.nx?'<div class="yqbar"><i style="width:'+Math.min(100,Math.round((ti.n-ti.t[1])/(ti.nx[1]-ti.t[1])*100))+'%"></i></div><small class="x22e">Encore '+(ti.nx[1]-ti.n)+' commande(s) pour '+ti.nx[0]+' (+'+ti.nx[2]+' %)</small>':'<small class="x22e">Niveau maximum atteint.</small>')
 +'<div class="yqtiers">'+TIERS.map((t,i)=>'<span class="'+(i==ti.i?"on":"")+'" style="--c:'+t[3]+'">'+t[0]+'<small>'+t[1]+'+ cmd · +'+t[2]+' %</small></span>').join("")+'</div></div>'
 +'<div class="x22c"><b>'+ico("flag",18)+' Classement du mois</b>'+(lbl.length?'<div class="xal">'+lbl.map(([k,v],i)=>'<div class="x22row"><span><b>'+(i+1)+'.</b> '+esc(k==c?"Vous":pname(k))+'</span><b>'+fmt(v)+'</b></div>').join("")+'</div>':'<p class="x22e">Aucune vente ce mois-ci. Soyez le premier !</p>')+'</div>'
 +'<div class="x22c"><b>'+ico("flame",18)+' Campagnes en cours</b>'+(camps.length?'<div class="xal">'+camps.map(k=>'<div class="x22row"><span><b>'+esc(k.n)+'</b><br><small class="x22e">'+esc(k.v)+' · jusqu’au '+new Date(k.to).toLocaleDateString("fr-FR")+'</small></span><span class="yqb" style="position:static">'+k.r+' %</span></div>').join("")+'</div><button class="btn o" data-af="tab" data-v="camp">Voir les campagnes</button>':'<p class="x22e">Aucune campagne boostée en ce moment.</p>')+'</div></div>'
 +'<div class="x22c yqwide"><div class="x22row"><b>Recommandés pour vous</b><button class="btn o" data-af="tab" data-v="prod">Tous les produits</button></div><div class="yqgrid">'+rec.map(p=>pcard(p,c)).join("")+'</div></div>'};

const T_PROD=c=>{if(PMODE=="b"){const l=shops().filter(s=>!PQ||s.toLowerCase().includes(PQ)).map(s=>{const ps=P.filter(p=>p.v==s&&!p.ds),el=ps.filter(p=>rate(p,c).r>0),mx=Math.max(0,...el.map(p=>rate(p,c).r)),cp=XA().camps.filter(k=>k.v==s&&cStat(k)=="En cours").length;return{s,ps,el,mx,cp,city:(ps[0]||{}).c||""}}).filter(x=>x.el.length).sort((x,y)=>y.mx-x.mx);
  return pbar(c)+'<div class="yqgrid yqshops">'+(l.map(x=>'<div class="yqc yqsc"><div class="yqsi">'+esc(x.s.slice(0,2).toUpperCase())+'</div><div class="yqbody"><b data-af="shop" data-v="'+esc(x.s)+'" style="cursor:pointer">'+esc(x.s)+'</b><small>'+esc(x.city)+' · '+x.el.length+' produit(s) éligible(s)</small><div class="yqg">Jusqu’à <b>'+x.mx+' %</b></div><small>Attribution '+scfg(x.s).win+' j'+(x.cp?' · '+x.cp+' campagne(s)':"")+'</small></div><div class="yqa"><button class="btn" data-af="open" data-k="b" data-v="'+esc(x.s)+'">'+ico("share",16)+' Lien boutique</button><button class="btn o" data-af="shopp" data-v="'+esc(x.s)+'">Produits</button></div></div>').join("")||'<p class="x22e">Aucune boutique trouvée.</p>')+'</div>'}
 const pr=PP?PP.split("-").map(Number):null,vit=XA().vit[c]||[];
 let l=P.filter(p=>!p.ds).map(p=>({p,r:rate(p,c)})).filter(({p,r})=>r.r>0&&r.r>=+PC&&(!PR||p.r==PR)&&(!PV||p.c==PV)&&(!PQ||(p.n+" "+p.v+" "+rn(p.r)).toLowerCase().includes(PQ))&&(!pr||(p.p>=pr[0]&&(!pr[1]||p.p<=pr[1])))&&(PB!=1||r.src=="Campagne")&&(PB!=2||vit.some(x=>x==p.id)));
 const so={com:(x,y)=>y.r.r-x.r.r||gain(y.p,c)-gain(x.p,c),gain:(x,y)=>gain(y.p,c)-gain(x.p,c),pop:(x,y)=>sold(y.p)-sold(x.p)||y.p.s-x.p.s,new:(x,y)=>(+y.p.id||0)-(+x.p.id||0),pa:(x,y)=>x.p.p-y.p.p,pd:(x,y)=>y.p.p-x.p.p}[PS];l.sort(so);
 return pbar(c)+'<div class="x22row"><small class="x22e">'+l.length+' produit(s)</small></div><div class="yqgrid">'+(l.slice(0,PN).map(x=>pcard(x.p,c)).join("")||'<div class="x22c"><p class="x22e">Aucun produit ne correspond à ces filtres.</p><button class="btn o" data-af="preset">Réinitialiser les filtres</button></div>')+'</div>'+(l.length>PN?'<div style="text-align:center;margin:14px 0"><button class="btn o" data-af="more">Voir plus ('+(l.length-PN)+')</button></div>':"")};
const pbar=c=>{const cities=[...new Set(P.filter(p=>!p.ds).map(p=>p.c).filter(Boolean))].sort();
 return '<div class="yqpp">'+[["p","Produits"],["b","Boutiques"]].map(([v,l])=>'<button data-af="pmode" data-v="'+v+'" class="'+(PMODE==v?"on":"")+'">'+l+'</button>').join("")+'</div><div class="yqfl"><div class="search xas">'+ico("search",18)+'<input id="yqq" placeholder="'+(PMODE=="b"?"Chercher une boutique":"Produit, boutique, rayon…")+'" value="'+esc(PQ)+'"></div>'
 +(PMODE=="p"?'<select class="fi" id="yqr" aria-label="Rayon">'+opt([["","Tous les rayons"]].concat(R.filter(r=>P.some(p=>p.r==r.id&&!p.ds)).map(r=>[r.id,r.n])),PR)+'</select><select class="fi" id="yqv" aria-label="Ville">'+opt([["","Toutes les villes"]].concat(cities.map(x=>[x,x])),PV)+'</select>'
 +'<select class="fi" id="yqc" aria-label="Commission">'+opt([["0","Toute commission"],["5","5 % et plus"],["10","10 % et plus"],["15","15 % et plus"],["20","20 % et plus"]],PC)+'</select><select class="fi" id="yqp" aria-label="Prix">'+opt([["","Tous les prix"],["0-10000","Moins de 10 000 F"],["10000-50000","10 000 à 50 000 F"],["50000-200000","50 000 à 200 000 F"],["200000-0","Plus de 200 000 F"]],PP)+'</select>'
 +'<select class="fi" id="yqs" aria-label="Trier">'+opt([["com","Commission la plus élevée"],["gain","Gain par vente"],["pop","Meilleures ventes"],["new","Nouveautés"],["pa","Prix croissant"],["pd","Prix décroissant"]],PS)+'</select>':"")+'</div>'
 +(PMODE=="p"?'<div class="yqchips">'+[[0,"Tous"],[1,"🔥 Commissions boostées"],[2,"Dans ma vitrine"]].map(([v,l])=>'<button data-af="pb" data-v="'+v+'" class="'+(PB==v?"on":"")+'">'+l+'</button>').join("")+'</div>':"")};

const T_CAMP=c=>{const a=XA(),l=a.camps.filter(k=>cStat(k)!="Terminée").sort((x,y)=>dts(x.from)-dts(y.from));
 return '<p class="x22e" style="margin-bottom:12px">Les boutiques augmentent leur commission pendant une période limitée. Partagez ces produits en priorité.</p>'+(l.length?l.map(k=>{const st=cStat(k),ps=(k.pids.length?k.pids.map(prod):P.filter(p=>p.v==k.v&&!p.ds)).filter(Boolean),left=Math.max(0,Math.ceil((dts(k.to)+DAY-now())/DAY));
  return '<div class="x22c yqwide yqcamp"><div class="x22row"><span><b style="font-size:1.05rem">'+esc(k.n)+'</b><br><small class="x22e">'+esc(k.v)+' · du '+new Date(k.from).toLocaleDateString("fr-FR")+' au '+new Date(k.to).toLocaleDateString("fr-FR")+(st=="En cours"?' · encore '+left+' j':"")+'</small></span><span>'+pill(st)+' <span class="yqb" style="position:static">'+k.r+' %</span></span></div>'+(k.desc?'<p class="x22e">'+esc(k.desc)+'</p>':"")
  +'<div class="yqgrid">'+ps.slice(0,8).map(p=>pcard(p,c)).join("")+'</div>'+(ps.length>8?'<small class="x22e">+ '+(ps.length-8)+' autre(s) produit(s)</small>':"")+'</div>'}).join(""):'<div class="x22c"><p class="x22e">Aucune campagne en cours ou à venir. Les boutiques peuvent en créer depuis leur espace vendeur.</p></div>')};

let GK="p",GV="";
const T_LIENS=c=>{const a=XA(),ts=tidsOf(c),my=a.links.filter(l=>l.c==c),m=myEarn(c);
 const tg=GK=="p"?'<select class="fi" id="yqgv">'+opt(P.filter(p=>!p.ds&&rate(p,c).r>0).map(p=>[p.id,p.n+" · "+p.v]),GV)+'</select>':GK=="b"?'<select class="fi" id="yqgv">'+opt(shops().map(s=>[s,s]),GV)+'</select>':GK=="r"?'<select class="fi" id="yqgv">'+opt(R.map(r=>[r.id,r.n]),GV)+'</select>':GK=="u"?'<input class="fi" id="yqgv" placeholder="Collez un lien '+esc(BR)+' (produit, boutique…)" value="'+esc(GV)+'">':"";
 return '<div class="x22c yqwide"><b>'+ico("share",18)+' Générateur de liens</b><div class="yqfl"><select class="fi" id="yqgk" aria-label="Type de page">'+opt([["p","Un produit"],["b","Une boutique"],["r","Un rayon"],["h","Page d’accueil"],["v","Ma vitrine"],["u","Coller un lien"]],GK)+'</select>'+tg+'<button class="btn" data-af="gen">Créer le lien</button></div></div>'
 +'<div class="yq2"><div class="x22c"><b>'+ico("flag",18)+' Identifiants de suivi</b><p class="x22e">Un identifiant par canal pour savoir ce qui vous rapporte le plus.</p><div class="xal">'+ts.map(t=>{const ck=a.ck.filter(x=>x.c==c&&(x.t||"defaut")==t).length,em=m.filter(e=>(e.tid||"defaut")==t&&!cancelled(e));return '<div class="x22row"><span><b>'+esc(t)+'</b><br><small class="x22e">'+ck+' clic(s) · '+em.length+' cmd · '+fmt(em.reduce((z,e)=>z+tot(e),0))+'</small></span>'+(t=="defaut"?"":'<button class="btn o" data-af="tdel" data-v="'+esc(t)+'" aria-label="Supprimer">'+ico("trash",16)+'</button>')+'</div>'}).join("")+'</div><div class="xacode"><input class="fi" id="yqtn" maxlength="20" placeholder="ex. statut, groupe-ouaga"><button class="btn o" data-af="tadd">'+ico("plus",16)+' Ajouter</button></div></div>'
 +'<div class="x22c"><b>'+ico("msg",18)+' Kit de partage</b><p class="x22e">Messages prêts à publier. Le lien est ajouté automatiquement.</p>'+KIT.map((k,i)=>'<div class="yqkit"><small><b>'+k[0]+'</b></small><p>'+esc(k[1])+'</p><button class="btn o" data-af="kit" data-v="'+i+'">'+ico("copy",16)+' Copier</button></div>').join("")+'</div></div>'
 +'<div class="x22c yqwide"><b>'+ico("list",18)+' Mes liens ('+my.length+')</b>'+(my.length?'<div class="yqtbl"><table><thead><tr><th>Page</th><th>Suivi</th><th>Créé le</th><th>Clics</th><th></th></tr></thead><tbody>'+my.slice(0,50).map(l=>'<tr><td>'+esc(lname(l.k,l.v))+'</td><td>'+esc(l.t)+'</td><td>'+new Date(l.ts).toLocaleDateString("fr-FR")+'</td><td>'+lkStats(c,x=>(x.t||"defaut")==l.t&&x.k==l.k&&String(x.v)==String(l.k=="h"||l.k=="v"?"":l.v))+'</td><td class="yqr"><button class="btn o" data-af="open" data-k="'+l.k+'" data-v="'+esc(l.v)+'" data-t="'+esc(l.t)+'">'+ico("share",16)+'</button><button class="btn o" data-af="ldel" data-v="'+l.id+'" aria-label="Supprimer">'+ico("trash",16)+'</button></td></tr>').join("")+'</tbody></table></div>':'<p class="x22e">Les liens que vous copiez ou partagez sont enregistrés ici avec leurs clics.</p>')+'</div>'};
const KIT=[["Statut WhatsApp","🔥 Bon plan du jour ! Je vous recommande ce produit, livraison à Ouaga et Bobo. Commandez ici 👇"],["Publication Facebook","J’ai sélectionné pour vous les meilleurs produits du marché, vendeurs vérifiés et paiement Mobile Money. Découvrez ma sélection 👇"],["Légende TikTok","Lien dans ma bio 🛍️ #burkinafaso #ouagadougou #bonplan"]];

const T_VIT=c=>{const a=XA(),pf=a.prof[c]||{},l=(a.vit[c]||[]).map(prod).filter(Boolean);
 return '<div class="x22c yqwide"><div class="x22row"><b>'+ico("store",18)+' Ma vitrine</b><span><button class="btn o" data-af="vsee">'+ico("eye",16)+' Voir</button> <button class="btn" data-af="open" data-k="v" data-v="">'+ico("share",16)+' Partager</button></span></div><p class="x22e">Votre page publique avec votre sélection de produits : idéal pour le lien de votre bio TikTok ou Instagram.</p>'
 +'<div class="x22g2"><label>Titre<input class="fi" id="yqvt" maxlength="60" value="'+esc(pf.vt||"La sélection de "+(pf.nom||c))+'"></label><label>Nom public<input class="fi" id="yqvn" maxlength="40" value="'+esc(pf.nom||"")+'"></label></div><label>Présentation<textarea class="fi" id="yqvb" rows="2" maxlength="200">'+esc(pf.bio||"")+'</textarea></label><button class="btn o" data-af="vsave">Enregistrer</button></div>'
 +'<div class="x22c yqwide"><div class="x22row"><b>Produits de la vitrine ('+l.length+')</b><button class="btn o" data-af="tab" data-v="prod">'+ico("plus",16)+' Ajouter des produits</button></div>'+(l.length?'<div class="xal">'+l.map((p,i)=>'<div class="x22row"><span class="yqrw"><img src="'+pimg(p)+'" alt=""><span><b>'+esc(p.n)+'</b><br><small class="x22e">'+esc(p.v)+' · '+fmt(p.p)+' · gain '+fmt(gain(p,c))+'</small></span></span><span>'+(i?'<button class="btn o" data-af="vup" data-v="'+p.id+'" aria-label="Monter">↑</button> ':"")+'<button class="btn o" data-af="vadd" data-v="'+p.id+'" aria-label="Retirer">'+ico("trash",16)+'</button></span></div>').join("")+'</div>':'<p class="x22e">Ajoutez des produits avec le bouton + dans « Produits ».</p>')+'</div>'};

const T_RAP=c=>{const f=perFrom(RPER),m=myEarn(c).filter(e=>e.ts>=f&&(!RS||est(e)==RS)&&(!RT||(e.tid||"defaut")==RT));let rows=[],head=[];
 if(RG=="cmd"){head=["Date","Commande","Boutique","Montant","Taux","Commission","Bonus","Suivi","Statut"];rows=m.map(e=>[e.d,e.no,e.v,fmt(e.t),e.r+" %",fmt(e.com),fmt(e.bonus||0),e.tid||"defaut",est(e)])}
 else{const g={},key=e=>RG=="bout"?[[e.v,e]]:RG=="tid"?[[e.tid||"defaut",e]]:RG=="jour"?[[new Date(e.ts).toLocaleDateString("fr-FR"),e]]:(e.l||[]).map(x=>[x.n,e,x]);
  m.forEach(e=>key(e).forEach(([k,e2,x])=>{const r=g[k]=g[k]||{n:0,q:0,m:0,c:0};r.n++;if(x){r.q+=x.q;r.m+=x.m;if(!cancelled(e2))r.c+=x.com}else{r.m+=e2.t;if(!cancelled(e2))r.c+=tot(e2)}}));
  head=[{prod:"Produit",bout:"Boutique",tid:"Identifiant",jour:"Jour"}[RG],RG=="prod"?"Quantité":"Commandes","Ventes","Commissions"];rows=Object.entries(g).sort((x,y)=>y[1].c-x[1].c).map(([k,r])=>[k,RG=="prod"?r.q:r.n,fmt(r.m),fmt(r.c)])}
 return '<div class="yqfl">'+'<select class="fi" id="yqrg" aria-label="Regrouper">'+opt([["cmd","Par commande"],["prod","Par produit"],["bout","Par boutique"],["tid","Par identifiant de suivi"],["jour","Par jour"]],RG)+'</select><select class="fi" id="yqrp" aria-label="Période">'+opt(PERS,RPER)+'</select><select class="fi" id="yqrs" aria-label="Statut">'+opt([["","Tous les statuts"],["En attente","En attente"],["Validée","Validée"],["Payée","Payée"],["Annulée","Annulée"]],RS)+'</select><select class="fi" id="yqrt" aria-label="Identifiant">'+opt([["","Tous les identifiants"]].concat(tidsOf(c).map(x=>[x,x])),RT)+'</select><button class="btn o" data-af="csv">'+ico("file",16)+' Exporter (CSV)</button></div>'
 +'<div class="x22c yqwide">'+(rows.length?'<div class="yqtbl"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((x,i)=>'<td>'+(RG=="cmd"&&i==8?pill(x):esc(x))+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>':'<p class="x22e">Aucune donnée pour ces filtres.</p>')+'</div>';};
const rapRows=c=>{const f=perFrom(RPER);return[["Date","Commande","Boutique","Produits","Montant","Taux","Commission","Bonus","Suivi","Statut"]].concat(myEarn(c).filter(e=>e.ts>=f&&(!RS||est(e)==RS)&&(!RT||(e.tid||"defaut")==RT)).map(e=>[e.d,e.no,e.v,(e.l||[]).map(x=>x.q+"× "+x.n).join(", "),e.t,e.r+" %",e.com,e.bonus||0,e.tid||"defaut",est(e)]))};

const OPS=["Orange Money","Moov Money","Wave","Coris Money"];
const T_PAY=c=>{const a=XA(),b=bal(c),pf=a.prof[c]||{},pm=pf.pay||{},wl=a.wd.filter(w=>w.code==c);
 return '<div class="yqk6">'+kpi("En attente",fmt(b.att),"commandes non livrées")+kpi("Disponible",fmt(b.dispo),"à retirer")+kpi("Demandé",fmt(b.wd-b.wv))+kpi("Versé au total",fmt(b.wv))+'</div>'
 +'<div class="yq2"><div class="x22c"><b>'+ico("wallet",18)+' Demander un retrait</b>'+(b.dispo>=5000?'<label>Montant (F)<input class="fi" id="yqwa" inputmode="numeric" value="'+b.dispo+'"></label><p class="x22e">Vers '+esc(pm.op||"—")+' '+esc(pm.tel||"")+'</p><button class="btn" data-af="wd"'+(pm.tel?"":" disabled")+'>Demander le retrait</button>'+(pm.tel?"":'<small class="x22e">Enregistrez d’abord votre moyen de paiement.</small>'):'<p class="x22e">Retrait possible dès 5 000 F disponibles. Encore '+fmt(5000-b.dispo)+'.</p><div class="yqbar"><i style="width:'+Math.min(100,Math.round(b.dispo/50))+'%"></i></div>')+'</div>'
 +'<div class="x22c"><b>'+ico("card",18)+' Moyen de paiement</b><label>Opérateur<select class="fi" id="yqpo">'+opt(OPS.map(x=>[x,x]),pm.op||OPS[0])+'</select></label><label>Numéro<input class="fi" id="yqpt" inputmode="tel" placeholder="70 00 00 00" value="'+esc(pm.tel||D.user.tel||"")+'"></label><label>Nom du titulaire<input class="fi" id="yqpn" value="'+esc(pm.nom||D.user.nom||"")+'"></label><button class="btn o" data-af="psave">Enregistrer</button></div></div>'
 +'<div class="x22c yqwide"><b>Historique des retraits</b>'+(wl.length?'<div class="xal">'+wl.map(w=>'<div class="x22row"><span>'+w.d+' · '+esc(w.op)+' '+esc(w.tel)+'</span><span><b>'+fmt(w.amt)+'</b> '+pill(w.s)+'</span></div>').join("")+'</div>':'<p class="x22e">Aucun retrait pour le moment.</p>')+'<small class="x22e">Les commissions passent de « en attente » à « validée » quand la commande est terminée (livrée). Une commande annulée annule la commission.</small></div>'};

const T_PROF=c=>{const pf=XA().prof[c]||{};return '<div class="x22c yqwide"><b>'+ico("user",18)+' Profil partenaire</b><label>Nom public<input class="fi" id="yqpn2" maxlength="40" value="'+esc(pf.nom||"")+'"></label><div><small>Canaux</small><div class="yqchk">'+CH.map(x=>'<label><input type="checkbox" class="yqpc" value="'+x+'"'+((pf.ch||[]).includes(x)?" checked":"")+'> '+x+'</label>').join("")+'</div></div><label>Audience<select class="fi" id="yqpa">'+opt(AUD.map(x=>[x,x]),pf.aud||AUD[0])+'</select></label><button class="btn o" data-af="profsave">Enregistrer</button><small class="x22e">Code partenaire : <b>'+esc(c)+'</b> · membre depuis le '+(pf.since?new Date(pf.since).toLocaleDateString("fr-FR"):"—")+'</small></div>'+FAQ()};

V.affiliation=()=>need(()=>{const c=myCode();if(!c)return landing();
 const T={tdb:T_TDB,prod:T_PROD,camp:T_CAMP,liens:T_LIENS,vit:T_VIT,rap:T_RAP,pay:T_PAY,prof:T_PROF}[ATAB]||T_TDB;
 return '<div class="yqw">'+HEAD(c)+tabs(ATAB,[["tdb","Tableau de bord","dash"],["prod","Produits","grid"],["camp","Campagnes","flame"],["liens","Liens et outils","share"],["vit","Ma vitrine","store"],["rap","Rapports","list"],["pay","Paiements","wallet"],["prof","Profil","user"]],"tab")+T(c)+'</div>'});

/* ---------- Vitrine publique ---------- */
V.vitrine=()=>{const c=String(S.rid||""),a=XA(),pf=a.prof[c];if(!a.codes[c])return '<div class="x22c"><p class="x22e">Cette vitrine n’existe pas.</p><button class="btn" data-go="home">Accueil</button></div>';
 const l=(a.vit[c]||[]).map(prod).filter(Boolean),nm=(pf&&pf.nom)||c;
 return '<div class="yqvit"><div class="yqvh"><div class="yqsi">'+esc(nm.slice(0,2).toUpperCase())+'</div><div><h1>'+esc((pf&&pf.vt)||"La sélection de "+nm)+'</h1><p class="x22e">'+esc((pf&&pf.bio)||"Mes produits préférés sur "+BR+".")+'</p><small class="x22e">'+l.length+' produit(s) · par '+esc(nm)+'</small></div></div>'
 +(l.length?'<div class="grid">'+l.map(card).join("")+'</div>':'<p class="x22e">Aucun produit dans cette vitrine pour le moment.</p>')+'</div>'};

/* ---------- Espace vendeur : programme d'affiliation ---------- */
let STAB="ap",SPER="30";
const S_AP=sh=>{const a=XA(),f=perFrom(SPER),l=a.earn.filter(e=>e.v==sh&&e.ts>=f),ok=l.filter(e=>!cancelled(e)),ca=ok.reduce((z,e)=>z+e.t,0),cm=ok.reduce((z,e)=>z+e.com,0),aff=new Set(ok.map(e=>e.code)).size,due=a.earn.filter(e=>e.v==sh&&est(e)=="Validée");
 const bk=buckets(SPER),vals=bk.map(x=>a.earn.filter(e=>e.v==sh&&e.ts>=x.s&&e.ts<x.e&&!cancelled(e)).reduce((z,e)=>z+e.t,0));const ck=a.ck.filter(x=>x.ts>=f&&((x.k=="b"&&x.v==sh)||(x.k=="p"&&(prod(x.v)||{}).v==sh))).length;
 const c=scfg(sh),camps=a.camps.filter(k=>k.v==sh&&cStat(k)=="En cours").length;
 return perSel(SPER,"sper")+'<div class="yqk6">'+kpi("Ventes via affiliés",fmt(ca))+kpi("Commandes",ok.length)+kpi("Clics sur vos produits",ck)+kpi("Affiliés actifs",aff)+kpi("Commissions",fmt(cm),"coût "+pct(cm,ca)+" des ventes")+kpi("À payer",fmt(due.reduce((z,e)=>z+e.com,0)),'<a data-af="stab" data-v="pay">Payer</a>')+'</div>'
 +'<div class="x22c yqwide"><b>Ventes apportées par les affiliés</b>'+chart(bk,vals,1)+'</div>'
 +'<div class="x22c yqwide"><b>État du programme</b><div class="xal"><div class="x22row"><span>Plan ouvert</span><b>'+(c.aff>0?c.aff+" % sur toute la boutique":"Désactivé")+'</b></div><div class="x22row"><span>Durée d’attribution</span><b>'+c.win+' jours</b></div><div class="x22row"><span>Taux par produit</span><b>'+Object.keys(c.pr).length+'</b></div><div class="x22row"><span>Plans ciblés</span><b>'+Object.keys(c.tg).length+'</b></div><div class="x22row"><span>Campagnes en cours</span><b>'+camps+'</b></div></div>'+(c.aff<=0?'<button class="btn" data-af="stab" data-v="com">Activer l’affiliation</button>':"")+'</div>'};
const S_COM=sh=>{const c=scfg(sh),ps=P.filter(p=>p.v==sh&&!p.ds),RT=[0,3,5,8,10,12,15,20,25,30,40];
 return '<div class="x22c yqwide"><b>'+ico("cog",18)+' Plan ouvert</b><p class="x22e">Tous les affiliés peuvent promouvoir vos produits à ce taux. Vous ne payez que les ventes livrées.</p><div class="x22g2"><label>Commission par défaut<select class="fi" id="yqsr">'+opt(RT.map(n=>[n,n?n+" %":"Désactivée"]),c.aff)+'</select></label><label>Durée d’attribution<select class="fi" id="yqsw">'+opt([7,15,30,60].map(n=>[n,n+" jours"]),c.win)+'</select></label></div><button class="btn" data-af="ssave">Enregistrer</button></div>'
 +'<div class="x22c yqwide"><div class="x22row"><b>Taux par produit</b><small class="x22e">Remplace le taux par défaut. « 0 % » exclut le produit.</small></div>'+(ps.length?'<div class="yqtbl"><table><thead><tr><th>Produit</th><th>Prix</th><th>Commission</th><th>Coût par vente</th></tr></thead><tbody>'+ps.map(p=>{const v=c.pr[p.id];return '<tr><td><span class="yqrw"><img src="'+pimg(p)+'" alt=""><span>'+esc(p.n)+'</span></span></td><td>'+fmt(p.p)+'</td><td><select class="fi yqpr2" data-v="'+p.id+'">'+opt([["","Par défaut ("+c.aff+" %)"]].concat(RT.map(n=>[n,n+" %"])),v==null?"":v)+'</select></td><td>'+fmt(Math.round(p.p*(v==null?c.aff:v)/100))+'</td></tr>'}).join("")+'</tbody></table></div><button class="btn o" data-af="prsave">Enregistrer les taux</button>':'<p class="x22e">Publiez des annonces pour régler leurs commissions.</p>')+'</div>'};
const S_CAMP=sh=>{const a=XA(),l=a.camps.filter(k=>k.v==sh),ps=P.filter(p=>p.v==sh&&!p.ds),d=new Date(now()+7*DAY).toISOString().slice(0,10);
 return '<div class="x22c yqwide"><b>'+ico("flame",18)+' Nouvelle campagne</b><p class="x22e">Augmentez la commission pendant quelques jours pour que les affiliés mettent vos produits en avant (soldes, Tabaski, rentrée…).</p><label>Nom<input class="fi" id="yqcn" maxlength="60" placeholder="ex. Soldes de fin d’année"></label><div class="x22g2"><label>Commission boostée<select class="fi" id="yqcr">'+opt([10,12,15,20,25,30,40,50].map(n=>[n,n+" %"]),15)+'</select></label><label>Du<input class="fi" type="date" id="yqcf" value="'+today()+'"></label></div><div class="x22g2"><label>Au<input class="fi" type="date" id="yqct" value="'+d+'"></label><label>Message aux affiliés<input class="fi" id="yqcd" maxlength="120" placeholder="Facultatif"></label></div>'
 +'<div><small>Produits concernés (aucun coché = toute la boutique)</small><div class="yqchk">'+ps.map(p=>'<label><input type="checkbox" class="yqcp" value="'+p.id+'"> '+esc(p.n)+'</label>').join("")+'</div></div><button class="btn" data-af="cadd">Lancer la campagne</button></div>'
 +'<div class="x22c yqwide"><b>Mes campagnes</b>'+(l.length?'<div class="xal">'+l.map(k=>{const s=a.earn.filter(e=>e.v==sh&&!cancelled(e)&&e.l&&e.l.some(x=>x.src=="Campagne")&&e.ts>=dts(k.from)&&e.ts<dts(k.to)+DAY);return '<div class="x22row"><span><b>'+esc(k.n)+'</b> · '+k.r+' %<br><small class="x22e">'+new Date(k.from).toLocaleDateString("fr-FR")+' → '+new Date(k.to).toLocaleDateString("fr-FR")+' · '+(k.pids.length?k.pids.length+" produit(s)":"toute la boutique")+' · '+s.length+' vente(s), '+fmt(s.reduce((z,e)=>z+e.t,0))+'</small></span><span>'+pill(cStat(k))+(cStat(k)!="Terminée"?' <button class="btn o" data-af="cend" data-v="'+k.id+'">Arrêter</button>':"")+'</span></div>'}).join("")+'</div>':'<p class="x22e">Aucune campagne.</p>')+'</div>'};
const S_AFF=sh=>{const a=XA(),c=scfg(sh),g={};a.earn.filter(e=>e.v==sh).forEach(e=>{const r=g[e.code]=g[e.code]||{n:0,ca:0,cm:0,last:0};if(!cancelled(e)){r.n++;r.ca+=e.t;r.cm+=e.com}r.last=Math.max(r.last,e.ts)});
 Object.keys(c.tg).concat(c.bl).forEach(k=>g[k]=g[k]||{n:0,ca:0,cm:0,last:0});const l=Object.entries(g).sort((x,y)=>y[1].ca-x[1].ca);
 return '<div class="x22c yqwide"><b>'+ico("users",18)+' Plan ciblé</b><p class="x22e">Offrez un taux exclusif à un affilié précis (par exemple un créateur avec une grande audience). Il le verra marqué « Exclusif ».</p><div class="yqfl"><input class="fi" id="yqac" placeholder="Code partenaire (ex. AMINE123)" maxlength="12"><select class="fi" id="yqar">'+opt([8,10,12,15,20,25,30,40].map(n=>[n,n+" %"]),15)+'</select><button class="btn" data-af="tgadd">Offrir ce taux</button></div></div>'
 +'<div class="x22c yqwide"><b>Vos affiliés</b>'+(l.length?'<div class="yqtbl"><table><thead><tr><th>Affilié</th><th>Commandes</th><th>Ventes</th><th>Commissions</th><th>Taux</th><th></th></tr></thead><tbody>'+l.map(([k,r])=>{const bl=c.bl.includes(k);return '<tr><td><b>'+esc(pname(k))+'</b><br><small class="x22e">'+esc(k)+(r.last?" · "+new Date(r.last).toLocaleDateString("fr-FR"):"")+'</small></td><td>'+r.n+'</td><td>'+fmt(r.ca)+'</td><td>'+fmt(r.cm)+'</td><td>'+(bl?pill("Bloqué"):c.tg[k]!=null?'<span class="yqb" style="position:static;background:#7c3aed">'+c.tg[k]+' %</span>':c.aff+" %")+'</td><td class="yqr">'+(c.tg[k]!=null?'<button class="btn o" data-af="tgdel" data-v="'+esc(k)+'">Retirer le plan</button>':"")+'<button class="btn o" data-af="blk" data-v="'+esc(k)+'">'+(bl?"Débloquer":"Bloquer")+'</button></td></tr>'}).join("")+'</tbody></table></div>':'<p class="x22e">Aucun affilié n’a encore vendu vos produits.</p>')+'</div>'};
const S_PAY=sh=>{const a=XA(),due=a.earn.filter(e=>e.v==sh&&est(e)=="Validée"),pd=a.earn.filter(e=>e.v==sh&&e.paid);
 return '<div class="yqk6">'+kpi("À payer",fmt(due.reduce((z,e)=>z+e.com,0)),due.length+" commission(s)")+kpi("Payé",fmt(pd.reduce((z,e)=>z+e.com,0)))+kpi("En attente de livraison",fmt(a.earn.filter(e=>e.v==sh&&est(e)=="En attente").reduce((z,e)=>z+e.com,0)))+'</div>'
 +'<div class="x22c yqwide"><div class="x22row"><b>Commissions à payer</b>'+(due.length?'<button class="btn" data-af="payall">Tout marquer payé</button>':"")+'</div>'+(due.length?'<div class="xal">'+due.map(e=>'<div class="x22row"><span>N° '+esc(e.no)+' · '+esc(pname(e.code))+'<br><small class="x22e">'+e.d+' · commande '+fmt(e.t)+' · '+e.r+' %</small></span><span><b>'+fmt(e.com)+'</b> <button class="btn o" data-af="pay1" data-v="'+esc(e.no)+'">Marquer payée</button></span></div>').join("")+'</div>':'<p class="x22e">Rien à payer pour le moment.</p>')+'<small class="x22e">Le bonus de niveau des affiliés est pris en charge par '+esc(BR)+', pas par votre boutique.</small></div>'};
V.affprog=()=>need(()=>{if(!isSel())return '<div class="x22c"><b>Réservé aux vendeurs</b><p class="x22e">Ouvrez une boutique pour proposer vos produits aux affiliés.</p><button class="btn" data-go="vendre">Commencer à vendre</button></div>';
 const sh=myShop(),T={ap:S_AP,com:S_COM,camp:S_CAMP,aff:S_AFF,pay:S_PAY}[STAB]||S_AP;
 return '<div class="yqw"><div class="yqhd"><div><h1 class="x22h">Programme d’affiliation</h1><p class="x22s">Des partenaires font la promotion de '+esc(sh)+'. Vous ne payez que les ventes livrées.</p></div><div class="yqid"><button class="btn o" data-go="affiliation">'+ico("users",16)+' Centre affilié</button></div></div>'
 +tabs(STAB,[["ap","Aperçu","dash"],["com","Commissions","cog"],["camp","Campagnes","flame"],["aff","Affiliés","users"],["pay","Paiements","wallet"]],"stab")+T(sh)+'</div>'});

/* ---------- Événements ---------- */
const keep=(id,fn)=>{const el=$q(id),pos=el&&el.selectionStart;fn();render_keep();const n=$q(id);if(n&&pos!=null){n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}};
document.addEventListener("input",e=>{const id=e.target.id;if(id=="yqq")keep(id,()=>{PQ=e.target.value.trim().toLowerCase();PN=24});else if(id=="yqgv"&&GK=="u")GV=e.target.value});
document.addEventListener("change",e=>{const id=e.target.id,v=e.target.value;const m={yqr:()=>PR=v,yqv:()=>PV=v,yqc:()=>PC=v,yqp:()=>PP=v,yqs:()=>PS=v,yqrg:()=>RG=v,yqrp:()=>RPER=v,yqrs:()=>RS=v,yqrt:()=>RT=v,yqgk:()=>{GK=v;GV=""},yqgv:()=>GV=v};
 if(m[id]){m[id]();PN=24;render_keep()}else if(id=="yqlt"&&LK){openLink(LK.k,LK.v,v)}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-af]");if(!b)return;const k=b.dataset.af,v=b.dataset.v,a=XA(),c=myCode(),R2=()=>render_keep();
 if(k=="tab"){ATAB=v;if(S.view!="affiliation")go("affiliation");else R2()}
 else if(k=="stab"){STAB=v;R2()}else if(k=="per"){PER=v;R2()}else if(k=="sper"){SPER=v;R2()}else if(k=="met"){MET=v;R2()}
 else if(k=="pmode"){PMODE=v;PQ="";R2()}else if(k=="pb"){PB=+v;PN=24;R2()}else if(k=="more"){PN+=24;R2()}else if(k=="preset"){PQ=PR=PV=PP="";PC="0";PB=0;R2()}
 else if(k=="shopp"){PMODE="p";PQ=v.toLowerCase();R2()}else if(k=="shop")go("boutique",v)
 else if(k=="join"){if(!$q("yqjr").checked)return toast("Acceptez les règles du programme");if(c)return;const base=String(D.user.prenom||D.user.nom||"MBF").normalize("NFD").replace(/[^A-Za-z]/g,"").toUpperCase().slice(0,5)||"MBF";let nc;do{nc=base+Math.floor(100+Math.random()*900)}while(a.codes[nc]);
  a.codes[nc]=me();a.prof[nc]={nom:val("yqjn").trim(),ch:[...document.querySelectorAll(".yqjc:checked")].map(x=>x.value),aud:val("yqja"),since:now()};sv();MBF.note("Bienvenue dans le programme partenaires · code "+nc);toast("Votre code partenaire : "+nc);ATAB="tdb";R2()}
 else if(k=="open"){openLink(b.dataset.k,v,b.dataset.t)}
 else if(k=="lcopy"){saveLink();copyT(val("yqlu"))}else if(k=="lcopyt"){saveLink();copyT(val("yqlx"),"Texte copié")}
 else if(k=="lsh"){saveLink();const u=val("yqlu"),t=val("yqlx"),U=encodeURIComponent(u),T=encodeURIComponent(t);open({wa:"https://wa.me/?text="+T,fb:"https://www.facebook.com/sharer/sharer.php?u="+U,tg:"https://t.me/share/url?url="+U+"&text="+T,x:"https://twitter.com/intent/tweet?text="+T}[v],"_blank","noopener")}
 else if(k=="lqr"){const q=$q("yqlq");if(!q)return;if(q.hidden&&typeof qrcode=="function"){try{const g=qrcode(0,"M");g.addData(val("yqlu"));g.make();q.innerHTML=g.createSvgTag(4)+'<small class="x22e">Imprimez-le sur une affiche ou un flyer.</small>';saveLink()}catch(x){q.textContent="QR code indisponible"}}q.hidden=!q.hidden}
 else if(k=="lx")DLG.close();
 else if(k=="vadd"){if(!c)return go("affiliation");const l=a.vit[c]=a.vit[c]||[],i=l.findIndex(x=>x==v);if(i<0){l.push(+v||v);toast("Ajouté à votre vitrine")}else{l.splice(i,1);toast("Retiré de votre vitrine")}sv();R2()}
 else if(k=="vup"){const l=a.vit[c]||[],i=l.findIndex(x=>x==v);if(i>0){[l[i-1],l[i]]=[l[i],l[i-1]];sv();R2()}}
 else if(k=="vsave"){const p=a.prof[c]=a.prof[c]||{};p.vt=val("yqvt").trim();p.nom=val("yqvn").trim();p.bio=val("yqvb").trim();sv();toast("Vitrine enregistrée");R2()}
 else if(k=="vsee")go("vitrine",c)
 else if(k=="gen"){let gk=GK,gv=val("yqgv")||GV;if(gk=="u"){try{const u=new URL(gv,location.origin),q=u.searchParams;if(q.get("p")){gk="p";gv=q.get("p")}else if(q.get("b")){gk="b";gv=q.get("b")}else if(q.get("r")){gk="r";gv=q.get("r")}else{const h=decodeURIComponent(u.hash||"");const mm=h.match(/^#v-(boutique|rayon)~(.+)$/);if(mm){gk=mm[1]=="boutique"?"b":"r";gv=mm[2]}else{gk="h";gv=""}}}catch(x){return toast("Lien non reconnu")}}if((gk=="p"||gk=="b"||gk=="r")&&!gv)return toast("Choisissez une page");openLink(gk,gv)}
 else if(k=="tadd"){const t=val("yqtn").trim().toLowerCase().replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"");const ts=tidsOf(c);if(!t)return toast("Nom invalide");if(ts.includes(t))return toast("Existe déjà");if(ts.length>=20)return toast("20 identifiants maximum");ts.push(t);sv();R2()}
 else if(k=="tdel"){const ts=tidsOf(c),i=ts.indexOf(v);if(i>0){ts.splice(i,1);sv();R2()}}
 else if(k=="ldel"){a.links=a.links.filter(l=>String(l.id)!=v);sv();R2()}
 else if(k=="kit"){copyT(KIT[+v][1]+" "+link(c,"v","",tidsOf(c)[0]),"Message copié")}
 else if(k=="csv"){csv("affiliation-"+c+"-"+today()+".csv",rapRows(c));toast("Rapport téléchargé")}
 else if(k=="psave"){const tel=val("yqpt").replace(/\s/g,"");if(!/^\d{8}$/.test(tel))return toast("Numéro à 8 chiffres");const p=a.prof[c]=a.prof[c]||{};p.pay={op:val("yqpo"),tel,nom:val("yqpn").trim()};sv();toast("Moyen de paiement enregistré");R2()}
 else if(k=="wd"){const b2=bal(c),amt=parseInt(String(val("yqwa")).replace(/\D/g,""),10)||0,pm=(a.prof[c]||{}).pay;if(!pm)return;if(amt<5000)return toast("Minimum 5 000 F");if(amt>b2.dispo)return toast("Montant supérieur au solde disponible");
  a.wd.unshift({code:c,amt,op:pm.op,tel:pm.tel,d:new Date().toLocaleDateString("fr-FR"),s:"Demandée"});sv();MBF.note("Demande de retrait de "+fmt(amt)+" envoyée");toast("Demande de retrait envoyée");R2()}
 else if(k=="profsave"){const p=a.prof[c]=a.prof[c]||{};p.nom=val("yqpn2").trim();p.ch=[...document.querySelectorAll(".yqpc:checked")].map(x=>x.value);p.aud=val("yqpa");sv();toast("Profil enregistré")}
 /* vendeur */
 else if(k=="ssave"){setS(myShop(),{aff:+val("yqsr"),win:+val("yqsw")});toast("Programme enregistré");R2()}
 else if(k=="prsave"){const pr={};document.querySelectorAll(".yqpr2").forEach(s=>{if(s.value!=="")pr[s.dataset.v]=+s.value});setS(myShop(),{pr});toast("Taux enregistrés");R2()}
 else if(k=="cadd"){const n=val("yqcn").trim(),f=val("yqcf"),t=val("yqct");if(!n)return toast("Donnez un nom à la campagne");if(!f||!t||t<f)return toast("Dates invalides");
  a.camps.unshift({id:now(),v:myShop(),n,r:+val("yqcr"),from:f,to:t,desc:val("yqcd").trim(),pids:[...document.querySelectorAll(".yqcp:checked")].map(x=>+x.value||x.value)});sv();MBF.note("Campagne d’affiliation lancée : "+n);toast("Campagne lancée");R2()}
 else if(k=="cend"){const x=a.camps.find(x=>String(x.id)==v);if(x){const y=new Date(now()-DAY).toISOString().slice(0,10);x.to=y<x.from?x.from:y;if(dts(x.from)>now())a.camps=a.camps.filter(z=>z!=x);sv();toast("Campagne arrêtée");R2()}}
 else if(k=="tgadd"){const code=val("yqac").trim().toUpperCase();if(!a.codes[code])return toast("Code partenaire introuvable");if(a.codes[code]==me())return toast("C’est votre propre code");const c2=scfg(myShop());c2.tg[code]=+val("yqar");setS(myShop(),{tg:c2.tg});toast("Taux exclusif offert à "+code);R2()}
 else if(k=="tgdel"){const c2=scfg(myShop());delete c2.tg[v];setS(myShop(),{tg:c2.tg});R2()}
 else if(k=="blk"){const c2=scfg(myShop()),i=c2.bl.indexOf(v);i<0?c2.bl.push(v):c2.bl.splice(i,1);setS(myShop(),{bl:c2.bl});toast(i<0?"Affilié bloqué":"Affilié débloqué");R2()}
 else if(k=="pay1"){const x=a.earn.find(x=>x.no==v&&x.v==myShop());if(x){x.paid=1;sv();toast("Commission marquée payée");R2()}}
 else if(k=="payall"){a.earn.filter(x=>x.v==myShop()&&est(x)=="Validée").forEach(x=>x.paid=1);sv();toast("Commissions marquées payées");R2()}});

/* ---------- Intégration : menu vendeur, fiche produit ---------- */
if(typeof SV!="undefined"&&Array.isArray(SV)&&!SV.some(x=>x[0]=="affprog")){SV.push(["affprog","Affiliation"]);SW.push("affprog");SELL.push("affprog")}
const deco=()=>{if(S.view!="produit")return;const p=prod(S.rid),pp=app.querySelector(":scope>.pp");if(!p||!pp||p.ds||app.querySelector(".yqpb"))return;const c=myCode(),{r,src}=rate(p,c);if(r<=0)return;
 const after=app.querySelector(":scope>.xads")||app.querySelector(":scope>.x22p")||pp;
 after.insertAdjacentHTML("afterend",'<div class="x22 yqpb"><div class="x22row"><span>'+ico("users",18)+' <b>'+(c?"Partagez et gagnez "+fmt(gain(p,c)):"Gagnez "+fmt(gain(p,c))+" en recommandant ce produit")+'</b><br><small class="x22e">'+r+' % de commission'+(src=="Campagne"?" (campagne boostée)":src=="Plan ciblé"?" (taux exclusif)":"")+' sur chaque vente passée par votre lien.</small></span>'
 +(c?'<span class="xabt"><button class="btn o" data-af="vadd" data-v="'+p.id+'">'+ico("plus",16)+' Vitrine</button><button class="btn" data-af="open" data-k="p" data-v="'+p.id+'">'+ico("share",16)+' Obtenir le lien</button></span>':'<button class="btn o" data-go="affiliation">Devenir partenaire</button>')+'</div></div>')};
let dq=0;const dsch=()=>{if(dq)return;dq=requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{dq=0;try{deco()}catch(e){console.error(e)}})))};
const r20=render;render=function(){r20();dsch()};new MutationObserver(dsch).observe(app,{childList:true});
}
})();
