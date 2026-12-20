// Tableau de bord vendeur : analyses de ventes
const MOS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const pd=s=>{if(!s)return null;let m=String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return new Date(+m[3],m[2]-1,+m[1]);m=String(s).toLowerCase().match(/(\d{1,2})\s+([a-zéû]+)\s+(\d{4})/);if(m){const k=MOS.indexOf(m[2]);if(k>=0)return new Date(+m[3],k,+m[1])}return null};
let TP=30;const gk=()=>"mbf_goal_"+MBF.shop();const gget=()=>{try{return+localStorage.getItem(gk())||0}catch(e){return 0}};
const SOLD=["Confirmée","Expédiée","Terminée"],sd=(a,b)=>a&&b&&a.getFullYear()==b.getFullYear()&&a.getMonth()==b.getMonth()&&a.getDate()==b.getDate();
const drawD=()=>{const w=app.querySelector(".xdb");if(!w)return;
 const sh=MBF.shop(),ords=D.orders.filter(o=>o.v==sh),ads=D.ads.filter(a=>a.v==sh),now=new Date(),td=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const t0=TP?new Date(td.getTime()-(TP-1)*864e5):null,pv=TP?new Date(t0.getTime()-TP*864e5):null;
 const inR=(o,a,b)=>{const d=pd(o.d);return !!d&&(!a||d>=a)&&(!b||d<b)};
 const cur=ords.filter(o=>inR(o,t0,null)),prv=TP?ords.filter(o=>inR(o,pv,t0)):[];
 const ca=l=>l.filter(o=>SOLD.includes(o.s)).reduce((a,o)=>a+(o.t||0),0),nS=l=>l.filter(o=>SOLD.includes(o.s)).length;
 const C=ca(cur),P0=ca(prv),pct=P0?Math.round((C-P0)/P0*100):null;
 const st=id=>D.stats[id]||{v:0,c:0},vues=ads.reduce((a,x)=>a+st(x.id).v,0),cts=ads.reduce((a,x)=>a+st(x.id).c,0);
 const avg=nS(cur)?Math.round(C/nS(cur)):0,rate=vues?(cts/vues*100):0,todo=ords.filter(o=>o.s=="Envoyée");
 /* graphique */
 let B=[];if(TP==7)for(let i=0;i<7;i++){const d=new Date(t0.getTime()+i*864e5);B.push({l:d.getDate(),v:ca(ords.filter(o=>sd(pd(o.d),d)))})}
 else if(TP==30)for(let i=0;i<10;i++){const a=new Date(t0.getTime()+i*3*864e5),b=new Date(a.getTime()+3*864e5);B.push({l:a.getDate(),v:ca(ords.filter(o=>inR(o,a,b)))})}
 else for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);B.push({l:MOS[d.getMonth()].slice(0,3),v:ca(ords.filter(o=>{const x=pd(o.d);return x&&x.getMonth()==d.getMonth()&&x.getFullYear()==d.getFullYear()}))})}
 const mx=Math.max(1,...B.map(b=>b.v)),bw=300/B.length;
 const svg=B.every(b=>!b.v)?'<div class="xdn">Aucune vente confirmée sur cette période</div>':'<svg viewBox="0 0 320 140" role="img" aria-label="Chiffre d’affaires">'+B.map((b,i)=>{const h=Math.round(b.v/mx*100),x=10+i*bw+bw*.2;return '<g><title>'+b.l+' : '+fmt(b.v)+'</title><rect x="'+x+'" y="'+(112-h)+'" width="'+bw*.6+'" height="'+Math.max(h,b.v?2:0)+'" rx="3" fill="var(--pri)" opacity="'+(b.v?1:.15)+'"/><text x="'+(x+bw*.3)+'" y="130" text-anchor="middle" font-size="9" fill="var(--mut)">'+b.l+'</text></g>'}).join("")+'</svg>';
 /* objectif */
 const goal=gget(),mCA=ca(ords.filter(o=>{const d=pd(o.d);return d&&d.getMonth()==now.getMonth()&&d.getFullYear()==now.getFullYear()})),gp=goal?Math.min(100,Math.round(mCA/goal*100)):0;
 /* produits */
 const top=ads.map(a=>({a,v:st(a.id).v,c:st(a.id).c})).sort((x,y)=>y.v-x.v).slice(0,5),tv=Math.max(1,...top.map(t=>t.v));
 const best={};ords.filter(o=>SOLD.includes(o.s)).forEach(o=>{const k=o.b||"Client";best[k]=(best[k]||0)+(o.t||0)});const bc=Object.entries(best).sort((a,b)=>b[1]-a[1])[0];
 const rec=Object.values(ords.reduce((m,o)=>{const k=o.b||"Client";m[k]=(m[k]||0)+1;return m},{})).filter(n=>n>1).length;
 const exp=ads.filter(a=>a.exp&&a.exp-Date.now()>0&&a.exp-Date.now()<7*864e5).length,nocon=ads.filter(a=>st(a.id).v>=10&&!st(a.id).c);
 const ins=[];if(!ads.length)ins.push("Publiez votre première annonce pour recevoir des visites.");if(todo.length)ins.push(todo.length+" commande(s) attendent votre confirmation : répondez vite, c’est ce que les clients regardent le plus.");if(nocon.length)ins.push("« "+esc(nocon[0].n)+" » a des vues mais aucun contact : revoyez le prix ou ajoutez de meilleures photos.");if(vues>50&&rate<3)ins.push("Votre taux de contact est faible ("+rate.toFixed(1)+" %) : détaillez vos descriptions.");if(exp)ins.push(exp+" annonce(s) expirent dans moins de 7 jours.");if(!goal)ins.push("Fixez un objectif mensuel ci-dessous pour suivre votre progression.");
 const fun=[["Vues",vues],["Contacts",cts],["Commandes",ords.length],["Ventes confirmées",nS(ords)]];
 w.innerHTML='<div class="xdh"><b>Analyses de vos ventes</b><div class="xdp">'+[[7,"7 jours"],[30,"30 jours"],[0,"Tout"]].map(([v,l])=>'<button data-xd="tp" data-v="'+v+'" class="'+(TP==v?"on2":"")+'">'+l+'</button>').join("")+'</div></div>'
 +'<div class="xdk"><div><small>Chiffre d’affaires</small><b>'+fmt(C)+'</b>'+(pct===null?'<em>—</em>':'<em class="'+(pct>=0?"up":"dn")+'">'+(pct>=0?"▲ ":"▼ ")+Math.abs(pct)+' % vs période précédente</em>')+'</div><div><small>Panier moyen</small><b>'+fmt(avg)+'</b><em>'+nS(cur)+' vente(s)</em></div><div><small>Taux de contact</small><b>'+rate.toFixed(1)+' %</b><em>'+cts+' contact(s) / '+vues+' vue(s)</em></div><div><small>À traiter</small><b>'+todo.length+'</b><em>commande(s) en attente</em></div></div>'
 +'<div class="xdg"><div class="xdc"><b>Chiffre d’affaires</b>'+svg+'</div><div class="xdc"><b>Parcours client</b>'+fun.map(([l,v],i)=>'<div class="xdf"><span>'+l+'</span><i style="width:'+Math.max(4,fun[0][1]?Math.round(v/fun[0][1]*100):4)+'%"></i><b>'+v+'</b></div>').join("")+'</div></div>'
 +(todo.length?'<div class="xdc"><b>Commandes à confirmer</b>'+todo.slice(0,3).map(o=>{const i=D.orders.indexOf(o);return '<div class="xdl"><span><b>N° '+esc(String(o.no||"—"))+'</b> · '+esc(o.b||"Client")+'<small>'+fmt(o.t||0)+' · '+esc(o.d||"")+'</small></span><button class="btn" data-y="st" data-v="'+i+'|Confirmée">Confirmer</button></div>'}).join("")+'</div>':"")
 +'<div class="xdg"><div class="xdc"><b>Produits les plus vus</b>'+(top.length?top.map(t=>'<div class="xdf"><span>'+esc(t.a.n).slice(0,22)+'</span><i style="width:'+Math.max(4,Math.round(t.v/tv*100))+'%"></i><b>'+t.v+'</b></div>').join(""):'<div class="xdn">Pas encore d’annonce</div>')+'</div>'
 +'<div class="xdc"><b>Objectif du mois</b><div class="xdo"><i style="width:'+gp+'%"></i></div><small>'+fmt(mCA)+(goal?' sur '+fmt(goal)+' ('+gp+' %)':' · aucun objectif fixé')+'</small><div class="xdg2"><input id="xgoal" inputmode="numeric" placeholder="Objectif en F CFA" value="'+(goal||"")+'"><button class="btn" data-xd="goal">Enregistrer</button></div>'+(bc?'<small>Meilleur client : <b>'+esc(bc[0])+'</b> ('+fmt(bc[1])+')'+(rec?' · '+rec+' client(s) fidèle(s)':'')+'</small>':'')+'</div></div>'
 +(ins.length?'<div class="xdc xdi"><b>Conseils pour vous</b><ul>'+ins.slice(0,4).map(t=>'<li>'+t+'</li>').join("")+'</ul></div>':"")
 +'<div class="xde"><button class="btn o" data-xd="csv">Exporter mes commandes (CSV)</button></div>'};
