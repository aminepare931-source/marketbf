const BRAND="marketBF";            // nom du site : à changer ici une seule fois
const WA=(()=>{try{return JSON.parse(localStorage.getItem("mbf2")).cfg.wa}catch(e){}})()||"22600000000"; // numéro WhatsApp : modifiable dans Administration > Réglages
const A=p=>{const m=window.ASSETS||{},v=m[p]||p;return m[v]||v};
const IMG=p=>{const s=p.replace(".webp","-s.webp");return window.SMALLS&&SMALLS.has(p)?`src="${A(p)}" srcset="${A(s)} 320w, ${A(p)} 640w" sizes="(max-width:860px) 46vw, 240px"`:`src="${A(p)}"`};
const $=s=>document.querySelector(s), fmt=n=>n.toLocaleString("fr-FR")+" F";
const R=[["telephones","Téléphones"],["accessoires-tel","Accessoires téléphone"],["ordinateurs","Ordinateurs"],["tv-audio","TV et audio"],["gadgets","Gadgets"],["jeux-video","Jeux vidéo"],["solaire-energie","Solaire et énergie"],["mode-femme","Mode femme"],["mode-homme","Mode homme"],["mode-enfant","Mode enfant"],["chaussures","Chaussures"],["sacs-bijoux","Sacs et bijoux"],["tissus-pagnes","Tissus et pagnes"],["beaute-soins","Beauté et soins"],["coiffure","Coiffure"],["meubles","Meubles"],["electromenager","Électroménager"],["cuisine","Cuisine"],["deco-linge","Déco et linge"],["bricolage-outils","Bricolage et outils"],["agro-cereales","Agro et céréales"],["fruits-legumes","Fruits et légumes"],["boissons-epicerie","Boissons et épicerie"],["elevage","Élevage"],["agri-materiel","Matériel agricole"],["motos","Motos et vélos"],["voitures","Voitures"],["immobilier","Immobilier"],["services","Services"],["emploi-formation","Emploi et formation"],["sante-bien-etre","Santé et bien-être"],["sport-loisirs","Sport et loisirs"],["livres-papeterie","Livres et papeterie"],["bebes-puericulture","Bébés et puériculture"],["art-artisanat","Art et artisanat"],["evenements-fetes","Événements et fêtes"]].map(([id,n])=>({id,n}));
const P=[
{id:1,n:"Cafetière expresso inox",r:"electromenager",p:85000,v:"Maison Confort",c:"Ouagadougou",s:4.8,i:"cafetiere"},
{id:2,n:"Lunettes de soleil écaille",r:"sacs-bijoux",p:12000,v:"Optique du Faso",c:"Bobo-Dioulasso",s:4.6,i:"lunettes"},
{id:3,n:"Drone pliable caméra 4K",r:"gadgets",p:340000,v:"Faso Tech",c:"Ouagadougou",s:4.9,i:"drone"},
{id:4,n:"Télévision 43 pouces",r:"tv-audio",p:175000,v:"Faso Tech",c:"Ouagadougou",s:4.7,i:"tv"},
{id:5,n:"Console de jeux + manette",r:"jeux-video",p:295000,v:"Game Zone",c:"Bobo-Dioulasso",s:4.8,i:"console"},
{id:6,n:"Montre connectée sport",r:"gadgets",p:65000,v:"Faso Tech",c:"Ouagadougou",s:4.5,i:"montre"},
{id:7,n:"Appareil photo hybride",r:"gadgets",p:420000,v:"Studio Lumière",c:"Ouagadougou",s:4.9,i:"appareil-photo"},
{id:8,n:"Écouteurs sans fil",r:"accessoires-tel",p:18000,v:"Phone Plus",c:"Bobo-Dioulasso",s:4.4,i:"ecouteurs"},
{id:9,n:"Enceinte connectée",r:"tv-audio",p:45000,v:"Game Zone",c:"Bobo-Dioulasso",s:4.6,i:"enceinte"}];
const HERO=[["hero-1","Achetez et vendez près de chez vous"],["hero-2","Des milliers de produits, un seul marché"],["hero-3","Livré jusqu’à votre porte"]];
const S={cart:{},fav:[],view:"home",rid:null,q:"",hi:0};
let heroT;
try{const d=JSON.parse(localStorage.getItem("mbf")||"{}");S.cart=d.cart||{};S.fav=d.fav||[];if(d.theme)document.documentElement.dataset.theme=d.theme}catch(e){}
const save=()=>{try{localStorage.setItem("mbf",JSON.stringify({cart:S.cart,fav:S.fav,theme:document.documentElement.dataset.theme}))}catch(e){}};
const prod=id=>P.find(p=>p.id==id), rn=id=>R.find(r=>r.id==id).n;
const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2000)};

