[void](Js "ready.then(()=>1)")
$nd=(Call 'browsingContext.locateNodes' @{context=$ctx;locator=@{type='css';value='#fImg'}}).nodes[0].sharedId
foreach($nf in 'grand-Lzw.tif','grand-Ccitt4.tif'){
[void](Js "window.gap=0;window.lt=performance.now();window.t0=lt;clearInterval(window.iv);window.iv=setInterval(()=>{const n=performance.now();gap=Math.max(gap,n-lt);lt=n;},20);window.n0=state.layers.length;1")
[void](Call 'input.setFiles' @{context=$ctx;element=@{sharedId=$nd};files=@("$Dir\tif\$nf")})
Js "(async()=>{while(state.layers.length===n0&&performance.now()-t0<40000)await new Promise(r=>setTimeout(r,50));const l=cur();return l?(l.w===11800&&images.get(l.img).reduced?'OK   ':'ECHEC ')+'$nf '+l.w+'x'+l.h+' en '+((performance.now()-t0)/1000).toFixed(1)+' s, plus long blocage '+(gap/1000).toFixed(1)+' s ; '+toast_():'ECHEC '+toast_();function toast_(){return document.getElementById('toast').textContent}})()"
}
Shot 'tiff-grand.png'
