(()=>{
const{V,D,sv,note,esc,need,shop}=window.MBF;
const g=i=>(document.getElementById(i)||{}).value||"",$$=s=>[...document.querySelectorAll(s)],hs=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
["hist","sf","tpl","wd","promos"].forEach(k=>D[k]=D[k]||[]);D.qa=D.qa||{};D.cfg=D.cfg||{};if(D.cfg.com==null)D.cfg.com=5;D.cfg.ban=D.cfg.ban||"";
const H1=t=>`<h1 style="font-size:2rem;font-weight:800;letter-spacing:-.02em;margin-bottom:6px">${t}</h1>`;
const dlg2=(t,b)=>{const d=document.getElementById("dg");d.innerHTML=`<h2>${t}<button data-s2="x" aria-label="Fermer">${I("x",20)}</button></h2>${b}`;if(!d.open)d.showModal()};
const printDoc=h=>{const f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0";document.body.append(f);const w=f.contentWindow;w.document.write(`<html><head><meta charset="utf-8"><title>${BRAND}</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#0f1b3d}table{width:100%;border-collapse:collapse;margin:16px 0}td,th{border-bottom:1px solid #ddd;padding:8px;text-align:left}h1{margin:0 0 4px}</style></head><body>${h}</body></html>`);w.document.close();setTimeout(()=>{w.focus();w.print();setTimeout(()=>f.remove(),3000)},300)};
const qr=u=>{const q=qrcode(0,"M");q.addData(u);q.make();return q.createSvgTag(5)};
const own=()=>D.user&&D.user.role!="Acheteur";

/* ===== Liens partageables : une adresse par page (112, 70, 85) ===== */
const route=()=>{const h=location.hash.slice(1);if(!h)return;const[m,...r]=h.split("-"),rest=r.join("-");
 if(m=="p"&&prod(rest))showP(rest);else if(m=="b"){const v=[...new Set(P.map(p=>p.v))].find(n=>slug(n)==rest);if(v)go("boutique",v)}
 else if(m=="r"&&R.find(x=>x.id==rest))go("rayon",rest);else if(m=="s"){S.q=rest.replace(/-/g," ");go("search")}
 else if(m=="w"){S.wl=r.map(Number).filter(Boolean);go("liste")}};
const setHash=()=>{const w=S.view;let h="";if(w=="produit")h="p-"+S.rid;else if(w=="boutique")h="b-"+slug(S.rid);else if(w=="rayon")h="r-"+S.rid;else if(w=="search"&&S.q)h="s-"+slug(S.q);else if(w=="liste")h="w-"+(S.wl||[]).join("-");
 try{if(location.hash.slice(1)!=h)history.replaceState(null,"",h?"#"+h:location.pathname+location.search)}catch(e){}};
window.addEventListener("hashchange",route);

/* ===== SEO (113) ===== */
const seo=()=>{const p=S.view=="produit"&&prod(S.rid);document.title=(p?p.n+" — ":S.view=="boutique"?S.rid+" — ":S.view=="rayon"?rn(S.rid)+" — ":"")+BRAND;let m=document.querySelector('meta[name=description]');if(!m){m=document.createElement("meta");m.name="description";document.head.append(m)}m.content=p?(MBF.desc?MBF.desc(p):p.n):`${BRAND} : achetez et vendez près de chez vous.`};

/* ===== Suggestions, historique, populaires, voix (21-25) ===== */
const sg=document.createElement("div");sg.id="sgl";sg.style.cssText="position:absolute;z-index:45;background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:0 12px 32px #0f1b3d22;padding:8px;display:none";document.body.append(sg);
const pop=()=>{const c={};D.hist.forEach(x=>c[x]=(c[x]||0)+1);return[...new Set([...Object.keys(c).sort((a,b)=>c[b]-c[a]),"samsung","drone","wax","karité","moto"])].slice(0,4)};
const sgShow=()=>{const q=document.getElementById("q");if(!q)return;const v=q.value.trim().toLowerCase(),r=q.getBoundingClientRect(),it=[],seen=new Set(),add=(i,t,l)=>{if(!seen.has(t)&&it.length<8){seen.add(t);it.push([i,t,l])}};
 if(!v){D.hist.slice(0,4).forEach(x=>add("clock",x,"Récent"));pop().forEach(x=>add("trend",x,"Populaire"))}
 else{P.forEach(p=>{if(p.n.toLowerCase().includes(v))add("search",p.n,"Produit")});R.forEach(x=>{if(x.n.toLowerCase().includes(v))add("grid",x.n,"Rayon")});[...new Set(P.map(p=>p.v))].forEach(n=>{if(n.toLowerCase().includes(v))add("store",n,"Boutique")})}
 if(!it.length){sg.style.display="none";return}
 sg.style.cssText+=`;left:${r.left+scrollX}px;top:${r.bottom+scrollY+6}px;width:${Math.max(r.width,300)}px;display:block`;sg.innerHTML=it.map(([i,t,l])=>`<button data-l="sg" data-v="${esc(t)}" style="display:flex;gap:12px;align-items:center;width:100%;padding:10px 12px;border-radius:12px;text-align:left">${I(i,16)}<span style="flex:1">${esc(t)}</span><small style="color:var(--mut)">${l}</small></button>`).join("")};
document.addEventListener("focusin",e=>{if(e.target.id=="q")sgShow()});document.addEventListener("input",e=>{if(e.target.id=="q")sgShow()});
document.addEventListener("click",e=>{if(!e.target.closest("#sgl,#q"))sg.style.display="none"});
const rec=q=>{q=(q||"").trim();if(!q)return;D.hist=[q,...D.hist.filter(x=>x!=q)].slice(0,12);sv()};
const sf=document.getElementById("sf");if(sf)sf.addEventListener("submit",()=>{rec(g("q"));sg.style.display="none"},true);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(SR&&sf&&!document.getElementById("mic")){const c=document.getElementById("cam");if(c)c.insertAdjacentHTML("beforebegin",`<button type="button" class="cam" id="mic" aria-label="Recherche vocale">${I("mic",20)}</button>`)}
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[a.length][b.length]};
const fix=()=>{if(S.view!="search"||!S.q||!$$("#app .empty").length)return;const dic=[...new Set([...P.flatMap(p=>(p.n+" "+p.v).split(/[^\p{L}\d]+/u)),...R.flatMap(r=>r.n.split(/[^\p{L}\d]+/u))])].filter(w=>w.length>=4).map(w=>w.toLowerCase());
 const ws=S.q.toLowerCase().split(/\s+/),out=ws.map(w=>{if(dic.includes(w))return w;let b=w,bd=3;dic.forEach(x=>{const d=lev(w,x);if(d<bd){bd=d;b=x}});return b}).join(" ");if(out!=S.q.toLowerCase())document.querySelector("#app .empty").insertAdjacentHTML("beforebegin",`<p style="margin:14px 0">Vouliez-vous dire <button data-l="sg" data-v="${esc(out)}" style="color:var(--pri);font-weight:700">${esc(out)}</button> ?</p>`)};

/* ===== Filtres enregistrés (26) ===== */
const f0=V.filtres;V.filtres=()=>f0()+`<h2>Mes filtres enregistrés</h2><div class="cb"><div style="display:flex;gap:10px;flex-wrap:wrap"><input class="fi" id="sfn" placeholder="Nom (ex. Téléphones 5G à Ouaga)" style="flex:1;min-width:200px"><button class="btn" data-l="sfs">${I("tick",16)} Enregistrer</button></div>${D.sf.map((x,i)=>`<div style="display:flex;gap:10px;align-items:center;margin-top:12px"><b style="flex:1">${esc(x.n)}</b><button class="btn o" style="padding:9px 16px" data-l="sfa" data-v="${i}">Appliquer</button><button data-l="sfd" data-v="${i}" style="color:#e11d48" aria-label="Supprimer">${I("trash",16)}</button></div>`).join("")}</div>`;

/* ===== Fiche produit : stock, similaires, questions, QR, impression (28, 41, 44, 46, 47) ===== */
const p1=V.produit;V.produit=()=>{let h=p1();const p=prod(S.rid);if(!p)return h;const st=p.stock!=null?p.stock:3+hs(p.id)%40;
 h=h.replace("En stock · Disponible maintenant",st>0?`En stock · ${st} disponible${st>1?"s":""}${st<=3?" (dernières pièces)":""}`:"Rupture de stock");
 h=h.replace(/(Signaler<\/button>)(<\/div>)/,`$1<button data-l="qr">${I("grid",18)} QR code</button><button data-l="print">${I("file",18)} Imprimer</button>$2`);
 const sim=P.filter(x=>x.r==p.r&&x.id!=p.id).sort((a,b)=>Math.abs(a.p-p.p)-Math.abs(b.p-p.p)).slice(0,4),qa=D.qa[p.id]||[],mine=D.user&&p.v==shop();
 return h+(sim.length?`<h2>Produits similaires</h2><div class="pg">${sim.map(card).join("")}</div>`:"")+`<h2>Questions et réponses</h2>${qa.map((x,i)=>`<div class="rv"><b class="a">${esc(x.by[0])}</b><div><b style="font-size:.9rem">${esc(x.by)}</b></div><span></span><div>${esc(x.q)}${x.a?`<div style="margin-top:8px;color:var(--ok)"><b>${esc(p.v)} :</b> ${esc(x.a)}</div>`:mine?`<div style="display:flex;gap:8px;margin-top:8px"><input class="fi" id="qr${i}" placeholder="Votre réponse"><button class="btn" style="padding:0 18px" data-l="qar" data-v="${p.id}|${i}">Répondre</button></div>`:""}</div></div>`).join("")||'<p style="color:var(--mut)">Aucune question pour le moment.</p>'}<div style="display:flex;gap:10px;margin-top:14px;max-width:640px"><input class="fi" id="qai" placeholder="Posez une question au vendeur"><button class="btn" data-l="qaa" data-v="${p.id}">Envoyer</button></div>`};

/* ===== Vendre : brouillon, modèles, prix du marché, stock (53, 55, 59, 66) ===== */
const v1=V.vendre;V.vendre=()=>{let h=v1();const v=S.pv;if(!v)return h;
 if(v.step==1){const dr=D.draft;h=h.replace('<div class="pg">',(dr&&dr.n?`<div class="al" style="margin:0 0 16px">${I("file",22)}<span>Brouillon : <b>${esc(dr.n)}</b></span><button data-l="dr">Reprendre</button><button data-l="drx" style="margin-left:14px;color:#e11d48">Supprimer</button></div>`:"")+(D.tpl.length?`<div class="tb" style="margin:0 0 16px"><span style="color:var(--mut);font-weight:600">Modèles :</span>${D.tpl.map((t,i)=>`<button class="opt" data-l="tp" data-v="${i}">${esc(t.name)}</button>`).join("")}</div>`:"")+'<div class="pg">')}
 else if(v.step==2){const pr=P.filter(x=>x.r==v.r).map(x=>x.p).sort((a,b)=>a-b),hint=pr.length>1?`Prix du marché dans ce rayon : médiane ${fmt(pr[pr.length>>1])} (de ${fmt(pr[0])} à ${fmt(pr[pr.length-1])})`:"Premier produit de ce rayon : à vous de fixer le prix.";
  h=h.replace(/(id="pfp"[^>]*><\/label>)/,`$1<small style="color:var(--mut);margin-top:-8px">${hint}</small>`);const j=h.indexOf('Description<textarea id="pfd">');if(j>0){const i=h.lastIndexOf("<label",j);h=h.slice(0,i)+`<label class="fl">Quantité en stock<input class="fi" id="pfst" type="number" min="0" value="${v.stock||""}" placeholder="Ex. 25"></label>`+h.slice(i)}
  h=h.replace('<div style="display:flex;gap:10px"><button class="btn o" data-q="back">Retour</button><button class="btn" data-q="next">',`<button class="btn o" style="justify-self:start" data-l="tps">${I("copy",16)} Enregistrer comme modèle</button><div style="display:flex;gap:10px"><button class="btn o" data-q="back">Retour</button><button class="btn" data-q="next">`)}
 return h};
document.addEventListener("input",e=>{if(!/^pf(n|p|c|d|min|st)$/.test(e.target.id)||!S.pv)return;const v=S.pv;D.draft={r:v.r,n:g("pfn"),p:g("pfp"),c:g("pfc"),d:g("pfd"),t:v.t,g:v.g,min:g("pfmin"),stock:g("pfst"),a:v.a};sv()});
document.addEventListener("click",e=>{const t=e.target.closest('[data-q="pub"]');if(!t||!S.pv||S.pv.edit)return;const v=S.pv,tx=((v.n||"")+" "+(v.d||"")).toLowerCase(),bad=(D.cfg.ban||"").split(/[,\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean).find(w=>tx.includes(w));
 if(bad){e.stopPropagation();return toast("Mot interdit dans l’annonce : "+bad)}
 if(D.ads.some(a=>a.v==shop()&&a.n.toLowerCase()==(v.n||"").toLowerCase())&&!S.dupok){e.stopPropagation();S.dupok=1;return toast("Une annonce identique existe déjà. Touchez Publier encore pour confirmer.")}
 S.dupok=0;setTimeout(()=>{if(S.view!="vendre"){delete D.draft;sv()}},900)},true);

/* ===== Mes annonces : vendu / réservé (51, 52) ; tableau de bord ; boutique (67, 71, 72, 75) ===== */
const a1=V.annonces;V.annonces=()=>a1().replace(/<button data-j="pause" data-v="(\d+)">/g,`<button data-l="sold" data-v="$1">Marquer vendu</button><button data-l="res" data-v="$1">Réserver</button><button data-j="pause" data-v="$1">`);
const t1=V.tableau;V.tableau=()=>t1()+`<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap"><button class="btn o" data-go="promos">${I("tick",16)} Codes promo</button><button class="btn o" data-go="portefeuille">${I("wallet",16)} Portefeuille</button></div>`;
const D7=["dim","lun","mar","mer","jeu","ven","sam"];
const openNow=s=>{const m=String(s).toLowerCase().match(/(lun|mar|mer|jeu|ven|sam|dim)\w*\s*[-–à]\s*(lun|mar|mer|jeu|ven|sam|dim)\w*[^\d]*(\d{1,2})\s*h\s*(\d{0,2})?\s*[-–à]\s*(\d{1,2})\s*h/);if(!m)return null;const a=D7.indexOf(m[1]),b=D7.indexOf(m[2]),d=new Date(),y=d.getDay(),t=d.getHours()+d.getMinutes()/60;return(a<=b?y>=a&&y<=b:y>=a||y<=b)&&t>=+m[3]&&t<+m[5]};
const b1=V.boutique;V.boutique=()=>{let h=b1();const n=S.rid,ac=Object.values(D.acct).find(a=>(a.boutique||a.nom)==n),l=P.filter(p=>p.v==n),av=l.length?l.reduce((a,p)=>a+p.s,0)/l.length:0;let tg="";
 if(ac&&ac.bh){const o=openNow(ac.bh);if(o!==null)tg+=`<span class="pl" style="background:${o?"#e6f6ec":"#fde8e8"};color:${o?"var(--ok)":"#e11d48"}">${o?"Ouvert maintenant":"Fermé"}</span> `}
 if(av>=4.7)tg+=`<span class="pl">${I("shield",14)} Vendeur de confiance</span>`;
 return h.replace("<h2>Les annonces de la boutique</h2>",`<div style="display:flex;gap:10px;flex-wrap:wrap;margin:14px 0;align-items:center">${tg}<button class="btn o" style="padding:10px 18px" data-l="cat" data-v="${esc(n)}">${I("file",16)} Catalogue PDF</button><button class="btn o" style="padding:10px 18px" data-l="qrb">${I("grid",16)} QR code</button></div><h2>Les annonces de la boutique</h2>`)};

/* ===== Panier : code promo, mode de paiement (65, 87-91) ===== */
const PAY=["À convenir","Orange Money","Moov Money","Wave","Coris Money","Paiement à la livraison","Acompte de 30 %"];
const c1=V.panier;V.panier=()=>{let h=c1();const ids=Object.keys(S.cart).filter(i=>prod(i));if(!ids.length)return h;const pr=S.promo,disc=pr?ids.reduce((a,i)=>{const p=prod(i);return p.v==pr.v?a+Math.round(p.p*S.cart[i]*pr.pct/100):a},0):0;
 h=h.replace(/(<div class="sm" style="border-top[^"]*"><span>Total<\/span><span style="color:var\(--ok\)">)([^<]*)/,(m,a,b)=>(disc?`<div class="sm"><span>Réduction</span><b style="color:var(--ok)">−${fmt(disc)}</b></div>`:"")+a+fmt(Math.max(0,+b.replace(/\D/g,"")-disc)));
 const blk=`<div style="display:grid;gap:14px;margin:6px 0 16px"><label class="fl">Code promo<div style="display:flex;gap:10px"><input class="fi" id="pcd" placeholder="Votre code" value="${pr?esc(pr.c):""}"><button class="btn o" style="padding:0 22px" data-l="pap">Appliquer</button></div></label>${pr?`<small style="color:var(--ok)">Code ${esc(pr.c)} : −${pr.pct} % sur les produits de ${esc(pr.v)}</small>`:""}<label class="fl">Mode de paiement souhaité<select class="fi" id="pmt">${PAY.map(x=>`<option ${S.pay==x?"selected":""}>${x}</option>`).join("")}</select></label><small style="color:var(--mut)">Le paiement se règle directement avec le vendeur : ce choix lui est transmis avec votre demande.</small></div>`;
 return h.replace('<label style="display:grid;gap:8px;font-weight:600;margin:14px 0 18px">Votre ville',blk+'<label style="display:grid;gap:8px;font-weight:600;margin:14px 0 18px">Votre ville')};
V.promos=()=>need(()=>{const m=D.promos.filter(x=>x.v==shop());return `${H1("Codes promo")}<p style="color:var(--mut);margin:0 0 18px">Offrez une réduction à vos clients.</p><div class="fc" style="max-width:520px;margin-bottom:18px"><div class="g2"><label class="fl">Code<input class="fi" id="pc1" placeholder="BIENVENUE"></label><label class="fl">Réduction (%)<input class="fi" id="pc2" type="number" min="1" max="90" placeholder="10"></label></div><button class="btn" style="justify-self:start" data-l="pcs">${I("plus",16)} Créer le code</button></div>`+(m.length?m.map(x=>`<div class="nt"><span class="ib2">${I("tick",20)}</span><div style="flex:1"><b>${esc(x.c)}</b> <span class="pl">−${x.pct} %</span><div style="color:var(--mut);font-size:.8rem">${x.on?"Actif":"Désactivé"}</div></div><button class="btn o" style="padding:9px 16px" data-l="pct" data-v="${x.c}">${x.on?"Désactiver":"Activer"}</button><button data-l="pcd" data-v="${x.c}" style="color:#e11d48" aria-label="Supprimer">${I("trash",16)}</button></div>`).join(""):empty("Aucun code promo","Créez un code pour attirer vos premiers clients.",""))});

/* ===== Commandes : facture, suivi, code de livraison, retour, litige, recommander, WhatsApp (78-84, 96) ===== */
const deco=()=>$$("#app .cb").forEach(c=>{if(c.querySelector(".xb"))return;const m=c.textContent.match(/N° ([A-Z]+-\d{4}-\d{4})/);if(!m)return;const o=D.orders.find(x=>x.no==m[1]);if(!o)return;const sel=S.view=="recues"||S.view=="tableau";
 let h=`<div class="xb" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px;font-size:.85rem"><button class="btn o" style="padding:9px 16px" data-l="inv" data-v="${o.no}">${I("file",15)} Facture</button>`;
 if(!sel)h+=`<button class="btn o" style="padding:9px 16px" data-l="again" data-v="${o.no}">${I("cart",15)} Recommander</button>`;
 h+=`<button class="btn o" style="padding:9px 16px" data-l="wa" data-v="${o.no}">${I("msg",15)} Prévenir sur WhatsApp</button>`;
 if(o.track)h+=`<span class="pl">Suivi : ${o.track}</span>`;if(!sel&&o.s=="Expédiée"&&o.code)h+=`<span class="pl">Code de livraison : <b>${o.code}</b></span>`;if(o.pay)h+=`<span class="pl">Paiement : ${esc(o.pay)}</span>`;
 if(!sel&&o.s=="Terminée")h+=o.s2?`<span class="pl">${o.s2}</span>`:`<button data-l="ret" data-v="${o.no}" style="color:var(--pri);font-weight:600">Demander un retour</button><button data-l="dis" data-v="${o.no}" style="color:#e11d48;font-weight:600">Ouvrir un litige</button>`;
 c.insertAdjacentHTML("beforeend",h+"</div>")});
const inv=o=>`<h1>Facture ${o.no}</h1><p>${BRAND} — ${o.d}</p><p><b>Vendeur :</b> ${esc(o.v)}<br><b>Client :</b> ${esc(o.b||(D.user&&D.user.nom)||"Client")}<br><b>Paiement :</b> ${esc(o.pay||"à convenir")}</p><table><tr><th>Désignation</th><th>Qté</th><th>Prix unitaire</th><th>Total</th></tr>${o.l.map(x=>`<tr><td>${esc(x.n)}</td><td>${x.q}</td><td>${fmt(x.p)}</td><td>${fmt(x.p*x.q)}</td></tr>`).join("")}</table><h2>Total : ${fmt(o.t)}</h2><p style="color:#64748b;font-size:12px">Document généré par ${BRAND}.</p>`;

/* ===== Portefeuille vendeur (92-94) ===== */
V.portefeuille=()=>need(()=>{const done=D.orders.filter(o=>o.v==shop()&&o.s=="Terminée"),brut=done.reduce((a,o)=>a+o.t,0),com=Math.round(brut*D.cfg.com/100),net=brut-com,out=D.wd.filter(w=>w.v==shop()).reduce((a,w)=>a+w.a,0);
 return `${H1("Portefeuille")}<p style="color:var(--mut);margin:0 0 18px">Suivi comptable de vos ventes terminées. Aucun transfert d’argent réel n’est effectué par ce site.</p><div class="kp">${[["Ventes terminées",fmt(brut)],[`Commission (${D.cfg.com} %)`,"−"+fmt(com)],["Net à recevoir",fmt(net)],["Solde disponible",fmt(net-out)]].map(([l,v])=>`<div>${I("wallet",22)}<b style="font-size:1.4rem">${v}</b><small>${l}</small></div>`).join("")}</div><div class="fc" style="max-width:520px;margin-bottom:18px"><label class="fl">Montant du retrait (F)<input class="fi" id="wda" type="number" min="1000" placeholder="25000"></label><button class="btn" style="justify-self:start" data-l="wd">Demander un retrait</button></div>`+(D.wd.filter(w=>w.v==shop()).map(w=>`<div class="nt"><span class="ib2">${I("wallet",20)}</span><div style="flex:1"><b>${fmt(w.a)}</b><div style="color:var(--mut);font-size:.8rem">${w.d}</div></div><span class="pl">${w.s}</span></div>`).join("")||"")});

/* ===== Liste de souhaits partageable (85), favoris, notifications, compte, admin ===== */
const fv=V.favs;V.favs=()=>fv()+(S.fav.length?`<p style="margin-top:22px"><button class="btn o" data-l="wsh">${I("share",16)} Partager ma liste</button></p>`:"");
V.liste=()=>{const l=(S.wl||[]).map(prod).filter(Boolean);return H1("Liste partagée")+`<p style="color:var(--mut);margin:0 0 18px">Une sélection de produits partagée avec vous.</p>`+(l.length?`<div class="pg">${l.map(card).join("")}</div><p style="margin-top:20px"><button class="btn" data-l="wall">${I("heart",16)} Tout ajouter à mes favoris</button></p>`:empty("Liste vide","Cette liste ne contient aucun produit disponible.",exploreBtn))};
const nt=V.notifs;V.notifs=()=>{let h=nt();if(window.Notification&&Notification.permission!="granted")h=h.replace(/(<div class="tb">)/,`<p style="margin:0 0 14px"><button class="btn o" data-l="ntf">${I("bell",16)} Activer les notifications du navigateur</button> <small style="color:var(--mut)">Elles s’affichent quand le site est ouvert.</small></p>$1`);return h};
const cp=V.compte;V.compte=()=>cp()+`<h2>Sauvegarde</h2><div class="cb" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><button class="btn o" data-l="exp">${I("file",16)} Exporter mes données</button><button class="btn o" data-l="imp">${I("plus",16)} Importer une sauvegarde</button><input id="impf" type="file" accept="application/json" hidden></div>`;
const ad=V.admin;V.admin=()=>{let h=ad();if(S.at=="Réglages"&&D.user&&D.user.role.startsWith("Admin"))h+=`<div class="cb" style="margin-top:18px"><label class="fl">Commission de la plateforme (%)<input class="fi" id="cfc" type="number" min="0" max="50" value="${D.cfg.com}"></label><label class="fl" style="margin-top:14px">Mots interdits dans les annonces (séparés par des virgules)<textarea class="fi" id="cfx" style="min-height:70px">${esc(D.cfg.ban)}</textarea></label><button class="btn" style="margin-top:16px" data-l="adm">${I("tick",16)} Enregistrer</button></div>`;return h};

/* ===== Liste / grille, tendances, badges, notifications navigateur, installation ===== */
const deco2=()=>{
 $$(".card[data-p]").forEach(c=>{const p=prod(c.dataset.p);if(p&&(p.sold||p.res)&&!c.querySelector(".bx")){c.firstElementChild.insertAdjacentHTML("beforeend",`<span class="badge bx" style="top:auto;bottom:10px;left:auto;right:10px;background:#475569">${p.sold?"Vendu":"Réservé"}</span>`);if(p.sold)c.style.opacity=.6}});
 if((S.view=="search"||S.view=="rayon")&&$$("#app .pg").length&&!$$("#vw").length){const pg=document.querySelector("#app .pg");pg.insertAdjacentHTML("beforebegin",`<div id="vw" style="display:flex;justify-content:flex-end;gap:6px;margin-bottom:10px"><button data-l="lv" data-v="0" class="opt ${D.lv?"":"on"}" aria-label="Grille" style="padding:8px 12px">${I("grid",18)}</button><button data-l="lv" data-v="1" class="opt ${D.lv?"on":""}" aria-label="Liste" style="padding:8px 12px">${I("list",18)}</button></div>`)}
 $$("#app .pg").forEach(x=>x.classList.toggle("lv",!!D.lv&&(S.view=="search"||S.view=="rayon")));
 if(S.view=="home"&&!$$("#tend").length){const h2=$$("#app h2").find(h=>/Nouveautés/.test(h.textContent));if(h2){const t=[...P].sort((a,b)=>((D.stats&&D.stats[b.id]?D.stats[b.id].v:0)*10+b.s)-((D.stats&&D.stats[a.id]?D.stats[a.id].v:0)*10+a.s)).slice(0,4);h2.insertAdjacentHTML("beforebegin",`<h2 id="tend">Tendances de la semaine</h2><div class="grid">${t.map(card).join("")}</div>`)}}
 if(S.ip&&$$("#side").length&&!$$("#inst").length)document.getElementById("side").insertAdjacentHTML("beforeend",`<button class="si" id="inst" data-l="inst"><i>${I("plus",20)}</i>Installer l’application</button>`)};
const css=document.createElement("style");css.textContent=".pg.lv{grid-template-columns:1fr!important}.pg.lv .card{display:grid;grid-template-columns:190px 1fr;align-items:center}.pg.lv .card>div:first-child img{aspect-ratio:1}@media print{#side,#rp,.top,.bn,.pab,#sgl,.lnk{display:none!important}.shell{display:block}.shell main{max-width:none}}";document.head.append(css);
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();S.ip=e;deco2()});
const ntf=()=>{const n=D.log.length;if(S.ln!=null&&n>S.ln&&window.Notification&&Notification.permission=="granted"){try{new Notification(BRAND,{body:D.log[0].t})}catch(e){}}S.ln=n};setInterval(ntf,3000);
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});