const card=p=>`<article class="card" data-p="${p.id}"><div style="position:relative;background:var(--soft)"><span class="badge" style="${p.t=="Occasion"?"background:#64748b":""}">${p.t||"Neuf"}</span><button class="fav ${S.fav.includes(p.id)?"on":""}" data-f="${p.id}" aria-label="Ajouter aux favoris">${I("heart",18,S.fav.includes(p.id)?"fill":"")}</button><img ${IMG(`assets/produits/${p.i}.webp`)} alt="${p.n}" loading="lazy">${p.g?'<span class="badge" style="top:auto;bottom:10px;background:var(--or)">Grossiste</span>':""}</div><div class="b"><h3>${p.n}</h3><div class="p" style="color:var(--ok);font-size:1.15rem;margin:10px 0 6px">${fmt(p.p)}</div><small class="ico">${I("pin",13)} ${p.c}</small><div style="display:flex;justify-content:space-between;margin-top:8px;font-size:.75rem"><span style="color:var(--ok)">${I("check",14)} Vérifié</span><span style="color:var(--mut)">${STAR(p.s)}</span></div></div></article>`;
const rcard=r=>{const n=P.filter(p=>p.r==r.id).length;return `<article class="card" data-r="${r.id}"><img src="${A(`assets/rayons/rayon-${r.id}.webp`)}" alt="${r.n}" loading="lazy"><div class="b" style="text-align:center"><h3>${r.n}</h3><small>${n} annonce${n>1?"s":""}</small></div></article>`};
const empty=(t,d,b)=>`<div class="empty"><svg viewBox="0 0 130 110" aria-hidden="true"><ellipse cx="65" cy="92" rx="48" ry="8" fill="var(--soft)"/><path d="M65 14 108 36v38L65 96 22 74V36z" fill="var(--soft)" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round"/><path d="M22 36 65 58l43-22M65 58v38" fill="none" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round"/><circle cx="104" cy="22" r="6" fill="var(--gold)"/></svg><h2 style="margin:0">${t}</h2><p>${d}</p>${b||""}</div>`;
const exploreBtn='<button class="btn" data-go="rayons">Explorer le marché</button>';

