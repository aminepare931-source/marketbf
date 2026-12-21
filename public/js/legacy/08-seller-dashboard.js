(()=>{
const{V,D,sv,row,lst,esc,need,shop}=window.MBF;
const st=document.createElement("style");
st.textContent=`.shell{display:grid;grid-template-columns:230px minmax(0,1fr) 310px;max-width:1560px;margin:auto}
#side{position:sticky;top:62px;height:calc(100vh - 62px);overflow:auto;padding:14px 12px;border-right:1px solid var(--line);background:var(--card);display:flex;flex-direction:column;gap:2px}
.shell main{max-width:none;margin:0;padding:20px 24px 60px}.shell .search{max-width:none;margin-bottom:14px}
#rp{position:sticky;top:62px;align-self:start;padding:16px;display:grid;gap:14px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px}
.sl{font-size:.72rem;color:var(--mut);font-weight:700;padding:12px 14px 6px;letter-spacing:.04em}
.si{display:flex;gap:12px;align-items:center;width:100%;padding:11px 14px;border-radius:14px;font-weight:600;color:var(--mut);text-align:left}
.si i{font-style:normal;width:20px;text-align:center}.si.on{background:var(--soft);color:var(--pri)}.si:hover{background:var(--bg)}
.lg{width:40px;height:40px;border-radius:12px;background:var(--pri);color:#fff;display:grid;place-items:center;font-size:1.2rem}
.av{display:flex;align-items:center;gap:10px;padding-left:14px;border-left:1px solid var(--line);text-align:left;line-height:1.2}
.av b{width:38px;height:38px;border-radius:50%;background:var(--soft);color:var(--pri);display:grid;place-items:center}.av small{color:var(--mut);display:block}
.hv{display:grid;font-size:.85rem;line-height:1.2}.hv select{border:0;background:none;font-weight:700;color:var(--tx);padding:0}
.pills{display:flex;gap:8px;overflow-x:auto;margin-bottom:6px}.pills button{flex:0 0 auto;padding:9px 16px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-weight:600}.pills button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.vt{display:flex;align-items:center;gap:6px;padding:10px 14px;margin-bottom:16px;border-radius:99px;overflow-x:auto}.vt span{font-size:.75rem;font-weight:700;color:var(--mut);margin-right:10px}.vt button{padding:8px 16px;border-radius:99px;font-weight:600;color:var(--mut);white-space:nowrap}.vt button.on{background:var(--pri);color:#fff}
.bn{display:none}
@media(max-width:1180px){.shell{grid-template-columns:230px minmax(0,1fr)}#rp{display:none}}
@media(max-width:860px){.shell{grid-template-columns:1fr}#side{display:none}.shell main{padding:14px 14px 80px}.bn{display:flex;position:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--line);z-index:25;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}.bn button{flex:1;display:grid;justify-items:center;font-size:.7rem;color:var(--mut);gap:2px;position:relative}.bn button.on{color:var(--pri)}.bn i{font-style:normal;font-size:1.2rem}.pubh,.hv,.av small,.av span{display:none}.av{border:0;padding:0}}`;
document.head.append(st);

const SF=$("#sf"),HOLD=$("#sfh"),VD=["tableau","annonces","vendre","recues","admin","utilisateurs","reglagesadmin","maboutique"];
const isV=()=>VD.includes(S.view);
const item=(k,l,ic,on,x)=>`<button class="si ${on?"on":""}" ${x||`data-go="${k}"`}><i>${I(ic,20)}</i>${l}</button>`;

V.tableau=()=>need(()=>{const a=D.ads.filter(x=>x.v==shop()).length,o=D.orders.filter(o=>o.l.some(x=>{const p=P.find(p=>p.n==x.n);return p&&p.v==shop()})).length;return `<h2>Tableau de bord</h2><div class="grid" style="margin-bottom:18px">${[["Annonces",a],["Commandes reçues",o],["Conversations",Object.keys(D.msgs).length],["Favoris",S.fav.length]].map(([k,v])=>`<div class="card" style="cursor:default;padding:18px"><div style="font-size:1.9rem;font-weight:800">${v}</div><small>${k}</small></div>`).join("")}</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-go="vendre">Publier une annonce</button><button class="btn o" data-go="annonces">Mes annonces</button></div>`});

function side(){const v=isV(),w=S.view;let h="";
 if(v){const sh=D.user?`data-x="shop" data-v="${esc(shop())}"`:'data-go="connexion"';
  h=`<div class="sl">MON ESPACE</div>`+item("tableau","Tableau de bord","dash",w=="tableau")+item("annonces","Mes annonces","package",w=="annonces"||w=="vendre")+item("recues","Commandes","cart",w=="recues")+item("maboutique","Ma boutique","store",w=="maboutique"||w=="boutique")+item("admin","Administration","shield",["admin","utilisateurs","reglagesadmin"].includes(w))+item("messages","Messagerie","msg",w=="messages"||w=="chat")+item("notifs","Notifications","bell",w=="notifs")+item("compte","Mon compte","user",w=="compte")+item("home","Aller au marché","back",false);
 }else{
  h=`<div class="sl">LE MARCHÉ</div>`+item("home","Accueil","home",w=="home")+item("rayons","Catégories","grid",w=="rayons"||w=="rayon")+item("boutiques","Boutiques","store",w=="boutiques"||w=="boutique")+item("favs","Mes favoris","heart",w=="favs")+item("messages","Messagerie","msg",w=="messages"||w=="chat")+item("commandes","Mes commandes","package",w=="commandes")+`<div class="sl">VOTRE ESPACE</div>`+item("compte","Mon compte","user",w=="compte"||w=="reglages")+item("prix","Suivi des prix","trend",w=="prix")+`<div class="panel" style="background:var(--soft);margin:12px 0;padding:14px;display:grid;gap:8px"><b style="font-size:.9rem">Vous avez quelque chose à vendre ?</b><small style="color:var(--mut)">Votre boutique, vos clients. Commencez gratuitement.</small><button class="btn" data-go="vendre">${I("plus",16)} Ouvrir ma boutique</button></div>`;}
 h+=`<span style="flex:1"></span>`+item("","Mode sombre","moon",false,'data-z="th"');
 $("#side").innerHTML=h}

function panel(){const ids=Object.keys(S.cart).filter(id=>prod(id));let t=0,n=0;
 const body=ids.length?ids.map(id=>{const p=prod(id),q=S.cart[id];t+=p.p*q;n+=q;return `<div class="panel" style="padding:14px;display:flex;gap:12px;align-items:center;margin:12px 0 0;border-radius:18px"><img src="${A(`assets/produits/${p.i}.webp`)}" style="width:62px;height:62px;border-radius:12px;object-fit:cover;background:var(--soft)" alt=""><div><div style="font-size:.88rem;line-height:1.3">${esc(p.n)}</div><small style="color:var(--mut)">${q} article(s)</small><div style="color:var(--ok);font-weight:800">${fmt(p.p*q)}</div></div></div>`}).join("")+`<div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:1.1rem;margin:16px 0;border-top:1px solid var(--line);padding-top:16px"><span>Total</span><span style="color:var(--ok)">${fmt(t)}</span></div><button class="btn" style="width:100%;padding:13px" data-go="panier">Voir mon panier ${I("arrow",16)}</button>`
 :`<div style="text-align:center;display:grid;gap:10px;justify-items:center;padding:14px 0"><div style="width:72px;height:72px;border-radius:50%;background:var(--soft);display:grid;place-items:center;color:var(--pri)">${I("cart",34)}</div><b>Votre panier attend ses pépites</b><small style="color:var(--mut)">Ajoutez les articles qui vous plaisent et échangez avec les vendeurs.</small><button class="btn o" data-go="rayons">Explorer le marché</button></div>`;
 $("#rp").innerHTML=`<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:1.1rem;margin-bottom:4px"><span>Mon panier</span><span class="tag" style="margin:0">${n}</span></div><small style="color:var(--mut)">Vos trouvailles, à portée de main.</small>${body}<small style="display:block;text-align:center;color:var(--mut);margin-top:12px">${I("shield",14)} Paiement à convenir avec le vendeur</small></div><div class="panel" style="background:var(--soft)"><b>Ensemble, faisons grandir le marché.</b><p style="color:var(--mut);font-size:.85rem;margin:6px 0">Chaque achat soutient un entrepreneur et fait vivre le savoir-faire local.</p><button data-go="boutiques" style="color:var(--pri);font-weight:700">Découvrez les boutiques</button></div>`;
 const bc=document.getElementById("bnc");if(bc)bc.innerHTML=n?`<b style="position:absolute;top:0;right:22%;background:var(--or);color:#fff;border-radius:99px;padding:1px 6px;font-size:.65rem">${n}</b>`:""}
const b0=badges;badges=function(){b0();panel()};

function head(){const n=D.user?D.user.nom:"Connexion",hv=$("#hv");
 $("#avi").innerHTML=D.user?n.trim().slice(0,2).toUpperCase():I("user",20);$("#avn").textContent=D.user?n:"Connexion";
 if(!hv.options.length)hv.innerHTML=window.BF_VILLES.map(c=>`<option>${c}</option>`).join("");hv.value=D.ville}
function bnav(){const w=S.view;$("#bn").innerHTML=[["home","Accueil","home",w=="home"],["rayons","Catégories","grid",w=="rayons"||w=="rayon"],["cart","Panier","cart",w=="panier"],["messages","Messagerie","msg",w=="messages"||w=="chat"],["compte","Compte","user",w=="compte"]].map(([k,l,i,o])=>`<button class="${o?"on":""}" ${k=="cart"?'data-z="cart" id="bncb"':`data-go="${k}"`}><i>${I(i,22)}</i>${l}${k=="cart"?'<span id="bnc"></span>':""}</button>`).join("")}

const r0=render;render=function(){HOLD.append(SF);r0();const a=$("#app"),w=S.view;
 if(["home","search"].includes(w)){a.prepend(SF);if(w=="home")SF.insertAdjacentHTML("afterend",`<div class="pills" id="pl">${[["flame","Offres"],["sparkles","Nouveautés"],["star","Populaires"],["store","Boutiques"]].map(([ic,x],i)=>`<button data-z="ch" data-v="${i}" class="${i?"":"on"}">${I(ic,16)} ${x}</button>`).join("")}</div>`)}
 if(isV()&&w!="boutique"||w=="boutique"&&isV())a.insertAdjacentHTML("afterbegin",`<div class="panel vt"><span>MON ESPACE</span><button data-go="home">Marché</button><button class="on" data-go="maboutique">Ma boutique</button><button data-go="admin" ${["admin","utilisateurs","reglagesadmin"].includes(w)?'class="on"':""}>Administration</button></div>`);
 document.querySelector(".shell").classList.toggle("vd",isV());side();panel();head();bnav()};

document.addEventListener("click",e=>{const t=e.target.closest("[data-z]");if(!t)return;const z=t.dataset.z;
 if(z=="th"){const d=document.documentElement;d.dataset.theme=d.dataset.theme=="dark"?"light":"dark";save()}
 else if(z=="cart")go("panier")
 else if(z=="ord"){drawCart();const o=document.getElementById("order");if(o)o.click()}
 else if(z=="ch"){const i=+t.dataset.v;if(i==3)return go("boutiques");document.querySelectorAll("#pl button").forEach((b,k)=>b.classList.toggle("on",k==i));const g=document.querySelector("#app .grid");if(!g)return;const c=[...g.children];c.sort((a,b)=>i==1?prod(b.dataset.p).id-prod(a.dataset.p).id:i==2?prod(b.dataset.p).s-prod(a.dataset.p).s:prod(a.dataset.p).id-prod(b.dataset.p).id).forEach(x=>g.append(x))}});
document.addEventListener("change",e=>{if(e.target.id=="hv"){D.ville=e.target.value;sv();toast("Ville : "+D.ville)}});
render();
})();
