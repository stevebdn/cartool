<# Lance les tests de calques-plans.html dans Firefox sans fenêtre, avec des profils temporaires.
   Tout :             powershell -ExecutionPolicy Bypass -File lancer.ps1
   Certains groupes : powershell -ExecutionPolicy Bypass -File lancer.ps1 calculs,souris
   -Garder conserve le dossier de travail (captures d'écran, journaux). #>
param([string]$Groupes='calculs,souris,fichiers,langues,ign,tiff,tiff-pages,tiff-grands',[switch]$Garder)
$ErrorActionPreference='Stop';[Console]::OutputEncoding=[Text.Encoding]::UTF8
$page=Join-Path (Split-Path $PSScriptRoot) 'calques-plans.html'
$ff=@("$env:ProgramFiles\Mozilla Firefox\firefox.exe","${env:ProgramFiles(x86)}\Mozilla Firefox\firefox.exe")|?{Test-Path $_}|select -First 1
if(-not $ff){'Firefox est introuvable.';exit 2}
$noms=@($Groupes.Split(',')|%{$_.Trim()}|?{$_});foreach($g in $noms){if(-not(Test-Path "$PSScriptRoot\groupes\$g.ps1")){"Groupe inconnu : $g";exit 2}}
$dir=Join-Path ([IO.Path]::GetTempPath()) ("calques-tests-"+[Guid]::NewGuid().ToString('N'));New-Item -ItemType Directory "$dir\dl"|Out-Null
$t0=Get-Date
# Deux Firefox au plus : les TIFF, gourmands en mémoire, d'un côté ; le reste de l'autre.
function Demarrer($lot){ $l=New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback,0);$l.Start();$port=$l.LocalEndpoint.Port;$l.Stop()
  Start-Process powershell -PassThru -WindowStyle Hidden -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSScriptRoot\pilote-firefox.ps1`" -Port $port -Groupes $($lot -join ',') -Dir `"$dir`" -Page `"$page`" -Firefox `"$ff`"" }
$tiff=@($noms|?{$_ -match '^tiff'});$reste=@($noms|?{$_ -notmatch '^tiff'});$p=@()
if($reste){$p+=Demarrer $reste}
if($tiff){& "$PSScriptRoot\fabriquer-tiff.ps1" -Dir $dir;$p+=Demarrer $tiff}
foreach($x in $p){$x.WaitForExit()}
$rates=@()
foreach($g in $noms){$t=if(Test-Path "$dir\$g.log"){[IO.File]::ReadAllText("$dir\$g.log")}else{'ECHEC : groupe non exécuté'}
  $bon=$t -match '(?m)^fini' -and $t -match '(?m)^OK' -and $t -cnotmatch 'ECHEC|EXCEPTION'
  "$(if($bon){'réussi'}else{'ÉCHEC '})  $g : $([regex]::Matches($t,'(?m)^OK').Count) vérifications, $([regex]::Match($t,'fini en \d+ s').Value)";if(-not $bon){$rates+=$g;$t}}
Get-ChildItem $dir -Filter *.err|%{[IO.File]::ReadAllText($_.FullName)}
"Durée : $([int]((Get-Date)-$t0).TotalSeconds) s"
if($Garder -or $rates){"Dossier de travail conservé : $dir"}else{Start-Sleep 1;try{Remove-Item -LiteralPath $dir -Recurse -Force}catch{"Dossier temporaire à effacer : $dir"}}
if($rates){"ÉCHEC : $($rates -join ', ')";exit 1}
'Tous les tests ont réussi.'
