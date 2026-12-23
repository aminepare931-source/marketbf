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

/* ---------- Arrivée par un lien de parrainage ---------- */
const RK="mbf_ref";
try{const q=new URLSearchParams(location.search),c=(q.get("ref")||"").toUpperCase(),pid=q.get("p");
 if(c||pid){if(c){const a=XA(),own=myCode()==c;if(!own){localStorage.setItem(RK,JSON.stringify({c,ts:Date.now()}));a.clicks[c]=(a.clicks[c]||0)+1;sv()}}
  history.replaceState(null,"",location.pathname+location.hash);if(pid&&prod(pid)&&!(window.__mbfHash||"").startsWith("#v-"))setTimeout(()=>showP(+pid||pid),60)}}catch(e){}
const curRef=()=>{try{const r=JSON.parse(localStorage.getItem(RK));if(r&&Date.now()-r.ts<30*864e5&&r.c!=myCode())return r.c}catch(e){}return""};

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

/* ---------- Page Affiliation ---------- */
let ATAB="apercu",AQ="";
V.affiliation=()=>need(()=>{const a=XA(),c=myCode();
 const head='<h1 class="x22h">Affiliation</h1><p class="x22s">Partagez les produits du marché et gagnez une commission sur chaque vente.</p>';
 const how='<div class="xa3">'+[["share","Partagez","Votre lien d’un produit ou du site sur WhatsApp, Facebook, TikTok…"],["cart","Ils commandent","Pendant 30 jours après leur clic, leurs commandes vous sont attribuées."],["wallet","Vous gagnez","La commission est validée quand la commande est terminée, puis payée par Orange Money ou Moov Money."]].map(([i,t,s],n)=>'<div><span>'+ico(i,22)+'</span><b>'+(n+1)+'. '+t+'</b><small>'+s+'</small></div>').join("")+'</div>';
 if(!c)return head+'<div class="x22c xahero"><b style="font-size:1.15rem">Devenez partenaire '+esc(BR)+'</b><p class="x22e">Gratuit, sans stock, sans boutique. Jusqu’à 30 % de commission selon les boutiques.</p>'+how
  +'<label class="x22tg"><input type="checkbox" id="xacg"><span><small>J’accepte les règles : pas de faux avis, pas de spam, pas de commande sur mon propre lien.</small></span></label><button class="btn" data-xa="join">'+ico("users",18)+' Devenir affilié</button></div>'+sellerAff();
 const mine=a.earn.filter(e=>e.code==c),sum=s=>mine.filter(e=>est(e)==s).reduce((z,e)=>z+e.com,0);
 const val=sum("Validée"),wdP=a.wd.filter(w=>w.code==c&&w.s!="Refusée").reduce((z,w)=>z+w.amt,0),paid=sum("Payée"),dispo=Math.max(0,val+paid-wdP),clk=a.clicks[c]||0,nv=mine.filter(e=>est(e)!="Annulée").length;
 let body="";
 if(ATAB=="apercu")body='<div class="x22c"><small>Votre code</small><div class="xacode"><b>'+esc(c)+'</b><input class="fi" readonly value="'+esc(refLink(c))+'" aria-label="Votre lien"><button class="btn o" data-xa="copy" data-v="">'+ico("copy",16)+' Copier</button><button class="btn" data-xa="share" data-v="">'+ico("share",16)+' Partager</button></div></div>'
  +'<div class="xakp">'+kpi("Clics",clk)+kpi("Ventes",nv,clk?Math.round(nv/clk*100)+" % de conversion":"")+kpi("En attente",fmt(sum("En attente")))+kpi("Disponible",fmt(dispo),"à retirer")+'</div>'
  +'<div class="x22c"><b>'+ico("wallet",18)+' Retirer mes gains</b>'+(dispo>=5000?'<div class="x22g2"><label>Montant<input class="fi" id="xawa" inputmode="numeric" value="'+dispo+'"></label><label>Opérateur<select class="fi" id="xawo"><option>Orange Money</option><option>Moov Money</option></select></label></div><label>Numéro<input class="fi" id="xawt" inputmode="tel" placeholder="70 00 00 00" value="'+esc(D.user.tel||"")+'"></label><button class="btn" data-xa="wd">Demander le retrait</button>':'<p class="x22e">Retrait possible dès 5 000 F de commissions validées. Encore '+fmt(5000-dispo)+'.</p>')
  +(a.wd.filter(w=>w.code==c).length?'<div class="xal">'+a.wd.filter(w=>w.code==c).map(w=>'<div class="x22row"><span>'+w.d+' · '+esc(w.op)+'</span><span><b>'+fmt(w.amt)+'</b> '+pill(w.s)+'</span></div>').join("")+'</div>':"")+'</div>'+'<div class="x22c">'+how+'</div>';
 else if(ATAB=="produits"){const l=P.filter(p=>!p.ds&&cfg(p.v).aff>0&&(!AQ||(p.n+" "+p.v).toLowerCase().includes(AQ))).sort((x,y)=>com(y)-com(x)).slice(0,40);
  body='<div class="search xas">'+ico("search",18)+'<input id="xaq" placeholder="Chercher un produit à partager" value="'+esc(AQ)+'"></div><div class="xag">'+(l.map(p=>'<div class="xapr"><img src="'+pimg(p)+'" alt="" loading="lazy" data-p="'+p.id+'"><div><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>'+esc(p.v)+' · '+fmt(p.p)+'</small><span class="xagain">Vous gagnez '+fmt(com(p))+' <small>('+cfg(p.v).aff+' %)</small></span></div><div class="xabt"><button class="btn o" data-xa="copy" data-v="'+p.id+'" aria-label="Copier le lien">'+ico("copy",16)+'</button><button class="btn" data-xa="share" data-v="'+p.id+'">'+ico("share",16)+' Partager</button></div></div>').join("")||'<p class="x22e">Aucun produit trouvé.</p>')+'</div>'}
 else body='<div class="x22c">'+(mine.length?'<div class="xal">'+mine.map(e=>'<div class="x22row"><span><b>'+esc(e.v)+'</b><br><small>N° '+esc(e.no)+' · '+e.d+' · commande '+fmt(e.t)+'</small></span><span><b>+'+fmt(e.com)+'</b> '+pill(est(e))+'</span></div>').join("")+'</div>':'<p class="x22e">Pas encore de vente. Partagez un produit pour commencer.</p>')+'</div>';
 return head+tabs(ATAB,[["apercu","Aperçu"],["produits","Produits à partager"],["ventes","Mes ventes"]])+body+sellerAff()+'<small class="xanote">Version de démonstration : clics et commandes sont comptés sur cet appareil.</small>'});
