// Panier et commande façon Jumia (décembre 2026).
// Panier : articles regroupés par boutique, stock, prix barré et réduction, « Mettre de côté » (favoris), résumé collant
//          avec code promo et frais de livraison, « Vous aimerez aussi » ; barre « Commander » en bas sur mobile.
// Commande (#v-commande) : 1 adresse de livraison · 2 mode de livraison (domicile ou retrait, envois par boutique)
//          · 3 mode de paiement · résumé et « Confirmer la commande ». La commande part ensuite chez chaque vendeur
//          comme avant (messagerie + Mes commandes), avec l'adresse et le mode de livraison.
{
const dF=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"})};
const PAYS=[["Orange Money","Payez avec votre compte Orange Money"],["Moov Money","Payez avec votre compte Moov Money"],["Wave","Payez avec l’application Wave"],["Coris Money","Payez avec Coris Money"],["Paiement à la livraison","Payez en espèces à la réception"]];
const ids=()=>Object.keys(S.cart||{}).filter(id=>prod(id));
const qty=()=>ids().reduce((a,id)=>a+(+S.cart[id]||0),0);
const vendors=()=>{const g={};ids().forEach(id=>{const p=prod(id);(g[p.v]=g[p.v]||[]).push(p)});return g};
const sub=()=>ids().reduce((a,id)=>a+prod(id).p*S.cart[id],0);
const disc=()=>{const pr=S.promo;return pr?ids().reduce((a,id)=>{const p=prod(id);return p.v==pr.v?a+Math.round(p.p*S.cart[id]*pr.pct/100):a},0):0};
const fees=(liv)=>liv=="ret"?0:Object.keys(vendors()).reduce((a,v)=>a+(MBF.fee?MBF.fee(v):0),0);
const CK=()=>{const u=D.user||{};S.ck=S.ck||{};const c=S.ck;if(c.nom==null)c.nom=[u.prenom,u.nom].filter(Boolean).join(" ")||u.nom||"";if(c.tel==null)c.tel=u.tel||"";if(!c.ville)c.ville=D.ville||"Ouagadougou";if(c.q==null)c.q="";if(c.rep==null)c.rep="";if(!c.liv)c.liv="dom";if(!c.pay)c.pay=S.pay&&S.pay!="À convenir"?S.pay:"Orange Money";return c};
const pct=p=>p.old&&p.old>p.p?Math.round((1-p.p/p.old)*100):0;
const img=p=>p.img||A("assets/produits/"+p.i+".webp");
const stockTxt=p=>p.stock==null?'<small class="jcok">En stock</small>':p.stock<=0?'<small class="jcko">Rupture de stock</small>':p.stock<=5?'<small class="jcko">Plus que '+p.stock+' en stock</small>':'<small class="jcok">En stock</small>';
const promoBox=()=>S.promo?'<div class="jcpa">'+I("tick",16)+'<span>Code <b>'+esc(S.promo.c)+'</b> appliqué (-'+S.promo.pct+' % chez '+esc(S.promo.v)+')</span><button type="button" data-jc="unpromo">Retirer</button></div>'
 :'<div class="jcpc"><input class="fi" id="pcd" placeholder="Code promo" autocomplete="off"><button type="button" class="btn o" data-l="pap">Appliquer</button></div>';
const sumRows=(liv,known)=>{const s=sub(),d=disc(),f=fees(liv),t=s-d+f;
 return '<div class="jcr"><span>Sous-total ('+qty()+' article'+(qty()>1?"s":"")+')</span><b>'+fmt(s)+'</b></div>'
 +(d?'<div class="jcr jcd"><span>Réduction</span><b>-'+fmt(d)+'</b></div>':'')
 +'<div class="jcr"><span>Livraison</span><b>'+(liv=="ret"?"Gratuite (retrait)":f>0?fmt(f):known?"À convenir avec le vendeur":"Calculée à l’étape suivante")+'</b></div>'
 +'<div class="jcr jct"><span>Total</span><b>'+fmt(t)+'</b></div>'};
const recos=(n)=>{const inC=ids().map(Number),fav=(S.fav||[]),pool=P.filter(p=>!inC.includes(p.id));pool.sort((a,b)=>(fav.includes(b.id)?1:0)-(fav.includes(a.id)?1:0)||b.s-a.s);return pool.slice(0,n||6)};
const trust='<div class="jctr"><div>'+I("shield",18)+'<span><b>Vendeurs vérifiés</b><small>Échangez avec le vendeur avant de payer</small></span></div><div>'+I("wallet",18)+'<span><b>Mobile Money ou à la livraison</b><small>Orange Money, Moov Money, Wave, Coris Money, espèces</small></span></div><div>'+I("truck",18)+'<span><b>Livraison dans votre ville</b><small>Ou retrait directement chez le vendeur</small></span></div></div>';

V.panier=()=>{const g=vendors(),vs=Object.keys(g);
 if(!vs.length)return '<div class="jcempty">'+I("cart",56)+'<h1>Votre panier est vide !</h1><p>Parcourez nos catégories et découvrez nos meilleures offres.</p><button class="btn" data-go="home">Commencer vos achats</button></div>'
  +((S.fav||[]).length?'<h2 class="jch2">Vos favoris</h2><div class="grid jcg">'+S.fav.map(prod).filter(Boolean).slice(0,6).map(card).join("")+'</div>':'<h2 class="jch2">Ça pourrait vous plaire</h2><div class="grid jcg">'+recos(6).map(card).join("")+'</div>');
 const rows=vs.map((v,i)=>{const f=MBF.fee?MBF.fee(v):0;return '<div class="jcv"><div class="jcvh">'+I("store",16)+'<span>Envoi '+(i+1)+' sur '+vs.length+' · vendu par <b>'+esc(v)+'</b></span><small>'+(f>0?"Livraison "+fmt(f):"Livraison à convenir")+'</small></div>'
  +g[v].map(p=>{const q=S.cart[p.id],d=pct(p),vr=S.vr&&S.vr[p.id];return '<div class="jci"><button type="button" class="jcim" data-p="'+p.id+'"><img src="'+img(p)+'" alt=""></button><div class="jcin"><button type="button" class="jcn" data-p="'+p.id+'">'+esc(p.n)+'</button>'+(vr?'<small>Option : '+esc(vr)+'</small>':'')+'<small>'+esc(p.c||"")+'</small>'+stockTxt(p)
   +'<div class="jca"><button type="button" data-c="'+p.id+'" data-d="x">'+I("trash",16)+' Supprimer</button><button type="button" data-jc="later" data-v="'+p.id+'">'+I("heart",16)+' Mettre de côté</button></div></div>'
   +'<div class="jcip"><b>'+fmt(p.p)+'</b>'+(d?'<span><s>'+fmt(p.old)+'</s><em>-'+d+' %</em></span>':'')+'<div class="jcq"><button type="button" data-c="'+p.id+'" data-d="-1" aria-label="Moins"'+(q<=1?" disabled":"")+'>'+I("minus",16)+'</button><b>'+q+'</b><button type="button" data-c="'+p.id+'" data-d="1" aria-label="Plus"'+(p.stock!=null&&q>=p.stock?" disabled":"")+'>'+I("plus",16)+'</button></div></div></div>'}).join("")+'</div>'}).join("");
 const t=sub()-disc()+fees("dom");
 return '<nav class="jlbc"><button type="button" data-go="home">Accueil</button>›<b>Panier</b></nav><div class="jc"><section><div class="jcb"><div class="jcbh"><h1>Panier <span>('+qty()+')</span></h1><button type="button" data-jc="empty">Vider le panier</button></div>'+rows+'</div></section>'
 +'<aside class="jcs"><div class="jcb"><h2>Résumé du panier</h2>'+sumRows("dom")+promoBox()+'<button type="button" class="btn jcgo" data-jc="checkout">Commander ('+fmt(t)+')</button></div>'+trust+'</aside></div>'
 +'<h2 class="jch2">Vous aimerez aussi</h2><div class="grid jcg">'+recos(6).map(card).join("")+'</div>'
 +'<div class="jcbar"><div><small>Total</small><b>'+fmt(t)+'</b></div><button type="button" class="btn" data-jc="checkout">Commander</button></div>'};

const step=(n,t,done,body)=>'<div class="jcb jck"><div class="jckh"><span class="jckn'+(done?" ok":"")+'">'+(done?I("check",14):n)+'</span><h2>'+t+'</h2></div>'+body+'</div>';
V.commande=()=>need(()=>{const g=vendors(),vs=Object.keys(g);if(!vs.length)return V.panier();const c=CK(),VL=window.BF_VILLES||[c.ville];
 const saved=(D.addr||[]).length?'<div class="jcsv">'+D.addr.map((a,i)=>'<button type="button" data-jc="addr" data-v="'+i+'">'+I("pin",14)+' '+esc(a.n)+' · '+esc(a.v||"")+'</button>').join("")+'</div>':'';
 const a=saved+'<div class="jcf"><label>Nom et prénom<input class="fi" id="ckn" value="'+esc(c.nom)+'" autocomplete="name"></label><label>Téléphone<input class="fi" id="ckt" value="'+esc(c.tel)+'" inputmode="tel" autocomplete="tel" placeholder="Ex. 70 00 00 00"></label>'
  +'<label>Ville<select class="fi" id="ckv">'+VL.map(v=>'<option'+(v==c.ville?" selected":"")+'>'+esc(v)+'</option>').join("")+'</select></label><label>Quartier<input class="fi" id="ckq" value="'+esc(c.q)+'" placeholder="Ex. Ouaga 2000"></label>'
  +'<label class="jcfw">Point de repère (facultatif)<input class="fi" id="ckr" value="'+esc(c.rep)+'" placeholder="Ex. près de la pharmacie, portail bleu"></label></div>';
 const loc=v=>(g[v][0].c||"")==c.ville;
 const l='<div class="jcl">'
  +'<button type="button" class="jclo'+(c.liv=="dom"?" on":"")+'" data-jc="liv" data-v="dom"><i></i><span><b>Livraison à domicile</b><small>'+(fees("dom")>0?"Frais : "+fmt(fees("dom")):"Frais à convenir avec chaque vendeur")+'</small></span></button>'
  +'<button type="button" class="jclo'+(c.liv=="ret"?" on":"")+'" data-jc="liv" data-v="ret"><i></i><span><b>Retrait chez le vendeur</b><small>Gratuit · vous récupérez vos articles à la boutique</small></span></button></div>'
  +vs.map((v,i)=>{const f=MBF.fee?MBF.fee(v):0;return '<div class="jcen"><div class="jcvh">'+I("package",16)+'<span>Envoi '+(i+1)+' sur '+vs.length+' · vendu par <b>'+esc(v)+'</b></span><small>'+(c.liv=="ret"?"Retrait à "+esc(g[v][0].c||""):f>0?fmt(f):"Frais à convenir")+'</small></div>'
   +'<small class="jcdl">'+(c.liv=="ret"?"Prêt à retirer à partir du <b>"+dF(1)+"</b>":"Livraison prévue entre le <b>"+dF(loc(v)?1:2)+"</b> et le <b>"+dF(loc(v)?2:5)+"</b>")+'</small>'
   +g[v].map(p=>'<div class="jcmi"><img src="'+img(p)+'" alt=""><span>'+esc(p.n)+'<small>Qté : '+S.cart[p.id]+'</small></span><b>'+fmt(p.p*S.cart[p.id])+'</b></div>').join("")+'</div>'}).join("");
 const p='<div class="jcl">'+PAYS.map(([k,d])=>'<button type="button" class="jclo'+(c.pay==k?" on":"")+'" data-jc="pay" data-v="'+esc(k)+'"><i></i><span><b>'+k+'</b><small>'+d+'</small></span></button>').join("")+'</div><small class="jcnote">'+I("shield",14)+' Le vendeur confirme votre commande dans la messagerie, puis vous envoie les instructions de paiement. Ne payez jamais avant d’avoir échangé avec lui.</small>';
 const ok1=c.nom&&c.tel&&(c.liv=="ret"||c.q);
 return '<nav class="jlbc"><button type="button" data-go="home">Accueil</button>›<button type="button" data-go="panier">Panier</button>›<b>Commande</b></nav><div class="jc"><section>'
  +step(1,"Adresse de livraison",ok1,a)+step(2,"Mode de livraison",true,l)+step(3,"Mode de paiement",!!c.pay,p)
  +'<button type="button" class="jcbk" data-go="panier">‹ Retour au panier</button></section>'
  +'<aside class="jcs"><div class="jcb"><h2>Résumé de la commande</h2>'+sumRows(c.liv,true)+promoBox()+'<button type="button" class="btn jcgo" data-jc="confirm">Confirmer la commande</button><small class="jcnote">En confirmant, votre commande est envoyée à '+(vs.length>1?"chaque vendeur ("+vs.length+")":"au vendeur")+'.</small></div></aside></div>'
  +'<div class="jcbar"><div><small>Total</small><b>'+fmt(sub()-disc()+fees(c.liv))+'</b></div><button type="button" class="btn" data-jc="confirm">Confirmer</button></div>'});

V.confirmation=()=>{const l=S.last||[];
 return '<div class="jcok"><div class="jcokc">'+I("check",44)+'</div><h1>Merci, votre commande est envoyée !</h1><p>'+(l.length>1?"Chaque vendeur a reçu sa commande":"Le vendeur a reçu votre commande")+' dans sa messagerie. Il vous contacte pour confirmer la livraison et le paiement.</p></div>'
 +l.map(o=>'<div class="jcb jcoo"><div class="jcooh"><b>Commande '+esc(o.no||"")+'</b><span class="pl">'+esc(o.s||"Envoyée")+'</span></div><small>Vendu par <b>'+esc(o.v)+'</b> · '+esc(o.d||"")+'</small>'
  +'<ul>'+o.l.map(x=>'<li><span>'+x.q+' × '+esc(x.n)+'</span><b>'+fmt(x.p*x.q)+'</b></li>').join("")+'</ul>'
  +'<div class="jcr jct"><span>Total</span><b>'+fmt(o.t||0)+'</b></div><small class="jcnote">'+(o.liv=="ret"?"Retrait chez le vendeur":"Livraison à domicile"+(o.adr?" · "+esc(o.adr):""))+(o.pay?" · "+esc(o.pay):"")+'</small>'
  +'<div class="jcooa"><button type="button" class="btn o" data-x="chat" data-v="'+esc(o.v)+'">'+I("msg",16)+' Écrire au vendeur</button></div></div>').join("")
 +'<div class="jcoob"><button type="button" class="btn" data-go="commandes">Suivre mes commandes</button><button type="button" class="btn o" data-go="home">Continuer mes achats</button></div>'};

const readCk=()=>{const c=CK(),v=i=>{const e=$q(i);return e?e.value.trim():null};[["nom","ckn"],["tel","ckt"],["ville","ckv"],["q","ckq"],["rep","ckr"]].forEach(([k,i])=>{const x=v(i);if(x!=null)c[k]=x});return c};
const rerender=()=>{const y=scrollY;app.innerHTML=V[S.view]();scrollTo({top:y})};
document.addEventListener("input",e=>{if(S.view=="commande"&&/^ck[ntqr]$/.test(e.target.id))readCk()});
document.addEventListener("change",e=>{if(e.target.id=="ckv"){readCk();rerender()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-jc]");if(!b||!app.contains(b))return;const k=b.dataset.jc,v=b.dataset.v;
 if(k=="checkout"){if(!D.user){S.next="commande";return go("connexion")}go("commande")}
 else if(k=="later"){const id=+v;if(!(S.fav||[]).includes(id))S.fav.push(id);delete S.cart[id];save();badges();toast("Mis de côté dans vos favoris")}
 else if(k=="empty"){if(!confirm("Vider le panier ?"))return;S.cart={};S.promo=null;save();badges();render()}
 else if(k=="unpromo"){S.promo=null;rerender()}
 else if(k=="addr"){const a=(D.addr||[])[+v];if(a){readCk();const c=CK();c.ville=a.v||c.ville;c.q=a.q&&a.q!="—"?a.q:c.q;rerender()}}
 else if(k=="liv"){readCk();CK().liv=v;rerender()}
 else if(k=="pay"){readCk();CK().pay=v;rerender()}
 else if(k=="confirm"){const c=readCk();
  if(!c.nom)return focusErr("ckn","Indiquez votre nom");
  if(String(c.tel).replace(/\D/g,"").length<8)return focusErr("ckt","Indiquez un numéro de téléphone valide (8 chiffres)");
  if(c.liv=="dom"&&!c.q)return focusErr("ckq","Indiquez votre quartier pour la livraison");
  D.ville=c.ville;S.pay=c.pay;MBF.sv&&MBF.sv();
  const o=document.createElement("button");o.dataset.k="ord";o.hidden=true;document.body.append(o);o.click();o.remove();
  const adr=[c.q,c.ville].filter(Boolean).join(", ")+(c.rep?" ("+c.rep+")":"");
  (S.last||[]).forEach(x=>{x.liv=c.liv;x.adr=c.liv=="dom"?adr:"";x.tel=c.tel;x.pay=c.pay;
   (D.msgs[x.v]=D.msgs[x.v]||[]).push({me:1,t:c.liv=="dom"?"Adresse de livraison : "+c.nom+", "+adr+". Téléphone : "+c.tel+".":"Je viendrai retirer la commande "+x.no+" à la boutique. Téléphone : "+c.tel+"."})});
  MBF.sv&&MBF.sv();if(S.view=="confirmation")render()}});
const focusErr=(id,t)=>{toast(t);const e=$q(id);if(e){e.focus();e.classList.add("jcerr");e.scrollIntoView({block:"center",behavior:"smooth"});setTimeout(()=>e.classList.remove("jcerr"),2500)}};
// après connexion, on revient à la commande
const r29=render;render=function(){r29();document.documentElement.classList.toggle("jcbar-on",(S.view=="panier"&&ids().length>0)||S.view=="commande")};
}