const r0=render;render=function(){r0();setHash();seo();deco();deco2();fix();ntf()};
new MutationObserver(()=>{deco();deco2()}).observe(document.getElementById("app"),{childList:true,subtree:true});

/* ===== Gestionnaire d'actions ===== */
const cpy=t=>{try{navigator.clipboard.writeText(t)}catch(e){}};
document.addEventListener("click",e=>{
 const q=e.target.closest('[data-y="st"]');if(q){const[i,s]=q.dataset.v.split("|"),o=D.orders[i];if(o&&s=="Expédiée"){o.track="BF"+Date.now().toString(36).toUpperCase().slice(-7);o.code=String(1000+Math.floor(Math.random()*9000));sv()}
  if(o&&s=="Terminée"&&o.code){e.stopPropagation();dlg2("Confirmer la livraison",`<p style="color:var(--mut);margin-bottom:14px">Demandez au client le code de livraison à 4 chiffres affiché dans sa commande.</p><label class="fl">Code de livraison<input class="fi" id="lcd" inputmode="numeric" maxlength="4"></label><button class="btn" data-l="fin" data-v="${i}">Terminer la commande</button>`);return}}
 const t=e.target.closest("[data-l]");if(!t)return;const l=t.dataset.l,v=t.dataset.v;
 if(l=="sg"){document.getElementById("q").value=v;S.q=v;rec(v);sg.style.display="none";S.sl=8;go("search")}
 else if(l=="sfs"){const f=S.f=S.f||{};if(g("fmn")!==undefined&&document.getElementById("fmn")){f.min=g("fmn");f.max=g("fmx");f.ville=g("fvl");f.note=g("fnt")}const n=g("sfn").trim()||"Mes filtres";D.sf.push({n,f:JSON.parse(JSON.stringify(f))});sv();toast("Filtres enregistrés");render_keep()}
 else if(l=="sfa"){S.f=JSON.parse(JSON.stringify(D.sf[v].f));S.sl=8;go("search")}else if(l=="sfd"){D.sf.splice(+v,1);sv();render_keep()}
 else if(l=="qr"||l=="qrb"){const u=location.href;dlg2("QR code",`<div style="display:grid;justify-items:center;gap:14px">${qr(u)}<small style="color:var(--mut);text-align:center">Scannez pour ouvrir ${l=="qr"?"cette annonce":"cette boutique"}</small></div>`)}
 else if(l=="print")window.print();
 else if(l=="qaa"){if(!D.user){S.next="produit";return go("connexion")}const x=g("qai").trim();if(!x)return;(D.qa[v]=D.qa[v]||[]).push({q:x,by:D.user.nom,a:"",ts:Date.now()});sv();toast("Question envoyée");render_keep()}
 else if(l=="qar"){const[id,i]=v.split("|"),x=g("qr"+i).trim();if(!x)return;D.qa[id][i].a=x;note("Réponse publiée sur "+prod(id).n);sv();render_keep()}
 else if(l=="dr"){S.pv=Object.assign({step:2,imgs:[]},D.draft);render()}else if(l=="drx"){delete D.draft;sv();render_keep()}
 else if(l=="tp"){S.pv=Object.assign({step:2,imgs:[]},D.tpl[v].f);render()}
 else if(l=="tps"){dlg2("Enregistrer comme modèle",`<label class="fl">Nom du modèle<input class="fi" id="tpn" placeholder="Ex. Pagne wax 6 yards"></label><button class="btn" data-l="tpv">Enregistrer</button>`)}
 else if(l=="tpv"){const s=S.pv||{};D.tpl.push({name:g("tpn")||"Modèle",f:{r:s.r,n:g("pfn")||s.n,p:g("pfp")||s.p,c:s.c,d:g("pfd")||s.d,t:s.t,g:s.g,min:s.min,stock:s.stock,a:s.a}});sv();document.getElementById("dg").close();toast("Modèle enregistré")}
 else if(l=="sold"||l=="res"){const a=D.ads.find(x=>x.id==v);if(a){if(l=="sold"){a.sold=!a.sold;a.res=false}else{a.res=!a.res;a.sold=false}sv();render_keep()}}
 else if(l=="cat"){const n=v,li=P.filter(p=>p.v==n);printDoc(`<h1>${esc(n)}</h1><p>Catalogue ${BRAND} — ${new Date().toLocaleDateString("fr-FR")}</p><table><tr><th>Produit</th><th>Rayon</th><th>Prix</th><th>Détails</th></tr>${li.map(p=>`<tr><td>${esc(p.n)}</td><td>${rn(p.r)}</td><td>${fmt(p.p)}</td><td>${Object.entries(p.a||{}).slice(0,4).map(([k,x])=>k+" : "+x).join(", ")}</td></tr>`).join("")}</table>`)}
 else if(l=="pap"){const c=g("pcd").trim().toLowerCase(),ids=Object.keys(S.cart).map(prod).filter(Boolean),m=D.promos.find(x=>x.on&&x.c.toLowerCase()==c&&ids.some(p=>p.v==x.v));if(!m)return toast("Code invalide pour ces produits");S.promo={c:m.c,pct:m.pct,v:m.v};toast("Code appliqué");render_keep()}
 else if(l=="pcs"){const c=g("pc1").trim().toUpperCase(),p=+g("pc2");if(!c||!(p>0&&p<=90))return toast("Code et réduction (1 à 90 %) requis");D.promos.push({c,pct:p,v:shop(),on:1});sv();render_keep()}
 else if(l=="pct"){const x=D.promos.find(y=>y.c==v&&y.v==shop());if(x){x.on=!x.on;sv();render_keep()}}else if(l=="pcd"){D.promos=D.promos.filter(y=>!(y.c==v&&y.v==shop()));sv();render_keep()}
 else if(l=="inv"){printDoc(inv(D.orders.find(o=>o.no==v)))}
 else if(l=="again"){D.orders.find(o=>o.no==v).l.forEach(x=>{const p=P.find(y=>y.n==x.n);if(p)S.cart[p.id]=(S.cart[p.id]||0)+x.q});save();badges();toast("Articles remis dans le panier");go("panier")}
 else if(l=="wa"){const o=D.orders.find(x=>x.no==v),ac=Object.values(D.acct).find(a=>(a.boutique||a.nom)==o.v),ph=((ac&&ac.wa)||"").replace(/\D/g,"")||WA;window.open(`https://wa.me/${ph}?text=${encodeURIComponent(`Bonjour, au sujet de la commande ${o.no} (${o.l.map(x=>x.q+"× "+x.n).join(", ")}).`)}`,"_blank")}
 else if(l=="ret"||l=="dis"){const o=D.orders.find(x=>x.no==v);o.s2=l=="ret"?"Retour demandé":"Litige ouvert";if(l=="dis")D.reports.push({n:"Commande "+o.no,m:"Litige avec "+o.v,det:"",d:new Date().toLocaleDateString("fr-FR")});note(o.s2+" : "+o.no);sv();render_keep()}
 else if(l=="fin"){const o=D.orders[v];if(g("lcd").trim()!=o.code)return toast("Code incorrect");o.s="Terminée";note("Livraison confirmée : "+o.no);sv();document.getElementById("dg").close();render_keep()}
 else if(l=="wd"){const a=+g("wda");if(!(a>=1000))return toast("Montant minimum : 1 000 F");D.wd.push({v:shop(),a,d:new Date().toLocaleDateString("fr-FR"),s:"Demandé"});note("Retrait demandé : "+fmt(a));sv();render_keep()}
 else if(l=="wsh"){const u=location.href.split("#")[0]+"#w-"+S.fav.join("-");cpy(u);toast("Lien de votre liste copié")}
 else if(l=="wall"){(S.wl||[]).forEach(id=>{if(!S.fav.includes(id))S.fav.push(id)});save();toast("Ajouté à vos favoris");go("favs")}
 else if(l=="ntf"){Notification.requestPermission().then(()=>render_keep())}
 else if(l=="exp"){const b=new Blob([JSON.stringify({D,cart:S.cart,fav:S.fav})],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=BRAND+"-sauvegarde.json";a.click()}
 else if(l=="imp")document.getElementById("impf").click();
 else if(l=="adm"){D.cfg.com=Math.max(0,+g("cfc")||0);D.cfg.ban=g("cfx");sv();toast("Réglages enregistrés")}
 else if(l=="lv"){D.lv=v=="1";sv();$$("#vw").forEach(x=>x.remove());deco2()}
 else if(l=="inst"&&S.ip){S.ip.prompt()}});
document.addEventListener("change",e=>{const t=e.target;
 if(t.id=="impf"&&t.files[0]){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);Object.assign(D,j.D);S.cart=j.cart||{};S.fav=j.fav||[];sv();save();location.reload()}catch(x){toast("Fichier de sauvegarde invalide")}};r.readAsText(t.files[0])}
 else if(t.id=="pmt")S.pay=t.value});
document.addEventListener("click",e=>{if(!e.target.closest("#mic"))return;const r=new SR();r.lang="fr-FR";r.onresult=x=>{const q=x.results[0][0].transcript;S.q=q;rec(q);go("search")};r.onerror=()=>toast("Micro indisponible");r.start()});
Object.assign(window.MBF,{dlg2,printDoc,qr});route();render();
})();
