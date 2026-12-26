// Pages catégorie et recherche façon Jumia (décembre 2026).
// PC : fil d'Ariane, filtres dans une colonne à gauche (catégorie, prix, ville, état, note, offres, boutique,
//      caractéristiques du rayon), en-tête « N produits trouvés » avec tri, filtres actifs effaçables, grille et pagination.
// Mobile : barre « Trier » / « Filtrer » collante ; les filtres s'ouvrent en plein écran avec « Voir N résultats ».
{
const AF=MBF.AF,SRT=MBF.srt;if(!AF||!SRT)return;
const PER=24;
const F=()=>{const f=S.f=S.f||{};f.a=f.a||{};f.vend=f.vend||[];return f};
const VLS=()=>window.BF_VILLES||[];
const SORTS=[["","Popularité"],["a","Prix : du moins cher au plus cher"],["d","Prix : du plus cher au moins cher"],["n","Meilleures notes"],["p","Les plus proches"]];
let OPEN=false;
// liste filtrée : en page rayon, le rayon est imposé sans toucher aux filtres de la recherche
const list=(over)=>{const f=F(),keep=JSON.stringify(f);if(S.view=="rayon")f.rayon=S.rid;if(over)over(f);const l=AF(P,S.view=="rayon"?"":S.q);S.f=JSON.parse(keep);return l};
const count=over=>list(over).length;
const pct=p=>p.old&&p.old>p.p?Math.round((1-p.p/p.old)*100):0;
const box=(t,body,open)=>'<details class="jlx"'+(open===false?"":" open")+'><summary>'+t+'</summary><div class="jlxb">'+body+'</div></details>';
const opt=(on,attrs,label,n,radio)=>'<button type="button" class="jlo'+(on?" on":"")+'" '+attrs+'><i class="'+(radio?"r":"c")+'"></i><span>'+label+'</span>'+(n!=null?'<small>'+n+'</small>':'')+'</button>';
const side=()=>{const f=F(),cur=S.view=="rayon"?S.rid:f.rayon,h=[];
 // catégories
 const cats=R.map(r=>[r,count(x=>{x.rayon=r.id})]).filter(([r,n])=>n||r.id==cur);
 h.push(box("Catégorie",(cur?'<button type="button" class="jlback" data-jl="cat" data-v="">‹ Toutes les catégories</button>':'')+cats.map(([r,n])=>'<button type="button" class="jlcat'+(r.id==cur?" on":"")+'" data-jl="cat" data-v="'+r.id+'"><span>'+esc(r.n)+'</span><small>'+n+'</small></button>').join("")||'<small class="jle">Aucune catégorie</small>'));
 // prix
 const pr=[[0,10000,"Moins de 10 000 F"],[10000,50000,"10 000 – 50 000 F"],[50000,200000,"50 000 – 200 000 F"],[200000,500000,"200 000 – 500 000 F"],[500000,0,"Plus de 500 000 F"]];
 h.push(box("Prix (FCFA)",'<div class="jlpr"><input class="fi" id="jlmn" type="number" min="0" inputmode="numeric" placeholder="Min" value="'+esc(f.min||"")+'"><span>–</span><input class="fi" id="jlmx" type="number" min="0" inputmode="numeric" placeholder="Max" value="'+esc(f.max||"")+'"><button type="button" class="btn" data-jl="price">OK</button></div>'
  +pr.map(([a,b,l])=>opt(String(f.min||"")==String(a||"")&&String(f.max||"")==String(b||""),'data-jl="preset" data-a="'+a+'" data-b="'+b+'"',l,count(x=>{x.min=a?String(a):"";x.max=b?String(b):""}),1)).join("")));
 // ville
 const vs=[...new Set([...VLS(),...P.map(p=>p.c)])].map(v=>[v,count(x=>{x.ville=v})]).filter(([v,n])=>n||v==f.ville).sort((a,b)=>b[1]-a[1]);
 h.push(box("Ville",opt(!f.ville,'data-jl="ville" data-v=""',"Toutes les villes",null,1)+vs.map(([v,n])=>opt(f.ville==v,'data-jl="ville" data-v="'+esc(v)+'"',esc(v),n,1)).join("")));
 // état / note / offres
 h.push(box("État",["Neuf","Occasion"].map(e=>opt(f.etat==e,'data-jl="etat" data-v="'+e+'"',e,count(x=>{x.etat=e}),1)).join("")));
 h.push(box("Note des clients",[4,3].map(n=>opt(String(f.note)==String(n),'data-jl="note" data-v="'+n+'"','<span class="jlst">'+"★".repeat(n)+'<em>'+"★".repeat(5-n)+'</em></span> et plus',count(x=>{x.note=String(n)}),1)).join("")));
 h.push(box("Offres",opt(!!f.promo,'data-jl="promo"',"En promotion",count(x=>{x.promo=1}))+opt(!!f.gros,'data-jl="gros"',"Prix de gros",count(x=>{x.gros=1}))));
 // boutiques
 const bs=[...new Set(P.map(p=>p.v))].map(v=>[v,count(x=>{x.vend=[v]})]).filter(([v,n])=>n||f.vend.includes(v)).sort((a,b)=>b[1]-a[1]);
 if(bs.length)h.push(box("Boutique",bs.map(([v,n])=>opt(f.vend.includes(v),'data-jl="vend" data-v="'+esc(v)+'"',esc(v),n)).join(""),f.vend.length?true:false));
 // caractéristiques du rayon
 if(cur&&MBF.SCH&&MBF.SCH[cur]){const base=list(x=>{x.a={}});base.forEach(p=>MBF.enrich&&MBF.enrich(p));
  MBF.SCH[cur].slice(0,6).forEach(([k,vals])=>{const sel=f.a[k]||[],rows=vals.map(v=>[v,base.filter(p=>p.a&&p.a[k]==v).length]).filter(([v,n])=>n||sel.includes(v));if(!rows.length)return;
   h.push(box(esc(k),rows.map(([v,n])=>opt(sel.includes(v),'data-jl="attr" data-k="'+esc(k)+'" data-v="'+esc(v)+'"',esc(v),n)).join(""),sel.length?true:false))})}
 return h.join("")};
const chips=()=>{const f=F(),o=[];
 if(f.rayon&&S.view!="rayon")o.push(["rayon","",rn(f.rayon)]);if(f.ville)o.push(["ville","",f.ville]);if(f.etat)o.push(["etat","",f.etat]);
 if(f.min||f.max)o.push(["prix","",(f.min?fmt(+f.min):"0 F")+" – "+(f.max?fmt(+f.max):"∞")]);if(f.note)o.push(["note","",f.note+"★ et plus"]);
 if(f.promo)o.push(["promo","","En promotion"]);if(f.gros)o.push(["gros","","Prix de gros"]);f.vend.forEach(v=>o.push(["vend",v,v]));
 Object.entries(f.a).forEach(([k,vs])=>(vs||[]).forEach(v=>o.push(["attr",k+"|"+v,k+" : "+v])));
 if(f.km)o.push(["km","","Moins de "+f.km+" km"]);
 return o.length?'<div class="jlch">'+o.map(([k,v,l])=>'<button type="button" data-jl="rm" data-k="'+k+'" data-v="'+esc(v)+'">'+esc(l)+' <b>×</b></button>').join("")+'<button type="button" class="jlclr" data-jl="clear">Tout effacer</button></div>':""};
const nAct=()=>{const f=F();return [f.rayon&&S.view!="rayon",f.ville,f.etat,f.min||f.max,f.note,f.promo,f.gros].filter(Boolean).length+f.vend.length+Object.values(f.a).reduce((a,v)=>a+(v||[]).length,0)};
const page=()=>{const all=SRT(list()),n=all.length,pages=Math.max(1,Math.ceil(n/PER)),pg=Math.min(S.jpg||1,pages),l=all.slice((pg-1)*PER,pg*PER);
 const isR=S.view=="rayon",title=isR?rn(S.rid):S.q?"Résultats pour « "+esc(S.q)+" »":F().rayon?rn(F().rayon):"Tous les produits";
 const crumb='<nav class="jlbc"><button type="button" data-go="home">Accueil</button>›'+(isR?'<button type="button" data-go="rayons">Catégories</button>›<b>'+esc(rn(S.rid))+'</b>':'<b>'+(S.q?"Recherche":"Tous les produits")+'</b>')+'</nav>';
 const so='<label class="jlso"><span>Trier par :</span><select id="jlso" aria-label="Trier">'+SORTS.map(([k,t])=>'<option value="'+k+'"'+((S.so||"")==k?" selected":"")+'>'+t+'</option>').join("")+'</select></label>';
 const pag=pages>1?'<div class="jlpg"><button type="button" data-jl="pg" data-v="'+(pg-1)+'"'+(pg<2?" disabled":"")+' aria-label="Page précédente">‹</button>'+Array.from({length:pages},(_,i)=>'<button type="button" data-jl="pg" data-v="'+(i+1)+'" class="'+(i+1==pg?"on":"")+'">'+(i+1)+'</button>').join("")+'<button type="button" data-jl="pg" data-v="'+(pg+1)+'"'+(pg>=pages?" disabled":"")+' aria-label="Page suivante">›</button></div>':"";
 const k=nAct();
 return crumb+'<div class="jl'+(OPEN?" fo":"")+'"><aside class="jlf" aria-label="Filtres"><div class="jlfh"><b>Filtres</b><button type="button" data-jl="close" aria-label="Fermer">×</button></div><div class="jlfs">'+side()+'</div><div class="jlff"><button type="button" class="btn o" data-jl="clear">Effacer</button><button type="button" class="btn" data-jl="close">Voir '+n+' résultat'+(n>1?"s":"")+'</button></div></aside>'
 +'<section class="jlm"><div class="jlh"><div><h1>'+title+'</h1><small>'+n+' produit'+(n>1?"s":"")+' trouvé'+(n>1?"s":"")+'</small></div>'+so+'</div>'
 +'<div class="jlmb"><button type="button" data-jl="sortm">'+I("list",16)+' Trier</button><button type="button" data-jl="open">'+I("sliders",16)+' Filtrer'+(k?' <b>'+k+'</b>':'')+'</button><button type="button" data-go="carte">'+I("pin",16)+' Carte</button></div>'
 +chips()
 +(l.length?'<div class="grid jlg">'+l.map(p=>{const c=card(p),d=pct(p);return d?c.replace('<article class="card"','<article class="card" data-jd="-'+d+' %"'):c}).join("")+'</div>'+pag
  :'<div class="jlem">'+I("search",40)+'<h3>Aucun produit ne correspond</h3><p>Essayez d’enlever un filtre ou de chercher un autre mot.</p>'+(k?'<button type="button" class="btn" data-jl="clear">Effacer les filtres</button>':'<button type="button" class="btn" data-go="rayons">Voir les catégories</button>')+'</div>')
 +'</section></div>'};
V.search=()=>page();
V.rayon=()=>page();
const goPage=()=>{const y=scrollY;render();scrollTo({top:Math.min(y,0)})};
const upd=()=>{S.jpg=1;const y=scrollY,sh=app.querySelector(".jlfs"),sy=sh?sh.scrollTop:0;render();scrollTo({top:y});const n=app.querySelector(".jlfs");if(n)n.scrollTop=sy};
document.addEventListener("click",e=>{const b=e.target.closest("[data-jl]");if(!b||!app.contains(b))return;const k=b.dataset.jl,v=b.dataset.v,f=F();
 if(k=="cat"){if(S.view=="rayon"){if(v)go("rayon",v);else{f.rayon="";S.jpg=1;go("search")}return}f.rayon=f.rayon==v?"":v;f.a={}}
 else if(k=="price"){f.min=val("jlmn").trim();f.max=val("jlmx").trim()}
 else if(k=="preset"){const a=b.dataset.a,c=b.dataset.b;if(String(f.min||"")==(a=="0"?"":a)&&String(f.max||"")==(c=="0"?"":c)){f.min="";f.max=""}else{f.min=a=="0"?"":a;f.max=c=="0"?"":c}}
 else if(k=="ville")f.ville=f.ville==v?"":v;
 else if(k=="etat")f.etat=f.etat==v?"":v;
 else if(k=="note")f.note=String(f.note)==v?"":v;
 else if(k=="promo")f.promo=f.promo?0:1;
 else if(k=="gros")f.gros=f.gros?0:1;
 else if(k=="vend"){const i=f.vend.indexOf(v);i<0?f.vend.push(v):f.vend.splice(i,1)}
 else if(k=="attr"){const a=f.a[b.dataset.k]=f.a[b.dataset.k]||[],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)}
 else if(k=="rm"){const kk=b.dataset.k;if(kk=="prix"){f.min="";f.max=""}else if(kk=="vend")f.vend=f.vend.filter(x=>x!=v);else if(kk=="attr"){const[a,c]=v.split("|");f.a[a]=(f.a[a]||[]).filter(x=>x!=c)}else if(kk=="rayon"){f.rayon="";f.a={}}else f[kk]=kk=="promo"||kk=="gros"?0:""}
 else if(k=="clear"){const r=S.view=="rayon"?"":f.rayon;S.f={min:"",max:"",ville:"",rayon:"",etat:"",note:"",gros:0,promo:0,a:{},vend:[]};if(S.view!="rayon")S.f.rayon="";void r}
 else if(k=="pg"){S.jpg=+v;goPage();return}
 else if(k=="open"){OPEN=true;document.documentElement.classList.add("jlno");const l=app.querySelector(".jl");if(l)l.classList.add("fo");return}
 else if(k=="close"){OPEN=false;document.documentElement.classList.remove("jlno");const l=app.querySelector(".jl");if(l)l.classList.remove("fo");return}
 else if(k=="sortm"){const s=$q("jlso");if(s){s.focus();if(s.showPicker)try{s.showPicker()}catch(x){}}return}
 upd()});
document.addEventListener("change",e=>{if(e.target.id=="jlso"){S.so=e.target.value;S.jpg=1;goPage()}});
document.addEventListener("keydown",e=>{if(e.key=="Enter"&&(e.target.id=="jlmn"||e.target.id=="jlmx")){e.preventDefault();const b=app.querySelector('[data-jl="price"]');if(b)b.click()}});
// nouvelle recherche depuis l'en-tête : on revient à la page 1 et on ferme le panneau
const r28=render;render=function(){if(S.view!="search"&&S.view!="rayon"){OPEN=false;document.documentElement.classList.remove("jlno")}if(S.view!=S.jv||(S.view=="search"&&S.q!=S.jq)||(S.view=="rayon"&&S.rid!=S.jr)){S.jpg=1;S.jv=S.view;S.jq=S.q;S.jr=S.rid}r28();const ft=app.querySelector(".jl #ft");if(ft&&ft.parentNode)ft.parentNode.remove()};
}
