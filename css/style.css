/* ============================================================
   Designer Islamova · Етап 1 (v2)
   Палітра: рожевий #F099B9 · салатовий #C5E077 · кремовий #F9F6E5. Темна тема: ті самі акценти на теплому чорному.
   Шрифти: системний жирний (Helvetica) + рукописний Marck Script для акцентних слів у заголовках.
   ============================================================ */
:root{
  --pink:#F099B9; --green:#C5E077; --cream:#F9F6E5; --pink-ink:#C8507F;
  --ink:#1E1B16;                          /* текст на кольорових плашках: однаковий в обох темах */
  --bg:#F9F6E5; --fg:#1E1B16; --mut:#6F6A5B; --line:rgba(30,27,22,.16); --card:#FFFDF4; --glass:rgba(249,246,229,.8);
  --btn-bg:#FFFDF4; --btn-fg:#1E1B16;
  --emb:#E4DCBC; --embp:#C8507F;
  --emb-sh:0 -2px 1px rgba(95,72,30,.5),0 3px 2px rgba(255,255,255,1),0 0 1px rgba(95,72,30,.35);
  --grain:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .15  0 0 0 1.1 -.42'/></filter><rect width='240' height='240' filter='url(%23n)'/></svg>");
  --g1:rgba(240,153,185,.45); --g2:rgba(197,224,119,.55);
  --hh:64px; --gut:max(16px,env(safe-area-inset-left,0px)); --gutr:max(16px,env(safe-area-inset-right,0px));
  --f:'Helvetica Neue',Helvetica,Arial,'Liberation Sans',sans-serif;
  --hw:'Playfair Display','Didot','Bodoni 72','Times New Roman',Georgia,serif;
  --ease:cubic-bezier(.2,.8,.2,1);
  --ok:#3F7524; --err:#C0386A; --seg-off:#5F5A4C; /* темніші відтінки для читабельності дрібного тексту (контраст ≥ 4,5:1) */
  color-scheme:light;
}
:root[data-theme=dark]{
  --bg:#151310; --fg:#F4F0DF; --mut:#A29C88; --line:rgba(244,240,223,.16); --card:#1E1B17; --glass:rgba(21,19,16,.72);
  --btn-bg:#1D1B18; --btn-fg:#F4F0DF; --pink-ink:#F099B9;
  --emb:#0F0D0B; --embp:#2A1B21;
  --emb-sh:0 -1.5px 1px rgba(0,0,0,.75),0 2px 1.5px rgba(255,236,200,.2),0 0 1px rgba(0,0,0,.6);
  --grain:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .95  0 0 0 0 .9  0 0 0 0 .78  0 0 0 .9 -.38'/></filter><rect width='240' height='240' filter='url(%23n)'/></svg>");
  --g1:rgba(240,153,185,.22); --g2:rgba(197,224,119,.2);
  --ok:#9AD274; --err:#F28BAA; --seg-off:#A29C88;
  color-scheme:dark;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:400 17px/1.55 var(--f);-webkit-font-smoothing:antialiased;overflow-x:hidden;overflow-x:clip}
img,video{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3,p,ul,ol,dl,dd{margin:0}
ul,ol{padding:0;list-style:none}
button{font:inherit;color:inherit}
:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.theming,.theming *,.theming *::before,.theming *::after{transition:background-color .55s ease,color .55s ease,border-color .55s ease,box-shadow .55s ease!important}
.wrap{width:min(1240px,100%);margin-inline:auto;padding-inline:var(--gut) var(--gutr)}
h2 em,h3 em{font:400 1.16em/1 var(--hw);font-style:normal;color:var(--pink-ink);letter-spacing:0}
.paper::after{content:"";position:absolute;inset:0;z-index:7;pointer-events:none;background-image:var(--grain);opacity:calc(.9*var(--pp,1))}

/* ---------- кнопки: у спокої контур-градієнт, на наведення рамка переливається ---------- */
.btn,.ico{--a:0deg;position:relative;isolation:isolate;cursor:pointer;border:0;background:var(--btn-bg);color:var(--btn-fg);text-decoration:none;
  display:inline-flex;align-items:center;justify-content:center;gap:10px;font:600 15px/1 var(--f);transition:transform .3s var(--ease),box-shadow .4s}
.btn{height:50px;padding:0 26px;border-radius:25px}
.ico{width:40px;height:40px;border-radius:20px;padding:0}
.btn::before,.ico::before{content:"";position:absolute;inset:-1.5px;border-radius:inherit;padding:1.5px;z-index:-1;pointer-events:none;
  background:conic-gradient(from var(--a),var(--pink),var(--green),var(--cream),var(--pink),var(--green),var(--pink));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  animation:rot 2.4s linear infinite;animation-play-state:paused}
.btn:hover,.ico:hover,.btn:focus-visible,.ico:focus-visible{box-shadow:0 0 26px -6px rgba(240,153,185,.75),0 0 18px -8px rgba(197,224,119,.8)}
.btn:hover::before,.ico:hover::before,.btn:focus-visible::before,.ico:focus-visible::before{animation-play-state:running;padding:2.5px;inset:-2.5px}
.btn:active,.ico:active{transform:scale(.97)}
@property --a{syntax:'<angle>';inherits:false;initial-value:0deg}
@keyframes rot{to{--a:360deg}}

/* ---------- loader ---------- */
.loader{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:var(--bg);transition:opacity .7s var(--ease),visibility .7s}
.loader.off{opacity:0;visibility:hidden;pointer-events:none}
.ld-in{width:min(78vw,380px)}
.ld-logo{font:800 clamp(2.4rem,9vw,3.6rem)/1 var(--f);letter-spacing:-.04em;margin-bottom:34px;overflow:hidden}
.ld-logo span{display:inline-block;animation:ldIn .9s var(--ease) both}
@keyframes ldIn{from{transform:translateY(105%)}to{transform:none}}
.ld-bar{height:6px;background:var(--line);overflow:hidden;border-radius:6px}
.ld-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--pink),var(--green),var(--cream));border-radius:6px}
.ld-row{display:flex;justify-content:space-between;margin-top:14px;font:700 13px/1 var(--f);letter-spacing:.06em;color:var(--mut)}
.ld-row b{font-variant-numeric:tabular-nums;color:var(--fg);letter-spacing:0}

