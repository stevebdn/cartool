(async()=>{await ready;const town=(x,old)=>{const L=(...p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();};x.lineWidth=14;L([0,420],[1200,380]);L([520,0],[620,800]);x.lineWidth=6;L([200,0],[260,800]);L([0,180],[1200,220]);L([900,0],[860,800]);if(old){x.lineWidth=12;x.beginPath();x.ellipse(580,400,330,250,0,0,7);x.stroke();}x.fillRect(560,300,70,45);x.font="600 26px sans-serif";x.fillText(old?"Eglise (1750)":"Eglise",640,330);};
const c1=document.createElement("canvas");c1.width=1200;c1.height=800;let x=c1.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,1200,800);x.strokeStyle=x.fillStyle="#35556b";town(x);
const c2=document.createElement("canvas");c2.width=1200;c2.height=800;x=c2.getContext("2d");x.fillStyle="#e8d9b5";x.fillRect(0,0,1200,800);x.strokeStyle=x.fillStyle="#3a2a18";town(x,true);
/* photo de biais : on redessine le plan ancien à travers une homographie avec le moteur lui-même */
const f=(c,n)=>new Promise(r=>c.toBlob(b=>r(new File([b],n,{type:"image/png"}))));
await addFiles([await f(c2,"tmp.png")]);state.layers[0].H=quadH(1200,800,[[150,90],[1040,30],[1180,770],[40,700]]);const r=await renderImage("all",1400);
window.__b=boundsOf(state.layers);state.layers=[];sel=null;resetHist();tool="nav";
await addFiles([await f(c1,"Plan actuel.png"),await f(r.canvas,"Plan 1750.png")]);cur().era="1750";commit();refresh();return state.layers.length+" calques, outil "+tool;})()
