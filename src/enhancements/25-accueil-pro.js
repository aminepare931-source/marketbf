// Accueil façon grandes plateformes (AliExpress, Jumia, Temu, TikTok Shop) — décembre 2026.
// Ajoute sous la bannière : raccourcis ronds, ventes flash avec compte à rebours (campagnes en cours),
// coupons à récupérer, petits prix par tranche, boutiques à la une. Les blocs « Live » sont dans 12-shopping-live.js.
{
const HCP=()=>(D.promos||[]).filter(x=>x.on);
const hW=()=>{const w=D.wal=D.wal||{};w.cp=w.cp||[];w.used=w.used||[];return w};
const SC=[["flash","flame","Ventes flash","#dc2626"],["lives","play","En direct","#e11d48"],["coupons","wallet","Coupons","#ea580c"],["bonsplans","star","Bons plans","#ca8a04"],["rayons","grid","Catégories","#2563eb"],["boutiques","store","Boutiques","#0d9488"],["petits","sparkles","Petits prix","#7c3aed"],["affiliation","users","Gagner de l’argent","#15803d"],["commandes","package","Mes commandes","#475569"]];
const shortcuts=()=>'<section class="hp-sc">'+SC.map(([k,i,t,c])=>'<button type="button" '+(k=="flash"||k=="petits"?'data-hp="'+k+'"':'data-go="'+k+'"')+' style="--c:'+c+'"><span>'+I(i,22)+'</span>'+t+'</button>').join("")+'</section>';
const pad=n=>String(n).padStart(2,"0");
const cdTxt=t=>{let s=Math.max(0,Math.floor((t-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;return(d?'<i>'+d+'j</i>':'')+'<i>'+pad(Math.floor(s/3600))+'</i>:<i>'+pad(Math.floor(s%3600/60))+'</i>:<i>'+pad(s%60)+'</i>'};
const flash=()=>{const cm=window.MBF.camps,cur=cm?cm.CAMPS().filter(c=>cm.cst(c)=="En cours"):[],l=P.filter(p=>p.old&&p.old>p.p).sort((a,b)=>(1-a.p/a.old)-(1-b.p/b.old)).reverse();
 if(!cur.length&&!l.length)return"";const c=cur[0],end=c?c.to:Date.now()+864e5;
 return '<section class="hp-fl" id="hpfl"><div class="hp-flh"><b>'+I("flame",18)+' Ventes flash</b>'+(c?'<small>'+esc(c.n)+'</small>':'')+'<span class="hp-cd">Se termine dans <span data-cd="'+end+'">'+cdTxt(end)+'</span></span><a data-go="bonsplans">Tout voir ›</a></div>'
 +(l.length?'<div class="hp-flr">'+l.slice(0,12).map(p=>{const d=Math.round((1-p.p/p.old)*100);return '<div class="hp-flc" data-p="'+p.id+'"><div class="hp-im"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><em>-'+d+'%</em></div><b>'+fmt(p.p)+'</b><s>'+fmt(p.old)+'</s>'+(p.stock!=null?'<div class="hp-bar"><i style="width:'+Math.max(8,Math.min(100,100-p.stock*5))+'%"></i></div><small>'+(p.stock>0?'Plus que '+p.stock:'Épuisé')+'</small>':'<small>'+esc(p.v)+'</small>')+'</div>'}).join("")+'</div>'
 :'<div class="hp-fle"><span>Les vendeurs inscrivent leurs produits à « '+esc(c.n)+' » : les prix baissés apparaîtront ici.</span>'+(D.user&&D.user.role&&D.user.role!="Acheteur"?'<button class="btn" data-go="campagnes">Inscrire mes produits</button>':'')+'</div>')+'</section>'};
const coupons=()=>{const a=HCP();if(!a.length)return"";const w=hW();
 return '<section class="hp-cp"><div class="hp-h"><b>'+I("wallet",18)+' Coupons à récupérer</b><a data-go="coupons">Tout voir ›</a></div><div class="hp-cpr">'+a.slice(0,10).map(c=>{const k=c.c+"|"+c.v,got=w.cp.includes(k);return '<div class="hp-cpc"><div><b>-'+c.pct+'%</b><small>'+esc(c.v)+'</small></div>'+(got?'<span>Récupéré ✓</span>':'<button type="button" data-zb="getcp" data-v="'+esc(k)+'">Récupérer</button>')+'</div>'}).join("")+'</div></section>'};
const TR=[["Moins de 15 000 F",0,15000],["15 000 – 100 000 F",15000,100000],["Plus de 100 000 F",100000,1e12]];let HT=0;
const petits=()=>{const[t,a,b]=TR[HT],l=P.filter(p=>p.p>=a&&p.p<b).sort((x,y)=>x.p-y.p);
 return '<section class="hp-px" id="hppx"><div class="hp-h"><b>'+I("sparkles",18)+' Petits prix</b></div><div class="hp-tabs">'+TR.map((x,i)=>'<button type="button" data-hp="tr" data-v="'+i+'" class="'+(i==HT?"on":"")+'">'+x[0]+'</button>').join("")+'</div>'
 +(l.length?'<div class="hp-flr">'+l.slice(0,12).map(p=>'<div class="hp-flc" data-p="'+p.id+'"><div class="hp-im"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""></div><b>'+fmt(p.p)+'</b><small>'+esc(p.n)+'</small></div>').join("")+'</div>':'<p class="hp-e">Aucun produit dans cette tranche pour le moment.</p>')+'</section>'};
const shops=()=>{const m={};P.forEach(p=>{(m[p.v]=m[p.v]||[]).push(p)});const l=Object.entries(m).map(([n,ps])=>({n,ps,c:ps[0].c,s:ps.reduce((a,p)=>a+(+p.s||0),0)/ps.length})).sort((a,b)=>b.s-a.s||b.ps.length-a.ps.length).slice(0,8);if(!l.length)return"";
 return '<section class="hp-sh"><div class="hp-h"><b>'+I("store",18)+' Boutiques à la une</b><a data-go="boutiques">Tout voir ›</a></div><div class="hp-shr">'+l.map(v=>'<div class="hp-shc" data-x="shop" data-v="'+esc(v.n)+'"><div class="hp-shh"><span>'+esc(v.n.slice(0,1))+'</span><div><b>'+esc(v.n)+'</b><small>'+I("star",11)+' '+v.s.toFixed(1)+' · '+esc(v.c||"")+'</small></div></div><div class="hp-shp">'+v.ps.slice(0,3).map(p=>'<img '+IMG("assets/produits/"+p.i+".webp")+' alt="">').join("")+'</div><small class="hp-shn">'+v.ps.length+' produit'+(v.ps.length>1?"s":"")+'</small></div>').join("")+'</div></section>'};
const deco=()=>{if(S.view!="home")return;const hb=app.querySelector(":scope>.hb");if(!hb)return;
 if(!app.querySelector(":scope>.hp-sc"))hb.insertAdjacentHTML("afterend",shortcuts());
 const tr=app.querySelector(":scope>.trust");if(tr&&!app.querySelector(":scope>.hp-fl")&&!app.querySelector(":scope>.hp-flx")){const h=flash();tr.insertAdjacentHTML("afterend",h||'<i class="hp-flx" hidden></i>')}
 const lv=app.querySelector(":scope>.xlhome");if(lv&&!app.querySelector(":scope>.hp-cp")&&!app.querySelector(":scope>.hp-cpx")){lv.insertAdjacentHTML("afterend",coupons()||'<i class="hp-cpx" hidden></i>')}
 const nv=[...app.querySelectorAll(":scope>h2")].find(h=>/Nouveautés|Tendances/.test(h.textContent));if(nv&&!app.querySelector(":scope>.hp-px"))nv.insertAdjacentHTML("beforebegin",petits()+shops())};
let q=0;const sch=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;deco()})};new MutationObserver(sch).observe(app,{childList:true});
const r25=render;render=function(){r25();sch()};sch();
setInterval(()=>{document.querySelectorAll("[data-cd]").forEach(e=>{e.innerHTML=cdTxt(+e.dataset.cd)})},1000);
document.addEventListener("click",e=>{const b=e.target.closest("[data-hp]");if(!b)return;const k=b.dataset.hp;
 if(k=="tr"){HT=+b.dataset.v;const s=document.getElementById("hppx");if(s)s.outerHTML=petits()}
 else if(k=="flash"||k=="petits"){const go=()=>{const el=document.getElementById(k=="flash"?"hpfl":"hppx");if(el)el.scrollIntoView({behavior:"smooth",block:"start"});else if(k=="flash")gov("bonsplans")};if(S.view!="home"){gov("home");setTimeout(go,300)}else go()}});
}
