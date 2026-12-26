// Shopping en direct : fonctions des grandes plateformes encore absentes (décembre 2026).
// Vendeur (bouton « Animation ») : enchères en direct façon Whatnot (mise minimale, pas d'enchère, prolongation
// automatique des 15 dernières secondes, gagnant ajouté au panier au prix adjugé), sondages, questions des spectateurs,
// annonce épinglée à l'écran, messages et réponses rapides, objectif de cœurs, mise en pause du direct.
// Spectateur : enchérir, voter, poser une question (❓), voir l'annonce et l'objectif, écran « Pause »,
// mini-lecteur (image dans l'image) et signalement d'un live.
{
const LV=window.MBF.LV;if(!LV)return;
const CH=("BroadcastChannel" in window)?new BroadcastChannel("mbf-live"):null,send=m=>{try{CH&&CH.postMessage(m)}catch(e){}};
const me=()=>D.user?D.user.nom:"Invité",sv=()=>MBF.sv(),ov=()=>document.getElementById("xlv");
const host=()=>LV.mode=="host"&&LV.host,view=()=>LV.mode=="view"&&LV.cur;
const left=e=>{const s=Math.max(0,Math.ceil((e-Date.now())/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const feed=t=>{const f=document.getElementById("xlfeed");if(!f)return;f.insertAdjacentHTML("beforeend",'<div class="xlm sys">'+esc(t)+'</div>');f.scrollTop=f.scrollHeight};
const chip=t=>{const o=ov();if(!o)return;const c=document.createElement("div");c.className="yzbuy";c.textContent=t;o.append(c);setTimeout(()=>c.remove(),3200)};
const items=()=>(LV.host&&LV.host.items)||[];
const pimg=it=>it.img||(prod(it.id)?A("assets/produits/"+prod(it.id).i+".webp"):"");
D.lvqr=D.lvqr||["Bienvenue à tous 👋 Abonnez-vous à la boutique !","Livraison possible partout au Burkina","Paiement Orange Money, Moov Money ou à la livraison","Écrivez le nom du produit qui vous intéresse","Dernières pièces, ne tardez pas !"];
/* ---------- état côté vendeur ---------- */
const H={auc:null,poll:null,ann:"",pause:false,goal:0,goalOk:false,qs:[],id:null};
const st=()=>({t:"y-st",id:LV.host.id,auc:H.auc&&{pid:H.auc.pid,n:H.auc.n,img:H.auc.img,price:H.auc.price,step:H.auc.step,end:H.auc.end,top:H.auc.top,bids:H.auc.bids},
 poll:H.poll&&{q:H.poll.q,o:H.poll.o,c:H.poll.o.map((_,i)=>Object.values(H.poll.v).filter(x=>x==i).length),end:H.poll.end},ann:H.ann,pause:H.pause,goal:H.goal,likes:LV.st.likes||0});
const hostMsg=t=>{if(!host())return;send({t:"chat",id:LV.host.id,name:LV.host.shop||me(),text:t})};
const endAuc=()=>{const a=H.auc;H.auc=null;if(!a)return;if(a.top){feed("🔨 Adjugé à "+a.top+" : "+a.n+" pour "+fmt(a.price));send({t:"y-won",id:LV.host.id,name:a.top,pid:a.pid,n:a.n,price:a.price})}else feed("🔨 Enchère terminée sans mise : "+a.n)};
setInterval(()=>{if(host()){if(H.id!=LV.host.id){Object.assign(H,{auc:null,poll:null,ann:"",pause:false,goal:0,goalOk:false,qs:[],id:LV.host.id})}
  if(H.auc&&Date.now()>H.auc.end)endAuc();
  if(H.poll&&Date.now()>H.poll.end){const c=st().poll.c,w=c.indexOf(Math.max(...c));feed("📊 Sondage terminé : « "+H.poll.o[w]+" » l’emporte");H.poll.done=1;H.poll.end=Date.now()+8000;setTimeout(()=>{if(H.poll&&H.poll.done)H.poll=null},8000)}
  if(H.goal&&!H.goalOk&&(LV.st.likes||0)>=H.goal){H.goalOk=true;feed("🎉 Objectif de "+H.goal+" cœurs atteint !");hostMsg("🎉 Objectif de "+H.goal+" cœurs atteint, merci à tous !")}
  send(st());paintHost()}
 else if(view())paintView()},1000);
if(CH)CH.addEventListener("message",e=>{const m=e.data||{};
 if(host()&&m.id==LV.host.id){
  if(m.t=="y-bid"&&H.auc&&Date.now()<H.auc.end){const a=H.auc,min=a.top?a.price+a.step:a.price;if(m.amt>=min&&m.name!=a.top){a.price=m.amt;a.top=m.name;a.bids++;if(a.end-Date.now()<15000)a.end=Date.now()+15000;feed("🔨 "+m.name+" mise "+fmt(m.amt));send(st());paintHost(true)}}
  else if(m.t=="y-vote"&&H.poll&&!H.poll.done){H.poll.v[m.name]=m.i;paintHost(true)}
  else if(m.t=="chat"&&String(m.text||"").startsWith("❓")){H.qs.unshift({n:m.name,t:String(m.text).replace(/^❓\s*/,""),ts:Date.now()});if(PT2=="q")paintHost(true);const b=ov()&&ov().querySelector(".yzan");if(b)b.dataset.q=H.qs.filter(q=>!q.done).length}}
 else if(view()&&m.id==LV.cur.id){
  if(m.t=="y-st"){const was=LV.cur.y;LV.cur.y=m;if(was&&was.auc&&m.auc&&m.auc.top!=was.auc.top&&was.auc.top==me())chip("Vous avez été dépassé ! Nouvelle mise : "+fmt(m.auc.price));paintView()}
  else if(m.t=="y-won"){if(m.name==me()){const p=prod(m.pid);if(p){D.lvfl=D.lvfl||{};D.lvfl[p.id]={orig:D.lvfl[p.id]?D.lvfl[p.id].orig:p.p,price:m.price,end:Date.now()+864e5};p.old=D.lvfl[p.id].orig;p.p=m.price;S.cart[p.id]=(S.cart[p.id]||0)+1;sv();if(typeof badges=="function")badges()}
    WD.innerHTML='<div style="font-size:3rem;text-align:center">🔨</div><h3 style="text-align:center">Vous avez remporté l’enchère !</h3><p class="x22e" style="text-align:center">'+esc(m.n)+' pour <b>'+fmt(m.price)+'</b>.'+(p?' L’article est dans votre panier à ce prix pendant 24 h.':' Le vendeur va vous contacter.')+'</p><button class="btn" data-zz="wx" style="width:100%;justify-content:center">Super !</button>';WD.showModal()}
   else{feed("🔨 Adjugé à "+m.name+" : "+m.n+" ("+fmt(m.price)+")");chip("🔨 Adjugé à "+m.name)}}}});
const WD=document.createElement("dialog");WD.className="x22d yzwin";document.body.append(WD);
/* ---------- panneau « Animation » du vendeur ---------- */
let PT2="auc";
const panel=()=>{const its=items();let b="";
 if(PT2=="auc")b=H.auc?'<div class="yzlx"><b>🔨 '+esc(H.auc.n)+'</b><span>Mise actuelle : <b>'+fmt(H.auc.price)+'</b>'+(H.auc.top?' · '+esc(H.auc.top):' · aucune mise')+'</span><small>'+H.auc.bids+' mise(s) · fin dans <i data-end="'+H.auc.end+'">'+left(H.auc.end)+'</i></small><div class="yzrow"><button class="btn" data-zz="aend">Adjuger maintenant</button><button class="btn o" data-zz="acancel">Annuler</button></div></div>'
  :its.length?'<label>Produit<select class="fi" id="zzap">'+its.map(it=>'<option value="'+it.id+'">'+esc(it.n)+' · '+fmt(it.p)+'</option>').join("")+'</select></label><div class="yzg3"><label>Mise de départ (F)<input class="fi" id="zzas" inputmode="numeric" placeholder="Auto : 30 % du prix"></label><label>Pas (F)<input class="fi" id="zzai" inputmode="numeric" value="500"></label><label>Durée<select class="fi" id="zzad"><option value="30">30 s</option><option value="60" selected>1 min</option><option value="120">2 min</option><option value="300">5 min</option></select></label></div><small class="x22e">Chaque mise dans les 15 dernières secondes relance le chrono à 15 s. Le gagnant reçoit l’article dans son panier au prix adjugé.</small><button class="btn" data-zz="ago">🔨 Lancer l’enchère</button>'
  :'<p class="x22e">Ajoutez d’abord un produit au live (bouton ＋).</p>';
 else if(PT2=="poll"){if(H.poll){const c=st().poll.c,tot=c.reduce((a,x)=>a+x,0)||1;b='<div class="yzlx"><b>📊 '+esc(H.poll.q)+'</b>'+H.poll.o.map((o,i)=>'<div class="yzpb"><span>'+esc(o)+'</span><i style="width:'+Math.round(c[i]/tot*100)+'%"></i><small>'+c[i]+'</small></div>').join("")+'<small>'+(H.poll.done?"Terminé":"Fin dans <i data-end=\""+H.poll.end+"\">"+left(H.poll.end)+"</i>")+'</small><button class="btn o" data-zz="pstop">Arrêter</button></div>'}
  else b='<label>Question<input class="fi" id="zzpq" maxlength="80" placeholder="Ex. Quelle couleur je vous montre ensuite ?"></label><div class="yzg2"><input class="fi" id="zzp1" maxlength="30" placeholder="Réponse 1"><input class="fi" id="zzp2" maxlength="30" placeholder="Réponse 2"><input class="fi" id="zzp3" maxlength="30" placeholder="Réponse 3 (facultatif)"><input class="fi" id="zzp4" maxlength="30" placeholder="Réponse 4 (facultatif)"></div><label>Durée<select class="fi" id="zzpd"><option value="30">30 s</option><option value="60" selected>1 min</option><option value="180">3 min</option></select></label><button class="btn" data-zz="pgo">📊 Lancer le sondage</button>'}
 else if(PT2=="q"){const l=H.qs.filter(q=>!q.done);b=l.length?l.slice(0,20).map(q=>'<div class="yzq"><span><b>'+esc(q.n)+'</b> '+esc(q.t)+'</span><button class="btn o" data-zz="qshow" data-v="'+q.ts+'">À l’écran</button><button data-zz="qdone" data-v="'+q.ts+'" aria-label="Répondu">✓</button></div>').join(""):'<p class="x22e">Les questions des spectateurs (envoyées avec ❓) arrivent ici, pour que vous n’en ratiez aucune.</p>'}
 else if(PT2=="msg")b='<label>Annonce épinglée à l’écran<div class="yzrow"><input class="fi" id="zzan" maxlength="100" value="'+esc(H.ann)+'" placeholder="Ex. -10 % sur tout pendant le live"><button class="btn" data-zz="anset">Épingler</button>'+(H.ann?'<button class="btn o" data-zz="anclr">Retirer</button>':'')+'</div></label>'
  +'<label>Message aux spectateurs<div class="yzrow"><input class="fi" id="zzmsg" maxlength="140" placeholder="Écrivez un message…"><button class="btn" data-zz="msend">Envoyer</button></div></label>'
  +'<b class="yzlb2">Réponses rapides</b><div class="yzqr">'+D.lvqr.map((t,i)=>'<button data-zz="qr" data-v="'+i+'">'+esc(t)+'</button>').join("")+'</div><div class="yzrow"><input class="fi" id="zzqra" maxlength="100" placeholder="Ajouter une réponse rapide"><button class="btn o" data-zz="qradd">Ajouter</button></div>';
 else b='<label>Objectif de cœurs<div class="yzrow"><input class="fi" id="zzgl" inputmode="numeric" value="'+(H.goal||"")+'" placeholder="Ex. 500"><button class="btn" data-zz="gset">Afficher</button>'+(H.goal?'<button class="btn o" data-zz="gclr">Retirer</button>':'')+'</div></label>'+(H.goal?'<div class="yzpb"><span>❤ '+(LV.st.likes||0)+' / '+H.goal+'</span><i style="width:'+Math.min(100,Math.round((LV.st.likes||0)/H.goal*100))+'%"></i></div>':'')
  +'<button class="btn '+(H.pause?"":"o")+'" data-zz="pause">'+(H.pause?"▶ Reprendre le direct":"⏸ Mettre le direct en pause")+'</button><small class="x22e">En pause, les spectateurs voient « De retour dans un instant » au lieu de votre image.</small>';
 const nq=H.qs.filter(q=>!q.done).length;
 return '<div class="yqt">'+[["auc","🔨 Enchère"],["poll","📊 Sondage"],["q","❓ Questions"+(nq?" ("+nq+")":"")],["msg","💬 Messages"],["goal","🎯 Objectif"]].map(([k,t])=>'<button data-zz="pt" data-v="'+k+'" class="'+(PT2==k?"on":"")+'">'+t+'</button>').join("")+'</div><div class="yzlb">'+b+'</div>'};
const paintHost=force=>{const o=ov();if(!o||!host())return;if(!o.querySelector(".yzan"))o.insertAdjacentHTML("beforeend",'<button class="yzan" data-zz="tools">🎬 Animation</button><div class="yzap" hidden></div>');
 const p=o.querySelector(".yzap");if(!p.hidden){if(force===true&&!p.contains(document.activeElement))p.innerHTML=panel();else p.querySelectorAll("[data-end]").forEach(i=>i.textContent=left(+i.dataset.end))}
 o.querySelector(".yzan").classList.toggle("on",!!(H.auc||H.poll||H.ann||H.pause||H.goal));o.classList.toggle("yzpaused",H.pause)};
/* ---------- affichage spectateur ---------- */
const paintView=()=>{const o=ov(),y=LV.cur&&LV.cur.y;if(!o)return;
 const top=o.querySelector(".xltop");if(top&&!top.querySelector("[data-zz=rep]")){const c=top.querySelector('[data-xl="close"]');if(c)c.insertAdjacentHTML("beforebegin",(document.pictureInPictureEnabled?'<button type="button" class="xlx" data-zz="pip" aria-label="Mini-lecteur" title="Mini-lecteur">⧉</button>':'')+'<button type="button" class="xlx" data-zz="rep" aria-label="Signaler" title="Signaler ce live">⚑</button>')}
 const cb=o.querySelector(".xlcb");if(cb&&!cb.querySelector("[data-zz=qmode]")){const s=cb.querySelector('[data-xl="send"]');if(s)s.insertAdjacentHTML("afterend",'<button type="button" class="yzqm'+(QM?" on":"")+'" data-zz="qmode" aria-label="Poser une question" title="Poser une question au vendeur">❓</button>')}
 if(!y)return;let w=o.querySelector(".yzv2");if(!w){o.insertAdjacentHTML("beforeend",'<div class="yzv2"></div><div class="yzpz" hidden><b>⏸</b><span>De retour dans un instant</span><small>Le vendeur a mis le direct en pause</small></div>');w=o.querySelector(".yzv2")}
 o.querySelector(".yzpz").hidden=!y.pause;
 const a=y.auc&&Date.now()<y.auc.end?y.auc:null,pl=y.poll,voted=pl&&VOTES[LV.cur.id+"|"+pl.q];
 const key=JSON.stringify([a&&[a.price,a.top,a.bids],pl&&[pl.c,pl.end,voted],y.ann,y.goal,y.goal&&Math.floor((y.likes||0)/Math.max(1,y.goal/50))]);
 if(w.dataset.k!=key){w.dataset.k=key;const nx=a?(a.top?a.price+a.step:a.price):0;
  w.innerHTML=(y.ann?'<div class="yzann">📌 '+esc(y.ann)+'</div>':'')
  +(y.goal?'<div class="yzgoal"><span>❤ '+(y.likes||0)+' / '+y.goal+'</span><i style="width:'+Math.min(100,Math.round((y.likes||0)/y.goal*100))+'%"></i></div>':'')
  +(a?'<div class="yzauc"><img src="'+esc(a.img||"")+'" alt=""><div><b>🔨 ENCHÈRE · '+esc(a.n)+'</b><span>'+(a.top?'Mise actuelle <b>'+fmt(a.price)+'</b> · '+(a.top==me()?"vous menez !":esc(a.top)):'Mise de départ <b>'+fmt(a.price)+'</b>')+'</span><small>'+a.bids+' mise(s) · <i data-end="'+a.end+'">'+left(a.end)+'</i></small></div><button class="btn" data-zz="bid" data-v="'+nx+'"'+(a.top==me()?" disabled":"")+'>Miser '+fmt(nx)+'</button></div>':'')
  +(pl?(()=>{const tot=pl.c.reduce((s,x)=>s+x,0)||1;return '<div class="yzpoll"><b>📊 '+esc(pl.q)+'</b>'+pl.o.map((op,i)=>'<button data-zz="vote" data-v="'+i+'" class="'+(voted!=null&&+voted==i?"on":"")+'"'+(voted!=null||Date.now()>pl.end?" disabled":"")+'><i style="width:'+(voted!=null||Date.now()>pl.end?Math.round(pl.c[i]/tot*100):0)+'%"></i><span>'+esc(op)+'</span>'+(voted!=null||Date.now()>pl.end?'<small>'+Math.round(pl.c[i]/tot*100)+' %</small>':'')+'</button>').join("")+'</div>'})():'')}
 else w.querySelectorAll("[data-end]").forEach(i=>i.textContent=left(+i.dataset.end));
 const z=o.querySelector(".yzvw");w.style.top=z&&z.children.length?(z.offsetTop+z.offsetHeight+8)+"px":""};
let QM=false;const VOTES={};
// envoi en mode question : on préfixe le message par ❓
const qPrefix=()=>{if(!QM||!view())return;const i=document.getElementById("xlin");if(i&&i.value.trim()&&!i.value.startsWith("❓"))i.value="❓ "+i.value.trim()};
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.id=="xlin")qPrefix()},true);
const RPD=document.createElement("dialog");RPD.className="x22d";RPD.innerHTML='<h3>Signaler ce live</h3><div class="yzrp">'+["Produit interdit ou contrefait","Arnaque ou prix trompeur","Contenu choquant","Harcèlement dans le chat","Autre"].map(r=>'<button type="button" data-zz="repv" data-v="'+r+'">'+r+'</button>').join("")+'</div><button class="btn o" type="button" data-zz="repx" style="width:100%;justify-content:center;margin-top:10px">Annuler</button>';document.body.append(RPD);
/* ---------- clics ---------- */
document.addEventListener("click",e=>{if(e.target.closest('[data-xl="send"]'))qPrefix();
 const b=e.target.closest("[data-zz]");if(!b)return;const k=b.dataset.zz,v=b.dataset.v,o=ov(),P2=()=>o&&o.querySelector(".yzap"),rp=()=>{const p=P2();if(p)p.innerHTML=panel()};
 if(k=="tools"){const p=P2();p.hidden=!p.hidden;if(!p.hidden){p.innerHTML=panel();const t=o.querySelector(".yzlp");if(t)t.hidden=true}}
 else if(k=="pt"){PT2=v;rp()}
 else if(k=="ago"){const it=items().find(x=>x.id==val("zzap")),s=parseInt(String(val("zzas")).replace(/\D/g,""),10)||Math.max(100,Math.round(((items().find(x=>x.id==val("zzap"))||{}).p||1000)*.3/100)*100),i=parseInt(String(val("zzai")).replace(/\D/g,""),10)||500;if(!it)return;if(!(s>0))return toast("Indiquez la mise de départ");
  H.auc={pid:it.id,n:it.n,img:pimg(it),price:s,step:i,end:Date.now()+val("zzad")*1000,top:"",bids:0};LV.host.pin=it.id;feed("🔨 Enchère lancée : "+it.n+" à partir de "+fmt(s));send(st());rp()}
 else if(k=="aend"){endAuc();send(st());rp()}
 else if(k=="acancel"){if(H.auc)feed("Enchère annulée : "+H.auc.n);H.auc=null;send(st());rp()}
 else if(k=="pgo"){const q=val("zzpq").trim(),op=["zzp1","zzp2","zzp3","zzp4"].map(val).map(s=>s.trim()).filter(Boolean);if(!q||op.length<2)return toast("Une question et au moins 2 réponses");H.poll={q,o:op,v:{},end:Date.now()+val("zzpd")*1000};feed("📊 Sondage : "+q);send(st());rp()}
 else if(k=="pstop"){H.poll=null;send(st());rp()}
 else if(k=="qshow"){const q=H.qs.find(x=>x.ts==v);if(q){H.ann="❓ "+q.n+" : "+q.t;q.done=1;send(st());rp()}}
 else if(k=="qdone"){const q=H.qs.find(x=>x.ts==v);if(q)q.done=1;rp()}
 else if(k=="anset"){H.ann=val("zzan").trim();send(st());rp()}
 else if(k=="anclr"){H.ann="";send(st());rp()}
 else if(k=="msend"){const t=val("zzmsg").trim();if(t){hostMsg(t);$q("zzmsg").value=""}}
 else if(k=="qr"){const t=D.lvqr[+v];if(t){hostMsg(t);toast("Message envoyé")}}
 else if(k=="qradd"){const t=val("zzqra").trim();if(t){D.lvqr.push(t);sv();rp()}}
 else if(k=="gset"){H.goal=parseInt(String(val("zzgl")).replace(/\D/g,""),10)||0;H.goalOk=(LV.st.likes||0)>=H.goal;send(st());rp()}
 else if(k=="gclr"){H.goal=0;send(st());rp()}
 else if(k=="pause"){H.pause=!H.pause;feed(H.pause?"⏸ Direct en pause":"▶ Direct repris");send(st());rp();paintHost()}
 else if(k=="bid"){if(!D.user)return toast("Connectez-vous pour enchérir");send({t:"y-bid",id:LV.cur.id,name:me(),amt:+v});b.disabled=true;b.textContent="Mise envoyée…";chip("Vous misez "+fmt(+v))}
 else if(k=="vote"){const pl=LV.cur.y&&LV.cur.y.poll;if(!pl)return;VOTES[LV.cur.id+"|"+pl.q]=+v;send({t:"y-vote",id:LV.cur.id,name:me()+(D.user?"":"#"+LV.vid),i:+v});paintView()}
 else if(k=="qmode"){QM=!QM;b.classList.toggle("on",QM);const i=document.getElementById("xlin");if(i){i.placeholder=QM?"Posez votre question au vendeur…":"Dites quelque chose…";i.focus()}}
 else if(k=="pip"){const vd=document.getElementById("xlvid");if(!vd)return;if(document.pictureInPictureElement)document.exitPictureInPicture().catch(()=>{});else vd.requestPictureInPicture().catch(()=>toast("Mini-lecteur indisponible sur ce navigateur"))}
 else if(k=="rep")RPD.showModal();
 else if(k=="repv"){D.lvrep=D.lvrep||[];D.lvrep.push({live:LV.cur&&LV.cur.id,shop:LV.cur&&LV.cur.shop,why:v,by:me(),ts:Date.now()});sv();RPD.close();toast("Merci, votre signalement est enregistré")}
 else if(k=="repx")RPD.close();
 else if(k=="wx")WD.close()},true);
// le panneau « Outils de vente » et « Animation » ne s'affichent pas en même temps
document.addEventListener("click",e=>{if(e.target.closest('[data-zl="tools"]')){const p=ov()&&ov().querySelector(".yzap");if(p)p.hidden=true}});
}