/* ---------- nav ---------- */
.hdr{position:fixed;top:0;left:0;right:0;z-index:100;padding:max(10px,env(safe-area-inset-top,0px)) var(--gutr) 0 var(--gut);pointer-events:none}
.hdr-in{pointer-events:auto;width:min(1240px,100%);margin:0 auto;height:54px;border-radius:27px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 7px 0 22px;
  background:var(--glass);border:1px solid var(--line);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);position:relative}
.logo{font:800 20px/1 var(--f);letter-spacing:-.03em;text-decoration:none}
.links{display:flex;gap:4px}
.links a{position:relative;text-decoration:none;font:600 14px/1 var(--f);padding:11px 16px;border-radius:20px;color:var(--fg);transition:background .3s,color .3s}
.links a:hover{background:var(--line)}
.links a.on{background:var(--pink);color:var(--ink)}
.tools{display:flex;align-items:center;gap:8px}
.seg{display:flex;border-radius:20px;background:var(--line);padding:3px}
.seg button{border:0;background:transparent;font:700 12px/1 var(--f);padding:9px 11px;border-radius:17px;cursor:pointer;color:var(--seg-off);transition:background .3s,color .3s}
.seg button.on{background:var(--green);color:var(--ink)}
#themeBtn .moon{display:none}
:root[data-theme=dark] #themeBtn .moon{display:block}
:root[data-theme=dark] #themeBtn .sun{display:none}
.burger{display:none}
.burger i{position:absolute;left:12px;right:12px;height:2px;background:currentColor;transition:transform .35s var(--ease)}
.burger i:first-child{top:15px}.burger i:last-child{top:23px}
.burger[aria-expanded=true] i:first-child{transform:translateY(4px) rotate(45deg)}
.burger[aria-expanded=true] i:last-child{transform:translateY(-4px) rotate(-45deg)}
@media (max-width:760px){
  .hdr-in{padding-left:18px}
  .burger{display:inline-flex}
  .links{position:absolute;left:0;right:0;top:calc(100% + 8px);flex-direction:column;gap:2px;padding:10px;border-radius:24px;background:var(--bg);border:1px solid var(--line);
    box-shadow:0 20px 40px -20px rgba(60,40,20,.4);opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .3s,transform .3s var(--ease),visibility .3s}
  .links.open{opacity:1;visibility:visible;transform:none}
  .links a{font-size:18px;padding:15px 16px}
  .seg button{padding:9px 9px}
}

/* ---------- сцена: hero + навички (папір, без відео) ---------- */
.scene{position:relative;height:560vh;height:560svh}
.stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.bgp{position:absolute;inset:0;pointer-events:none}
.bgp i{position:absolute;inset:0;opacity:0;will-change:opacity}
.bgp .g1{background:radial-gradient(90% 70% at 85% 8%,var(--g1),transparent 62%)}
.bgp .g2{background:radial-gradient(90% 70% at 8% 95%,var(--g2),transparent 62%)}
.photo{position:fixed;inset:-6%;z-index:-1;pointer-events:none;background:var(--bg);overflow:hidden}
.photo img{width:100%;height:100%;object-fit:cover;object-position:55% 36%;filter:blur(9px) saturate(1.5) brightness(2.1) contrast(.62);opacity:.5;display:block}
.photo::after{content:"";position:absolute;inset:0;background:color-mix(in srgb,var(--bg) 38%,transparent)}
.emb{color:var(--emb);text-shadow:var(--emb-sh)}
.hero{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;padding:calc(var(--hh) + clamp(36px,8svh,76px)) var(--gutr) 0 var(--gut);will-change:transform,opacity,filter}
.hrow{display:flex!important;align-items:center;justify-content:space-between;align-self:center;width:min(80vw,1700px);gap:6px}
.cat{width:clamp(52px,13.6vw,260px);height:auto;flex:none;margin-top:clamp(18px,4.4vw,70px);pointer-events:none;filter:drop-shadow(0 10px 9px rgba(60,40,20,.28));animation:float 7s ease-in-out infinite}
.cat.c1{animation-delay:-3.5s}
.h1{position:relative;margin:0;display:flex;flex-direction:column;align-items:center}
.h1>span{display:block;opacity:0;transform:translateY(28px);transition:opacity 1.2s var(--ease),transform 1.2s var(--ease)}
.h1 .hw{font:italic 500 clamp(2.6rem,13.4vw,15rem)/.95 var(--hw);letter-spacing:-.02em;color:var(--pink-ink);padding:0 .04em}
.h1 .bd{font:800 clamp(3.2rem,13.6vw,13.6rem)/.9 var(--f);letter-spacing:-.055em;transition-delay:.18s;margin-top:-.5em;position:relative;z-index:2}
body.in .h1>span{opacity:1;transform:none}
@keyframes float{50%{transform:translateY(-14px) rotate(2deg)}}
.sc{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;font:700 13px/1 var(--f);letter-spacing:.08em;color:var(--fg);opacity:0;transition:opacity 1s .9s}
body.in .sc{opacity:1}
.sc .arw{height:clamp(66px,11svh,112px);width:auto;filter:drop-shadow(0 10px 10px rgba(60,40,20,.3));animation:bob 2s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(8px)}}

.sk{position:absolute;inset:0;z-index:4;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px clamp(20px,5vw,72px);align-items:center;
  padding:var(--hh) var(--gutr) 0 var(--gut);width:min(1240px,100%);margin:0 auto;pointer-events:none}
