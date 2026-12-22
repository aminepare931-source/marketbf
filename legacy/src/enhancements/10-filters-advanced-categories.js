// Filtres avancés (boutique, commande min, facettes) et page Catégories
const items=(q,id)=>R.filter(r=>!q||r.n.toLowerCase().includes(q)).map(r=>`<button class="amc-i ${r.id==id?"on":""}" data-ac="${r.id}">${r.n}</button>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-ac]");if(!b)return;S.ac=b.dataset.ac;const l=document.querySelector(".amc-l"),t=l?l.scrollTop:0;document.getElementById("app").innerHTML=V.rayons();const l2=document.querySelector(".amc-l");if(l2)l2.scrollTop=t});
document.addEventListener("input",e=>{if(e.target.id!="rq2")return;S.rq2=e.target.value;const l=document.querySelector(".amc-l");if(l)l.innerHTML=items(S.rq2.toLowerCase(),S.ac||R[0].id)});
/* ===== Filtres avancés + sous-catégories ===== */
const FF=()=>S.f=S.f||{min:"",max:"",ville:"",rayon:"",etat:"",note:"",gros:0,promo:0,a:{}};
const SORTS=[["r","Plus récents"],["a","Prix croissant"],["d","Prix décroissant"],["n","Mieux notés"],["p","Plus proches"]],MOQS=[["1","1 pièce"],["5","Jusqu’à 5 pièces"],["10","Jusqu’à 10 pièces"],["50","Jusqu’à 50 pièces"]];
const xch=(on,attrs,label,n)=>'<button type="button" class="xc'+(on?" xon":"")+'" '+attrs+'>'+label+(n!=null?' <i class="xn">'+n+'</i>':"")+'</button>';
const xgrp=(t,body)=>'<div class="fl xfs"><div class="xft">'+t+'</div><div class="xcg">'+body+'</div></div>';
const facets=()=>{const m={};P.forEach(p=>Object.entries(p.a||{}).forEach(([k,v])=>{if(!v)return;const o=m[k]=m[k]||{};o[v]=(o[v]||0)+1}));return Object.entries(m).map(([k,o])=>[k,Object.entries(o).sort((a,b)=>b[1]-a[1]),Object.values(o).reduce((a,b)=>a+b,0)]).filter(x=>x[1].length>=2).sort((a,b)=>b[2]-a[2]).slice(0,6)};
const filx2=()=>{if(S.view!="filtres")return;const fc=app.querySelector(".fc");if(!fc||!$q("fmn")||app.querySelector(":scope>.xfx"))return;const f=FF();
 const vs={};P.forEach(p=>vs[p.v]=(vs[p.v]||0)+1);const vend=f.vend||[];
 let h=xgrp("Trier par",SORTS.map(([k,l])=>xch((S.so||"r")==k,'data-xf="sort" data-v="'+k+'"',l)).join(""));
 h+=xgrp("Boutique",Object.entries(vs).sort((a,b)=>b[1]-a[1]).map(([v,n],i)=>xch(vend.includes(v),'data-xf="vend" data-v="'+esc(v)+'"',esc(v),n)).join(""));
 h+=xgrp("Commande minimale",MOQS.map(([k,l])=>xch(String(f.moq||"")==k,'data-xf="moq" data-v="'+k+'"',l)).join(""));
 h+=xgrp("Services",xch(!!f.top,'data-xf="top"',"Mis en avant"));
 if(!f.rayon)facets().forEach(([k,o])=>{const sel=(f.a&&f.a[k])||[],many=o.length>8;h+='<div class="fl xfs"><div class="xft">'+esc(k)+'</div><div class="xcg">'+o.map(([v,n],i)=>xch(sel.includes(v),'data-xf="fa" data-k="'+esc(k)+'" data-v="'+esc(v)+'"'+(many&&i>=8&&!sel.includes(v)?' style="display:none" data-xh="1"':''),esc(v),n)).join("")+(many?'<button type="button" class="xc xmo" data-xf="more2">Voir plus ⌄</button>':"")+'</div></div>'});
 fc.insertAdjacentHTML("afterend",'<div class="fc xfx">'+h+'</div>')};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xf]");if(!b)return;const k=b.dataset.xf,f=FF(),v=b.dataset.v;
 if(k=="sort"){S.so=v;frf()}
 else if(k=="vend"){const l=f.vend=f.vend||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);frf()}
 else if(k=="moq"){f.moq=String(f.moq||"")==v?"":v;frf()}
 else if(k=="top"){f.top=f.top?0:1;frf()}
 else if(k=="fa"){const a=f.a=f.a||{},l=a[b.dataset.k]=a[b.dataset.k]||[],i=l.indexOf(v);i<0?l.push(v):l.splice(i,1);frf()}
 else if(k=="more2"){const g=b.parentElement,ex=g.classList.toggle("xexp");g.querySelectorAll("[data-xh]").forEach(c=>c.style.display=ex?"":"none");b.textContent=ex?"Réduire ⌃":"Voir plus ⌄"}});
/* ----- Catégories façon Alibaba ----- */
const COLX={Noir:"#111827",Blanc:"#ffffff",Gris:"#9ca3af",Bleu:"#2563eb",Rouge:"#dc2626",Vert:"#16a34a",Jaune:"#facc15",Orange:"#f97316",Rose:"#ec4899",Marron:"#92400e",Beige:"#e7d3b5",Multicolore:"conic-gradient(#ef4444,#facc15,#22c55e,#3b82f6,#a855f7,#ef4444)"};
const hue=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%360;
const ini2=v=>{const m=String(v).match(/^\d+([.,]\d+)?/);return m?m[0]:String(v).replace(/[^A-Za-zÀ-ÿ0-9 ]/g,"").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()};
const tile=(rid,k,v)=>{const mp=P.filter(p=>p.r==rid&&(p.a||{})[k]==v).sort((a,b)=>(b.s||0)-(a.s||0)||b.id-a.id),n=mp.length,av=mp.length?'<span class="xsa xsp"><img '+IMG("assets/produits/"+mp[0].i+".webp")+' alt="" loading="lazy"></span>':k=="Couleur"&&COLX[v]?'<span class="xsa xsw" style="background:'+COLX[v]+'"></span>':'<span class="xsa" style="background:hsl('+hue(v)+' 80% 94%);color:hsl('+hue(v)+' 55% 32%)">'+esc(ini2(v))+'</span>';
 return'<button type="button" class="xst'+(n?"":" xz")+'" data-xk="tile" data-xrid="'+rid+'" data-xkey="'+esc(k)+'" data-xval="'+esc(v)+'">'+av+'<small>'+esc(v)+'</small>'+(n?'<em>'+n+'</em>':"")+'</button>'};
const crender=()=>{const id=R.some(r=>r.id==S.ac)?S.ac:R[0].id,cur=R.find(r=>r.id==id),ps=P.filter(p=>p.r==id),q=(S.rq2||"").toLowerCase(),sch=(MBF.SCH[id]||[]).slice(0,5);
 const groups=sch.map(([k,vs])=>'<section class="xsc"><div class="amc-h"><b>'+esc(k)+'</b><button type="button" data-xk="all" data-xrid="'+id+'">Tout voir ›</button></div><div class="xsg">'+[...vs].map((v,j)=>[v,P.filter(p=>p.r==id&&(p.a||{})[k]==v).length,j]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(([v],i)=>tile(id,k,v).replace('class="xst','class="xst'+(i>=6?" xsh":""))).join("")+(vs.length>6?'<button type="button" class="xst xsm" data-xk="more">Voir plus ⌄</button>':"")+'</div></section>').join("");
 return '<div class="search" style="max-width:none;margin-bottom:10px;padding-left:16px;background:var(--card)"><input id="rq2" placeholder="Rechercher une catégorie" value="'+(S.rq2||"").replace(/"/g,"&quot;")+'" aria-label="Rechercher une catégorie"></div>'
 +'<div class="amc"><nav class="amc-l">'+items(q,id)+'</nav><div class="amc-r"><div class="amc-ban"><img '+IMG("assets/rayons/rayon-"+id+".webp")+' alt=""><div><b>'+cur.n+'</b><small>'+ps.length+' annonce'+(ps.length>1?"s":"")+'</small></div></div>'
 +groups
 +'<div class="amc-h"><b>Produits populaires</b><button type="button" data-xk="all" data-xrid="'+id+'">Tout voir ›</button></div>'
 +(ps.length?'<div class="amc-g">'+ps.map(p=>'<div class="amc-t" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><span>'+esc(p.n)+'</span><b>'+fmt(p.p)+'</b></div>').join("")+'</div>':'<div class="amc-e">Pas encore d’annonce dans ce rayon.<button class="btn" data-go="vendre">Publier une annonce</button></div>')+'</div></div>'};
V.rayons=()=>crender();
const openSearch=(rid,k,v)=>{S.f={min:"",max:"",ville:"",rayon:rid,etat:"",note:"",gros:0,promo:0,a:k?{[k]:[v]}:{}};S.q="";S.sl=8;const b=document.createElement("button");b.dataset.go="search";document.body.append(b);b.click();b.remove()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xk]");if(!b)return;const k=b.dataset.xk;
 if(k=="tile")openSearch(b.dataset.xrid,b.dataset.xkey,b.dataset.xval);else if(k=="all")openSearch(b.dataset.xrid);
 else if(k=="more"){const g=b.parentElement,ex=g.classList.toggle("xexp");b.textContent=ex?"Réduire ⌃":"Voir plus ⌄"}});
