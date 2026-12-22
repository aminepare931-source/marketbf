(()=>{
const{V,D,sv,note,row,lst,box,fld,sel,esc,need,shop}=window.MBF;
D.prix=D.prix||{};D.rech=D.rech||[];D.cfg=D.cfg||{wa:""};
const lnk=(g,t)=>`<button class="btn o" data-go="${g}">${t}</button>`;
const adm=f=>need(()=>D.user.role.startsWith("Admin")?f():empty("Accès réservé","Cette page est réservée aux administrateurs.",""));
const own=o=>o.l.filter(x=>{const p=P.find(p=>p.n==x.n);return p&&p.v==shop()});

V.recues=()=>need(()=>{const l=D.orders.map((o,i)=>({o,i,m:own(o)})).filter(x=>x.m.length);return `<h2>Commandes reçues</h2>`+(l.length?lst(l.map(({o,i,m})=>row(`<b>Commande du ${o.d}</b><br><small>${m.map(x=>`${x.q} × ${esc(x.n)}`).join(", ")}</small><br><b style="color:var(--pri)">${fmt(m.reduce((a,x)=>a+x.p*x.q,0))}</b>`,`<span class="tag">${o.s}</span>${o.s=="En attente"?`<button class="btn" data-y="st" data-v="${i}|Confirmée">Confirmer</button>`:""}${o.s=="Confirmée"?`<button class="btn wa" data-y="st" data-v="${i}|Livrée">Marquer livrée</button>`:""}`)).join("")+'<small style="color:var(--mut)">Version de démonstration : on voit ici les commandes passées sur cet appareil pour vos produits.</small>'):empty("Aucune commande reçue","Quand un client commande l’un de vos produits, la commande apparaît ici.",'<button class="btn" data-go="vendre">Publier une annonce</button>'))});
V.prix=()=>{const k=Object.keys(D.prix).map(prod).filter(Boolean);return `<h2>Suivi des prix</h2>`+(k.length?lst(k.map(p=>{const d=p.p-D.prix[p.id];return row(`<b>${esc(p.n)}</b><br><small>Prix au début du suivi : ${fmt(D.prix[p.id])}</small><br><b style="color:var(--pri)">${fmt(p.p)}</b>`,`<span class="tag">${d==0?"Prix stable":(d<0?"Baisse de ":"Hausse de ")+fmt(Math.abs(d))}</span><button class="btn o" data-y="unp" data-v="${p.id}">Ne plus suivre</button>`)}).join("")):empty("Aucun prix suivi","Ouvrez un produit et touchez « Suivre le prix » pour voir ses variations.",exploreBtn))};
V.recherches=()=>`<h2>Recherches enregistrées</h2>`+(D.rech.length?lst(D.rech.map(q=>row(`<b>${esc(q)}</b>`,`<button class="btn" data-y="rs" data-v="${esc(q)}">Relancer</button><button class="btn o" data-y="rd" data-v="${esc(q)}">Supprimer</button>`)).join("")):empty("Aucune recherche enregistrée","Lancez une recherche puis touchez « Enregistrer cette recherche ».",exploreBtn));
V.reglages=()=>need(()=>`<h2>Réglages</h2>`+box(`${fld("rn","Nom affiché","text",D.user.nom)}<label style="font-weight:600;display:flex;gap:8px;align-items:center"><input id="rnf" type="checkbox" ${D.cfg.notif===false?"":"checked"}> Recevoir les notifications</label><button class="btn" data-y="rg">Enregistrer</button><button class="btn" style="background:#e11d48" data-y="delacc">${S.del?"Confirmer la suppression du compte":"Supprimer mon compte"}</button>`));
V.utilisateurs=()=>adm(()=>{const l=Object.values(D.acct);return `<h2>Modération des utilisateurs</h2>`+(l.length?lst(l.map(a=>row(`<b>${esc(a.nom)}</b><br><small>${esc(a.email)} · ${esc(a.role)}</small>`,`<span class="tag">${a.susp?"Suspendu":"Actif"}</span><button class="btn ${a.susp?"":"o"}" data-y="sus" data-v="${esc(a.email)}">${a.susp?"Réactiver":"Suspendre"}</button>`)).join("")):empty("Aucun compte","Les comptes créés sur cet appareil apparaîtront ici.",""))});
V.reglagesadmin=()=>adm(()=>`<h2>Réglages de l’administration</h2>`+box(`${fld("cw","Numéro WhatsApp qui reçoit les commandes (avec l’indicatif)","tel",D.cfg.wa)}<button class="btn" data-y="cfg">Enregistrer le numéro</button><small style="color:var(--mut)">Rechargez la page après l’enregistrement pour l’appliquer.</small>`));

const c0=V.compte;V.compte=()=>c0().replace('<label style="font-weight:600">Ma ville',`<div style="display:flex;gap:8px;flex-wrap:wrap">${lnk("prix","Suivi des prix")}${lnk("recherches","Recherches enregistrées")}${lnk("reglages","Réglages")}${D.user&&D.user.role!="Acheteur"?lnk("recues","Commandes reçues"):""}</div><label style="font-weight:600">Ma ville`);
const a0=V.admin;V.admin=()=>a0().replace("<h2>Modération des annonces</h2>",`<p style="margin:0 0 14px;display:flex;gap:8px;flex-wrap:wrap">${lnk("utilisateurs","Modération des utilisateurs")}${lnk("reglagesadmin","Réglages")}</p><h2>Modération des annonces</h2>`);
const s0=showP;showP=function(id){s0(id);const t=document.querySelector("#m .pd .t");if(t)t.insertAdjacentHTML("beforeend",`<button class="btn o" data-y="trk" data-v="${id}">${D.prix[id]?"Prix suivi":"Suivre le prix"}</button>`)};
const r0=render;render=function(){r0();if(S.view=="search"){const h=document.querySelector("#app h2");if(h)h.insertAdjacentHTML("afterend",'<p style="margin:-6px 0 14px"><button class="btn o" data-y="sq">Enregistrer cette recherche</button></p>')}};

document.addEventListener("click",e=>{const t=e.target.closest("[data-y]");if(!t)return;const y=t.dataset.y,v=t.dataset.v,g=i=>document.getElementById(i);
 if(y=="st"){const[i,s]=v.split("|");D.orders[i].s=s;note("Commande "+s.toLowerCase());sv();render()}
 else if(y=="trk"){D.prix[v]?delete D.prix[v]:D.prix[v]=prod(v).p;sv();t.textContent=D.prix[v]?"Prix suivi":"Suivre le prix";toast(D.prix[v]?"Prix suivi":"Suivi retiré")}
 else if(y=="unp"){delete D.prix[v];sv();render()}
 else if(y=="sq"){if(!D.rech.includes(S.q))D.rech.push(S.q);sv();toast("Recherche enregistrée")}
 else if(y=="rs"){S.q=v;go("search")}
 else if(y=="rd"){D.rech=D.rech.filter(x=>x!=v);sv();render()}
 else if(y=="sus"){D.acct[v].susp=!D.acct[v].susp;sv();render()}
 else if(y=="cfg"){D.cfg.wa=g("cw").value.replace(/\D/g,"");sv();toast("Numéro enregistré")}
 else if(y=="rg"){const n=g("rn").value.trim();if(n){D.user.nom=n;D.acct[D.user.email].nom=n}D.cfg.notif=g("rnf").checked;sv();toast("Réglages enregistrés")}
 else if(y=="delacc"){if(!S.del){S.del=1;return render()}delete D.acct[D.user.email];D.user=null;S.del=0;sv();go("home")}
});
})();