const dash=()=>{if(S.view!="tableau"||!D.user||app.querySelector(":scope>.xdb"))return;const kp=app.querySelector(".kp");if(!kp)return;kp.insertAdjacentHTML("afterend",'<section class="xdb"></section>');drawD();const h=app.querySelector("h1");if(h&&new Date().getHours()>=18)h.textContent=h.textContent.replace(/^Bonjour/,"Bonsoir")};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xd]");if(!b)return;const k=b.dataset.xd;
 if(k=="tp"){TP=+b.dataset.v;drawD()}
 else if(k=="goal"){const v=parseInt((val("xgoal")||"").replace(/\D/g,""),10)||0;try{localStorage.setItem(gk(),v)}catch(x){}drawD()}
 else if(k=="csv"){const sh=MBF.shop(),r=[["N°","Date","Client","Statut","Articles","Total (F CFA)"]].concat(D.orders.filter(o=>o.v==sh).map(o=>[o.no||"",o.d||"",o.b||"",o.s||"",(o.l||[]).map(x=>x.q+"x "+x.n).join(" ; "),o.t||0]));const csv="\ufeff"+r.map(l=>l.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(";")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));a.download="commandes-"+BR+".csv";document.body.append(a);a.click();a.remove()}});
new MutationObserver(()=>{if(S.view=="tableau")setTimeout(()=>{const w=app.querySelector(".xdb");if(w&&D.orders)drawD()},250)}).observe(document.getElementById("toast")||document.body,{childList:true,characterData:true,subtree:true});
