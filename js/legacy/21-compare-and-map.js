(()=>{
const{V,D,sv,note,esc,need,shop,dlg2}=window.MBF;
const g=i=>(document.getElementById(i)||{}).value||"",$$=s=>[...document.querySelectorAll(s)],hs=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const H1=t=>`<h1 style="font-size:2rem;font-weight:800;letter-spacing:-.02em;margin-bottom:6px">${t}</h1>`;
D.rs=D.rs||{};D.ph=D.ph||{};D.pa=D.pa||{};

/* ===== Position, distance, quartiers, carte (31-35) ===== */
const CT={Ouagadougou:[12.3714,-1.5197],"Bobo-Dioulasso":[11.1771,-4.2979],Koudougou:[12.2527,-2.3627],Banfora:[10.6333,-4.7667],Ouahigouya:[13.5828,-2.4216]};
const QT={Ouagadougou:["Gounghin","Ouaga 2000","Zogona","Patte d'Oie","Tampouy","Dassasgho","Karpala","Pissy"],"Bobo-Dioulasso":["Accart-Ville","Colma","Sarfalao","Dafra","Lafiabougou","Bindougousso"],Koudougou:["Secteur 1","Secteur 5","Issouka"],Banfora:["Centre-ville","Sogossagasso"],Ouahigouya:["Zouma","Baloum"]};
const geoq=p=>{if(p.qt)return p.qt;const l=QT[p.c]||["Centre"];return l[hs(p.id+"q")%l.length]};
const pos=p=>{if(p.lat!=null)return[p.lat,p.lon];const c=CT[p.c]||BF_XY[p.c]||CT.Ouagadougou,h=hs(p.id+"g");return[c[0]+((h%1000)-500)/12000,c[1]+(((h>>10)%1000)-500)/12000]};
const hav=(a,b)=>{const r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dn=r(b[1]-a[1]),x=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const dist=p=>S.geo?hav([S.geo.lat,S.geo.lon],pos(p)):hav(CT[D.ville]||BF_XY[D.ville]||CT.Ouagadougou,pos(p));
Object.assign(window.MBF,{dist,geoq});
const f1=V.filtres;V.filtres=()=>{const f=S.f=S.f||{},vl=f.ville||D.ville,qs=QT[vl]||[];
 const blk=`<h2>Autour de moi</h2><div class="cb"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn o" data-l="gps">${I("pin",16)} Utiliser ma position</button><span style="color:var(--mut);font-size:.85rem">${S.geo?"Position GPS active":`Distance estimée depuis ${esc(D.ville)}`}</span><button class="btn o" data-go="carte" style="margin-left:auto">${I("grid",16)} Voir la carte</button></div><label class="fl" style="margin-top:16px">Distance maximale : <b id="kmv">${f.km?f.km+" km":"illimitée"}</b><input id="fkm" type="range" min="0" max="500" step="5" value="${f.km||0}"></label><label class="fl" style="margin-top:14px">Quartier<select class="fi" id="fqt"><option value="">Tous les quartiers</option>${qs.map(x=>`<option ${f.q==x?"selected":""}>${esc(x)}</option>`).join("")}</select></label></div>`;
 return f1().replace("<h2>Mes filtres enregistrés</h2>",blk+"<h2>Mes filtres enregistrés</h2>")};
V.carte=()=>{const W=640,Hh=560,pr=(la,lo)=>[(lo+5.6)/8.2*W,(15.2-la)/5.9*Hh],ct=Object.keys(CT).map(n=>({n,c:P.filter(p=>p.c==n).length,xy:pr(...CT[n])}));
 return `${H1("Carte des annonces")}<p style="color:var(--mut);margin:0 0 18px">Carte schématique : touchez une ville pour voir ses annonces.</p><div class="cb" style="padding:10px"><svg viewBox="0 0 ${W} ${Hh}" style="width:100%;max-width:720px;display:block;margin:auto"><rect width="${W}" height="${Hh}" rx="22" fill="var(--soft)"/>${ct.map(c=>`<g data-l="city" data-v="${esc(c.n)}" style="cursor:pointer"><circle cx="${c.xy[0]}" cy="${c.xy[1]}" r="${14+Math.min(c.c,30)}" fill="#1f4fe0" opacity=".18"/><circle cx="${c.xy[0]}" cy="${c.xy[1]}" r="8" fill="#1f4fe0"/><text x="${c.xy[0]}" y="${c.xy[1]-24-Math.min(c.c,30)}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${esc(c.n)}</text><text x="${c.xy[0]}" y="${c.xy[1]+30+Math.min(c.c,30)}" text-anchor="middle" font-size="13" fill="#64748b">${c.c} annonce${c.c>1?"s":""}</text></g>`).join("")}</svg></div>`};

/* ===== Galerie : plusieurs photos, zoom au pincement (37, 38) ===== */
const p2=V.produit;V.produit=()=>{let h=p2();const p=prod(S.rid);if(!p)return h;rec();S.gal=p.ph&&p.ph.length?p.ph:null;
 if(S.gal){h=h.replace(/<img id="gm" src="[^"]*"/,`<img id="gm" src="${S.gal[0]}"`).replace(/<div class="th">[\s\S]*?<\/div><\/div>/,`<div class="th">${S.gal.map((x,i)=>`<img src="${x}" data-w="gal" data-v="=${i}" class="${i?"":"on"}" alt="">`).join("")}</div></div>`)}
 const hist=D.ph[p.id]||[],pts=hist.map(x=>x[1]),mn=Math.min(...pts),mx=Math.max(...pts);
 const sp=pts.length>1?`<svg viewBox="0 0 240 70" style="width:240px;height:70px"><polyline fill="none" stroke="#1f4fe0" stroke-width="3" stroke-linejoin="round" points="${pts.map((v,i)=>`${6+i*(228/(pts.length-1))},${mx==mn?35:62-(v-mn)/(mx-mn)*54}`).join(" ")}"/></svg><div style="color:var(--mut);font-size:.8rem">De ${fmt(pts[0])} à ${fmt(pts[pts.length-1])} depuis le ${new Date(hist[0][0]).toLocaleDateString("fr-FR")}</div>`:`<p style="color:var(--mut)">Prix stable à ${fmt(p.p)} depuis le ${new Date((hist[0]||[Date.now()])[0]).toLocaleDateString("fr-FR")}.</p>`;
 h=h.replace("<h2>Description</h2>",`<h2>Historique du prix</h2>${sp}<h2>Description</h2>`);
 const tg=together(p);if(tg.length)h=h.replace("<h2>Produits similaires</h2>",`<h2>Souvent achetés ensemble</h2><div class="pg">${tg.map(card).join("")}</div><p style="margin-top:14px"><button class="btn" data-l="tgall" data-v="${[p,...tg].map(x=>x.id).join(",")}">${I("cart",16)} Ajouter les ${tg.length+1} au panier</button></p><h2>Produits similaires</h2>`);
 return h.replace(/(Signaler<\/button>)/,`$1<button data-l="shimg">${I("share",18)} Image de partage</button>`)};
const PAIR={telephones:"accessoires-tel",ordinateurs:"accessoires-tel","tv-audio":"gadgets",gadgets:"accessoires-tel","jeux-video":"tv-audio","mode-femme":"sacs-bijoux","mode-homme":"chaussures","tissus-pagnes":"mode-femme",meubles:"deco-linge",electromenager:"cuisine"};
const together=p=>{const c={};D.orders.forEach(o=>{const n=o.l.map(x=>x.n);if(n.includes(p.n))n.forEach(x=>{if(x!=p.n)c[x]=(c[x]||0)+1})});let l=Object.keys(c).sort((a,b)=>c[b]-c[a]).map(n=>P.find(x=>x.n==n)).filter(Boolean);if(l.length<3)l=[...l,...P.filter(x=>x.r==PAIR[p.r]&&x.id!=p.id&&!l.includes(x))];return l.slice(0,3)};
let pz=1,pd=0;
document.addEventListener("click",e=>{const t=e.target.closest('[data-w="gal"]');if(!t||!S.gal)return;e.stopPropagation();const n=S.gal.length,v=t.dataset.v;S.gi=v[0]=="="?+v.slice(1):(S.gi+ +v+n)%n;document.getElementById("gm").src=S.gal[S.gi];$$(".th img").forEach((x,k)=>x.classList.toggle("on",k==S.gi))},true);
document.addEventListener("touchmove",e=>{const im=document.querySelector("#zm img");if(!im||e.touches.length!=2)return;const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pd)pz=Math.min(5,Math.max(1,pz*d/pd));pd=d;im.style.transform=`scale(${pz})`;e.preventDefault()},{passive:false});
document.addEventListener("touchend",()=>{pd=0});
document.addEventListener("wheel",e=>{const im=document.querySelector("#zm img");if(!im)return;pz=Math.min(5,Math.max(1,pz*(e.deltaY<0?1.12:.89)));im.style.transform=`scale(${pz})`;e.preventDefault()},{passive:false});
document.addEventListener("dblclick",e=>{const im=e.target.closest("#zm img");if(im){pz=pz>1?1:2.5;im.style.transform=`scale(${pz})`}});

/* ===== Prix : historique et alertes de baisse (48, 49) ; alertes de recherche (27) ===== */
let chg=0;function rec(){P.forEach(p=>{const h=D.ph[p.id]=D.ph[p.id]||[],l=h[h.length-1];if(!l){h.push([Date.now(),p.p]);chg=1}else if(l[1]!=p.p){h.push([Date.now(),p.p]);chg=1;if(D.prix&&D.prix[p.id]&&p.p<D.prix[p.id]&&!D.pa[p.id+"|"+p.p]){D.pa[p.id+"|"+p.p]=1;note(`Baisse de prix : ${p.n} (de ${fmt(l[1])} à ${fmt(p.p)})`)}}});if(chg){chg=0;sv()}}
function alerts(){(D.rech||[]).forEach(q=>{const m=P.filter(p=>(p.n+" "+rn(p.r)).toLowerCase().includes(String(q).toLowerCase())).map(p=>p.id),old=D.rs[q];if(old)m.filter(id=>!old.includes(id)).forEach(id=>note(`Nouvelle annonce pour « ${q} » : ${prod(id).n}`));D.rs[q]=m});sv()}

/* ===== Comparateur jusqu'à 4 produits, différences surlignées (50) ===== */
V.compare=()=>{const l=D.cmp.map(prod).filter(Boolean);if(!l.length)return H1("Comparateur")+empty("Rien à comparer","Ouvrez un produit et touchez « Comparer » (4 produits maximum).",exploreBtn);
 const keys=[...new Set(l.flatMap(p=>Object.keys(p.a||{})))],rows=[["Prix",p=>p.p,p=>fmt(p.p)],["Vendeur",p=>p.v],["Ville",p=>p.c],["Note",p=>p.s],["Rayon",p=>rn(p.r)],["État",p=>p.t||"Neuf"],...keys.map(k=>[k,p=>(p.a||{})[k]||"—"])],best=Math.min(...l.map(p=>p.p));
 return `${H1("Comparateur")}<p style="color:var(--mut);margin:0 0 16px">Les cellules en jaune signalent une différence entre les produits.</p><div style="overflow-x:auto"><table class="cb" style="border-collapse:collapse;min-width:480px;padding:0"><tr><td></td>${l.map(p=>`<td style="padding:12px;text-align:center;min-width:150px"><img src="${A(`assets/produits/${p.i}.webp`)}" style="width:110px;margin:auto;border-radius:12px" alt=""><b style="display:block;margin-top:6px">${esc(p.n)}</b><button data-x="cmp" data-v="${p.id}" style="display:none"></button><button data-l="cmpx" data-v="${p.id}" style="color:#e11d48;font-size:.8rem">Retirer</button></td>`).join("")}</tr>${rows.map(([k,f,fm])=>{const vs=l.map(f),diff=new Set(vs.map(String)).size>1;return `<tr style="border-top:1px solid var(--line)"><td style="padding:10px;font-weight:700">${esc(k)}</td>${l.map((p,i)=>`<td style="padding:10px;text-align:center;${diff?"background:#fff7d6;":""}${k=="Prix"&&p.p==best&&l.length>1?"color:var(--ok);font-weight:800":""}">${esc(fm?fm(p):vs[i])}</td>`).join("")}</tr>`}).join("")}</table></div><p style="margin-top:14px"><button class="btn o" data-x="cclr">Vider le comparateur</button></p>`};

/* ===== Badge « nouveau », cartes, boutons de carte ===== */
function deco3(){
 $$(".card[data-p]").forEach(c=>{const p=prod(c.dataset.p);if(p&&p.id>1e12&&Date.now()-p.id<6048e5&&!c.querySelector(".nw"))c.firstElementChild.insertAdjacentHTML("beforeend",`<span class="badge nw" style="top:38px;background:#7c3aed">Nouveau</span>`)});
 if(S.view=="search"&&!$$("#cb2").length){const tb=document.querySelector("#app .tb");if(tb)tb.insertAdjacentHTML("beforeend",`<button id="cb2" class="btn o" style="padding:0 18px;height:42px" data-go="carte">${I("grid",16)} Carte</button>`)}}

/* ===== Actions ===== */
document.addEventListener("click",e=>{const t=e.target.closest("[data-l]");if(!t)return;const l=t.dataset.l,v=t.dataset.v;
 if(l=="gps"){if(!navigator.geolocation)return toast("Position indisponible sur cet appareil");navigator.geolocation.getCurrentPosition(x=>{S.geo={lat:x.coords.latitude,lon:x.coords.longitude};toast("Position activée");render_keep()},()=>toast("Position refusée"),{timeout:8000})}
 else if(l=="city"){S.f=S.f||{};S.f.ville=v;S.sl=8;go("search")}
 else if(l=="tgall"){v.split(",").forEach(id=>{S.cart[id]=(S.cart[id]||0)+1});save();badges();toast("Ajoutés au panier");go("panier")}
 else if(l=="cmpx"){D.cmp=D.cmp.filter(x=>x!=v);sv();render_keep()}
 else if(l=="shimg"){const p=prod(S.rid),im=new Image();im.onload=()=>{try{const c=document.createElement("canvas");c.width=c.height=1080;const x=c.getContext("2d");x.fillStyle="#f3f7ff";x.fillRect(0,0,1080,1080);x.drawImage(im,60,60,960,720);x.fillStyle="#0f1b3d";x.font="700 54px Arial";x.fillText(p.n.slice(0,34),60,870);x.fillStyle="#16a34a";x.font="800 72px Arial";x.fillText(fmt(p.p),60,960);x.fillStyle="#64748b";x.font="400 36px Arial";x.fillText(p.v+" · "+p.c,60,1020);x.fillStyle="#1f4fe0";x.font="800 40px Arial";x.fillText(BRAND,820,1020);c.toBlob(b=>{const f=new File([b],"annonce.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:p.n+" — "+fmt(p.p)+" "+location.href}).catch(()=>{});else{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="annonce.png";a.click();toast("Image enregistrée")}})}catch(r){toast("Ouvrez le site via un serveur pour créer l’image")}};im.src=A(`assets/produits/${p.i}.webp`)}});
document.addEventListener("input",e=>{if(e.target.id=="fkm"){const k=+e.target.value;document.getElementById("kmv").textContent=k?k+" km":"illimitée";(S.f=S.f||{}).km=k||""}});
document.addEventListener("change",e=>{if(e.target.id=="fqt")(S.f=S.f||{}).q=e.target.value});
const r0=render;render=function(){r0();deco3();alerts()};
new MutationObserver(deco3).observe(document.getElementById("app"),{childList:true,subtree:true});
rec();render();
})();