function render(){
  clearInterval(heroT);const a=$("#app");let h="";
  $("#tabs").innerHTML=[["home","Accueil"],["rayons","Rayons"],["favs","Mes favoris"]].map(([k,l])=>`<button data-go="${k}" class="${S.view==k||(k=="rayons"&&S.view=="rayon")?"on":""}">${l}</button>`).join("");
  if(S.view=="home"){
    h=`<section class="hero"><div class="t"><h1 id="ht">${HERO[0][1]}</h1><p>Téléphones, mode, maison, agro, services : trouvez ce qu’il vous faut auprès de vendeurs vérifiés.</p><div><button class="btn" data-go="rayons">Découvrir les rayons</button></div></div><div class="im">${HERO.map((x,i)=>`<img src="${A(`assets/hero/${x[0]}.webp`)}" alt="" style="opacity:${i?0:1}" ${i?'loading="lazy"':''}>`).join("")}<div class="dots">${HERO.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div></div></section>
    <h2>Les rayons <a data-go="rayons">Tout voir</a></h2><div class="strip">${R.map(r=>`<button class="chip" data-r="${r.id}"><img src="${A(`assets/rayons/rayon-${r.id}.webp`)}" alt="" loading="lazy">${r.n}</button>`).join("")}</div>
    <h2>Nouveautés <a data-go="rayons">Tout voir</a></h2><div class="grid">${P.map(card).join("")}</div>`;
    S.hi=0;heroT=setInterval(()=>{const im=document.querySelectorAll(".hero .im img"),d=document.querySelectorAll(".dots i");S.hi=(S.hi+1)%HERO.length;im.forEach((e,i)=>e.style.opacity=i==S.hi?1:0);d.forEach((e,i)=>e.classList.toggle("on",i==S.hi));$("#ht").textContent=HERO[S.hi][1]},4500);
  }else if(S.view=="rayons"){
    h=`<h2>Tous les rayons</h2><div class="grid rg">${R.map(rcard).join("")}</div>`;
  }else if(S.view=="rayon"){
    const l=P.filter(p=>p.r==S.rid);
    h=`<h2>${rn(S.rid)} <a data-go="rayons">Tous les rayons</a></h2>`+(l.length?`<div class="grid">${l.map(card).join("")}</div>`:empty("Aucune annonce ici pour le moment","Soyez le premier à vendre dans ce rayon : publiez votre annonce en quelques minutes.",'<button class="btn" id="pub2">Publier une annonce</button>'));
  }else if(S.view=="favs"){
    const l=S.fav.map(prod).filter(Boolean);
    h=`<h2>Mes favoris</h2>`+(l.length?`<div class="grid">${l.map(card).join("")}</div>`:empty("Aucun favori pour l’instant","Touchez le cœur d’un produit pour le retrouver ici.",exploreBtn));
  }else if(S.view=="search"){
    const q=S.q.toLowerCase(),l=P.filter(p=>(p.n+" "+rn(p.r)+" "+p.v).toLowerCase().includes(q)),rs=R.filter(r=>r.n.toLowerCase().includes(q));
    h=`<h2>Résultats pour « ${S.q.replace(/</g,"&lt;")} »</h2>`+(rs.length?`<div class="strip">${rs.map(r=>`<button class="chip" data-r="${r.id}"><img src="${A(`assets/rayons/rayon-${r.id}.webp`)}" alt="">${r.n}</button>`).join("")}</div>`:"")+(l.length?`<div class="grid">${l.map(card).join("")}</div>`:empty("Aucun résultat","Essayez un autre mot ou parcourez les rayons.",exploreBtn));
  }
  a.innerHTML=h;badges();window.scrollTo({top:0});
}
function badges(){const n=Object.values(S.cart).reduce((a,b)=>a+b,0);const c=$("#cc");c.hidden=!n;c.textContent=n;const f=$("#fc");f.hidden=!S.fav.length;f.textContent=S.fav.length}
function go(v,rid){S.view=v;S.rid=rid||null;closeAll();render()}
function closeAll(){$("#m").open&&$("#m").close();$("#cart").classList.remove("open")}

