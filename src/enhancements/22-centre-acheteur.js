// Espace acheteur (décembre 2026) sur le modèle d'Amazon « Votre compte », AliExpress et Jumia : commandes par étape
// (à confirmer, à expédier, expédiées, à évaluer, retours), suivi de commande avec étapes datées, « Acheter à nouveau »,
// centre de coupons (récupérer / utiliser), retours et remboursements (demande, suivi, litige), historique de navigation,
// niveau de membre. Côté vendeur, les retours se traitent dans « Retours » (23-centre-vendeur.js).
{
const sv=()=>MBF.sv(),ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const W=()=>{const w=D.wal=D.wal||{};w.cp=w.cp||[];w.used=w.used||[];return w};
D.ret=D.ret||[];D.otl=D.otl||{};
const okey=o=>o.no+"|"+o.v;
const myO=()=>D.user?(D.orders||[]).filter(o=>!o.ds&&(!o.b||o.b==D.user.nom)):[];
/* journal des étapes : on date chaque statut la première fois qu'on le voit */
const stamp=()=>{let ch=0;(D.orders||[]).forEach(o=>{const k=okey(o),t=D.otl[k]=D.otl[k]||{};if(!t.Envoyée){t.Envoyée=o.ts||Date.now();ch=1}if(o.s&&!t[o.s]){t[o.s]=Date.now();ch=1}});if(ch)sv()};
const STEPS=[["Envoyée","Commande envoyée","La boutique a reçu votre commande."],["Confirmée","Confirmée par la boutique","Le vendeur prépare votre colis."],["Expédiée","Expédiée","Votre colis est en route."],["Terminée","Livrée","Commande reçue."]];
const sIx=s=>s=="Livrée"?3:STEPS.findIndex(x=>x[0]==s);
const dt=t=>t?new Date(t).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"";
const reviewed=o=>(D.rev||[]).some(r=>r.no==o.no&&r.v==o.v)||(D.rev||[]).some(r=>r.no==o.no);
const retOf=o=>D.ret.find(r=>r.no==o.no&&r.v==o.v);
const spent=()=>myO().filter(o=>o.s!="Annulée").reduce((a,o)=>a+(o.t||0),0);
const LV=[["Bronze",0,"#c2703d"],["Argent",150,"#94a3b8"],["Or",500,"#d4a017"]];
const lvl=()=>{const p=Math.floor(spent()/1000);let i=0;LV.forEach((l,k)=>{if(p>=l[1])i=k});return{p,l:LV[i],nx:LV[i+1]}};
const findP=n=>P.find(p=>p.n==n)||P.find(p=>String(n).startsWith(p.n+" ("));
const box=h=>'<div class="x22c">'+h+'</div>';
const RS={"Demandée":"#b45309","Acceptée":"#1d4ed8","Article renvoyé":"#1d4ed8","Remboursée":"#15803d","Échangée":"#15803d","Refusée":"#b91c1c","Litige":"#7c3aed","Clôturée":"#64748b"};
const pill=s=>'<span class="xap" style="--c:'+(RS[s]||"var(--mut)")+'">'+s+'</span>';
/* ---------- Suivi de commande ---------- */
const track=o=>{stamp();const t=D.otl[okey(o)]||{},ix=sIx(o.s),ko=o.s=="Annulée",r=retOf(o);
 return '<div class="yzst2">'+(ko?'<div class="yzko">'+ico("x",18)+' Commande annulée '+dt(t.Annulée)+'</div>':STEPS.map((s,i)=>'<div class="'+(i<=ix?"on":"")+(i==ix?" cur":"")+'"><i></i><span><b>'+s[1]+'</b><small>'+(i<=ix?[dt(t[s[0]]||(i==3?t.Livrée:0)),s[2]].filter(Boolean).join(" · "):"")+'</small></span></div>').join(""))+'</div>'
 +(o.track?'<p class="x22e">Numéro de suivi : <b>'+esc(o.track)+'</b></p>':'')+(r?'<p class="x22e">Retour : '+pill(r.st)+'</p>':'')};
V.suivi=()=>need(()=>{const o=myO().find(x=>okey(x)==S.rid);if(!o)return '<h1 class="x22h">Suivi de commande</h1>'+box('<p class="x22e">Commande introuvable.</p><button class="btn" data-go="commandes">Mes commandes</button>');
 const done=["Terminée","Livrée"].includes(o.s);
 return '<div class="yqw" style="max-width:760px"><button class="yzbk" data-go="commandes">'+ico("back",16)+' Mes commandes</button><h1 class="x22h">Commande N° '+esc(String(o.no))+'</h1><p class="x22s">'+esc(o.v)+' · '+esc(o.d||"")+' · '+fmt(o.t||0)+'</p>'
 +box('<b>Suivi</b>'+track(o))
 +box('<b>Articles</b>'+(o.l||[]).map(x=>{const p=findP(x.n);return '<div class="x22row"><span class="yztp">'+(p?'<img src="'+A("assets/produits/"+p.i+".webp")+'" alt="">':'')+'<span>'+esc(x.n)+'<br><small>'+x.q+' × '+fmt(x.p)+'</small></span></span>'+(p?'<button class="btn o" data-zb="again1" data-v="'+p.id+'">Racheter</button>':'')+'</div>'}).join(""))
 +'<div class="yzbtns"><button class="btn" data-zb="again" data-v="'+esc(okey(o))+'">'+ico("cart",16)+' Acheter à nouveau</button><button class="btn o" data-zb="chat" data-v="'+esc(o.v)+'">'+ico("msg",16)+' Contacter la boutique</button>'+(done&&!reviewed(o)?'<button class="btn o" data-go="avis">'+ico("star",16)+' Évaluer</button>':'')+(done||o.s=="Expédiée"?(retOf(o)?'<button class="btn o" data-go="retours">Voir mon retour</button>':'<button class="btn o" data-zb="retnew" data-v="'+esc(okey(o))+'">Retourner un article</button>'):'')+'</div></div>'});
/* panneau de suivi en haut de « Mes commandes » */
const panel=()=>{const l=myO().filter(o=>["Envoyée","Confirmée","Expédiée"].includes(o.s));if(!l.length)return"";
 return '<div class="x22c yzpan"><b>'+ico("truck",18)+' Commandes en cours ('+l.length+')</b>'+l.slice(0,4).map(o=>{const ix=sIx(o.s);return '<button class="yzpo" data-zb="track" data-v="'+esc(okey(o))+'"><span><b>'+esc(o.v)+'</b> · N° '+esc(String(o.no))+'<small>'+STEPS[ix][1]+'</small></span><span class="yzpb"><i style="width:'+((ix+1)/4*100)+'%"></i></span>'+ico("chevr",16)+'</button>'}).join("")+'</div>'};
/* ---------- Acheter à nouveau ---------- */
V.racheter=()=>need(()=>{const seen=new Set(),l=[];myO().filter(o=>o.s!="Annulée").forEach(o=>(o.l||[]).forEach(x=>{const p=findP(x.n);if(p&&!seen.has(p.id)){seen.add(p.id);l.push({p,d:o.d})}}));
 return '<h1 class="x22h">Acheter à nouveau</h1><p class="x22s">Les produits que vous avez déjà commandés, pour les recommander en un geste.</p>'+(l.length?'<div class="yqgrid">'+l.map(({p,d})=>'<div class="yqc"><div class="yqi"><img '+IMG("assets/produits/"+p.i+".webp")+' alt="" data-p="'+p.id+'"></div><div class="yqbody"><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>'+esc(p.v)+' · acheté le '+esc(d||"")+'</small><span class="yqpr">'+fmt(p.p)+'</span></div><div class="yqa"><button class="btn" data-zb="again1" data-v="'+p.id+'">'+ico("cart",14)+' Ajouter au panier</button></div></div>').join("")+'</div>':box('<p class="x22e">Vous n’avez encore rien commandé.</p><button class="btn" data-go="home">Découvrir le marché</button>'))});
/* ---------- Coupons ---------- */
let CT="dispo";
const allCp=()=>(D.promos||[]).filter(x=>x.on);
const cpCard=(c,mine)=>{const used=W().used.includes(c.c+"|"+c.v);return '<div class="yzcp'+(used?" off":"")+'"><div class="yzcpl"><b>-'+c.pct+' %</b><small>'+esc(c.v)+'</small></div><div class="yzcpr"><b>Code '+esc(c.c)+'</b><small>Sur tous les produits de la boutique'+(c.lv?' · offert pendant un live':'')+'</small>'+(used?'<small>Utilisé</small>':mine?'<button class="btn" data-zb="usecp" data-v="'+esc(c.c)+'|'+esc(c.v)+'">Utiliser</button>':W().cp.includes(c.c+"|"+c.v)?'<span class="btn o" style="pointer-events:none">Récupéré ✓</span>':'<button class="btn" data-zb="getcp" data-v="'+esc(c.c)+'|'+esc(c.v)+'">Récupérer</button>')+'</div></div>'};
V.coupons=()=>{const a=allCp(),m=a.filter(c=>W().cp.includes(c.c+"|"+c.v));
 return '<h1 class="x22h">Centre des coupons</h1><p class="x22s">Récupérez les réductions des boutiques et utilisez-les au moment de commander.</p><div class="yqt">'+[["dispo","À récupérer ("+a.length+")"],["mes","Mes coupons ("+m.length+")"]].map(([k,t])=>'<button data-zb="ct" data-v="'+k+'" class="'+(CT==k?"on":"")+'">'+t+'</button>').join("")+'</div>'
 +((CT=="dispo"?a:m).length?'<div class="yzcps">'+(CT=="dispo"?a:m).map(c=>cpCard(c,CT=="mes")).join("")+'</div>':box('<p class="x22e">'+(CT=="dispo"?"Aucune boutique ne propose de coupon pour le moment.":"Vous n’avez pas encore récupéré de coupon.")+'</p>'))};
/* ---------- Retours et remboursements ---------- */
const RD=document.createElement("dialog");RD.className="x22d";document.body.append(RD);RD.addEventListener("click",e=>{if(e.target==RD)RD.close()});
const REASONS=["Article endommagé ou cassé","Ne correspond pas à la description","Mauvais article reçu","Article incomplet","Taille ou couleur ne convient pas","J’ai changé d’avis"];
const retNew=o=>{RD.innerHTML='<h3>Retourner un article</h3><p class="x22e">Commande N° '+esc(String(o.no))+' · '+esc(o.v)+'</p><div class="yzrl">'+(o.l||[]).map((x,i)=>'<label class="x22tg"><input type="checkbox" class="yzri" value="'+i+'" checked><span><b>'+esc(x.n)+'</b><small>'+x.q+' × '+fmt(x.p)+'</small></span></label>').join("")+'</div><label>Motif<select class="fi" id="zrr">'+REASONS.map(r=>'<option>'+r+'</option>').join("")+'</select></label><label>Ce que vous souhaitez<select class="fi" id="zrs"><option>Remboursement</option><option>Échange</option></select></label><label>Détails<textarea class="fi" id="zrd" rows="3" maxlength="400" placeholder="Décrivez le problème"></textarea></label><small class="x22e">La boutique a 48 h pour répondre. Sans accord, vous pouvez ouvrir un litige : l’équipe '+BR+' tranchera.</small><div class="x22row"><button class="btn o" data-zb="rx">Annuler</button><button class="btn" data-zb="rok" data-v="'+esc(okey(o))+'">Envoyer la demande</button></div>';RD.showModal()};
let RT="cours";
V.retours=()=>need(()=>{const mine=D.ret.filter(r=>r.by==D.user.nom),cur=mine.filter(r=>!["Remboursée","Échangée","Clôturée"].includes(r.st)),el=myO().filter(o=>["Terminée","Livrée","Expédiée"].includes(o.s)&&!retOf(o));
 const L=RT=="cours"?cur:RT=="fini"?mine.filter(r=>!cur.includes(r)):null;
 return '<h1 class="x22h">Retours et remboursements</h1><p class="x22s">Retournez un article dans les 7 jours suivant la livraison s’il ne vous convient pas.</p><div class="yqt">'+[["cours","En cours ("+cur.length+")"],["fini","Terminés"],["new","Nouveau retour"]].map(([k,t])=>'<button data-zb="rt" data-v="'+k+'" class="'+(RT==k?"on":"")+'">'+t+'</button>').join("")+'</div>'
 +(L?(L.length?L.map(r=>box('<div class="x22row"><span><b>'+esc(r.v)+'</b> · commande N° '+esc(String(r.no))+'<br><small>'+r.items.map(esc).join(", ")+'</small><br><small>'+esc(r.reason)+' · '+esc(r.sol)+'</small></span>'+pill(r.st)+'</div><div class="yzhist">'+r.hist.map(h=>'<span><b>'+esc(h.s)+'</b> '+dt(h.ts)+(h.m?' — '+esc(h.m):'')+'</span>').join("")+'</div>'+(r.st=="Acceptée"?'<button class="btn" data-zb="sent" data-v="'+r.id+'">J’ai renvoyé l’article</button>':'')+(r.st=="Refusée"?'<button class="btn o" data-zb="lit" data-v="'+r.id+'">Ouvrir un litige</button>':'')+(r.st=="Demandée"?'<button class="btn o" data-zb="rcan" data-v="'+r.id+'">Annuler la demande</button>':''))).join(""):box('<p class="x22e">Aucun retour ici.</p>'))
 :(el.length?el.map(o=>box('<div class="x22row"><span><b>'+esc(o.v)+'</b> · N° '+esc(String(o.no))+'<br><small>'+(o.l||[]).map(x=>x.q+"× "+esc(x.n)).join(", ")+' · '+fmt(o.t||0)+'</small></span><button class="btn" data-zb="retnew" data-v="'+esc(okey(o))+'">Retourner</button></div>')).join(""):box('<p class="x22e">Aucune commande livrée à retourner.</p>')))});
const hist=(r,s,m)=>{r.st=s;r.hist.push({s,ts:Date.now(),m:m||""})};
window.MBF.ret={hist};
/* ---------- Historique de navigation ---------- */
V.historique=()=>{const l=(D.vus||[]).map(prod).filter(Boolean);return '<div class="yqhd"><div><h1 class="x22h">Historique de navigation</h1><p class="x22s">Les produits que vous avez consultés.</p></div>'+(l.length?'<button class="btn o" data-zb="hclr">Effacer l’historique</button>':'')+'</div>'+(l.length?'<div class="yqgrid">'+l.map(p=>'<div class="yqc"><div class="yqi"><img '+IMG("assets/produits/"+p.i+".webp")+' alt="" data-p="'+p.id+'"></div><div class="yqbody"><b data-p="'+p.id+'">'+esc(p.n)+'</b><small>'+esc(p.v)+'</small><span class="yqpr">'+fmt(p.p)+'</span></div><div class="yqa"><button class="btn o" data-zb="hrm" data-v="'+p.id+'">Retirer</button></div></div>').join("")+'</div>':box('<p class="x22e">Aucun produit consulté récemment.</p>'))};
/* ---------- Page compte : étapes de commande, portefeuille, niveau ---------- */
const acct=()=>{if(S.view!="compte"||!D.user)return;const os=app.querySelector(".xmos");if(os&&!os.dataset.zb){os.dataset.zb=1;const l=myO(),n=f=>l.filter(f).length,b=(ic,t,n2,a)=>'<button type="button" '+a+'><span class="xmi2">'+ico(ic,24)+(n2?'<i class="xmbd">'+n2+'</i>':'')+'</span><small>'+t+'</small></button>';
  os.innerHTML=b("clock","À confirmer",n(o=>o.s=="Envoyée"),'data-xm="ord" data-v="En cours"')+b("package","À expédier",n(o=>o.s=="Confirmée"),'data-xm="ord" data-v="En cours"')+b("truck","Expédiées",n(o=>o.s=="Expédiée"),'data-xm="ord" data-v="En cours"')+b("star","À évaluer",n(o=>["Terminée","Livrée"].includes(o.s)&&!reviewed(o)),'data-go="avis"')+b("back","Retours",D.ret.filter(r=>r.by==D.user.nom&&!["Remboursée","Échangée","Clôturée"].includes(r.st)).length,'data-go="retours"')}
 const mc=os&&os.closest(".xmc");if(mc&&!app.querySelector(".yzwal")){const v=lvl(),cp=allCp().filter(c=>W().cp.includes(c.c+"|"+c.v)&&!W().used.includes(c.c+"|"+c.v)).length;
  mc.insertAdjacentHTML("afterend",'<div class="xmc yzwal"><div class="xmch"><b>Mon portefeuille</b><span class="yqtier" style="--c:'+v.l[2]+'">Membre '+v.l[0]+'</span></div><div class="yzwg"><button data-go="coupons"><b>'+cp+'</b><small>Coupons</small></button><button data-go="depenses"><b>'+v.p+'</b><small>Points</small></button><button data-go="racheter"><b>'+ico("cart",20)+'</b><small>Acheter à nouveau</small></button><button data-go="historique"><b>'+ico("clock",20)+'</b><small>Historique</small></button></div>'+(v.nx?'<div class="yqbar"><i style="width:'+Math.min(100,Math.round(v.p/v.nx[1]*100))+'%"></i></div><small class="x22e">Encore '+(v.nx[1]-v.p)+' points (1 point par 1 000 F d’achats) pour devenir membre '+v.nx[0]+'.</small>':'<small class="x22e">Niveau maximum atteint, merci de votre fidélité !</small>')+'</div>')}};
const ords=()=>{if(S.view!="commandes"||!D.user||app.querySelector(".yzpan"))return;const p=panel();if(!p)return;const h=app.querySelector(":scope>h1");(h||app.firstElementChild).insertAdjacentHTML("afterend",p)};
const deco=()=>{try{stamp();acct();ords();side()}catch(e){console.error(e)}};
const side=()=>{const sd=document.getElementById("side");if(!sd||!D.user)return;const c=sd.querySelector('.si[data-go="commandes"]');if(c&&!sd.querySelector('[data-go=retours]'))c.insertAdjacentHTML("afterend",'<button class="si" data-go="coupons"><i>'+ico("flame",20)+'</i>Coupons</button><button class="si" data-go="retours"><i>'+ico("back",20)+'</i>Retours</button>');sd.querySelectorAll('[data-go=coupons],[data-go=retours]').forEach(x=>x.classList.toggle("on",x.dataset.go==S.view))};
let q=0;const sch=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;deco()})};new MutationObserver(sch).observe(app,{childList:true});{const sd=document.getElementById("side");if(sd)new MutationObserver(sch).observe(sd,{childList:true})}sch();
document.addEventListener("click",e=>{const b=e.target.closest("[data-zb]");if(!b)return;const k=b.dataset.zb,v=b.dataset.v;
 if(k=="track"){go("suivi",v)}
 else if(k=="chat"){go("chat",v)}
 else if(k=="again"){const o=myO().find(x=>okey(x)==v);let n=0;(o&&o.l||[]).forEach(x=>{const p=findP(x.n);if(p){S.cart[p.id]=(S.cart[p.id]||0)+x.q;n++}});MBF.sv();if(typeof badges=="function")badges();toast(n?"Articles ajoutés au panier":"Ces produits ne sont plus disponibles");if(n)go("panier")}
 else if(k=="again1"){S.cart[v]=(S.cart[v]||0)+1;MBF.sv();if(typeof badges=="function")badges();toast("Ajouté au panier")}
 else if(k=="ct"){CT=v;render_keep()}
 else if(k=="getcp"){if(!D.user)return go("connexion");if(!W().cp.includes(v))W().cp.push(v);sv();toast("Coupon récupéré");render_keep()}
 else if(k=="usecp"){const[c,sh]=v.split("|"),m=(D.promos||[]).find(x=>x.c==c&&x.v==sh);if(!m)return toast("Coupon expiré");const has=Object.keys(S.cart).some(id=>{const p=prod(id);return p&&p.v==sh});if(!has){toast("Ajoutez un produit de "+sh+" pour utiliser ce coupon");return go("boutique",sh)}S.promo={c:m.c,pct:m.pct,v:m.v};toast("Coupon appliqué : -"+m.pct+" % chez "+sh);go("panier")}
 else if(k=="rt"){RT=v;render_keep()}
 else if(k=="retnew"){const o=myO().find(x=>okey(x)==v);if(o)retNew(o)}
 else if(k=="rx")RD.close();
 else if(k=="rok"){const o=myO().find(x=>okey(x)==v);if(!o)return RD.close();const it=[...RD.querySelectorAll(".yzri:checked")].map(c=>{const x=o.l[+c.value];return x.q+"× "+x.n});if(!it.length)return toast("Choisissez au moins un article");
  const r={id:Date.now(),no:o.no,v:o.v,by:D.user.nom,items:it,reason:val("zrr"),sol:val("zrs"),detail:val("zrd").trim(),st:"",hist:[],amt:o.t||0};hist(r,"Demandée",r.detail);D.ret.unshift(r);(D.msgs[o.v]=D.msgs[o.v]||[]).push({me:1,t:"[Retour] Commande "+o.no+" : "+it.join(", ")+". Motif : "+r.reason+". Souhait : "+r.sol+(r.detail?". "+r.detail:"")});MBF.note("Demande de retour envoyée à "+o.v);sv();RD.close();toast("Demande de retour envoyée");RT="cours";go("retours")}
 else if(k=="sent"){const r=D.ret.find(x=>x.id==v);if(r){hist(r,"Article renvoyé");sv();toast("Merci, la boutique va vérifier l’article");render_keep()}}
 else if(k=="lit"){const r=D.ret.find(x=>x.id==v);if(r){hist(r,"Litige","Transmis à l’équipe "+BR);D.reports=D.reports||[];D.reports.unshift({t:"Litige retour commande "+r.no+" ("+r.v+")",by:D.user.nom,d:Date.now()});sv();toast("Litige ouvert : l’équipe "+BR+" va examiner votre dossier");render_keep()}}
 else if(k=="rcan"){const r=D.ret.find(x=>x.id==v);if(r){hist(r,"Clôturée","Annulée par l’acheteur");sv();render_keep()}}
 else if(k=="hclr"){D.vus=[];sv();render_keep()}else if(k=="hrm"){D.vus=(D.vus||[]).filter(x=>x!=v&&x!=+v);sv();render_keep()}});
/* bouton « Détails et suivi » sur chaque commande de la page Mes commandes */
const addTrack=()=>{if(S.view!="commandes")return;app.querySelectorAll("#ol .cb").forEach(c=>{if(c.querySelector(".yztk"))return;const ch=c.querySelector('[data-x="chat"]'),m=c.textContent.match(/N° (\S+)/);if(!ch||!m)return;const o=myO().find(x=>String(x.no)==m[1]&&x.v==ch.dataset.v);if(!o)return;ch.insertAdjacentHTML("beforebegin",'<button class="btn yztk" data-zb="track" data-v="'+esc(okey(o))+'">'+ico("truck",16)+' Détails et suivi</button>');if(["Terminée","Livrée"].includes(o.s))ch.insertAdjacentHTML("afterend",'<button class="btn o yztk2" data-zb="again" data-v="'+esc(okey(o))+'">'+ico("cart",16)+' Racheter</button>')})};
new MutationObserver(()=>{if(S.view=="commandes")addTrack()}).observe(app,{childList:true,subtree:true});
}
