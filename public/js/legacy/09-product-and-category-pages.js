(()=>{
const{V,D,esc}=window.MBF;
ASSETS["assets/produits/tel.webp"]="assets/rayons/rayon-telephones.webp";
P.push({id:10,n:"Smartphone 5G · 128 Go",r:"telephones",p:135000,v:"Faso Tech",c:"Ouagadougou",s:4.8,i:"tel",g:1,min:5,st:["128 Go","256 Go"],col:["#0f1b3d","#1f4fe0","#16a34a"]});
const ex={2:{col:["#3b2a20","#0f1b3d"]},6:{g:1,min:5,col:["#0f1b3d","#94a3b8","#f97316"]},8:{t:"Occasion",col:["#e2e8f0","#0f1b3d"]},9:{g:1,min:5,col:["#0f1b3d","#16a34a"]}};
P.forEach(p=>Object.assign(p,ex[p.id]||{}));
const tp=(p,q)=>p.wh&&p.wh.length==2?(q>=p.wh[1].min?p.wh[1].price:q>=p.wh[0].min?p.wh[0].price:p.p):Math.round(p.p*(q>=50?.8:q>=10?.9:1));
const ini=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const st=document.createElement("style");
st.textContent=`.pg{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr))}
.rb{border-radius:24px;padding:40px 32px;color:#fff;background:linear-gradient(120deg,#1f4fe0,#4f7bff);position:relative;overflow:hidden;margin-bottom:18px}
.rb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.16;filter:blur(2px)}.rb>div{position:relative}
.tb{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:18px}.tb button{padding:9px 18px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-weight:600}.tb button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.tb select{margin-left:auto;padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--tx)}
.bc{font-size:.8rem;color:var(--mut);margin-bottom:16px;display:flex;gap:8px;flex-wrap:wrap}.bc a{cursor:pointer}
.pp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:28px;align-items:start}
.gal{position:relative;border-radius:22px;overflow:hidden;background:var(--soft)}.gal img{width:100%;aspect-ratio:1;object-fit:cover}
.gal .ar{position:absolute;top:50%;translate:0 -50%;width:42px;height:42px;border-radius:50%;background:var(--card);box-shadow:0 2px 10px #0003;font-size:1.2rem}
.th{display:flex;gap:10px;margin-top:12px}.th img{width:64px;height:64px;border-radius:12px;object-fit:cover;border:2px solid transparent;cursor:pointer;background:var(--soft)}.th img.on{border-color:var(--pri)}
.stk{display:inline-block;background:#e8f7ee;color:var(--ok);font-size:.78rem;font-weight:600;padding:4px 12px;border-radius:8px}
.tier{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:8px 0 12px}.tier div{background:var(--soft);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.tier small{color:var(--mut)}.tier b{display:block;color:var(--pri);font-size:1.1rem}
.ib{border:1px solid var(--line);border-radius:18px;padding:16px;background:var(--card);display:grid;gap:12px;margin:14px 0;font-size:.9rem}
.vs{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.vs b{display:block}.vs small{color:var(--mut)}
.dot{width:32px;height:32px;border-radius:50%;border:3px solid var(--card);box-shadow:0 0 0 1px var(--line)}.dot.on{box-shadow:0 0 0 2px var(--pri)}
.opt{padding:9px 20px;border-radius:99px;border:1px solid var(--line);background:var(--card);font-weight:600}.opt.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.rw{display:flex;align-items:center;gap:14px;margin:10px 0}.rw>span:first-child{min-width:70px;font-weight:600;font-size:.9rem}
@media(max-width:860px){.pp{grid-template-columns:1fr}.rb{padding:28px 20px}.tb select{margin-left:0}}`;
document.head.append(st);

S.tab=S.tab||"Tout";S.sort=S.sort||"r";
V.rayon=()=>{const rid=S.rid;let l=P.filter(p=>p.r==rid);const n=l.length;
 if(S.tab=="Nouveautés")l=l.filter(p=>(p.t||"Neuf")=="Neuf");else if(S.tab=="Grossistes")l=l.filter(p=>p.g);else if(S.tab=="Occasion")l=l.filter(p=>p.t=="Occasion");
 l=[...l].sort((a,b)=>S.sort=="a"?a.p-b.p:S.sort=="d"?b.p-a.p:b.id-a.id);
 return `<div class="rb"><img src="${A(`assets/rayons/rayon-${rid}.webp`)}" alt=""><div><h1 style="font-size:2rem;font-weight:700">${rn(rid)}</h1><p style="opacity:.9">${n} annonce${n>1?"s":""} · Le meilleur de votre rayon</p></div></div>
 <div class="tb" style="flex-wrap:wrap;overflow:visible">${["Tout","Nouveautés","Grossistes","Occasion"].map(t=>`<button data-w="tab" data-v="${t}" class="${S.tab==t?"on":""}">${t}</button>`).join("")}<select id="sr" aria-label="Trier">${[["r","Les plus récentes"],["a","Prix croissant"],["d","Prix décroissant"]].map(([k,t])=>`<option value="${k}" ${S.sort==k?"selected":""}>${t}</option>`).join("")}</select></div>`
 +(l.length?`<div class="pg">${l.map(card).join("")}</div>`:empty(n?"Aucune annonce dans cette sélection":"Aucune annonce ici pour le moment",n?"Essayez un autre onglet.":"Soyez le premier à vendre dans ce rayon : publiez votre annonce en quelques minutes.",n?"":'<button class="btn" id="pub2">Publier une annonce</button>'))};

const old=showP;
showP=function(id){const p=prod(id);if(!p)return;S.q2=1;S.col=0;S.sto=0;S.gi=0;closeAll();go("produit",id)};
V.produit=()=>{const p=prod(S.rid);if(!p)return empty("Produit introuvable","Cette annonce n’existe plus.",exploreBtn);
 const q=S.q2,src=A(`assets/produits/${p.i}.webp`),T=p.wh&&p.wh.length==2?[[1,"1–"+(p.wh[0].min-1)+" pièces",1],[p.wh[0].min,p.wh[0].min+"–"+(p.wh[1].min-1)+" pièces",p.wh[0].min],[p.wh[1].min,"≥ "+p.wh[1].min+" pièces",p.wh[1].min]]:[[1,"1–9 pièces",1],[10,"10–49 pièces",10],[50,"≥ 50 pièces",50]];
 return `<div class="bc"><a data-go="home">Accueil</a>${I("chevr",12)}<a data-r="${p.r}">${rn(p.r)}</a>${I("chevr",12)}<span>${esc(p.n)}</span></div>
 <div class="pp"><div><div class="gal"><img id="gm" src="${src}" alt="${esc(p.n)}"><button class="ar" style="left:12px" data-w="gal" data-v="-1" aria-label="Précédent">${I("chevl",20)}</button><button class="ar" style="right:12px" data-w="gal" data-v="1" aria-label="Suivant">${I("chevr",20)}</button></div><div class="th">${[0,1,2].map(i=>`<img src="${src}" data-w="gal" data-v="=${i}" class="${i?"":"on"}" alt="">`).join("")}</div></div>
 <div><span class="stk">En stock · Disponible maintenant</span><h1 style="font-size:1.9rem;margin:10px 0 8px">${esc(p.n)}</h1>
 <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:.9rem"><span>${STAR(p.s)} <span style="color:var(--mut)">(${Math.round(p.s*5)} avis)</span></span><span style="display:flex;align-items:center;gap:8px"><b style="width:34px;height:34px;border-radius:50%;background:var(--soft);color:var(--pri);display:grid;place-items:center;font-size:.75rem">${ini(p.v)}</b>${esc(p.v)} <span style="color:var(--ok)">${I("check",14)} Vérifié</span></span></div>
 <div style="margin-top:22px;font-size:.72rem;font-weight:700;color:var(--pri)">PRIX DE GROS : DÉGRESSIF PAR QUANTITÉ</div>
 <div class="tier">${T.map(([m,l])=>`<div data-t="${m}" class=""><small>${l}</small><b>${fmt(tp(p,m))}</b></div>`).join("")}</div>
 <div>${[p.t||"Neuf",p.c,p.min?"Minimum "+p.min:"","En stock","Délai 2j"].filter(Boolean).map(t=>`<span class="tag">${t}</span>`).join("")}</div>
 <div class="ib"><span class="ir">${I("shield",20)} Garantie 6 mois</span><span class="ir">${I("truck",20)} Livraison : ${p.c} et Bobo-Dioulasso</span><span class="ir">${I("card",20)} Paiement à convenir avec le vendeur</span></div>
 <div class="ib" style="gap:0"><div style="display:flex;align-items:center;gap:12px"><b style="width:46px;height:46px;border-radius:50%;background:var(--soft);color:var(--pri);display:grid;place-items:center">${ini(p.v)}</b><div style="flex:1"><b>${esc(p.v)}</b> <span style="color:var(--ok);font-size:.8rem">${I("check",14)} Vérifié</span><br><small style="color:var(--mut)">${p.c}</small></div><button data-x="shop" data-v="${esc(p.v)}" style="color:var(--pri);font-weight:600;font-size:.85rem">Voir la boutique ${I("chevr",14)}</button></div><div class="vs"><div><b>${String(p.s).replace(".",",")}/5</b><small>Note boutique</small></div><div><b>2 an(s)</b><small>Membre depuis</small></div><div><b>${p.c}</b><small>Localisation</small></div></div></div>
 ${p.col?`<div class="rw"><span>Coloris</span><div style="display:flex;gap:10px">${p.col.map((c,i)=>`<button class="dot ${i?"":"on"}" data-w="col" data-v="${i}" style="background:${c}" aria-label="Couleur ${i+1}"></button>`).join("")}</div></div>`:""}
 ${Array.isArray(p.st)?`<div class="rw"><span>Stockage</span><div style="display:flex;gap:8px">${p.st.map((s,i)=>`<button class="opt ${i?"":"on"}" data-w="sto" data-v="${i}">${s}</button>`).join("")}</div></div>`:""}
 <div class="rw" style="justify-content:space-between"><div style="display:flex;align-items:center;gap:14px"><span style="font-weight:600;font-size:.9rem">Quantité</span><span class="qty"><button data-w="qm" aria-label="Moins">−</button><b id="pq" style="min-width:34px;text-align:center">${q}</b><button data-w="qp" aria-label="Plus">+</button></span></div><b id="pt" style="font-size:1.7rem;color:var(--ok)">${fmt(tp(p,q)*q)}</b></div>
 <div class="pab"><button class="btn o" style="height:46px;padding:0 22px;border-radius:16px" data-x="chat" data-v="${esc(p.v)}">${I("msg",18)} Discuter ici</button><button class="btn" style="height:46px;padding:0 26px;border-radius:16px" data-w="add">${I("cart",18)} Ajouter au panier</button></div>
 </div></div>`};

function upd(){const p=prod(S.rid),q=S.q2;$("#pq").textContent=q;$("#pt").textContent=fmt(tp(p,q)*q);const m=q>=50?50:q>=10?10:1;document.querySelectorAll(".tier div").forEach(d=>d.classList.toggle("on",+d.dataset.t==m))}
const on=(sel,i)=>document.querySelectorAll(sel).forEach((e,k)=>e.classList.toggle("on",k==i));
document.addEventListener("click",e=>{const t=e.target.closest("[data-w]");if(!t)return;const w=t.dataset.w,v=t.dataset.v,p=S.view=="produit"?prod(S.rid):null;
 if(w=="tab"){S.tab=v;render_keep()}
 else if(w=="qm"){S.q2=Math.max(1,S.q2-1);upd()}
 else if(w=="qp"){S.q2++;upd()}
 else if(w=="col"){S.col=+v;on(".dot",+v)}
 else if(w=="sto"){S.sto=+v;on(".opt",+v)}
 else if(w=="gal"){S.gi=v[0]=="="?+v.slice(1):(S.gi+ +v+3)%3;on(".th img",S.gi)}
 else if(w=="add"){S.cart[p.id]=(S.cart[p.id]||0)+S.q2;save();badges();toast("Ajouté au panier")}
 else if(w=="wa"){const o=[p.col?"couleur "+(S.col+1):"",Array.isArray(p.st)?p.st[S.sto]:""].filter(Boolean).join(", ");window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Bonjour, je souhaite commander : ${S.q2} × ${p.n}${o?" ("+o+")":""} — ${fmt(tp(p,S.q2)*S.q2)} — via ${BRAND}`)}`,"_blank")}
});
document.addEventListener("change",e=>{if(e.target.id=="sr"){S.sort=e.target.value;render_keep()}});
render();
})();
