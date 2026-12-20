(()=>{
const{V}=window.MBF;
const st=document.createElement("style");
st.textContent=`.hb{position:relative;border-radius:24px;overflow:hidden;min-height:240px;background:var(--soft);margin:6px 0 4px;display:flex;align-items:center}
.hb>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center;transition:opacity .6s}
.hs{position:absolute;inset:0;background:linear-gradient(90deg,var(--card) 0%,color-mix(in srgb,var(--card) 92%,transparent) 36%,transparent 72%)}
.ht{position:relative;padding:28px 34px;max-width:52%;display:grid;gap:10px;justify-items:start}
.ht h1{font-size:clamp(1.5rem,2.6vw,2.3rem);line-height:1.12;font-weight:800;letter-spacing:-.02em}.ht h1 span{color:var(--pri)}
.ht p{color:var(--mut);font-size:.88rem;max-width:36ch}
.ch{background:var(--card);border-radius:99px;padding:5px 12px;font-size:.68rem;font-weight:800;color:var(--pri);box-shadow:0 2px 8px #0001}
.hb .dots{z-index:2}
.chip img{width:64px;height:64px}.chip{width:80px}
.bv{border-radius:26px;max-width:900px;cursor:default}.bv .im{height:340px;object-fit:contain;width:100%;background:var(--soft)}
@media(max-width:860px){.ht{max-width:68%;padding:20px}.hb{min-height:220px}.bv .im{height:240px}}`;
document.head.append(st);

const HI=["hero-1","hero-2","hero-3"],first=[["telephones","Téléphone"],["mode-femme","Mode"],["tissus-pagnes","Tissu pagne"],["meubles","Maison"],["beaute-soins","Beauté"],["agro-cereales","Agro"],["services","Services"]],ids=first.map(x=>x[0]);
let HT,hi=0;
V.home=()=>{const rs=[...first,...R.filter(r=>!ids.includes(r.id)).map(r=>[r.id,r.n])];
 return `<h2 style="margin-top:18px">Les rayons <a data-go="rayons">Tout voir</a></h2><div class="strip">${rs.map(([id,n])=>`<button class="chip" data-r="${id}"><img src="${A(`assets/rayons/rayon-${id}-s.webp`)}" alt="" loading="lazy">${n}</button>`).join("")}</div>
 <section class="hb">${HI.map((x,i)=>`<img src="${A(`assets/hero/${x}.webp`)}" alt="" style="opacity:${i?0:1}">`).join("")}<div class="hs"></div><div class="ht"><span class="ch">${I("globe",12)} LE TALENT EST D’ICI</span><h1>Le meilleur du marché,<br><span>tout près de vous.</span></h1><p>Des pépites locales, des vendeurs passionnés. Découvrez un marché qui vous ressemble.</p><button class="btn" data-go="rayons">Découvrir les créations ${I("arrow",16)}</button></div><div class="dots">${HI.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div></section>
 <h2>Nouveautés <a data-go="rayons">Tout voir</a></h2><div class="grid">${[...P].sort((a,b)=>(b.top?1:0)-(a.top?1:0)||b.id-a.id).map(card).join("")}</div>`};

const OB=[["onboarding-acheter","Soutenez les entrepreneurs","Des produits locaux et des talents près de vous."],["onboarding-vendre","Vendez en quelques minutes","Prenez une photo, fixez votre prix, publiez."],["onboarding-discuter","Discutez et négociez","Échangez avec le vendeur et convenez du paiement ensemble."]];
V.bienvenue=()=>{const i=S.ob||0,s=OB[i];return `<div class="card bv"><img class="im" src="${A(`assets/onboarding/${s[0]}.webp`)}" alt=""><div style="padding:28px 34px 34px"><div style="font-size:.85rem;font-weight:600;color:var(--mut);margin-bottom:14px">${I("globe",14)} ${BRAND} — Le marché en ligne</div><h1 style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:400;letter-spacing:-.02em">${s[1]}</h1><p style="color:var(--mut);margin:12px 0 26px">${s[2]}</p><div style="display:flex;gap:22px;align-items:center"><button class="btn" data-v2="n">${i<2?`Suivant ${I("arrow",16)}`:"C’est parti"}</button>${i<2?'<button data-v2="s" style="color:var(--pri);font-weight:700">Passer</button>':""}</div></div></div>`};
document.addEventListener("click",e=>{const t=e.target.closest("[data-v2]");if(!t)return;
 if(t.dataset.v2=="n"&&(S.ob||0)<2){S.ob=(S.ob||0)+1;return render_keep()}
 try{localStorage.setItem("mbf-ob","1")}catch(x){}S.ob=0;go("home")});

const r1=render;render=function(){clearInterval(HT);r1();if(S.view=="home"){hi=0;HT=setInterval(()=>{const im=document.querySelectorAll(".hb>img"),d=document.querySelectorAll(".hb .dots i");if(!im.length)return;hi=(hi+1)%im.length;im.forEach((x,k)=>x.style.opacity=k==hi?1:0);d.forEach((x,k)=>x.classList.toggle("on",k==hi))},4500)}};
try{if(!localStorage.getItem("mbf-ob")){S.ob=0;go("bienvenue");return}}catch(e){}
render();
})();
