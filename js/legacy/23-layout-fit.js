(()=>{
const s=document.createElement("style");s.id="fit";
s.textContent=`
html{font-size:14px}
body{font-weight:400;-webkit-font-smoothing:antialiased}
.top{padding:0 0 0 28px;height:84px;gap:0}
.lg{width:44px;height:44px;border-radius:14px;margin-right:10px}
.logo{font-size:1.55rem;font-weight:800;line-height:1.1;letter-spacing:-.02em}
.top small{font-size:.72rem}
.pn{color:var(--mut);margin:0 8px 0 50px;display:flex}
.hv{font-size:.9rem;gap:2px;position:relative}.hv small{font-size:.85rem;font-weight:400;color:var(--mut)}
.hv select{font-size:.95rem;font-weight:600;appearance:none;-webkit-appearance:none;padding-right:20px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right center}
.btn{font-weight:500;font-size:.95rem}
.pubh{padding:0 22px;height:46px;border-radius:18px;box-shadow:0 6px 16px #1f4fe030;margin-right:14px}
.top .ic{background:none;width:38px;height:38px;color:var(--mut);margin-right:14px}
.av{margin:0 76px 0 8px;padding-left:18px;height:46px;gap:10px}.av b{width:40px;height:40px;font-size:.85rem}.av strong{font-size:.9rem;font-weight:600}.av small{font-size:.75rem}
.shell{grid-template-columns:230px minmax(0,1fr) 345px;max-width:1440px}
#side{top:84px;height:calc(100vh - 84px);padding:18px 14px}
#rp{top:84px;padding:24px 76px 24px 14px}
.shell main{padding:28px 10px 60px 18px}
.sl{font-size:.68rem;font-weight:500;padding:12px 14px 8px;letter-spacing:.01em}
.si{font-size:.95rem;font-weight:500;padding:15px 16px;gap:14px;border-radius:16px;color:#5b6b8c}.si.on{font-weight:600;color:var(--pri)}
.shell .search{height:57px;border-radius:20px;padding:6px 6px 6px 22px;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);box-shadow:0 2px 10px #1f4fe00d;margin-bottom:14px}
.search input{font-size:.95rem}.search .si2{color:#64748b;display:flex}
.search .btn{height:45px;padding:0 24px;border-radius:15px;box-shadow:0 6px 14px #1f4fe030}
.pills{gap:10px;margin-bottom:10px}.pills button{font-size:.85rem;font-weight:500;padding:0 20px;height:40px;color:#334155}.pills button.on{color:#fff}
.chip{width:112px;font-size:.85rem;font-weight:500;color:var(--tx)}.strip{gap:14px}
.hb{min-height:228px;border-radius:26px}.ht{padding:26px 34px;gap:12px}.ht h1{font-size:1.9rem;line-height:1.15}.ht p{font-size:.88rem}
.panel{border-radius:22px}
#side .bd{border-radius:8px;min-width:22px;padding:2px 6px}h2 a{display:inline-flex;gap:6px;align-items:center;font-size:.85rem;font-weight:600}
@media(max-width:1180px){.shell{grid-template-columns:230px minmax(0,1fr)}.av{margin-right:16px}}
@media(max-width:860px){.shell{grid-template-columns:minmax(0,1fr)}.shell main{padding:24px 16px 96px}.top{height:64px;padding:0 16px}.pn,.hv,.av,.pubh{display:none}.top .ic{margin-right:0}.lg{width:40px;height:40px}.logo{font-size:1.4rem}html{font-size:12.5px}.shell .search{height:52px;border-radius:18px}.search .btn{height:40px;padding:0 16px}.hb{min-height:196px;border-radius:22px}.ht{max-width:62%;padding:18px 20px;gap:8px}.ht h1{font-size:1.5rem}.chip{width:70px}.chip img{width:54px;height:54px}.strip{gap:8px}.pills button{height:38px;padding:0 16px}.top .ic{width:34px}.pg.bs{display:flex!important;overflow-x:auto;gap:12px;scrollbar-width:none}.pg.bs>*{flex:0 0 158px}.grid,.pg,.rg{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px}.tb{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.tb>*{flex:0 0 auto}h1{font-size:1.65rem!important}.ht h1{font-size:1.4rem!important}.ht p{display:none}.ht{max-width:58%}.card .b{padding:10px 12px 12px}.card .b h3{font-size:.85rem}h1{font-size:1.9rem!important}#rl{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}#rl .card img{aspect-ratio:1!important}#rl .card .b{padding:8px 4px!important}#rl .card h3{font-size:.8rem!important;min-height:0!important}.tb{gap:8px}.tb button{padding:0 12px;font-size:.8rem;height:34px}.pills button{height:36px}.rb{min-height:140px;padding:34px 24px}.rb h1{font-size:1.9rem!important}}
.card .b h3{font-size:.82rem;font-weight:500;min-height:2.5em;line-height:1.25}.card .b .p{font-size:1.2rem}.rb{min-height:169px;padding:46px 34px}.rb h1{font-weight:500!important;font-size:2.1rem!important}.rb p{font-size:.9rem}
.tb button{font-size:.85rem;font-weight:500;height:40px;padding:0 20px;display:inline-flex;align-items:center}.tb select{height:40px;font-size:.85rem}.ok{padding:96px 10px 34px;gap:14px}.ok .btn{height:46px;border-radius:16px}
.shell.vd main{max-width:866px}
.pab{display:flex;justify-content:flex-end;gap:12px;margin-top:8px}
@media(max-width:860px){.pab{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);padding:12px 16px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -6px 20px #0f1b3d14;justify-content:stretch}.pab .btn{flex:1}body.pv .bn,body.cv .bn{display:none!important}.cvw{display:flex;flex-direction:column;height:calc(100dvh - 64px - 32px)}.cvb{flex:1;overflow-y:auto;min-height:0}.qk{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.qk button{flex:0 0 auto}body.cv .shell main{padding-bottom:16px}}
`;
document.head.append(s);
const r0=render;render=function(){r0();document.body.classList.toggle('pv',S.view=='produit');document.body.classList.toggle('cv',S.view=='chat');document.querySelectorAll('h2 a').forEach(a=>{if(/Tout voir/.test(a.textContent)&&!a.querySelector('svg'))a.insertAdjacentHTML('beforeend',I('arrow',14))})};render();
})();
