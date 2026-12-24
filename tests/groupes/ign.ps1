# IGN réel
[void](Js "loadProject({state:{layers:[],origin:null},ims:[]});ignDialog();city.value='Chartres';cityForm.requestSubmit();1"); [void](Js "(async()=>{for(let i=0;i<200&&!place;i++)await new Promise(r=>setTimeout(r,100));return 1})()"); Shot '6-ign-dialogue.png'
[void](Js "document.getElementById('ignAdd').click();1"); Js "(async()=>{for(let i=0;i<300&&(raf||active||!wanted.length||wanted.some(t=>!tiles.get(t.key)));i++)await new Promise(r=>setTimeout(r,120));const t=[...tiles.values()];return (t.length>5&&t.every(e=>e.st==='ok')?'OK   ':'ECHEC ')+'tuiles IGN '+t.length+' '+[...new Set(t.map(e=>e.st))].join(', ')})()"
Shot '7-ign.png'
[void](Js "ignSrc.value='cassini';document.getElementById('ignAdd').click();cur().opacity=.6;view.s=.05;refresh();1");Js "(async()=>{await new Promise(r=>setTimeout(r,120));for(let i=0;i<300&&(raf||active||!wanted.length||wanted.some(t=>!tiles.get(t.key)));i++)await new Promise(r=>setTimeout(r,120));const r=await renderImage('view',2000);return (r.missing===0&&gl.getError()===0?'OK   ':'ECHEC ')+'export IGN '+r.canvas.width+'x'+r.canvas.height+' manquantes='+r.missing})()"
Shot '8-cassini.png'
