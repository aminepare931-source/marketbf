(()=>{
const{V,esc}=window.MBF;
const load=u=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
const sig=img=>{const c=document.createElement("canvas");c.width=c.height=16;const x=c.getContext("2d");x.drawImage(img,0,0,16,16);const d=x.getImageData(0,0,16,16).data,h=new Array(64).fill(0),g=[];
 for(let i=0;i<d.length;i+=4){h[(d[i]>>6)*16+(d[i+1]>>6)*4+(d[i+2]>>6)]++;g.push((d[i]+d[i+1]+d[i+2])/3)}
 const m=g.reduce((a,b)=>a+b)/g.length;return{h:h.map(v=>v/256),b:g.map(v=>v>m?1:0)}};
const sim=(a,b)=>{let dot=0,na=0,nb=0;for(let i=0;i<64;i++){dot+=a.h[i]*b.h[i];na+=a.h[i]**2;nb+=b.h[i]**2}const cs=dot/(Math.sqrt(na*nb)||1);let ham=0;for(let i=0;i<256;i++)if(a.b[i]!=b.b[i])ham++;return .65*cs+.35*(1-ham/256)};
const pal=s=>s.h.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,4).map(([,i])=>`rgb(${(i>>4)*64+32},${((i>>2)&3)*64+32},${(i&3)*64+32})`);
const cache=new Map();
async function psig(p){if(cache.has(p.id))return cache.get(p.id);const im=await load(A(`assets/produits/${p.i}.webp`));let s=null;if(im){try{s=sig(im)}catch(e){s=null}}cache.set(p.id,s);return s}
async function run(file){const r=new FileReader();r.onload=async()=>{toast("Analyse de la photo…");const im=await load(r.result);if(!im)return toast("Photo illisible");let q;try{q=sig(im)}catch(e){return toast("Navigateur : ouvrez le site via un serveur pour utiliser cette fonction")}
 const res=[];for(const p of P){const s=await psig(p);if(s)res.push({p,s:sim(q,s)})}res.sort((a,b)=>b.s-a.s);S.is={src:r.result,res:res.slice(0,24),pal:pal(q)};go("imgsearch")};r.readAsDataURL(file)}
V.imgsearch=()=>{const m=S.is;if(!m)return `<h1 style="font-size:2rem;font-weight:800">Recherche par image</h1>`+empty("Choisissez une photo","Prenez ou importez la photo d’un produit : nous cherchons les annonces qui lui ressemblent.",'<button class="btn" data-ii="pick">'+I("camera",18)+' Choisir une photo</button>');
 return `<h1 style="font-size:2rem;font-weight:800;letter-spacing:-.02em">Recherche par image</h1><p style="color:var(--mut);margin:2px 0 18px">Annonces classées par ressemblance visuelle (couleurs et formes).</p><div class="cb" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><img src="${m.src}" alt="" style="width:120px;height:120px;border-radius:16px;object-fit:cover"><div><div style="font-weight:600;margin-bottom:8px">Couleurs détectées</div><div style="display:flex;gap:8px">${m.pal.map(c=>`<span style="width:34px;height:34px;border-radius:50%;background:${c};box-shadow:0 0 0 2px var(--card),0 0 0 3px var(--line)"></span>`).join("")}</div><button class="btn o" style="margin-top:14px;padding:11px 20px" data-ii="pick">${I("camera",16)} Autre photo</button></div></div><div class="pg">${m.res.map(({p,s})=>`<div>${card(p)}<div class="pl" style="margin-top:8px;display:inline-block">${Math.round(s*100)} % de ressemblance</div></div>`).join("")}</div>`};
const st=document.createElement("style");st.textContent=".cam{color:#64748b;width:40px;height:40px;display:grid;place-items:center;border-radius:12px;flex:none}.cam:hover{background:var(--soft);color:var(--pri)}";document.head.append(st);
document.addEventListener("click",e=>{if(e.target.closest("#cam,[data-ii=pick]")){e.preventDefault();document.getElementById("isf").click()}});
document.addEventListener("change",e=>{if(e.target.id=="isf"&&e.target.files[0]){run(e.target.files[0]);e.target.value=""}});
})();