.sk-l{display:flex;flex-direction:column;align-items:flex-start;gap:28px}
.sk-h{font:800 clamp(2.6rem,7vw,6.4rem)/.92 var(--f);letter-spacing:-.05em;will-change:transform,opacity}
.sk-cta{pointer-events:none;will-change:transform,opacity}
.sk-cta.act{pointer-events:auto}
.drum{position:relative;height:min(74svh,620px);overflow:hidden;will-change:opacity;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 22%,#000 78%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 22%,#000 78%,transparent 100%)}
.drum ul{position:absolute;inset:0}
.drum li{position:absolute;left:0;right:0;top:50%;height:var(--rh,66px);margin-top:calc(var(--rh,66px) / -2);display:flex;align-items:center;gap:18px;
  font:800 clamp(1.15rem,2.2vw,1.9rem)/1.1 var(--f);letter-spacing:-.02em;color:var(--fg);transform-origin:0 50%;will-change:transform,opacity,filter}
.drum .ic{flex:none;width:50px;height:50px;border-radius:16px;background:var(--c);display:grid;place-items:center;box-shadow:0 10px 22px -10px rgba(60,40,20,.5)}
.drum .ic svg{width:26px;height:26px}
.drum .nm{min-width:0}
@media (max-width:860px){
  .hrow{width:92vw}
  .sk{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);align-items:start;gap:6px;padding-top:calc(var(--hh) + 18px);padding-bottom:max(18px,env(safe-area-inset-bottom,0px))}
  .sk-l{flex-direction:row;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .sk-h{font-size:clamp(2.1rem,10vw,3rem)}
  .drum{height:100%;max-height:560px}
  .drum li{font-size:1.02rem;gap:12px}.drum .ic{width:40px;height:40px;border-radius:13px}.drum .ic svg{width:21px;height:21px}
  .scene{height:520vh;height:520svh}
  .btn{height:46px;padding:0 20px}
}

/* ---------- about / experience ---------- */
.about{padding-block:clamp(36px,5vw,64px) clamp(36px,5vw,64px)}
.ab-grid{display:grid;grid-template-columns:minmax(0,860px);justify-content:center;text-align:center;gap:48px clamp(32px,6vw,96px);align-items:start}
.ab-h{font:800 clamp(2rem,4.4vw,3.8rem)/1.02 var(--f);letter-spacing:-.04em;text-wrap:balance}
.ab-lead{margin-top:22px;font:700 clamp(1.1rem,1.6vw,1.35rem)/1.4 var(--f)}
.ab-p{margin:18px auto 0;color:var(--mut);max-width:60ch}
.facts{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:28px}
.facts li{padding:11px 16px;border-radius:18px;font:700 14px/1.2 var(--f);color:var(--ink);background:var(--green)}
.sec-h{font:800 clamp(2.2rem,5vw,4.2rem)/.95 var(--f);letter-spacing:-.045em;margin-bottom:clamp(22px,3.5vw,44px)}
.exps{padding-block:clamp(28px,4vw,56px) clamp(36px,5vw,64px)}
.oth{padding-block:clamp(48px,7vw,96px) clamp(24px,4vw,48px)}
.oth-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.8vw,22px)}
.oc{aspect-ratio:4/3;border-radius:24px;border:1.5px dashed color-mix(in srgb,var(--fg) 28%,transparent);background:color-mix(in srgb,var(--card) 55%,transparent);overflow:hidden;position:relative}
.oc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.oc b{position:absolute;left:14px;bottom:12px;right:14px;font:700 16px/1.2 var(--f);color:var(--ink)}
.oc.full{border-style:solid;border-color:transparent}
@media (max-width:860px){.oth-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.exp li{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,5fr);gap:2px 20px;padding:11px 0;border-top:1px solid var(--line)}
.exp li:last-child{border-bottom:1px solid var(--line)}
.exp .when{font:500 14px/1.45 var(--f);color:var(--mut)}
.exp .what{font:600 16px/1.4 var(--f)}
.exp .what small{display:block;margin-top:2px;font:400 14px/1.45 var(--f);color:var(--mut);max-width:60ch}
@media (max-width:480px){.exp li{grid-template-columns:1fr}}

/* ---------- роботи: pinned-картки ---------- */
.works{position:relative}
.wstage{display:grid;grid-template-rows:auto 1fr auto;padding:calc(var(--hh) + 26px) 0 max(20px,env(safe-area-inset-bottom,0px))}
.w-head{display:flex;align-items:baseline;justify-content:center;text-align:center;padding-bottom:clamp(18px,3.6vh,40px);gap:16px;padding-inline:var(--gut) var(--gutr);width:min(1240px,100%);margin:0 auto}
.w-head h2{font:800 clamp(2.2rem,5vw,4.2rem)/.95 var(--f);letter-spacing:-.045em}
.deck{position:relative;perspective:1700px;perspective-origin:50% 45%;min-height:0}
.pc{--c:var(--pink);position:absolute;left:50%;top:50%;width:min(88vw,1060px);height:min(100%,640px);margin:0;border-radius:34px;background:var(--c);color:var(--ink);
  display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:0;overflow:hidden;will-change:transform,opacity,filter;transform-origin:50% 50%;cursor:pointer;
  box-shadow:0 40px 80px -40px rgba(90,50,30,.5)}
