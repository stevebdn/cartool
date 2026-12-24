[void](Js "window.F_=document.createElement('input');F_.type='file';F_.multiple=true;F_.id='F_';document.body.append(F_);1")
$nd=(Call 'browsingContext.locateNodes' @{context=$ctx;locator=@{type='css';value='#F_'}}).nodes[0].sharedId
$fl=@(Get-ChildItem "$Dir\tif" | ?{$_.Name -notmatch '^grand'}|%{$_.FullName})
[void](Call 'input.setFiles' @{context=$ctx;element=@{sharedId=$nd};files=$fl})
Js ([IO.File]::ReadAllText("$Src\tiff.js"))
