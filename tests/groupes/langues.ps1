Js "localStorage.clear();(lang==='fr'?'OK   ':'ECHEC ')+'première ouverture en français'"
Shot 'langue-accueil-fr.png'
Js ([IO.File]::ReadAllText("$Src\langues.js"))
Js "setTool('gcp');'capture'"; Shot 'langue-en.png'
Key ([string][char]0xE031); Js "(document.getElementById('dHelp').open?'OK   ':'ECHEC ')+'F1 ouvre l aide, '+document.querySelectorAll('#helpNav button').length+' sections'"
Shot 'langue-aide-en.png'
Key ([string][char]0xE00C); Js "(!document.getElementById('dHelp').open?'OK   ':'ECHEC ')+'Échap ferme l aide'"
Key '?'; Js "(document.getElementById('dHelp').open?'OK   ':'ECHEC ')+'? ouvre l aide'"; [void](Js "document.getElementById('dHelp').close();1")
[void](Call 'browsingContext.setViewport' @{context=$ctx;viewport=@{width=700;height=860}}); Js "setLang('fr');refresh();openHelp();document.querySelectorAll('#helpNav button')[2].click();'etroit'"; Start-Sleep -Milliseconds 300; Shot 'langue-aide-etroit.png'
Js "document.getElementById('dHelp').close();(document.documentElement.scrollWidth<=innerWidth?'OK   ':'ECHEC ')+'pas de débordement en largeur étroite'"; Shot 'langue-etroit.png'
[void](Call 'browsingContext.setViewport' @{context=$ctx;viewport=@{width=1440;height=860}})
# choix retenu, puis lien direct
function Ouvrir($q){[void](Js "dirty=false;state.layers=[];autosave().then(()=>1)");[void](Call 'browsingContext.navigate' @{context=$ctx;url=([Uri]$Page).AbsoluteUri+$q;wait='complete'});[void](Js 'ready.then(()=>1)')}
Ouvrir ''; Js "(lang==='en'?'OK   ':'ECHEC ')+'choix retenu après rechargement'"
Ouvrir '?lang=fr'; Js "(lang==='fr'?'OK   ':'ECHEC ')+'?lang=fr prioritaire'"
Ouvrir '?lang=en'; Js "(lang==='en'&&document.title==='Map layers'?'OK   ':'ECHEC ')+'?lang=en prioritaire'"
Js "document.getElementById('bLang').click();(lang==='fr'?'OK   ':'ECHEC ')+'retour au français, adresse '+(location.search||'sans paramètre')"
