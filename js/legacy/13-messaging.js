(()=>{
const{V,D,sv,note,esc,need}=window.MBF;
D.ctx=D.ctx||{};D.unread=D.unread||{};
Object.values(D.msgs).forEach(m=>m.forEach(x=>{if(!x.ts)x.ts=Date.now()}));sv();
const ini=n=>n[0].toUpperCase()+(n[1]||"").toLowerCase(),hm=t=>new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
const day=t=>{const d=new Date(t),n=new Date(),y=new Date(n-864e5);return d.toDateString()==n.toDateString()?"AUJOURD’HUI":d.toDateString()==y.toDateString()?"HIER":d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"}).toUpperCase()};
const st=document.createElement("style");
st.textContent=`.bd{background:var(--pri);color:#fff;border-radius:99px;min-width:22px;padding:2px 8px;font-size:.72rem;font-weight:700;text-align:center;display:inline-block}
.cr{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px 22px;display:flex;gap:16px;align-items:center;margin-bottom:14px;cursor:pointer}.cr:hover{box-shadow:0 8px 24px #1f4fe01c}
.av3{width:62px;height:62px;border-radius:50%;background:var(--soft);color:var(--pri);display:grid;place-items:center;font-size:1.2rem;flex:none}
.dl{font-size:.72rem;font-weight:700;color:var(--mut);margin:18px 6px 10px}.tx{color:var(--mut);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.8rem;margin-top:6px}
.cvw{background:var(--card);border:1px solid var(--line);border-radius:24px;overflow:hidden;max-width:900px}.cvh{display:flex;align-items:center;gap:14px;padding:16px 20px;border-bottom:1px solid var(--line)}
.cvb{background:var(--bg);padding:22px;display:grid;gap:14px;min-height:320px;align-content:start}
.mb{padding:14px 18px;border-radius:22px;max-width:76%;font-size:.9rem;line-height:1.5}.mb small{display:flex;justify-content:flex-end;gap:6px;margin-top:6px;font-size:.7rem;opacity:.75}
.mb.me{justify-self:end;background:linear-gradient(120deg,#1f4fe0,#4f7bff);color:#fff}.mb.th{background:var(--card);border:1px solid var(--line)}.mb img{max-width:240px;border-radius:14px;margin-bottom:6px}
.qk{display:flex;gap:10px;flex-wrap:wrap;padding:14px 20px 0}.qk button{padding:10px 18px;border-radius:99px;border:1px solid var(--line);background:var(--card);font-size:.8rem}
.cp2{display:flex;gap:10px;align-items:center;padding:14px 20px 18px}.cp2 input{flex:1;padding:14px 20px;border-radius:16px;border:1px solid var(--line);background:var(--card);color:var(--tx);font:inherit;outline:0}.cp2>button{color:var(--pri)}.cp2 .sd{width:50px;height:50px;border-radius:16px;background:var(--pri);color:#fff;display:grid;place-items:center}`;
document.head.append(st);

const clist=()=>{const q=(S.cq||"").toLowerCase(),k=Object.keys(D.msgs).map(v=>({v,z:D.msgs[v][D.msgs[v].length-1]})).filter(x=>x.z&&(x.v+x.z.t).toLowerCase().includes(q)).sort((a,b)=>b.z.ts-a.z.ts);
 if(!k.length)return empty("Aucune conversation","Ouvrez une fiche produit et touchez « Discuter » pour écrire à un vendeur.",exploreBtn);
 let g="",h="";k.forEach(x=>{const d=day(x.z.ts),u=D.unread[x.v]||0;if(d!=g){g=d;h+=`<div class="dl">${d}</div>`}h+=`<div class="cr" data-m="open" data-v="${esc(x.v)}"><b class="av3">${ini(x.v)}</b><div style="flex:1;min-width:0"><div>${esc(x.v)} <span style="color:var(--ok)">${I("check",13)}</span></div><small class="tx">${x.z.img?"Photo":x.z.aud?"Message vocal":x.z.doc?"Document":esc(x.z.t)}</small></div><div style="text-align:right"><small style="color:var(--mut)">${hm(x.z.ts)}</small>${u?`<div><span class="bd">${u}</span></div>`:""}</div></div>`});return h};
V.messages=()=>need(()=>`<h1 style="font-size:2rem;font-weight:800;letter-spacing:-.02em">Messagerie</h1><p style="color:var(--mut);margin:2px 0 20px">Vos échanges, vos bonnes affaires.</p><div class="search" style="max-width:none;margin-bottom:6px;padding-left:20px;background:var(--card)">${I("search",18)}<input id="cq" placeholder="Rechercher une conversation" value="${esc(S.cq||"")}" aria-label="Rechercher une conversation"></div><div id="cl2">${clist()}</div>`);
V.chat=()=>need(()=>{const v=S.rid,m=D.msgs[v]||[],p=D.ctx[v]&&prod(D.ctx[v]);D.unread[v]=0;sv();
 return `<div class="cvw"><div class="cvh"><button data-go="messages" aria-label="Retour">${I("back",20)}</button><b class="av3" style="width:38px;height:38px;font-size:.8rem">${ini(v)}</b><div><b>${esc(v)}</b> <span style="color:var(--ok)">${I("check",13)}</span><br><small style="color:var(--ok);font-size:.72rem">En ligne · Répond généralement en 1 h</small></div></div>
 ${p?`<div style="padding:12px 14px"><div class="cr" style="margin:0;cursor:default;padding:14px 16px" ><img src="${A(`assets/produits/${p.i}.webp`)}" style="width:68px;height:68px;border-radius:12px;object-fit:cover;background:var(--soft)" alt=""><div><div>${esc(p.n)}</div><b style="color:var(--ok);font-size:1.1rem">${fmt(p.p)}</b></div></div></div>`:""}
 <div class="cvb"><div style="text-align:center;font-size:.72rem;color:var(--mut)">Aujourd’hui</div>${m.map(x=>`<div class="mb ${x.me?"me":"th"}">${x.img?`<img src="${x.img}" alt="">`:""}${x.t?esc(x.t):""}${x.aud?`<audio controls src="${x.aud}" style="max-width:240px"></audio>`:""}${x.doc?`<a href="${x.doc.d}" download="${esc(x.doc.n)}" style="text-decoration:underline">${esc(x.doc.n)}</a>`:""}<small>${hm(x.ts)}${x.me?I("checks",14):""}</small></div>`).join("")||'<div style="text-align:center;color:var(--mut)">Écrivez votre premier message.</div>'}</div>
 <div class="qk">${["Quel est le prix ?","Est-ce disponible ?","Livrez-vous à ma ville ?"].map(q=>`<button data-m="q" data-v="${q}">${q}</button>`).join("")}</div>
 <div class="cp2"><button data-m="img" aria-label="Envoyer une photo">${I("imgplus",24)}</button><input id="mt" placeholder="Votre message..." aria-label="Votre message"><button class="sd" data-m="send" aria-label="Envoyer">${I("send",20)}</button><input id="mf" type="file" accept="image/*" hidden></div></div>
 <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap"><button class="btn o" data-m="devis">${I("file",16)} Envoyer un devis</button><button class="btn o" data-m="prix">${I("wallet",16)} Proposer un prix</button></div>`});

function reply(v,t){const p=D.ctx[v]&&prod(D.ctx[v]);let r="Bonjour, merci pour votre message. Je vous réponds dans un instant.";
 if(/prix/i.test(t))r=p?`Le prix est de ${fmt(p.p)}. Nous proposons aussi un prix de gros à partir de 10 pièces.`:"Dites-moi quel produit vous intéresse et je vous donne le prix.";
 else if(/dispo/i.test(t))r="Oui, il est disponible.";else if(/livr/i.test(t))r=`Oui, nous livrons à ${D.ville}.`;else if(/devis/i.test(t))r="Bien reçu, je prépare le devis et je vous l’envoie.";
 const ac=Object.values(D.acct).find(a=>(a.boutique||a.nom)==v);if(ac&&ac.ar)r=ac.ar;D.msgs[v].push({me:0,t:r,ts:Date.now()});const here=S.view=="chat"&&S.rid==v;if(!here)D.unread[v]=(D.unread[v]||0)+1;note("Nouveau message de "+v);sv();if(here)render_keep();sbadge()}
function push(v,t,img){(D.msgs[v]=D.msgs[v]||[]).push({me:1,t,ts:Date.now(),img});sv();render_keep();setTimeout(()=>reply(v,t||"photo"),1300)}
function sbadge(){const n=Object.values(D.unread).reduce((a,b)=>a+b,0),b=document.querySelector('#side .si[data-go="messages"]');if(!b)return;const o=b.querySelector(".bd");if(o)o.remove();if(n)b.insertAdjacentHTML("beforeend",`<span class="bd" style="margin-left:auto">${n}</span>`)}
const r0=render;render=function(){r0();sbadge()};
document.addEventListener("click",e=>{const c=e.target.closest('[data-x="chat"]');if(c&&S.view=="produit"){D.ctx[c.dataset.v]=S.rid;sv()}},true);
document.addEventListener("click",e=>{const t=e.target.closest("[data-m]");if(!t)return;const m=t.dataset.m,v=S.rid,i=document.getElementById("mt");
 if(m=="open")go("chat",t.dataset.v);
 else if(m=="send"){const x=i.value.trim();if(x)push(v,x)}
 else if(m=="q")push(v,t.dataset.v);
 else if(m=="devis"||m=="prix"){const p=D.ctx[v]&&prod(D.ctx[v]);i.value=m=="devis"?`Bonjour, pouvez-vous m’envoyer un devis pour ${p?p.n:"ce produit"} ?`:`Je vous propose ___ F pour ${p?p.n:"ce produit"}.`;i.focus()}
 else if(m=="img")document.getElementById("mf").click()});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.id=="mt"){const x=e.target.value.trim();if(x)push(S.rid,x)}});
document.addEventListener("input",e=>{if(e.target.id=="cq"){S.cq=e.target.value;$("#cl2").innerHTML=clist()}});
document.addEventListener("change",e=>{if(e.target.id!="mf"||!e.target.files[0])return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);push(S.rid,"",c.toDataURL("image/webp",.75))};im.src=r.result};r.readAsDataURL(e.target.files[0])});
sbadge();
})();