.pc.pink{--c:var(--pink)}.pc.green{--c:var(--green)}.pc.cream{--c:var(--cream)}
.pc .im{position:relative;margin:14px;border-radius:24px;overflow:hidden;background:rgba(255,255,255,.5)}
.pc .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .9s ease}
.pc .im img.off{opacity:0}
.pc .tx{display:flex;flex-direction:column;justify-content:center;gap:14px;padding:clamp(18px,3vw,44px) clamp(18px,3vw,44px) clamp(18px,3vw,44px) clamp(8px,1.4vw,18px)}
.pc .no{font:700 14px/1 var(--f);opacity:.55}
.pc h3{font:800 clamp(1.9rem,4vw,3.6rem)/.95 var(--f);letter-spacing:-.045em;text-wrap:balance}
.pc p{font:500 clamp(.95rem,1.3vw,1.1rem)/1.5 var(--f);max-width:38ch}
.pc .tg{font:600 14px/1.3 var(--f);opacity:.65}
.pc .btn{align-self:flex-start;margin-top:6px;--btn-bg:#FFFDF4;--btn-fg:#1E1B16}
.pc:not(.cur) .btn{pointer-events:none}
.w-ctl{display:flex;align-items:center;justify-content:center;gap:22px;padding-top:14px}
.w-count{font:700 15px/1 var(--f);font-variant-numeric:tabular-nums;color:var(--mut)}
.w-count b{color:var(--fg);font-size:22px}
.toast{position:absolute;left:50%;bottom:76px;transform:translate(-50%,12px);max-width:min(90vw,460px);text-align:center;font:600 14px/1.4 var(--f);padding:12px 18px;border-radius:18px;background:var(--fg);color:var(--bg);opacity:0;pointer-events:none;transition:opacity .35s,transform .35s var(--ease);z-index:6}
.toast.show{opacity:1;transform:translate(-50%,0)}
@media (max-width:860px){
  .pc{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;width:min(86vw,520px);height:min(100%,600px);border-radius:28px}
  .pc .im{margin:10px 10px 0}
  .pc .tx{gap:9px;padding:16px 18px 20px}
  .pc h3{font-size:clamp(1.6rem,7vw,2.2rem)}
  .pc p{font-size:.95rem}
  .pc .btn{height:44px;padding:0 20px;font-size:14px}
}
@media (max-height:700px) and (max-width:860px){.pc p{display:none}}

/* ---------- контакти: пігулки падають і накладаються зі скролом ---------- */
.contact{position:relative}
.ct-h{font:800 clamp(2.8rem,8.6vw,8.4rem)/.92 var(--f);letter-spacing:-.055em;text-wrap:balance}
.ct-lead{margin-top:26px;font:600 clamp(1.05rem,1.5vw,1.25rem)/1.5 var(--f);max-width:42ch}
.ct-wrap{padding-block:clamp(36px,5vw,64px) 36px}
.ct-head{margin-bottom:clamp(32px,5vw,64px)}
.ct-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:44px clamp(32px,6vw,96px);align-items:start}
.ct-list{border-top:1px solid var(--line)}
.ct-list>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px;padding:15px 0;border-bottom:1px solid var(--line)}
.ct-list dt{font:500 15px/1.6 var(--f);color:var(--mut)}
.ct-list dd{font:700 18px/1.4 var(--f);overflow-wrap:anywhere}
.ct-list a{text-decoration:none;color:var(--fg);background:linear-gradient(var(--pink),var(--pink)) 0 100%/0 3px no-repeat;transition:background-size .35s var(--ease)}
.ct-list a:hover{background-size:100% 3px}
.form{display:grid;gap:14px;padding:clamp(20px,3vw,34px);border-radius:30px;background:var(--card);border:1px solid var(--line)}
.form h3{font:800 clamp(1.3rem,2vw,1.7rem)/1.1 var(--f);letter-spacing:-.03em}
.form label{display:grid;gap:7px;min-width:0}
.form label span{font:600 14px/1 var(--f);color:var(--mut)}
.form input,.form textarea{width:100%;font:500 16px/1.4 var(--f);color:var(--fg);background:var(--bg);border:1.5px solid var(--line);border-radius:16px;padding:13px 15px;resize:vertical;transition:border-color .25s,box-shadow .25s}
.form input:focus,.form textarea:focus{outline:0;border-color:var(--pink);box-shadow:0 0 0 4px rgba(240,153,185,.28)}
.form .two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.form .note{font:500 14px/1.5 var(--f);color:var(--mut)}
.form .btn{justify-self:start}
.status{font:600 14px/1.4 var(--f);min-height:1.4em}
.status.err{color:var(--err)}.status.ok{color:var(--ok)}.status.test{color:var(--mut)}
.foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:clamp(56px,9vw,110px);padding-top:20px;border-top:1px solid var(--line);font:500 14px/1.4 var(--f);color:var(--mut)}
@media (max-width:900px){
  .pgrid{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);align-items:start;gap:10px;padding-top:calc(var(--hh) + 16px)}
  .ct-h{font-size:clamp(2.4rem,12vw,4rem)}
  .ct-lead{margin-top:12px;font-size:1rem}
  .ct-grid{grid-template-columns:1fr}
}
@media (max-width:520px){.form .two{grid-template-columns:1fr}}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .btn::before,.ico::before,.sc .arw,.cat{animation:none}
  .h1>span{transition:none}
  .pc .im img,.toast,.links,.burger i,.loader,.theming *,.tip-img{transition:none!important}
  .ld-logo span{animation:none}
}

/* ---------- кастомний курсор: срібна стріла з серцем (лише миша) ---------- */
.acur{display:none}
@media (hover:hover) and (pointer:fine){
  html.has-cur,html.has-cur *{cursor:none!important}
  html.has-cur input,html.has-cur textarea{cursor:text!important}
  .acur{display:block;position:fixed;left:0;top:0;width:0;height:0;z-index:300;pointer-events:none;opacity:0;transition:opacity .2s}
  .acur.on{opacity:1}.acur.txt{opacity:0}
  .acur img{max-width:none;position:absolute;display:block;width:13.65px;height:42px;left:-6.65px;top:-40.95px;transform-origin:6.65px 40.95px;transform:rotate(135deg);filter:drop-shadow(0 4px 4px rgba(50,35,20,.35));transition:transform .28s var(--ease)}
  .acur.hov img{transform:rotate(152deg) scale(1.14)}
  .acur.dn img{transform:rotate(145deg) scale(.92)}
}

