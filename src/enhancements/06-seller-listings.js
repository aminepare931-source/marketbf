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
