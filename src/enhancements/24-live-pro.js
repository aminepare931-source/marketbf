// Shopping en direct : outils de vente façon TikTok Shop Live et Shopee Live (décembre 2026).
// Vendeur : ventes flash avec compte à rebours et quantité limitée, coupons lâchés en direct (utilisables au panier),
// tirage au sort par mot-clé dans le chat, statistiques en temps réel (ventes, chiffre d'affaires, meilleurs fans),
// modération (mots interdits, spectateurs mis en sourdine). Spectateur : bannières flash / coupon / tirage, « Acheter
// maintenant », annonces « X vient d'acheter ». Rediffusions : l'enregistrement du live est gardé sur l'appareil avec
// les moments où chaque produit a été présenté, et se regarde depuis l'onglet « Rediffusions ».
{
const LV=window.MBF.LV;if(!LV)return;
const CH=("BroadcastChannel" in window)?new BroadcastChannel("mbf-live"):null,send=m=>{try{CH&&CH.postMessage(m)}catch(e){}};
const me=()=>D.user?D.user.nom:"Invité",sv=()=>MBF.sv(),ico=(n,s)=>typeof I=="function"?I(n,s||18):"";
const ov=()=>document.getElementById("xlv"),host=()=>LV.mode=="host"&&LV.host,view=()=>LV.mode=="view"&&LV.cur;
const left=e=>{const s=Math.max(0,Math.ceil((e-Date.now())/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const feed=t=>{const f=document.getElementById("xlfeed");if(!f)return;f.insertAdjacentHTML("beforeend",'<div class="xlm sys">'+esc(t)+'</div>');f.scrollTop=f.scrollHeight};
const chip=t=>{const o=ov();if(!o)return;const c=document.createElement("div");c.className="yzbuy";c.textContent=t;o.append(c);setTimeout(()=>c.remove(),3200)};
/* ---------- état côté vendeur ---------- */
const H={flash:null,cpn:null,gw:null,ban:[],mute:[],sales:0,gmv:0,fans:{},gwp:new Set(),moments:[]};
const reset=()=>{Object.assign(H,{flash:null,cpn:null,gw:null,sales:0,gmv:0,fans:{},gwp:new Set(),moments:[]});H.ban=(D.lvban||[]).slice()};
const state=()=>({t:"x-st",id:LV.host.id,flash:H.flash,cpn:H.cpn,gw:H.gw&&{prize:H.gw.prize,kw:H.gw.kw,end:H.gw.end,n:H.gwp.size},ban:H.ban,mute:H.mute});
let hostId=null;
setInterval(()=>{if(host()){if(hostId!=LV.host.id){hostId=LV.host.id;reset()}
 if(H.flash&&(Date.now()>H.flash.end||H.flash.left<=0)){feed("Vente flash terminée : "+H.flash.n);H.flash=null}
 if(H.cpn&&(Date.now()>H.cpn.end||H.cpn.left<=0))H.cpn=null;
 if(H.gw&&Date.now()>H.gw.end)draw();
 send(state());paintHost()}else if(view())paintView()},1000);
const draw=()=>{const l=[...H.gwp],g=H.gw;H.gw=null;if(!l.length){feed("Tirage au sort terminé : aucun participant.");send({t:"x-win",id:LV.host.id,name:"",prize:g.prize});return}const w=l[Math.floor(Math.random()*l.length)];feed("🎉 Gagnant du tirage : "+w+" ("+g.prize+")");send({t:"x-win",id:LV.host.id,name:w,prize:g.prize});win(w,g.prize);MBF.note("Tirage au sort du live : "+w+" gagne "+g.prize)};
/* ---------- messages ---------- */
if(CH)CH.onmessage=e=>{const m=e.data||{};
 if(host()&&m.id==LV.host.id){
  if(m.t=="chat"){H.fans[m.name]=(H.fans[m.name]||0)+1;if(H.gw&&String(m.text).toLowerCase().includes(H.gw.kw.toLowerCase()))H.gwp.add(m.name)}
  else if(m.t=="like"){H.fans[m.name||"?"]=(H.fans[m.name||"?"]||0)}
  else if(m.t=="x-buy"){H.sales+=m.q||1;H.gmv+=(m.p||0)*(m.q||1);H.fans[m.name]=(H.fans[m.name]||0)+5;if(m.flash&&H.flash)H.flash.left=Math.max(0,H.flash.left-(m.q||1));feed("🛍 "+m.name+" vient d’acheter "+m.item);chip("🛍 "+m.name+" vient d’acheter");paintHost()}
  else if(m.t=="x-cpget"&&H.cpn){H.cpn.left=Math.max(0,H.cpn.left-1);feed("🎟 "+m.name+" a récupéré le coupon")}}
 else if(view()&&m.id==LV.cur.id){
  if(m.t=="x-st"){LV.cur.x=m;paintView()}
  else if(m.t=="x-buy"&&m.name!=me()){feed("🛍 "+m.name+" vient d’acheter "+m.item);chip("🛍 "+m.name+" vient d’acheter")}
  else if(m.t=="x-win")win(m.name,m.prize)}};
/* ---------- panneau vendeur ---------- */
let PT="flash";
const items=()=>(LV.host&&LV.host.items)||[];
const panel=()=>{const its=items();let b="";
 if(PT=="flash")b=H.flash?'<div class="yzlx"><b>⚡ '+esc(H.flash.n)+'</b><span>'+fmt(H.flash.price)+' <s>'+fmt(H.flash.old)+'</s></span><small>Reste '+H.flash.left+'/'+H.flash.qty+' · fin dans <i data-end="'+H.flash.end+'">'+left(H.flash.end)+'</i></small><button class="btn o" data-zl="fstop">Arrêter</button></div>':(its.length?'<label>Produit<select class="fi" id="zlfp">'+its.map(it=>'<option value="'+it.id+'">'+esc(it.n)+' · '+fmt(it.p)+'</option>').join("")+'</select></label><div class="yzl3"><label>Remise<select class="fi" id="zlfr">'+[10,15,20,30,40,50].map(n=>'<option value="'+n+'"'+(n==20?" selected":"")+'>-'+n+' %</option>').join("")+'</select></label><label>Quantité<input class="fi" id="zlfq" inputmode="numeric" value="10"></label><label>Durée<select class="fi" id="zlfd"><option value="1">1 min</option><option value="3" selected>3 min</option><option value="5">5 min</option><option value="10">10 min</option></select></label></div><button class="btn" data-zl="fgo">⚡ Lancer la vente flash</button>':'<p class="x22e">Ajoutez d’abord un produit au live.</p>');
 else if(PT=="cpn")b=H.cpn?'<div class="yzlx"><b>🎟 Coupon '+esc(H.cpn.c)+' · -'+H.cpn.pct+' %</b><small>Reste '+H.cpn.left+'/'+H.cpn.qty+' · fin dans <i data-end="'+H.cpn.end+'">'+left(H.cpn.end)+'</i></small><button class="btn o" data-zl="cstop">Arrêter</button></div>':'<p class="x22e">Les spectateurs récupèrent le coupon en un geste et l’utilisent au panier sur toute votre boutique.</p><div class="yzl3"><label>Remise<select class="fi" id="zlcr">'+[5,10,15,20,25].map(n=>'<option value="'+n+'"'+(n==10?" selected":"")+'>-'+n+' %</option>').join("")+'</select></label><label>Nombre<input class="fi" id="zlcq" inputmode="numeric" value="20"></label><label>Durée<select class="fi" id="zlcd"><option value="2">2 min</option><option value="5" selected>5 min</option><option value="15">15 min</option></select></label></div><button class="btn" data-zl="cgo">🎟 Lâcher le coupon</button>';
 else if(PT=="gw")b=H.gw?'<div class="yzlx"><b>🎁 '+esc(H.gw.prize)+'</b><small>Mot-clé « '+esc(H.gw.kw)+' » · '+H.gwp.size+' participant(s) · tirage dans <i data-end="'+H.gw.end+'">'+left(H.gw.end)+'</i></small><button class="btn" data-zl="gdraw">Tirer au sort maintenant</button></div>':'<label>Lot à gagner<input class="fi" id="zlgp" maxlength="60" placeholder="Ex. un pagne wax offert"></label><div class="yzl3"><label>Mot-clé à écrire<input class="fi" id="zlgk" maxlength="20" value="JE PARTICIPE"></label><label>Durée<select class="fi" id="zlgd"><option value="1">1 min</option><option value="3" selected>3 min</option><option value="5">5 min</option></select></label></div><button class="btn" data-zl="ggo">🎁 Lancer le tirage</button>';
 else if(PT=="st"){const v=Object.values(LV.pcs||{}).filter(pc=>pc.connectionState=="connected").length,f=Object.entries(H.fans).sort((a,b)=>b[1]-a[1]).slice(0,5);
  b='<div class="yzlk"><div><b>'+v+'</b><small>spectateurs</small></div><div><b>'+(LV.st.likes||0)+'</b><small>cœurs</small></div><div><b>'+(LV.st.comments||0)+'</b><small>commentaires</small></div><div><b>'+(LV.st.carts||0)+'</b><small>ajouts panier</small></div><div><b>'+H.sales+'</b><small>achats</small></div><div><b>'+fmt(H.gmv)+'</b><small>ventes</small></div></div><b>Meilleurs fans</b>'+(f.length?f.map(([n,s],i)=>'<div class="x22row"><span>'+(["🥇","🥈","🥉"][i]||"·")+' '+esc(n)+'</span><small>'+s+' pts</small></div>').join(""):'<p class="x22e">Pas encore d’interaction.</p>')}
 else b='<label>Mots interdits (séparés par des virgules)<input class="fi" id="zlban" value="'+esc(H.ban.join(", "))+'"></label><button class="btn o" data-zl="bsave">Enregistrer</button><label>Mettre un spectateur en sourdine<input class="fi" id="zlmu" placeholder="Nom affiché"></label><button class="btn o" data-zl="mute">Mettre en sourdine</button>'+(H.mute.length?'<div class="yzchl">'+H.mute.map(n=>'<button data-zl="unmute" data-v="'+esc(n)+'">'+esc(n)+' ✕</button>').join("")+'</div>':'');
 return '<div class="yqt">'+[["flash","⚡ Flash"],["cpn","🎟 Coupon"],["gw","🎁 Tirage"],["st","📊 Stats"],["mod","🛡 Modération"]].map(([k,t])=>'<button data-zl="pt" data-v="'+k+'" class="'+(PT==k?"on":"")+'">'+t+'</button>').join("")+'</div><div class="yzlb">'+b+'</div>'};
const paintHost=()=>{const o=ov();if(!o||!host())return;if(!o.querySelector(".yzltb"))o.insertAdjacentHTML("beforeend",'<button class="yzltb" data-zl="tools">'+ico("flame",18)+' Outils de vente</button><div class="yzlp" hidden></div>');
 const p=o.querySelector(".yzlp");if(!p.hidden&&!p.contains(document.activeElement)){p.innerHTML=panel()}else if(!p.hidden)p.querySelectorAll("[data-end]").forEach(i=>i.textContent=left(+i.dataset.end));
 const b=o.querySelector(".yzltb");b.classList.toggle("on",!!(H.flash||H.cpn||H.gw))};
/* ---------- bannières spectateur ---------- */
const W=()=>{const w=D.wal=D.wal||{};w.cp=w.cp||[];w.used=w.used||[];return w};
D.lvfl=D.lvfl||{};
const restore=()=>{let ch=0;Object.entries(D.lvfl).forEach(([id,f])=>{if(Date.now()>f.end){const p=prod(id);if(p&&p.p==f.price){p.p=f.orig;if(p.old==f.orig&&!p.camp)delete p.old}delete D.lvfl[id];ch=1}});if(ch)sv()};setInterval(restore,5000);restore();
const paintView=()=>{const o=ov(),x=LV.cur&&LV.cur.x;if(!o||!x)return;let w=o.querySelector(".yzvw");if(!w){o.insertAdjacentHTML("beforeend",'<div class="yzvw"></div>');w=o.querySelector(".yzvw")}
 const f=x.flash&&Date.now()<x.flash.end&&x.flash.left>0?x.flash:null,c=x.cpn&&Date.now()<x.cpn.end&&x.cpn.left>0?x.cpn:null,g=x.gw&&Date.now()<x.gw.end?x.gw:null,got=c&&W().cp.includes(c.c+"|"+c.v);
 const key=JSON.stringify([f&&[f.pid,f.left],c&&[c.c,c.left,got],g&&[g.kw,g.n]]);
 if(w.dataset.k!=key){w.dataset.k=key;w.innerHTML=(f?'<div class="yzfl"><b>⚡ VENTE FLASH</b><span>'+esc(f.n)+'</span><span><b>'+fmt(f.price)+'</b> <s>'+fmt(f.old)+'</s></span><div class="yzflb"><i style="width:'+Math.round(f.left/f.qty*100)+'%"></i></div><small>Plus que '+f.left+' · <i data-end="'+f.end+'">'+left(f.end)+'</i></small><button class="btn" data-zl="fbuy">Acheter maintenant</button></div>':'')
  +(c?'<div class="yzcd"><b>🎟 -'+c.pct+' %</b><span>Coupon '+esc(c.v)+'<small>Reste '+c.left+' · <i data-end="'+c.end+'">'+left(c.end)+'</i></small></span><button class="btn" data-zl="cget"'+(got?' disabled':'')+'>'+(got?"Récupéré ✓":"Récupérer")+'</button></div>':'')
  +(g?'<div class="yzgw"><b>🎁 Tirage au sort : '+esc(g.prize)+'</b><small>Écrivez « '+esc(g.kw)+' » dans le chat · '+g.n+' participant(s) · <i data-end="'+g.end+'">'+left(g.end)+'</i></small><button class="btn o" data-zl="gjoin">Participer</button></div>':'')}
 else w.querySelectorAll("[data-end]").forEach(i=>i.textContent=left(+i.dataset.end));
 const muted=(x.mute||[]).includes(me()),inp=document.getElementById("xlin");if(inp){inp.disabled=muted;if(muted)inp.placeholder="Vous avez été mis en sourdine par le vendeur"}
 modFeed(x.ban||[],x.mute||[])};
const modFeed=(ban,mute)=>{const f=document.getElementById("xlfeed");if(!f)return;f.querySelectorAll(".xlm:not(.sys):not([data-zm])").forEach(m=>{m.dataset.zm=1;const t=(m.textContent||"").toLowerCase(),n=m.querySelector("b")&&m.querySelector("b").textContent;if(mute.includes(n))m.remove();else if(ban.some(w=>w&&t.includes(w.toLowerCase())))m.innerHTML='<i style="opacity:.6">Message masqué par la modération</i>'})};
setInterval(()=>{if(host())modFeed(H.ban,H.mute)},800);
const WD=document.createElement("dialog");WD.className="x22d yzwin";document.body.append(WD);
const win=(n,prize)=>{WD.innerHTML='<div style="font-size:3rem;text-align:center">🎉</div><h3 style="text-align:center">'+(n?(n==me()?"Vous avez gagné !":"Gagnant : "+esc(n)):"Tirage terminé")+'</h3><p class="x22e" style="text-align:center">'+(n?esc(prize)+(n==me()?" — le vendeur va vous contacter.":""):"Personne n’a participé cette fois.")+'</p><button class="btn" data-zl="wx" style="width:100%">Fermer</button>';try{if(!WD.open)WD.showModal()}catch(e){}if(n==me())MBF.note("Vous avez gagné le tirage au sort du live : "+prize)};
/* « Acheter maintenant » sur le produit présenté */
const addBuy=()=>{const p=document.getElementById("xlpin");if(!p||!view()||p.querySelector(".yzbn"))return;const btn=p.querySelector("button[data-pid]");if(btn)btn.insertAdjacentHTML("afterend",'<button type="button" class="yzbn" data-zl="buy" data-pid="'+btn.dataset.pid+'">Acheter</button>')};
new MutationObserver(()=>{if(LV.mode)addBuy()}).observe(document.body,{childList:true,subtree:true});
const buy=(it,price,flash)=>{const p=prod(it.id);if(p){if(flash){if(D.lvfl[p.id]==null||D.lvfl[p.id].end<Date.now())D.lvfl[p.id]={orig:D.lvfl[p.id]?D.lvfl[p.id].orig:p.p,price,end:flash.end};p.old=D.lvfl[p.id].orig;p.p=price}S.cart[p.id]=(S.cart[p.id]||0)+1;sv();if(typeof badges=="function")badges()}
 send({t:"x-buy",id:LV.cur.id,name:me(),item:it.n,p:price,q:1,flash:!!flash});feed(p?"Ajouté au panier : "+it.n+(flash?" au prix flash "+fmt(price):""):"Demande envoyée au vendeur : "+it.n);chip(p?"Ajouté ✓ · finalisez dans le panier":"Demande envoyée")};
/* ---------- clics ---------- */
document.addEventListener("click",e=>{const pin=e.target.closest('[data-xl="pin"]');if(pin&&host())H.moments.push({t:Date.now()-LV.host.started,pid:+pin.dataset.pid||pin.dataset.pid});
 const b=e.target.closest("[data-zl]");if(!b)return;const k=b.dataset.zl,v=b.dataset.v;
 if(k=="tools"){const p=ov().querySelector(".yzlp");p.hidden=!p.hidden;if(!p.hidden)p.innerHTML=panel()}
 else if(k=="pt"){PT=v;ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="fgo"){const it=items().find(x=>x.id==val("zlfp")),r=+val("zlfr"),q=Math.max(1,parseInt(val("zlfq"),10)||1);if(!it)return;H.flash={pid:it.id,n:it.n,old:it.p,price:Math.round(it.p*(1-r/100)/100)*100,qty:q,left:q,end:Date.now()+val("zlfd")*60000};LV.host.pin=it.id;feed("⚡ Vente flash lancée : "+it.n);send(state());ov().querySelector(".yzlp").innerHTML=panel();toast("Vente flash lancée")}
 else if(k=="fstop"){H.flash=null;send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="cgo"){const c="LIVE"+Math.random().toString(36).slice(2,6).toUpperCase(),pct=+val("zlcr"),q=Math.max(1,parseInt(val("zlcq"),10)||1),v2=LV.host.shop;D.promos=D.promos||[];D.promos.push({c,pct,v:v2,on:1,lv:1});sv();H.cpn={c,pct,v:v2,qty:q,left:q,end:Date.now()+val("zlcd")*60000};feed("🎟 Coupon -"+pct+" % lâché : "+c);send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="cstop"){H.cpn=null;send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="ggo"){const prize=val("zlgp").trim(),kw=val("zlgk").trim()||"JE PARTICIPE";if(!prize)return toast("Indiquez le lot à gagner");H.gw={prize,kw,end:Date.now()+val("zlgd")*60000};H.gwp=new Set();feed("🎁 Tirage au sort : écrivez « "+kw+" » pour gagner "+prize);send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="gdraw"){draw();ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="bsave"){H.ban=val("zlban").split(",").map(s=>s.trim()).filter(Boolean);D.lvban=H.ban;sv();send(state());toast("Modération enregistrée")}
 else if(k=="mute"){const n=val("zlmu").trim();if(n&&!H.mute.includes(n))H.mute.push(n);send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="unmute"){H.mute=H.mute.filter(x=>x!=v);send(state());ov().querySelector(".yzlp").innerHTML=panel()}
 else if(k=="fbuy"){const f=LV.cur.x&&LV.cur.x.flash;if(!f||Date.now()>f.end||f.left<=0)return toast("Vente flash terminée");buy({id:f.pid,n:f.n},f.price,f)}
 else if(k=="buy"){const it=(LV.cur.items||[]).find(x=>x.id==b.dataset.pid);if(!it)return;if(b.dataset.done){const c=document.querySelector('#xlv [data-xl="close"]');if(c)c.click();setTimeout(()=>go("panier"),50);return}buy(it,it.p);b.dataset.done=1;b.textContent="Panier ›"}
 else if(k=="cget"){if(!D.user)return toast("Connectez-vous pour récupérer le coupon");const c=LV.cur.x.cpn;D.promos=D.promos||[];if(!D.promos.some(p=>p.c==c.c))D.promos.push({c:c.c,pct:c.pct,v:c.v,on:1,lv:1});if(!W().cp.includes(c.c+"|"+c.v))W().cp.push(c.c+"|"+c.v);sv();send({t:"x-cpget",id:LV.cur.id,name:me()});toast("Coupon "+c.c+" récupéré : utilisable au panier");paintView()}
 else if(k=="gjoin"){const g=LV.cur.x.gw,i=document.getElementById("xlin");if(!g||!i)return;i.value=g.kw;const s=document.querySelector('[data-xl="send"]');if(s)s.click();b.textContent="Participation envoyée ✓";b.disabled=true}
 else if(k=="wx")WD.close()},true);
/* ---------- Rediffusions (IndexedDB) ---------- */
const db=()=>new Promise((res,rej)=>{const r=indexedDB.open("mbf-replays",1);r.onupgradeneeded=()=>r.result.createObjectStore("r",{keyPath:"id"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const put=o=>db().then(d=>new Promise(r=>{const t=d.transaction("r","readwrite");t.objectStore("r").put(o);t.oncomplete=r}));
const all=()=>db().then(d=>new Promise(r=>{const q=d.transaction("r").objectStore("r").getAll();q.onsuccess=()=>r(q.result||[])})).catch(()=>[]);
const del=id=>db().then(d=>new Promise(r=>{const t=d.transaction("r","readwrite");t.objectStore("r").delete(id);t.oncomplete=r}));
let lastHost=null,saved={};setInterval(()=>{if(host())lastHost={l:LV.host,mom:H.moments.slice()}},1000);
new MutationObserver(()=>{const a=document.getElementById("xldl");if(!a||!lastHost||saved[lastHost.l.id])return;const L=lastHost.l;saved[L.id]=1;
 fetch(a.href).then(r=>r.blob()).then(blob=>put({id:L.id,title:L.title,shop:L.shop,by:L.by,items:L.items,moments:lastHost.mom,dur:(L.ended||Date.now())-L.started,ts:L.started,peak:L.peak,likes:L.likes,blob})).then(()=>{a.insertAdjacentHTML("beforebegin",'<p class="x22e" style="color:#fff">✓ Rediffusion enregistrée : elle apparaît dans l’onglet « Rediffusions ».</p>')}).catch(()=>{})}).observe(document.body,{childList:true,subtree:true});
let RON=false;
const rcard=r=>'<article class="xlc"><div class="xlci"><img src="'+(r.items&&r.items[0]?(r.items[0].img||(prod(r.items[0].id)?A("assets/produits/"+prod(r.items[0].id).i+".webp"):"")):"")+'" alt=""><span class="xlbadge off">▶ Rediffusion</span><span class="xlvw">'+Math.max(1,Math.round(r.dur/60000))+' min</span></div><div class="xlcb2"><b>'+esc(r.title||"Live")+'</b><small>'+esc(r.shop||"")+' · '+new Date(r.ts).toLocaleDateString("fr-FR",{day:"numeric",month:"short"})+' · '+(r.items||[]).length+' produit(s)</small><button type="button" class="btn" data-zr="play" data-v="'+r.id+'">▶ Regarder</button></div></article>';
const replays=()=>{const g=app.querySelector(".xlpg .xlg");if(!g)return;all().then(l=>{if(!RON)return;l.sort((a,b)=>b.ts-a.ts);g.innerHTML=l.length?l.map(rcard).join(""):'<div class="xaem">Aucune rediffusion pour le moment. Les lives terminés sur cet appareil apparaîtront ici.</div>'})};
const tab=()=>{const t=app.querySelector(".xlpg .xac");if(!t||t.querySelector("[data-zr=tab]"))return;t.insertAdjacentHTML("beforeend",'<button type="button" data-zr="tab" class="'+(RON?"xon":"")+'">Rediffusions</button>');if(RON){t.querySelectorAll("[data-xl=tab]").forEach(x=>x.classList.remove("xon"));replays()}};
new MutationObserver(()=>{if(S.view=="lives")tab()}).observe(app,{childList:true,subtree:true});
const RD=document.createElement("dialog");RD.className="x22d yzrd";document.body.append(RD);RD.addEventListener("close",()=>{const v=RD.querySelector("video");if(v){v.pause();URL.revokeObjectURL(v.src)}});
const mm=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
document.addEventListener("click",e=>{if(e.target.closest("[data-xl=tab]"))RON=false;const b=e.target.closest("[data-zr]");if(!b)return;const k=b.dataset.zr;
 if(k=="tab"){RON=true;b.parentNode.querySelectorAll("button").forEach(x=>x.classList.toggle("xon",x==b));replays()}
 else if(k=="play"){all().then(l=>{const r=l.find(x=>x.id==b.dataset.v);if(!r)return;const u=URL.createObjectURL(r.blob),own=D.user&&MBF.shop()==r.shop;
  RD.innerHTML='<div class="yzrp"><video src="'+u+'" controls playsinline autoplay></video><div class="yzrs"><h3>'+esc(r.title||"Live")+'</h3><small class="x22e">'+esc(r.shop)+' · '+(r.peak||0)+' spectateurs max · ❤ '+(r.likes||0)+'</small><b>Produits présentés</b>'+(r.items||[]).map(it=>{const m=(r.moments||[]).find(x=>x.pid==it.id),p=prod(it.id);return '<div class="yzri2"><img src="'+(it.img||(p?A("assets/produits/"+p.i+".webp"):""))+'" alt=""><span><b>'+esc(it.n)+'</b><small>'+fmt(it.p)+'</small></span>'+(m?'<button class="btn o" data-zr="seek" data-v="'+Math.floor(m.t/1000)+'">▶ '+mm(m.t)+'</button>':'')+(p?'<button class="btn" data-zr="cart" data-v="'+p.id+'">'+ico("cart",14)+'</button>':'')+'</div>'}).join("")+'<div class="x22row">'+(own?'<button class="btn o" data-zr="del" data-v="'+r.id+'">Supprimer</button>':'<span></span>')+'<button class="btn o" data-zr="x">Fermer</button></div></div></div>';RD.showModal()})}
 else if(k=="seek"){const v=RD.querySelector("video");if(v){v.currentTime=+b.dataset.v;v.play().catch(()=>{})}}
 else if(k=="cart"){S.cart[b.dataset.v]=(S.cart[b.dataset.v]||0)+1;sv();if(typeof badges=="function")badges();toast("Ajouté au panier")}
 else if(k=="del"){if(!confirm("Supprimer cette rediffusion ?"))return;del(+b.dataset.v).then(()=>{RD.close();replays()})}
 else if(k=="x")RD.close()});
}
