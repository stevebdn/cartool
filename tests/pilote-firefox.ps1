<# Ouvre un seul Firefox sans fenêtre et y enchaîne des groupes de tests, chacun dans un onglet au stockage isolé.
   Fournit aux groupes : Js, Shot, Mouse, Key, Call, $ctx, $Dir (travail), $Src (dossier des groupes). #>
param([int]$Port,[string]$Groupes,[string]$Dir,[string]$Page,[string]$Firefox)
$ErrorActionPreference='Stop';$Src=Join-Path $PSScriptRoot 'groupes';$enc=New-Object Text.UTF8Encoding $false
$prof=Join-Path $Dir "profil-$Port";New-Item -ItemType Directory -Force $prof|Out-Null
$dlj=(Join-Path $Dir 'dl').Replace('\','\\')
[IO.File]::WriteAllText("$prof\user.js","user_pref(`"browser.download.folderList`",2);user_pref(`"browser.download.dir`",`"$dlj`");user_pref(`"browser.download.useDownloadDir`",true);user_pref(`"browser.shell.checkDefaultBrowser`",false);`n",$enc)
$ff=Start-Process $Firefox -PassThru -ArgumentList "--headless --no-remote --width 1440 --height 900 --remote-debugging-port $Port --profile `"$prof`" about:blank"
$script:n=0;$ws=$null
function Recv{ $ms=New-Object IO.MemoryStream;$b=New-Object byte[] 1048576
 do{$c=New-Object Threading.CancellationTokenSource 120000;$r=$ws.ReceiveAsync([ArraySegment[byte]]::new($b),$c.Token).GetAwaiter().GetResult();$ms.Write($b,0,$r.Count)}until($r.EndOfMessage)
 $enc.GetString($ms.ToArray())}
function Call($m,$p){ $script:n++;$j=@{id=$script:n;method=$m;params=$p}|ConvertTo-Json -Depth 20 -Compress;$d=$enc.GetBytes($j)
 [void]$ws.SendAsync([ArraySegment[byte]]::new($d),'Text',$true,[Threading.CancellationToken]::None).GetAwaiter().GetResult()
 while($true){$x=Recv; if($x -match "`"id`":$($script:n)[,}]"){ $o=$x|ConvertFrom-Json; if($o.type -eq 'error'){throw "$m : $($o.error) $($o.message)"}; return $o.result }}}
function Js($code){ $r=Call 'script.evaluate' @{expression=$code;target=@{context=$ctx};awaitPromise=$true}; if($r.type -eq 'exception'){"JS EXCEPTION: $($r.exceptionDetails.text) l.$($r.exceptionDetails.lineNumber)"}else{$r.result.value} }
function Shot($f){ $r=Call 'browsingContext.captureScreenshot' @{context=$ctx};[IO.File]::WriteAllBytes((Join-Path $Dir $f),[Convert]::FromBase64String($r.data)) }
function Mouse($pts,[int]$btn=0){ $a=@(@{type='pointerMove';x=[int]$pts[0][0];y=[int]$pts[0][1]},@{type='pointerDown';button=$btn}); for($i=1;$i -lt $pts.Count;$i++){$a+=@{type='pointerMove';x=[int]$pts[$i][0];y=[int]$pts[$i][1];duration=40}};$a+=@{type='pointerUp';button=$btn}
 [void](Call 'input.performActions' @{context=$ctx;actions=@(@{type='pointer';id='m';parameters=@{pointerType='mouse'};actions=$a})}) }
function Key($k){ [void](Call 'input.performActions' @{context=$ctx;actions=@(@{type='key';id='k';actions=@(@{type='keyDown';value=$k},@{type='keyUp';value=$k})})}) }
try{
 $ok=$false;$fin=(Get-Date).AddSeconds(90)
 while(-not $ok -and (Get-Date) -lt $fin){try{$ws=New-Object Net.WebSockets.ClientWebSocket;[void]$ws.ConnectAsync([Uri]"ws://127.0.0.1:$Port/session",[Threading.CancellationToken]::None).GetAwaiter().GetResult();$ok=$true}catch{Start-Sleep -Milliseconds 300}}
 if(-not $ok){throw 'Firefox ne répond pas.'}
 [void](Call 'session.new' @{capabilities=@{}})
 foreach($groupe in $Groupes.Split(',')){ $t0=Get-Date
  $txt=try{
   $uc=(Call 'browser.createUserContext' @{}).userContext;$ctx=(Call 'browsingContext.create' @{type='tab';userContext=$uc}).context
   [void](Call 'browsingContext.setViewport' @{context=$ctx;viewport=@{width=1440;height=860}})
   [void](Call 'browsingContext.navigate' @{context=$ctx;url=([Uri]$Page).AbsoluteUri;wait='complete'})
   [void](Js 'ready.then(()=>1)')
   & "$Src\$groupe.ps1"
   [void](Js 'dirty=false;1');[void](Call 'browsingContext.close' @{context=$ctx});"fini en $([int]((Get-Date)-$t0).TotalSeconds) s"
  }catch{"ECHEC : $_"}
  [IO.File]::WriteAllText("$Dir\$groupe.log",($txt -join "`n"),$enc)
 }
}catch{[IO.File]::WriteAllText("$Dir\pilote-$Port.err","$_",$enc)}finally{ try{[void](Call 'browser.close' @{})}catch{}; if(-not $ff.WaitForExit(15000)){Stop-Process -Id $ff.Id -Force -EA SilentlyContinue} }
