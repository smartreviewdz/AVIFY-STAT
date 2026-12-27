/* Avify · options de carte (utilisé par index.html et le Studio) */
(function(){
const ic=p=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='${p}'/></svg>`)}")`;
const I=window.avifyIcons={check:'M9 17.5 3.5 12 6 9.5l3 3 9-9L20.5 6z',star:'M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.5 5.8 21l1.4-7L2 9.3l7-.8z',heart:'M12 21S3 15 3 8.8C3 3 10 2.5 12 7c2-4.500 9-4 9 1.800C21 15 12 21 12 21z',cup:'M4 6h13v2h1a4 4 0 010 8h-1.500c-1 2-3 3-6 3C6 19 4 16 4 12zm13 4v4h1a2 2 0 000-4zM3 20h16v2H3z',crown:'M3 6l5 5 4-7 4 7 5-5-2 11H5zm2 13h14v2H5z',leaf:'M20 3C9 3 3 9 5 17l-2 3 2 1 2-3c8 3 14-4 13-15z',gift:'M3 8h4C4 4 9 1 12 6c3-5 8-2 5 2h4v4H3zm1 6h7v8H4zm9 0h7v8h-7z'};
const F={playfair:"'Playfair Display',serif",jost:'Jost,sans-serif',grotesk:"'Space Grotesk',sans-serif",inter:'Inter,sans-serif'};
const c=document.createElement('style');c.textContent=`
.ax.ax .loy-chip{padding:0!important;background:transparent!important;border-radius:var(--lr)!important;box-shadow:0 0 0 var(--ring) var(--card-a)!important}
.ax.ax .loy-chip.is-mono{background:var(--card-p)!important;color:#fff!important}
.ax .loy-chip img,.ax .loy-aw-logo img{object-fit:cover!important}
#loy-app .ax .loy-aw-logo{border-radius:var(--lr)!important}
.ax[data-font] :is(.loy-face-name,.loy-app-name,.loy-tile-reward,.loy-aw-name,.loy-prize,.loy-tally,.loy-wm){font-family:var(--font)!important}
.ax[data-panel] .loy-card-content.loy-card-content{background:var(--pbg)!important;backdrop-filter:blur(var(--pb))!important;-webkit-backdrop-filter:blur(var(--pb))!important;border-radius:var(--pr)!important}
.ax[data-dark] .loy-card-content :is(.loy-face-name,.loy-app-name,.loy-tile-reward,.loy-tagline,.loy-tile-count,.loy-prize,.loy-tally,.loy-left:not(.is-ready),.loy-stamps-title,.loy-stamps-count,.loy-stamps-hint,.loy-qr-caption,.loy-face-eyebrow){color:#fff!important}
.ax[data-dark] .loy-card-content{--on:#fff}
.ax[data-dark] .loy-stamps-grid{background:rgba(255,255,255,.08)!important}
.ax .loy-stamp,.ax .loy-aw-dot{border-radius:var(--sr)!important}
.ax .loy-stamp svg{display:none!important}
.ax .loy-stamp::before{content:'';position:absolute;inset:0;border-radius:inherit;background:#fff;-webkit-mask:var(--ic) center/58% no-repeat;mask:var(--ic) center/58% no-repeat;opacity:0}
.ax .loy-stamp[data-filled="1"]::before{opacity:1}
.ax[data-logo] .loy-stamp[data-filled="1"]::before{-webkit-mask:none;mask:none;background:var(--logo-u) center/cover}
.ax[data-gift] .loy-stamp:last-child::before{-webkit-mask:var(--gift) center/58% no-repeat;mask:var(--gift) center/58% no-repeat;background:var(--card-a);opacity:1}
.ax[data-gift] .loy-stamp[data-filled="1"]:last-child::before{background:#fff}
.ax[data-btn] :is(#loy-open-btn,.loy-cta){border-radius:var(--br)!important}
.ax[data-noline] .loy-face-hairline,.ax[data-noreward] :is(.loy-tile-reward,.loy-prize){display:none!important}`;
document.head.appendChild(c);
window.avifyCardX=function(root,s){
  const x=s.raw&&s.raw.x;if(!x)return;
  const view=root.id==='loy-card-block'?'sheet':root.id==='loy-card-view-inner'?'app':root.classList.contains('loy-aw-card')?'wallet':'tile';
  const bg=root.querySelector(':scope>.loy-bg'),own=x.bg&&x.bg[view];
  if(bg&&own){s.bg.url=own;Object.assign(bg.style,{backgroundImage:'url("'+own.replace(/["\\\n\r]/g,encodeURIComponent)+'")',backgroundPosition:'center',transform:'none',opacity:1})}
  if(bg&&x.blur){bg.style.filter=`blur(${x.blur}px)`;bg.style.transform+=' scale(1.12)'}
  root.classList.add('ax');
  const v=(k,a)=>root.style.setProperty(k,a),on=(k,a)=>root.toggleAttribute(k,!!a);
  v('--lr',s.logo.circle?'50%':(x.logoR??22)+'%');v('--ring',(x.ring??1)+'px');
  v('--font',F[x.font]||'');on('data-font',F[x.font]);
  const col=/^#[0-9a-f]{6}$/i.test(x.panel)?x.panel:'#fdf9f1',op=x.panelOp??.72,pb=x.panelBlur??24,pr=x.panelR??22;
  on('data-panel',col!=='#fdf9f1'||op!=.72||pb!=24||pr!=22);
  v('--pbg',`color-mix(in srgb,${col} ${op*100}%,transparent)`);v('--pb',pb+'px');v('--pr',pr+'px');
  const n=parseInt(col.slice(1),16);on('data-dark',(n>>16)*.3+(n>>8&255)*.6+(n&255)*.1<120&&op>.35);
  v('--sr',x.shape||'50%');v('--ic',ic(I[x.icon]||I.check));v('--gift',ic(I.gift));on('data-gift',x.gift);
  on('data-logo',x.icon==='logo'&&s.logo.url);if(s.logo.url)v('--logo-u',`url(${JSON.stringify(s.logo.url)})`);
  v('--br',x.btn||'');on('data-btn',x.btn);on('data-noline',x.hideLine);on('data-noreward',x.hideReward);
  const t=(q,a)=>{const e=a&&root.querySelector(q);if(e)e.textContent=a};
  t('.loy-face-eyebrow',x.eyebrow);t('.loy-tile-cta-text',x.cta);
};
})();
