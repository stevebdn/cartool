Shot '0-accueil.png'
Js ([IO.File]::ReadAllText("$Src\deux-plans.js"))
Start-Sleep -Milliseconds 400
function P($expr){ $v=(Js "(()=>{const r=ov.getBoundingClientRect(),p=$expr;return Math.round(p[0]+r.left)+','+Math.round(p[1]+r.top)})()").Split(',');,@([int]$v[0],[int]$v[1]) }
$h0=Js "cur().H.join()"
# déplacement
$a=P "toS(app(cur().H,cur().w/2,cur().h/2))"; Mouse @($a,@(($a[0]+60),($a[1]+40)))
Js "(()=>{const q=toS(app(cur().H,cur().w/2,cur().h/2)),r=ov.getBoundingClientRect();return (Math.hypot(q[0]+r.left-$($a[0]+60),q[1]+r.top-$($a[1]+40))<2?'OK   ':'ECHEC ')+'glisser'})()"
# rotation, échelle, coin
$b=P "rotHandle(cur())[1]"; Mouse @($b,@(($b[0]+80),($b[1]+30))); Js "'rotation '+(Math.atan2(cur().H[3],cur().H[0])*180/Math.PI).toFixed(1)+' deg'"
$s0=Js "Math.sqrt(turn(corners(cur())))"; $b=P "toS(corners(cur())[2])"; Mouse @($b,@(($b[0]-80),($b[1]-50))); Js "(Math.sqrt(turn(corners(cur())))<${s0}?'OK   ':'ECHEC ')+'echelle'"
Shot '1-caler.png'
Key 'c'; $b=P "toS(corners(cur())[1])"; Mouse @($b,@(($b[0]-30),($b[1]+40))); Js "(Math.abs(cur().H[6])+Math.abs(cur().H[7])>1e-7?'OK   ':'ECHEC ')+'coin (perspective), outil '+tool"
[void](Js "flushNudge();while(hist.i>3)step(-1);1"); Js "(state.layers.length===2?'OK   ':'ECHEC ')+'annulations en serie'"
# repères à la souris : 5 lieux
[void](Js "sel=state.layers[1].id;setTool('gcp');window.__Q=quadH(1200,800,[[150,90],[1040,30],[1180,770],[40,700]]);1")
foreach($g in '225,186','886,205','877,640','250,650','595,322'){
 $p=P "(()=>{const l=cur(),b=__b,w=(b[2]-b[0])*1.04,h=(b[3]-b[1])*1.04,q=app(__Q,$g),k=l.w/w;return toS(app(l.H,(q[0]-(b[0]+b[2])/2+w/2)*k,(q[1]-(b[1]+b[3])/2+h/2)*k))})()"; Mouse @(,$p)
 if($g -eq '886,205'){Shot '2-reperes.png'}
 $p=P "toS(app(state.layers[0].H,$g))"; Mouse @(,$p) }
Js "'reperes '+cur().gcps.length+' ecarts '+JSON.stringify(gcpResiduals(cur()).r||gcpResiduals(cur()).err)"
Shot '3-reperes.png'
[void](Js "[...document.querySelectorAll('#props button')].find(b=>b.textContent.startsWith('Appliquer')).click();1"); Start-Sleep -Milliseconds 300
Js "(()=>{const l=cur(),b=__b,w=(b[2]-b[0])*1.04,h=(b[3]-b[1])*1.04,k=l.w/w;let m=0;for(const g of [[100,100],[1100,100],[1100,700],[100,700],[600,400]]){const q=app(__Q,...g),r=app(l.H,(q[0]-(b[0]+b[2])/2+w/2)*k,(q[1]-(b[1]+b[3])/2+h/2)*k),t=app(state.layers[0].H,...g);m=Math.max(m,Math.hypot(r[0]-t[0],r[1]-t[1]));}return (m<6?'OK   ':'ECHEC ')+'calage final, ecart max '+m.toFixed(2)+' px'})()"
# pipette + teinte
[void](Js "setTool('pick');1"); $p=P "toS(app(cur().H,cur().w*.3,cur().h*.3))"; Mouse @(,$p); Js "(cur().paper.on&&cur().paper.color==='#e8d9b5'?'OK   ':'ECHEC ')+'pipette '+cur().paper.color"
[void](Js "cur().tint.on=true;cur().opacity=.9;commit();refresh();1"); Shot '4-papier.png'
# dessin
Key 's'; $st=Js "(()=>{const r=ov.getBoundingClientRect();return r.left+','+r.top})()"
Mouse @(,@(500,300)); Mouse @(,@(700,280)); Mouse @(,@(690,420)); Key ([string][char]0xE007)
Js "(cur().type==='draw'&&cur().items[0].pts.length===3?'OK   ':'ECHEC ')+'surface'"
Key 'e'; Mouse @(@(620,330),@(660,360)); Js "(selItem===0?'OK   ':'ECHEC ')+'retouche'"
[void](Js "document.getElementById('bCurtain').click();1"); Mouse @(@(875,470),@(960,470)); Start-Sleep -Milliseconds 200; Js "(curtain.x>.55?'OK   ':'ECHEC ')+'rideau '+curtain.x.toFixed(3)"
Shot '5-rideau.png'