/* ---------- сторінка кейса ---------- */
body.case-open #top,body.case-open .photo{display:none}
.caseview{background:var(--bg);min-height:100vh;min-height:100svh;padding-top:calc(var(--hh) + 28px)}
.cv-wrap{width:min(1240px,100%);margin-inline:auto;padding-inline:var(--gut) var(--gutr)}
.cv-back{display:inline-flex;margin-bottom:clamp(20px,3vw,36px)}
.cv-h{font:800 clamp(2.6rem,8vw,7.4rem)/.92 var(--f);letter-spacing:-.055em;text-wrap:balance}
.cv-lead{margin-top:14px;font:600 clamp(1.05rem,1.6vw,1.35rem)/1.5 var(--f);max-width:58ch}
.cv-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0 28px;margin-top:clamp(14px,2vw,24px)}
.cv-meta div{border-top:1px solid var(--line);padding:12px 0 14px}
.cv-meta dt{font:500 14px/1.4 var(--f);color:var(--mut)}
.cv-meta dd{font:700 17px/1.4 var(--f);margin-top:2px}
.cv-note{margin-top:24px;padding:16px 20px;border-radius:20px;background:var(--pink);color:var(--ink);font:600 16px/1.5 var(--f)}
.cv-brief{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:14px;margin-top:clamp(18px,2.4vw,30px)}
.cv-brief>div{padding:22px 24px 26px;border-radius:28px;color:var(--ink)}
.cv-brief>div:nth-child(3n+1){background:var(--pink)}.cv-brief>div:nth-child(3n+2){background:var(--green)}.cv-brief>div:nth-child(3n){background:var(--cream)}
.cv-brief dt{font:800 clamp(1.3rem,2vw,1.7rem)/1.1 var(--f);letter-spacing:-.03em;margin-bottom:8px}
.cv-brief dd{font:500 16px/1.55 var(--f)}
.cv-chap{margin-top:clamp(48px,7vw,96px)}
.cv-chap h2{font:800 clamp(1.8rem,4vw,3.2rem)/1 var(--f);letter-spacing:-.045em;text-wrap:balance}
.cv-chap>p{margin-top:14px;max-width:62ch;font:500 clamp(1rem,1.3vw,1.15rem)/1.6 var(--f)}
.cv-figs{display:grid;gap:clamp(12px,1.8vw,22px);margin-top:clamp(22px,3vw,36px);grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start}
.cv-figs.one{grid-template-columns:minmax(0,1fr)}
.cv-figs.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.cv-figs.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.cv-figs.wide>.cv-fig:first-child{grid-column:1/-1}
.cv-fig{margin:0}
.cv-fig img{display:block;width:100%;height:auto;border-radius:22px;background:var(--card)}
.cv-fig figcaption{margin-top:8px;font:500 14px/1.45 var(--f);color:var(--mut)}
.cv-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px;margin-top:clamp(22px,3vw,36px);counter-reset:s}
.cv-steps div{counter-increment:s;padding:22px 22px 26px;border-radius:26px;background:var(--card);border:1px solid var(--line)}
.cv-steps div::before{content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--green);color:var(--ink);font:800 15px/1 var(--f);margin-bottom:14px}
.cv-steps h3{font:800 1.3rem/1.1 var(--f);letter-spacing:-.03em;margin-bottom:6px}
.cv-steps p{font:500 15px/1.55 var(--f);color:var(--mut)}
.cv-item{margin-top:clamp(28px,4vw,48px)}
.cv-item h3{font:800 clamp(1.3rem,2vw,1.7rem)/1.1 var(--f);letter-spacing:-.03em}
.cv-item>p{margin-top:6px;max-width:60ch;font:500 16px/1.55 var(--f);color:var(--mut)}
.cv-item .cv-figs{margin-top:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),360px))}
.cv-nav{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:clamp(56px,8vw,110px);padding:24px 0 clamp(28px,4vw,48px);border-top:1px solid var(--line)}
@media (max-width:640px){.cv-figs.three,.cv-figs.two{grid-template-columns:repeat(2,minmax(0,1fr))}.cv-figs.one{grid-template-columns:minmax(0,1fr)}}

/* Yakaboo: лічильник і сцена з обкладинками */
.cv-num{display:inline-block;font-variant-numeric:tabular-nums;min-width:2ch}
.cv-show{position:relative;height:calc(var(--n) * 52vh + 50vh);margin-top:clamp(-48px,-3vw,-28px)}
.cv-show-pin{position:sticky;top:0;height:100vh;height:100svh;box-sizing:border-box;padding-top:84px;padding-bottom:0;display:flex;flex-direction:column;justify-content:flex-start;gap:0;overflow:hidden}
.cv-show-h{font:800 clamp(1.8rem,4vw,3.2rem)/1 var(--f);letter-spacing:-.045em;text-align:center}
.cv-show-stage{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;column-gap:clamp(24px,4.5vw,72px);grid-template-rows:minmax(0,1fr);flex:1;min-height:0;max-height:820px;box-sizing:border-box;padding-block:clamp(24px,5vh,52px)}
.cv-show-l,.cv-show-r{position:relative;height:100%}
.cv-show-l{grid-column:1;grid-row:1}.cv-show-r{grid-column:3;grid-row:1}
.cv-sl,.cv-sr{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;will-change:transform,opacity;visibility:hidden}
.cv-sl{align-items:flex-end;text-align:right}.cv-sr{align-items:flex-start;text-align:left}
.cv-sl h3{font:800 clamp(1.4rem,2.35vw,2.3rem)/1.02 var(--f);letter-spacing:-.045em;text-wrap:balance;max-width:100%;overflow-wrap:anywhere}
.cv-sl p{margin-top:10px;font:700 clamp(1rem,1.4vw,1.25rem)/1.4 var(--f);color:var(--mut)}
.cv-sr p.cr{font:600 clamp(.95rem,1.2vw,1.05rem)/1.45 var(--f);max-width:38ch}
.cv-sr h4{margin-top:14px;font:700 12px/1 var(--f);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
.cv-sr p.cr+h4{margin-top:16px}.cv-sr h4:first-child{margin-top:0}
.cv-sr ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
.cv-sr li{position:relative;padding-left:18px;font:500 clamp(.95rem,1.15vw,1.05rem)/1.35 var(--f)}
.cv-sr li::before{content:"";position:absolute;left:0;top:.5em;width:8px;height:8px;border-radius:50%;background:var(--green)}
.cv-sr p.nt{margin-top:16px;font:500 clamp(.92rem,1.1vw,1rem)/1.5 var(--f);color:var(--mut);max-width:38ch}
.cv-show-cov{grid-column:2;grid-row:1;position:relative;height:100%;aspect-ratio:690/972}
.cv-sc{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:10px;box-shadow:0 22px 50px -18px rgba(40,20,30,.45);will-change:transform,opacity,filter;visibility:hidden}
.cv-show-ct{font:700 14px/1 var(--f);color:var(--mut);letter-spacing:.08em;text-align:center}
@media(max-width:760px){
 .cv-show{margin-top:-30px}
 .cv-show-pin{padding-top:76px;gap:8px}
 .cv-show-h{font-size:1.5rem}
 .cv-show-stage{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) 200px;height:auto;row-gap:10px;padding-block:18px 16px;justify-items:center}
 .cv-show-l{grid-column:1;grid-row:1;height:58px;width:100%}.cv-show-cov{grid-column:1;grid-row:2;max-width:100%}.cv-show-r{grid-column:1;grid-row:3;height:200px;width:100%}
 .cv-sl{align-items:center;text-align:center;justify-content:flex-start}.cv-sl h3{max-width:none;font-size:1.25rem}.cv-sl p{margin-top:3px;font-size:.9rem}
 .cv-sr{justify-content:flex-start}.cv-sr p.cr{font-size:.88rem;line-height:1.35}.cv-sr h4{margin-top:8px}.cv-sr ul{gap:2px;margin-top:5px}.cv-sr li{font-size:.86rem;line-height:1.3}.cv-sr p.nt{margin-top:8px;font-size:.84rem;line-height:1.35}
}

