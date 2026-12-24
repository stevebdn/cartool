Add-Type -AssemblyName PresentationCore,WindowsBase
$e=New-Object Windows.Media.Imaging.TiffBitmapEncoder
foreach($f in 'gris8-Zip','nb-Lzw','rvb-None'){$s=[IO.File]::OpenRead("$Dir\tif\$f.png");$e.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($s,'None','OnLoad'));$s.Close()}
$o=[IO.File]::Create("$Dir\pages.tif");$e.Save($o);$o.Close()
[void](Js "ready.then(()=>1)")
$nd=(Call 'browsingContext.locateNodes' @{context=$ctx;locator=@{type='css';value='#fImg'}}).nodes[0].sharedId
[void](Call 'input.setFiles' @{context=$ctx;element=@{sharedId=$nd};files=@("$Dir\pages.tif")})
Js "(async()=>{for(let i=0;i<1000&&!state.layers.length;i++)await new Promise(r=>setTimeout(r,50));const l=cur();return (l&&l.w===6003&&l.h===1200?'OK   ':'ECHEC ')+(l&&l.w)+' '+document.getElementById('toast').textContent})()"
