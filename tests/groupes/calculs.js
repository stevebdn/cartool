(async()=>{const out=[];const ok=(n,c,x="")=>out.push((c?"OK   ":"ECHEC ")+n+" "+x);
const t0=performance.now();let rd=0;ready.then(()=>rd=1);await Promise.race([ready,new Promise(r=>setTimeout(r,60000))]);out.push("base locale: prete="+rd+" db="+!!db+" en "+Math.round(performance.now()-t0)+" ms ; "+$("toast").textContent);
try{
const canon=o=>JSON.stringify(o,(k,v)=>k==="id"?undefined:v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
const near=(a,b,t)=>a.every((v,i)=>Math.abs(v-b[i])<=t);
const IP=[[100,120],[1800,150],[1700,1200],[200,1300],[900,700],[1300,300]];
const mk=(M,n)=>IP.slice(0,n).map(p=>{const q=app(M,p[0],p[1]);return{ix:p[0],iy:p[1],wx:q[0],wy:q[1]};});
const chk=(name,M,n,model)=>{try{const R=fitPoints(mk(M,n),model||"auto",2000,1500);const e=Math.max(...[[0,0],[2000,0],[2000,1500],[0,1500]].map(c=>{const a=app(M,...c),b=app(R,...c);return Math.hypot(a[0]-b[0],a[1]-b[1]);}));ok(name,e<1e-3,"err="+e.toExponential(1));}catch(e){ok(name,false,e.message);}};
const S=simAbout(50,80,1.7,.6),A=[1.2,.3,500,-.2,.9,-300,0,0,1],P=[1.1,.2,500,-.1,1.3,-700,1e-4,-5e-5,1];
chk("2 repères",S,2);chk("3 repères",A,3);chk("4 repères",P,4);chk("6 repères",P,6);chk("6 en affine",A,6,"aff");
const no=(n,ps,m)=>{try{fitPoints(ps,m||"auto",2000,1500);ok(n,false,"accepté");}catch(e){ok(n,e instanceof FitError,e.message);}};
const g=(a,b,c,d)=>({ix:a,iy:b,wx:c,wy:d});
no("1 repère",[g(0,0,0,0)]);no("confondus",[g(5,5,1,1),g(5,5,9,9)]);no("3 alignés",[g(0,0,0,0),g(100,100,50,50),g(200,200,100,100)]);
no("4 dont 3 alignés",[g(0,0,0,0),g(100,0,100,0),g(200,0,200,0),g(100,150,100,150)]);no("miroir",[g(0,0,100,0),g(100,0,0,0),g(0,100,100,100)]);
// mauvais repère détecté
{const ps=mk(P,6);ps[2].wx+=400;const R=fitPoints(ps,"aff",2000,1500);ok("affine tolère bruit",!!R);}
ok("coins non convexes refusés",quadH(10,10,[[0,0],[10,0],[2,2],[0,10]])===null);
// images de test
const png=async(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"));return new Promise(r=>c.toBlob(r,"image/png"));};
const F=(b,n)=>new File([b],n,{type:"image/png"});
const base=await png(400,300,x=>{x.fillStyle="#0000ff";x.fillRect(0,0,400,300);});
const top=await png(400,300,x=>{x.fillStyle="#f0e0c0";x.fillRect(0,0,400,300);x.fillStyle="#000";x.fillRect(200,0,200,300);});
await addFiles([F(base,"base.png"),F(top,"haut.png")]);const [b,t]=state.layers;ok("import",state.layers.length===2);
const I=[1,0,0,0,1,0,0,0,1];b.H=I.slice();t.H=I.slice();t.opacity=1;view={x:200,y:150,s:1};
const px=async(x,y,what="all")=>{const r=await renderImage(what,1200);const c=r.canvas,k=1200/416;return [...c.getContext("2d").getImageData(Math.round((x+8)*k),Math.round((y+6)*k),1,1).data].slice(0,3);};
let q=await px(100,150);ok("opaque",near(q,[240,224,192],2),q);
t.opacity=.5;q=await px(100,150);ok("opacité 50 %",near(q,[120,112,224],3),q);t.opacity=1;
t.paper={on:true,color:"#f0e0c0",t:.2};q=await px(100,150);ok("papier retiré",near(q,[0,0,255],2),q);q=await px(300,150);ok("trait gardé",near(q,[0,0,0],2),q);
t.tint={on:true,color:"#ff0000"};q=await px(300,150);ok("teinte",near(q,[255,0,0],2),q);t.paper.on=t.tint.on=false;
curtain={on:true,x:.5};t.side="left";view={x:200,y:150,s:1};q=await px(100,150);ok("rideau gauche",near(q,[240,224,192],2),q);q=await px(300,150);ok("rideau droite",near(q,[0,0,255],2),q);curtain.on=false;
t.H=quadH(400,300,[[100,50],[300,80],[350,280],[60,250]]);q=await px(20,20);ok("perspective dehors",near(q,[0,0,255],2),q);
{const m=app(t.H,100,150),n=app(t.H,300,150);q=await px(m[0],m[1]);ok("perspective dedans g.",near(q,[240,224,192],2),q);q=await px(n[0],n[1]);ok("perspective dedans d.",near(q,[0,0,0],2),q);
 const e=app(t.H,200,150);const l=await px(e[0]-3,e[1]),r=await px(e[0]+3,e[1]);ok("bord central exact",l[0]>200&&r[0]<40,l+" / "+r);}
// dessin + projet
state.layers.push(baseLayer({type:"draw",name:"D <b>é</b>",items:[{kind:"line",pts:[[0,20],[400,20]],color:"#00ff00",width:6,size:18,text:""},{kind:"text",pts:[[50,60]],color:"#c22f1d",width:3,size:18,text:"Église"}]}));
q=await px(20,20);ok("dessin exporté",near(q,[0,255,0],3),q);
t.gcps=[g(1,2,3,4)];state.origin=[21000.5,-6100000.25];commit();
const s0=JSON.stringify(state),blobs=await Promise.all(usedKeys().map(async k=>[...new Uint8Array(await images.get(k).blob.arrayBuffer())].join()));const pk=packProject();
loadProject(await unpackProject(pk));ok("projet : réglages identiques",canon(state)===canon(JSON.parse(s0)));
const b2=await Promise.all(usedKeys().map(async k=>[...new Uint8Array(await images.get(k).blob.arrayBuffer())].join()));ok("projet : images identiques",blobs.join("|")===b2.join("|")&&b2.length===2);
state.origin=null;q=await px(20,20);ok("rendu après réouverture",near(q,[0,255,0],3),q);
const rej=async(n,bl)=>{try{await unpackProject(bl);ok(n,false);}catch(e){ok(n,true,e.message);}};
await rej("projet tronqué",pk.slice(0,pk.size-10));await rej("faux projet",new Blob(["bonjour tout le monde"]));
// annuler / rétablir
resetHist();const n0=state.layers.length;removeLayer(state.layers[1]);ok("suppression",state.layers.length===n0-1);step(-1);ok("annuler",state.layers.length===n0);q=await px(100,150);ok("image revenue",near(q,[240,224,192],2),q);step(1);ok("rétablir",state.layers.length===n0-1);step(-1);
// EXIF, HEIC, grande image, sauvegarde auto
await addFiles([new File(["x"],"photo.heic")]);ok("HEIC signalé",/HEIC/.test($("toast").textContent),$("toast").textContent);
const big=await png(9000,1000,x=>{x.fillStyle="#888";x.fillRect(0,0,9000,1000);});await addFiles([F(big,"grand.png")]);ok("grande image",cur().w===9000&&images.get(cur().img).reduced,"tex max "+maxTex);
// EXIF orientation 6 (photo tournée)
{const c=document.createElement("canvas");c.width=300;c.height=200;c.getContext("2d").fillRect(0,0,300,200);const j=new Uint8Array(await(await new Promise(r=>c.toBlob(r,"image/jpeg"))).arrayBuffer());
const ex=new Uint8Array([0xff,0xe1,0,34,0x45,0x78,0x69,0x66,0,0,0x4d,0x4d,0,0x2a,0,0,0,8,0,1,1,0x12,0,3,0,0,0,1,0,6,0,0,0,0,0,0]);
await addFiles([new File([j.slice(0,2),ex,j.slice(2)],"exif.jpg",{type:"image/jpeg"})]);ok("orientation EXIF",cur().w===200&&cur().h===300,cur().w+"x"+cur().h);removeLayer(cur());}
{const keep=JSON.stringify(state);goTo(1.489,48.447);view={x:300,y:200,s:.25};await addFiles([F(base,"sur-ign.png")]);const m=app(cur().H,200,150);ok("import au centre de la vue",near(m.slice(0,2),[300,200],.01));state=JSON.parse(keep);commit();}
await autosave();const sv=await req(db.transaction("etat").objectStore("etat").get("dernier"));ok("sauvegarde auto",JSON.parse(sv.state).layers.length===state.layers.length);
ok("aucune erreur GL",gl.getError()===0);
}catch(e){out.push("EXCEPTION "+e.message+" l."+e.lineNumber);}
return out.join("\n");})()