/* страницi кейсiв (крiм Yakaboo Publishing): заголовок + опис по центру, iконки */
.cv-chap{text-align:center}
.cv-chap>p{margin-inline:auto;max-width:62ch}
.cv-chap h2{margin-inline:auto;max-width:20ch}
.cv-ico{display:flex;width:56px;height:56px;border-radius:28px;margin:0 auto 16px;cursor:default;color:var(--btn-fg)}
.cv-ico:hover{transform:translateY(-2px)}
.cv-steps div,.cv-figs{text-align:left}
.cv-chap.st{text-align:left}.cv-chap.st h2{margin-inline:0;max-width:none}
.cv-steps.ic div::before{display:none}
.cv-steps .cv-ico{width:48px;height:48px;border-radius:24px;margin:0 0 14px}

/* ширші описи у кейсах */
.cv-chap>p{max-width:min(100%,1080px);font-size:clamp(1.05rem,1.45vw,1.28rem);line-height:1.65}
.cv-chap h2{max-width:none}
/* картки Змінотворців: оверлей-пігулка + переворот */
.cv-flips{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(14px,2vw,26px);margin-top:clamp(22px,3vw,36px)}
.cv-flip{all:unset;box-sizing:border-box;position:relative;display:block;flex:0 0 calc((100% - 2 * clamp(14px,2vw,26px)) / 3);cursor:pointer;perspective:1400px;-webkit-tap-highlight-color:transparent;border-radius:var(--rad,26px);text-align:left}
.cv-flip:focus-visible{outline:2px solid var(--pink);outline-offset:4px}
.cv-flip .in{display:block;position:relative;aspect-ratio:var(--ar,815/1110);transform-style:preserve-3d;transition:transform .8s var(--ease)}
.cv-flip.on .in{transform:rotateY(180deg)}
.cv-flip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:var(--rad,26px);backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 16px 36px -20px rgba(40,20,30,.4)}
.cv-flip img.bk{transform:rotateY(180deg)}
.cv-pill{display:block;width:fit-content;max-width:100%;margin:14px auto 0;padding:9px 16px;border-radius:999px;background:var(--btn-bg);color:var(--btn-fg);font:700 clamp(12px,1vw,14px)/1.25 var(--f);text-align:center;box-shadow:0 0 0 1.5px rgba(240,153,185,.7),0 0 0 3px rgba(197,224,119,.35);transition:transform .35s var(--ease),box-shadow .4s}
.cv-flip:hover .cv-pill{transform:translateY(-2px);box-shadow:0 0 24px -6px rgba(240,153,185,.8),0 0 16px -8px rgba(197,224,119,.9)}
.cv-hint{display:block;margin-top:8px;text-align:center;font:500 13px/1.3 var(--f);color:var(--mut)}
@media(max-width:900px){.cv-flip{flex-basis:calc((100% - clamp(14px,2vw,26px)) / 2)}}
@media(max-width:560px){.cv-flip{flex-basis:min(100%,380px)}}
@media(prefers-reduced-motion:reduce){.cv-flip .in{transition:none}}

