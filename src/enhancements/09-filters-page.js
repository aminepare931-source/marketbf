// Page Filtres façon Alibaba
/* ===== Filtres façon Alibaba ===== */
const PRE=[["Moins de 10 000","",10000],["10 000 – 50 000",10000,50000],["50 000 – 200 000",50000,200000],["200 000 – 500 000",200000,500000],["Plus de 500 000",500000,""]];
const fev=(el)=>{["input","change"].forEach(t=>el.dispatchEvent(new Event(t,{bubbles:true})))};
const frf=()=>{const q=()=>app.querySelector("[data-t=et]");if(q()){q().click();if(q())q().click()}};
const filx=()=>{if(S.view!="filtres")return;const fc=app.querySelector(".fc"),mn=$q("fmn"),mx=$q("fmx");if(!fc||!mn||!mx)return;
 if(!app.querySelector(":scope>.xfh")){const h=app.querySelector(":scope>h1");if(h)h.insertAdjacentHTML("beforebegin",'<div class="xfh"><b>Filtres</b><button type="button" data-xf="rst">Réinitialiser</button></div>')}
 mn.placeholder="Min";mx.placeholder="Max";
 const g=mn.closest(".g2");if(g&&!g.querySelector(".xdash")){g.classList.add("xprow");g.firstElementChild.insertAdjacentHTML("afterend",'<span class="xdash">—</span>');g.insertAdjacentHTML("afterend",'<div class="xcg xpre">'+PRE.map((p,i)=>'<button type="button" class="xc" data-xf="pre" data-i="'+i+'">'+p[0]+'</button>').join("")+'</div>')}
 const pv=(mn.value||"")+"|"+(mx.value||"");fc.querySelectorAll(".xpre .xc").forEach((b,i)=>b.classList.toggle("xon",pv==(PRE[i][1]+"|"+PRE[i][2])));
 let n=0;fc.querySelectorAll("select.fi").forEach(sel=>{if(sel.dataset.xc)return;sel.dataset.xc=1;sel.dataset.xid=++n;const o=[...sel.options],many=o.length>9;sel.classList.add("xhs");
  sel.insertAdjacentHTML("afterend",'<div class="xcg" data-for="'+sel.dataset.xid+'">'+o.map((x,i)=>'<button type="button" class="xc'+(sel.value==x.value?" xon":"")+(many&&i>=8&&sel.value!=x.value?" xh":"")+'" data-xf="chip" data-sel="'+sel.dataset.xid+'" data-v="'+esc(x.value)+'">'+esc(x.textContent)+'</button>').join("")+(many?'<button type="button" class="xc xmo" data-xf="more">Voir plus ⌄</button>':"")+'</div>')});
 const rs=app.querySelector("[data-t=rst]");if(rs){const bar=rs.parentElement;bar.classList.add("xfb");app.classList.add("xfp")}};
document.addEventListener("click",e=>{const b=e.target.closest("[data-xf]");if(!b)return;e.preventDefault();const k=b.dataset.xf;
 if(k=="chip"){const sel=app.querySelector('select[data-xid="'+b.dataset.sel+'"]');if(!sel)return;sel.value=b.dataset.v;fev(sel);const grp=b.parentElement;grp.querySelectorAll(".xc").forEach(c=>c.classList.toggle("xon",c==b));frf()}
 else if(k=="more"){const grp=b.parentElement;grp.classList.toggle("xexp");b.textContent=grp.classList.contains("xexp")?"Réduire ⌃":"Voir plus ⌄"}
 else if(k=="pre"){const p=PRE[+b.dataset.i],mn=$q("fmn"),mx=$q("fmx"),on=mn.value==String(p[1])&&mx.value==String(p[2]);mn.value=on?"":p[1];mx.value=on?"":p[2];fev(mn);fev(mx);b.parentElement.querySelectorAll(".xc").forEach(c=>c.classList.toggle("xon",c==b&&!on));frf()}
 else if(k=="rst"){const r=app.querySelector("[data-t=rst]");if(r)r.click()}});