function showP(id){const p=prod(id);let q=1;const m=$("#m");
  m.innerHTML=`<button class="x" id="mx" aria-label="Fermer">${I("x",18)}</button><div class="pd"><img src="${A(`assets/produits/${p.i}.webp`)}" alt="${p.n}"><div class="t"><div><span class="tag">En stock</span><span class="tag">Neuf</span></div><h2 style="margin:0">${p.n}</h2><div class="pr">${fmt(p.p)}</div><div>${STAR(p.s)} · <b>${p.v}</b> <span style="color:var(--ok)">${I("check",14)} Vérifié</span><br><small style="color:var(--mut)">${p.c} · Rayon ${rn(p.r)}</small></div><div>Quantité <span class="qty"><button id="qm" aria-label="Moins">−</button><b id="qv" style="min-width:28px;text-align:center">1</b><button id="qp" aria-label="Plus">+</button></span></div><button class="btn" id="add">Ajouter au panier</button><button class="btn wa" id="wa">Commander sur WhatsApp</button><small style="color:var(--mut)">Paiement à convenir avec le vendeur.</small></div></div>`;
  m.showModal();
  $("#mx").onclick=()=>m.close();
  $("#qm").onclick=()=>{q=Math.max(1,q-1);$("#qv").textContent=q};$("#qp").onclick=()=>{q++;$("#qv").textContent=q};
  $("#add").onclick=()=>{S.cart[p.id]=(S.cart[p.id]||0)+q;save();badges();m.close();toast("Ajouté au panier")};
  $("#wa").onclick=()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Bonjour, je souhaite commander : ${q} × ${p.n} (${fmt(p.p*q)}) — via ${BRAND}`)}`,"_blank");
}
function drawCart(){const ids=Object.keys(S.cart);let t=0;
  $("#cl").innerHTML=ids.length?ids.map(id=>{const p=prod(id),q=S.cart[id];t+=p.p*q;return `<div class="ci"><img src="${A(`assets/produits/${p.i}.webp`)}" alt=""><div><b style="font-size:.9rem">${p.n}</b><div style="color:var(--pri);font-weight:700">${fmt(p.p*q)}</div><span class="qty"><button data-c="${id}" data-d="-1" aria-label="Moins">−</button><b>${q}</b><button data-c="${id}" data-d="1" aria-label="Plus">+</button></span></div><button data-c="${id}" data-d="x" aria-label="Retirer">${I("trash",18)}</button></div>`}).join(""):empty("Votre panier est vide","Ajoutez des produits pour les commander auprès des vendeurs.",exploreBtn);
  $("#cf").innerHTML=ids.length?`<div style="display:flex;justify-content:space-between;font-weight:800"><span>Total</span><span>${fmt(t)}</span></div><button class="btn wa" id="order">Commander sur WhatsApp</button><small style="color:var(--mut);text-align:center">Paiement à convenir avec le vendeur.</small>`:"";
  const o=$("#order");if(o)o.onclick=()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent("Bonjour, je souhaite commander :\n"+ids.map(id=>`• ${S.cart[id]} × ${prod(id).n}`).join("\n")+`\nTotal : ${fmt(t)} — via ${BRAND}`)}`,"_blank");
}
const OB=[["onboarding-acheter","Trouvez tout près de vous","Parcourez les rayons et contactez directement les vendeurs."],["onboarding-vendre","Vendez en quelques minutes","Prenez une photo, fixez votre prix, publiez."],["onboarding-discuter","Discutez et négociez","Échangez avec le vendeur et convenez du paiement ensemble."]];
function onboard(i=0){const o=$("#ob"),s=OB[i];o.innerHTML=`<div class="ob"><img src="${A(`assets/onboarding/${s[0]}.webp`)}" alt=""><div class="t"><h2 style="margin:0">${s[1]}</h2><p style="color:var(--mut)">${s[2]}</p><div class="row"><button class="btn" id="on">${i<2?"Suivant":"C’est parti"}</button>${i<2?'<button id="os" style="color:var(--pri);font-weight:700">Passer</button>':""}</div></div></div>`;
  if(!o.open)o.showModal();
  $("#on").onclick=()=>i<2?onboard(i+1):end();const os=$("#os");if(os)os.onclick=end;
  function end(){o.close();try{localStorage.setItem("mbf-ob","1")}catch(e){}}}

document.addEventListener("click",e=>{
  const t=e.target.closest("[data-f],[data-p],[data-r],[data-go],[data-c],#pub,#pub2,#cb,#cx,#th");if(!t)return;
  if(t.dataset.f){e.stopPropagation();const id=+t.dataset.f,i=S.fav.indexOf(id);i<0?S.fav.push(id):S.fav.splice(i,1);save();render_keep();toast(i<0?"Ajouté aux favoris":"Retiré des favoris")}
  else if(t.dataset.p)showP(t.dataset.p);
  else if(t.dataset.r)go("rayon",t.dataset.r);
  else if(t.dataset.go)go(t.dataset.go);
  else if(t.dataset.c){const id=t.dataset.c,d=t.dataset.d;if(d=="x")delete S.cart[id];else{S.cart[id]+=+d;if(S.cart[id]<1)delete S.cart[id]}save();badges();drawCart()}
  else if(t.id=="cb"){drawCart();$("#cart").classList.add("open")}
  else if(t.id=="cx")$("#cart").classList.remove("open");
  else if(t.id=="th"){const d=document.documentElement;d.dataset.theme=d.dataset.theme=="dark"?"light":"dark";save()}
  else toast("Publication d’annonce : bientôt disponible");
});
function render_keep(){const y=scrollY;render();scrollTo({top:y})}
$("#sf").onsubmit=e=>{e.preventDefault();S.q=$("#q").value.trim();if(S.q){S.view="search";closeAll();render()}else go("home")};
$("#logo").innerHTML=BRAND.replace(/^(market)(.*)$/i,"$1<b>$2</b>");
render();
