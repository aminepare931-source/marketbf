// Fiche produit : partage, questions rapides, vus récemment
/* ===== Fiche produit ===== */
const RVK="mbf_rv";const rvGet=()=>{try{return JSON.parse(localStorage.getItem(RVK)||"[]")}catch(e){return[]}};
const rvAdd=id=>{try{const l=rvGet().filter(x=>x!=id);l.unshift(id);localStorage.setItem(RVK,JSON.stringify(l.slice(0,12)))}catch(e){}};
const rvHTML=(cur,t)=>{const l=rvGet().filter(x=>x!=cur).map(id=>P.find(p=>p.id==id)).filter(Boolean).slice(0,8);if(!l.length)return"";return'<section class="xrv"><h2>'+t+'</h2><div class="xrr">'+l.map(p=>'<div class="amc-t xrt" data-p="'+p.id+'"><img '+IMG("assets/produits/"+p.i+".webp")+' alt=""><b>'+fmt(p.p)+'</b><span>'+esc(p.n)+'</span></div>').join("")+'</div></section>'};
document.addEventListener("keydown",e=>{if(S.view=="produit"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!document.getElementById("zm")){const g=e.key=="ArrowRight"?"1":e.key=="ArrowLeft"?"-1":null;if(g){const a=app.querySelector('.gal [data-w="gal"][data-v="'+g+'"]');if(a)a.click()}}});
const shTxt=()=>{const h=app.querySelector("h1"),pt=document.getElementById("pt");return(h?h.textContent:"")+(pt?" — "+pt.textContent.trim():"")+" · "+BR+"\n"+location.href.split("#")[0]};
const prodx=()=>{if(S.view!="produit")return;const pp=app.querySelector(".pp");if(!pp||pp.dataset.xp)return;pp.dataset.xp=1;
 if(S.rid)rvAdd(S.rid);
 const h=pp.querySelector("h1");if(h)h.insertAdjacentHTML("afterend",'<div class="xsh"><button type="button" data-xp="wa">WhatsApp</button><button type="button" data-xp="cp">Copier le lien</button>'+(navigator.share?'<button type="button" data-xp="sh">Partager…</button>':"")+'</div>');
 const stk=pp.querySelector(".stk");if(stk){const m=stk.textContent.match(/(\d+)\s*disponible/);if(m&&+m[1]<=5&&+m[1]>0){stk.textContent="⚠ Plus que "+m[1]+" en stock !";stk.classList.add("xlow")}}
 const ib=pp.querySelector(".ib"),sh=pp.querySelector("[data-x=shop]");if(ib&&sh&&MBF.fee){const f=MBF.fee(sh.dataset.v);if(f>0)ib.insertAdjacentHTML("afterend",'<div class="xfee">🚚 Livraison estimée vers '+esc(D.ville)+' : <b>'+fmt(f)+'</b></div>')}
 const pab=pp.querySelector(".pab");if(pab){pab.insertAdjacentHTML("afterend",'<div class="xqq"><small>Question rapide au vendeur :</small>'+["Est-il toujours disponible ?","Quel est votre dernier prix ?","Livrez-vous à ma ville ?","Puis-je le voir avant d’acheter ?"].map(q=>'<button type="button" data-xp="q" data-v="'+q+'">'+q+'</button>').join("")+'</div>')}
 const d=[...pp.parentElement.querySelectorAll("h2")].find(x=>/^Description/.test(x.textContent));if(d&&d.nextElementSibling&&d.nextElementSibling.scrollHeight>170){const el=d.nextElementSibling;el.classList.add("xclamp");el.insertAdjacentHTML("afterend",'<button type="button" class="xl" data-xp="more">Voir plus</button>')}
 if(!app.querySelector(":scope>.xrv")){const r=rvHTML(S.rid,"Vus récemment");if(r)app.insertAdjacentHTML("beforeend",r)}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xp]");if(b){const k=b.dataset.xp;
  if(k=="wa")window.open("https://wa.me/?text="+encodeURIComponent(shTxt()),"_blank","noopener");
  else if(k=="cp"){try{navigator.clipboard.writeText(shTxt()).catch(()=>{})}catch(x){}b.textContent="Copié ✓";setTimeout(()=>b.textContent="Copier le lien",1800)}
  else if(k=="sh"){navigator.share({title:BR,text:shTxt()}).catch(()=>{})}
  else if(k=="more"){const el=b.previousElementSibling;el.classList.toggle("xclamp");b.textContent=el.classList.contains("xclamp")?"Voir plus":"Voir moins"}
  else if(k=="q"){const x=app.querySelector('[data-x="chat"]');if(x){x.click();setTimeout(()=>{const i=document.getElementById("mt");if(i){i.value=b.dataset.v;i.focus();i.dispatchEvent(new Event("input",{bubbles:true}))}},350)}}
  return}
});