const sellerAff=()=>{if(!isSel())return"";const sh=myShop(),c=cfg(sh),l=XA().earn.filter(e=>e.v==sh),due=l.filter(e=>est(e)=="Validée");
 return '<div class="x22c"><b>'+ico("store",18)+' Ma boutique : programme d’affiliation</b><p class="x22e">Les affiliés font la promotion de vos produits. Vous ne payez que les ventes terminées.</p>'
 +'<div class="xacode"><label style="flex:1">Commission offerte<select class="fi" id="xart">'+[0,3,5,8,10,15,20,25,30].map(n=>'<option value="'+n+'" '+(n==c.aff?"selected":"")+'>'+(n?n+" %":"Désactivée")+'</option>').join("")+'</select></label><button class="btn o" data-xa="rate">Enregistrer</button></div>'
 +(l.length?'<div class="xal">'+l.map(e=>{const s=est(e);return '<div class="x22row"><span>N° '+esc(e.no)+' · affilié '+esc(e.code)+'<br><small>'+e.d+' · commande '+fmt(e.t)+'</small></span><span><b>'+fmt(e.com)+'</b> '+pill(s)+(s=="Validée"?' <button class="btn o" data-xa="pay" data-v="'+esc(e.no)+'">Marquer payée</button>':"")+'</span></div>'}).join("")+'</div><small>'+due.length+' commission(s) à payer · '+fmt(due.reduce((z,e)=>z+e.com,0))+'</small>':'<small class="x22e">Aucune vente apportée par un affilié pour le moment.</small>')+'</div>'};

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
 const r=p.ds?cfg(p.v).aff:cfg(p.v).aff;if(r>0){const c=myCode();h+='<div class="x22 xapb"><div class="x22row"><span>'+ico("users",18)+' <b>'+(c?"Partagez et gagnez "+fmt(com(p)):"Gagnez "+fmt(com(p))+" en recommandant ce produit")+'</b><br><small class="x22e">'+r+' % de commission sur chaque vente passée par votre lien.</small></span>'
  +(c?'<span class="xabt"><button class="btn o" data-xa="copy" data-v="'+p.id+'">'+ico("copy",16)+' Lien</button><button class="btn" data-xa="share" data-v="'+p.id+'">'+ico("share",16)+' Partager</button></span>':'<button class="btn o" data-go="affiliation">Devenir affilié</button>')+'</div></div>'}
 else h+='<span class="xapb" hidden></span>';
 after.insertAdjacentHTML("afterend",h)};
let dq=0;const dsch=()=>{if(dq)return;dq=requestAnimationFrame(()=>requestAnimationFrame(()=>{dq=0;try{deco()}catch(e){console.error(e)}}))};
const r19=render;render=function(){r19();dsch()};new MutationObserver(dsch).observe(app,{childList:true});
{const sd=document.getElementById("side");if(sd)new MutationObserver(()=>{if(!sd.querySelector('[data-go=affiliation]'))dsch()}).observe(sd,{childList:true})}
dsch();
}