/* ============ МОБІЛЬНА ВЕРСІЯ (десктоп не змінюється) ============ */
.cv-top{display:contents}.hm{display:none}.cv-chap>p.mb{display:none}.cv-stk{display:contents}
@media (max-width:760px){
  /* hero: ангели поруч, спинами один до одного, над текстом */
  .hrow{display:grid!important;grid-template-columns:auto auto;grid-template-areas:"c2 c1" "hw hw";justify-content:center;justify-items:center;align-items:end;width:100%;gap:0 4px}
  .hrow .c2{grid-area:c2;scale:-1 1}.hrow .c1{grid-area:c1;scale:-1 1}.hrow .hw{grid-area:hw}
  .cat{width:min(34vw,170px);margin-top:0}
  .h1 .hw{font-size:min(17vw,96px);margin-top:.12em}
  .h1 .bd{font-size:min(19vw,106px);margin-top:-.4em}
  /* навички: текст по центру, анімація під ним, місце під кнопку */
  .sk{grid-template-rows:auto auto minmax(0,1fr);gap:10px}
  .sk-l{display:contents}
  .sk-h{grid-row:1;text-align:center;justify-self:center}
  .sk-cta{grid-row:2;justify-self:center}
  .drum{grid-row:3}
  /* контакти */
  .ct-lead{display:none}
  .ct-h{text-align:center;font-size:clamp(2rem,9.4vw,2.8rem)}
  .ct-list>div{grid-template-columns:auto minmax(0,1fr);gap:14px}
  .ct-list dd{font-size:clamp(13px,4.1vw,17px)}
  #ctMail{white-space:nowrap;overflow-wrap:normal}
  /* кейси: заголовок праворуч на рівні кнопки */
  .cv-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}
  .cv-back{margin-bottom:0;flex:none}
  .cv-h{font-size:clamp(1.45rem,7vw,1.9rem);line-height:1;letter-spacing:-.04em;text-align:right;min-width:0;margin:0;text-wrap:balance}
  /* компактніші відступи */
  .cv-lead{margin-top:8px;font-size:1rem;line-height:1.42;text-align:left}
  .cv-meta{margin-top:8px;gap:0}
  .cv-meta div{padding:8px 0 9px}.cv-meta dd{font-size:16px;line-height:1.3}
  .cv-note{margin-top:14px;padding:12px 16px}
  .cv-brief{gap:10px;margin-top:12px}.cv-brief>div{padding:14px 16px 16px;border-radius:22px}.cv-brief dt{margin-bottom:4px;font-size:1.2rem}.cv-brief dd{font-size:15px;line-height:1.42}
  .cv-chap{margin-top:30px}
  .cv-chap h2{font-size:clamp(1.5rem,7vw,1.8rem);line-height:1.02}
  .cv-chap>p{margin-top:8px;font-size:.98rem;line-height:1.42;max-width:none}
  .cv-chap>p.dk{display:none}.cv-chap>p.mb{display:block}
  .hd{display:none}.hm{display:inline}
  .cv-figs{margin-top:14px;gap:10px}.cv-fig img{border-radius:16px}.cv-fig figcaption{margin-top:5px;font-size:13px;line-height:1.35}
  .cv-fig.mh{display:none}
  .cv-figs:has(.mh){grid-template-columns:minmax(0,1fr)}
  .cv-ico{margin-bottom:10px}
  .cv-nav{margin-top:36px;padding-top:18px}
  /* приклади проєктів: без «Мій внесок», внесок — заливні капсули */
  .cv-sr{align-items:center;text-align:center;padding-inline:16px;box-sizing:border-box}
  .cv-sr h4{display:none}
  .cv-sr p.cr{max-width:none;font-size:.86rem;line-height:1.35;margin:0 0 8px}
  .cv-sr p.cr.one{white-space:nowrap;font-size:clamp(10.5px,3.1vw,12.5px);color:var(--mut);font-weight:500}
  .cv-sr ul{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:0}
  .cv-sr li{padding:6px 12px;border-radius:999px;background:var(--green);color:var(--ink);font:700 12.5px/1.2 var(--f)}
  .cv-sr li:nth-child(2n){background:var(--pink)}
  .cv-sr li::before{display:none}
  .cv-sr p.nt{margin-top:8px;max-width:none;text-align:center;font-size:.84rem;line-height:1.35;color:var(--fg)}
  .cv-show-r{height:215px}.cv-show-stage{grid-template-rows:auto minmax(0,1fr) 215px}
    /* Capulus: наїзд секцій */
  .cv-steps{display:block}
  .cv-steps>div{position:sticky;margin-bottom:12px;background:var(--card);box-shadow:0 -12px 26px -16px rgba(60,40,20,.4)}
  .cv-steps>div:nth-child(1){top:84px;z-index:1}.cv-steps>div:nth-child(2){top:96px;z-index:2}.cv-steps>div:nth-child(3){top:108px;z-index:3}.cv-steps>div:nth-child(4){top:120px;z-index:4}
  .cv-figs.eq{grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
  .cv-figs.eq .cv-fig{display:flex}.cv-figs.eq .cv-fig img{height:100%;aspect-ratio:4/5;object-fit:cover}
  .cv-steps::after{content:"";display:block;height:var(--stP,0px)}

  /* стікери: колаж із 4 кіл */
  .cv-stk{display:grid;grid-column:1/-1;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:min(100%,260px);margin:4px auto 0}
  .cv-stk .cv-fig{aspect-ratio:1;border-radius:50%;background:var(--card);display:grid;place-items:center;overflow:hidden;padding:15%}
  .cv-stk .cv-fig img{width:100%;height:100%;object-fit:contain;background:none;border-radius:0}
  /* Листівки: наїзд, переворот лише в останньої */
  .cv-flips.stk{display:block;margin-top:14px}
  .cv-flips.stk .cv-flip{position:sticky;width:min(74vw,300px);margin:0 auto 22px;flex:none}
  .cv-flips.stk .cv-flip:nth-child(1){top:84px}.cv-flips.stk .cv-flip:nth-child(2){top:94px}.cv-flips.stk .cv-flip:nth-child(3){top:104px}
  .cv-flips.stk .cv-flip:nth-child(4){top:114px}.cv-flips.stk .cv-flip:nth-child(5){top:124px}.cv-flips.stk .cv-flip:nth-child(6){top:134px}
  .cv-flips.stk .cv-flip:not(:last-child){pointer-events:none}
  .cv-flips.stk .cv-flip img{box-shadow:0 -10px 26px -12px rgba(40,20,30,.45)}
}

