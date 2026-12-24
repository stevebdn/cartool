[void](Js ([IO.File]::ReadAllText("$Src\deux-plans.js")))
[void](Js "saveProject().then(()=>1)")
[void](Js "document.getElementById('bExport').click();document.getElementById('exWhat').value='all';document.getElementById('exGo').click();1")
$dl="$Dir\dl"; for($i=0;$i -lt 100 -and (@(Get-ChildItem $dl|?{$_.Length -gt 0 -and $_.Extension -ne '.part'}).Count -lt 2);$i++){Start-Sleep -Milliseconds 200}
Get-ChildItem $dl|%{"fichier $($_.Name) $($_.Length) octets"}
Js "document.getElementById('toast').textContent"
$f=(Get-ChildItem "$dl\*.calques"|select -First 1);if(-not $f){throw "aucun fichier .calques enregistré"}; $b64=[Convert]::ToBase64String([IO.File]::ReadAllBytes($f.FullName))
Js "(async()=>{dirty=false;loadProject({state:{layers:[],origin:null},ims:[]});const b=Uint8Array.from(atob('$b64'),c=>c.charCodeAt(0));await openProject(new File([b],'$($f.Name)'));return (state.layers.length===2&&state.layers[1].era==='1750'?'OK   ':'ECHEC ')+'relu depuis le disque : '+document.getElementById('toast').textContent})()"
Js "(getComputedStyle(document.querySelector('.pct')).whiteSpace==='nowrap'?'OK   ':'ECHEC ')+'pourcentage'"