/* hero: насичено-рожеве прізвище з тисненням; фон тоновано рожевим і лаймом */
.h1 .bd.emb{color:#EE4A8C;text-shadow:0 -2px 1px rgba(120,18,62,.5),0 3px 2px rgba(255,255,255,.95),0 0 1px rgba(120,18,62,.35)}
:root[data-theme=dark] .h1 .bd.emb{color:var(--emb);text-shadow:var(--emb-sh)}
.photo::after{background:linear-gradient(155deg,rgba(240,153,185,.5) 0%,rgba(249,246,229,.28) 48%,rgba(197,224,119,.55) 100%),color-mix(in srgb,var(--bg) 30%,transparent)}
:root[data-theme=dark] .photo::after{background:color-mix(in srgb,var(--bg) 38%,transparent)}

/* десктоп: капсули у showcase + щільніші тексти */
@media (min-width:761px){
  .cv-sr{align-items:center;text-align:center}
  .cv-sr h4{display:none}
  .cv-sr p.cr{max-width:none;margin:0 0 12px}
  .cv-sr p.cr.one{white-space:nowrap;font-size:clamp(.78rem,.95vw,.9rem);color:var(--mut);font-weight:500}
  .cv-sr ul{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0}
  .cv-sr li{padding:7px 15px;border-radius:999px;background:var(--green);color:var(--ink);font:700 clamp(.82rem,.95vw,.92rem)/1.2 var(--f)}
  .cv-sr li:nth-child(2n){background:var(--pink)}
  .cv-sr li::before{display:none}
  .cv-sr p.nt{margin:12px auto 0;max-width:34ch;text-align:center;color:var(--fg);line-height:1.4}
  body{line-height:1.45}
  .cv-lead{margin-top:10px;line-height:1.38}
  .cv-meta{margin-top:12px}.cv-meta div{padding:9px 0 10px}
  .cv-meta dd{line-height:1.3}
  .cv-brief{gap:10px;margin-top:16px}.cv-brief>div{padding:18px 22px 20px}
  .cv-brief dt{margin-bottom:5px}.cv-brief dd{line-height:1.4}
  .cv-chap{margin-top:clamp(36px,5vw,68px)}
  .cv-chap>p{margin-top:10px;line-height:1.45}
  .cv-steps p,.cv-item>p{line-height:1.4}
  .cv-item>p{margin-top:4px}
  .pc p{line-height:1.38}
  .ct-lead{margin-top:16px;line-height:1.38}
  .ct-list dt{line-height:1.4}
}

/* Інше: Pet Care + відео */
a.oc{display:block;color:inherit;text-decoration:none}
.oc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.oc b{text-shadow:0 1px 10px rgba(255,255,255,.55)}
.cv-vids{display:grid;gap:clamp(14px,2vw,24px);margin-top:clamp(22px,3vw,36px)}
.cv-vid{display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:clamp(16px,2vw,28px);background:#e9ecef;object-fit:cover}
.cv-linkrow{margin-top:clamp(22px,3vw,34px);text-align:center}
a.oc b{right:auto;padding:6px 14px;border-radius:999px;background:var(--green);text-shadow:none;font-size:15px}

/* hero: прізвище — зображення */
.h1 .bd{line-height:0;margin-top:clamp(-70px,-3.6vw,-18px)}
.h1 .islam{display:block;width:min(66vw,1180px);height:auto;filter:drop-shadow(0 10px 14px rgba(60,40,20,.3));pointer-events:none}
@media (max-width:760px){
  .h1 .bd{margin-top:2px}
  .h1 .islam{width:min(88vw,430px)}
}

/* hero (десктоп): композиція як на першому макеті: ангели ближче до країв, «Designer» крупніший, зображення накладається */
@media (min-width:761px){
  .hrow{width:92vw;margin-top:clamp(0px,4.5svh,48px)}
  .cat{width:clamp(52px,14.5vw,340px);margin-top:clamp(24px,5vw,100px)}
  .h1 .hw{font-size:clamp(2.6rem,15vw,18rem)}
  .h1 .bd{margin-top:clamp(-90px,-4.6vw,-20px)}
  .h1 .islam{width:min(67vw,1500px)}
}
a.oc.ext b::after{content:" ↗"}
a.oc.ext{background:color-mix(in srgb,var(--pink) 38%,var(--card))}
a.oc.ext img{object-position:50% 0}

/* ============================================================
   Технічні доповнення (аудит): honeypot, згода біля форми, зона натискання ≥ 44 px, сторінки документів
   ============================================================ */
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.form .consent{margin-top:-4px}
.consent a,.foot a{color:inherit;text-underline-offset:3px}
/* невидима зона натискання 44 px для маленьких посилань і кнопок (вигляд не змінюється) */
.logo,.seg button,.ct-list a,.foot a,.consent a{position:relative}
.logo::after{content:"";position:absolute;inset:-12px -6px}
.seg button::after{content:"";position:absolute;inset:-8px 0}
.seg button:first-child::after{left:-6px}.seg button:last-child::after{right:-6px}
.ct-list a::after{content:"";position:absolute;inset:-14px 0}
.foot a::after,.consent a::after{content:"";position:absolute;inset:-14px -4px}
@media (max-width:760px){
  .ico{width:44px;height:44px;border-radius:22px}
  .tools{gap:4px}
  .seg button{padding:9px 11px}
  .burger i{left:14px;right:14px}.burger i:first-child{top:17px}.burger i:last-child{top:25px}
}

/* ---------- сторінки документів і 404 ---------- */
.doc-top{display:flex;align-items:center;justify-content:space-between;gap:12px;width:min(860px,100%);margin:0 auto;padding:max(18px,env(safe-area-inset-top,0px)) var(--gutr) 0 var(--gut)}
.doc{width:min(860px,100%);margin:0 auto;padding:clamp(28px,5vw,56px) var(--gutr) clamp(48px,8vw,96px) var(--gut)}
.doc h1{font:800 clamp(2.2rem,6vw,4rem)/.98 var(--f);letter-spacing:-.045em;margin-bottom:12px;text-wrap:balance}
.doc h2{font:800 clamp(1.25rem,2.4vw,1.65rem)/1.15 var(--f);letter-spacing:-.03em;margin:34px 0 10px}
.doc p,.doc li{max-width:70ch}
.doc p+p{margin-top:12px}
.doc ul{list-style:disc;padding-left:1.3em;margin-top:8px}
.doc li{margin-top:6px}
.doc .upd{color:var(--mut);font:500 14px/1.4 var(--f)}
.doc .todo{background:var(--pink);color:var(--ink);padding:1px 7px;border-radius:8px;font-weight:700}
.doc a{text-underline-offset:3px}
.nf{min-height:100vh;min-height:100svh;display:grid;place-items:center;text-align:center;padding:24px var(--gutr) 24px var(--gut)}
.nf .nf-n{font:800 clamp(6rem,26vw,16rem)/.85 var(--f);letter-spacing:-.06em}
.nf p{margin:18px auto 28px;font:600 clamp(1.05rem,2vw,1.3rem)/1.4 var(--f);max-width:34ch}

/* слово research + мем */
.research{position:relative;display:inline-block;cursor:pointer;border-bottom:2px dotted currentColor;-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none}
.research::after{
  content:"";position:absolute;left:50%;bottom:calc(100% + 10px);
  width:clamp(120px,14vw,200px);aspect-ratio:1;
  background:url("../img/meme-research.png") center/contain no-repeat;
  opacity:0;pointer-events:none;z-index:60;
  transform:translateX(calc(-50% + var(--dx,0px))) translateY(14px) scale(.4) rotate(-12deg);
  transform-origin:50% 100%;
  transition:opacity .25s ease,transform .45s cubic-bezier(.34,1.56,.64,1);
}
.research.dn::after{bottom:auto;top:calc(100% + 10px);transform-origin:50% 0;transform:translateX(calc(-50% + var(--dx,0px))) translateY(-14px) scale(.4) rotate(12deg)}
.research.on::after{opacity:1;transform:translateX(calc(-50% + var(--dx,0px))) translateY(0) scale(1) rotate(0deg)}
/* hover — тільки там, де є справжня миша: на телефоні він «залипає» після тапу */
@media (hover:hover) and (pointer:fine){
  .research:hover::after,.research:focus-visible::after{opacity:1;transform:translateX(calc(-50% + var(--dx,0px))) translateY(0) scale(1) rotate(0deg)}
}
@media (max-width:760px){.research::after{width:clamp(110px,38vw,170px)}}
@media (max-width:760px){
  .cv-steps::after{content:"";display:block;height:var(--stP,0px)}
}
