(async()=>{const out=[],ok=(n,c,x="")=>out.push((c?"OK   ":"ECHEC ")+n+" "+x);try{
const pix=(c)=>{const k=document.createElement("canvas");k.width=c.width;k.height=c.height;const x=k.getContext("2d",{willReadFrequently:true});x.drawImage(c,0,0);return x.getImageData(0,0,k.width,k.height).data;};
const diff=(a,b)=>{let m=0,n=0;for(let i=0;i<a.length;i+=4){if(a[i+3]<30&&b[i+3]<30)continue;for(let k=0;k<4;k++){const d=Math.abs(a[i+k]-b[i+k]);if(d>m)m=d;if(d>2){n++;}}}return [m,n];};
const by=[...F_.files];
for(const t of by.filter(f=>/\.tif$/.test(f.name))){const nm=t.name.slice(0,-4);
 if(nm.startsWith("refus")){try{await decodeTiff(t,8192);ok(nm,false);}catch(e){ok(nm,e instanceof TiffError,e.message);}continue;}
 try{const r=await decodeTiff(t,8192),p=await createImageBitmap(by.find(f=>f.name===nm+".png"),{colorSpaceConversion:"none"});const tol=/cmjn/.test(nm)?130:/alpha/.test(nm)?3:2;if(r.w!==p.width||r.h!==p.height){ok(nm,false,"dims");continue;}const [m,n]=diff(pix(r.canvas),pix(p));ok(nm,m<=tol,"écart max "+m+" n="+n);}catch(e){ok(nm,false,e.message+" l."+e.lineNumber);}}
/* fabrique de TIFF */
const W=70,H=50;const src=(x,y)=>[x*3+20,y*5,(x*y)%256];
function build(o){const {be,tile,planar,comp=1,pred=1,ori=1,bps=8,rps=H,w=W,h=H,data,ph=2,spp=3,extra=[],pre=[],zero}=o;const blocks=[],enc=o.enc||(b=>b),B=bps/8;const f=o.src||src;
 const bw=tile||w,bh=tile||rps;for(let p=0;p<(planar?spp:1);p++)for(let by=0;by<h;by+=bh)for(let bx=0;bx<w;bx+=bw){const rows=tile?bh:Math.min(bh,h-by),b=[];
  for(let y=0;y<rows;y++){const row=[];for(let x=0;x<bw;x++){const v=f(Math.min(w-1,bx+x),Math.min(h-1,by+y));for(const c of planar?[v[p]]:v.slice(0,spp))row.push(bps===16?c*257:c);}
   const st=planar?1:spp;if(pred===2)for(let i=row.length-1;i>=st;i--)row[i]=(row[i]-row[i-st])&(bps===16?65535:255);
   for(const v of row)if(B===2)be?b.push(v>>8,v&255):b.push(v&255,v>>8);else b.push(v);}
  blocks.push(new Uint8Array(b));}
 return Promise.all((data||blocks).map(enc)).then(bl=>{const e=[[256,4,[w]],[257,4,[h]],[258,3,Array(spp).fill(bps)],[259,3,[comp]],[262,3,[ph]],[274,3,[ori]],[277,3,[spp]],[284,3,[planar?2:1]],[317,3,[pred]],...extra];
  let pos=8;const parts=[],put=u=>{const a=pos;parts.push(u);pos+=u.length;if(pos&1){parts.push(new Uint8Array(1));pos++;}return a;};const n=(v,s)=>{const u=new Uint8Array(s);for(let i=0;i<s;i++)u[be?s-1-i:i]=v/2**(8*i)&255;return u;};
  const cat=a=>{const u=new Uint8Array(a.reduce((s,x)=>s+x.length,0));let i=0;for(const x of a){u.set(x,i);i+=x.length;}return u;};
  const os=bl.map((b,i)=>zero===i?0:put(b));if(tile)e.push([322,3,[tile]],[323,3,[tile]],[324,4,os],[325,4,bl.map((b,i)=>zero===i?0:b.length)]);else e.push([273,4,os],[278,4,[rps]],[279,4,bl.map(b=>b.length)]);
  e.sort((a,b)=>a[0]-b[0]);const ent=e.map(([t,ty,v])=>{const s=ty===3?2:ty===7||ty===1?1:4,d=cat(v.length?Array.from(v,x=>n(x,s)):[]);let val;if(d.length<=4){val=new Uint8Array(4);val.set(d);}else val=n(put(d),4);return cat([n(t,2),n(ty,2),n(v.length,4),val]);});
  const ifd=put(cat([n(e.length,2),...ent,n(0,4)]));return new Blob([cat([be?new Uint8Array([77,77]):new Uint8Array([73,73]),n(42,2),n(ifd,4)]),...parts]);});}
const zip=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
const zipPad=async b=>{const z=await zip(b),u=new Uint8Array(z.length+5);u.set(z);u[z.length+2]=7;return u;};
const orient={1:(x,y)=>[x,y],2:(x,y)=>[W-1-x,y],3:(x,y)=>[W-1-x,H-1-y],4:(x,y)=>[x,H-1-y],5:(x,y)=>[y,x],6:(x,y)=>[y,H-1-x],7:(x,y)=>[W-1-y,H-1-x],8:(x,y)=>[W-1-y,x]};
async function chk(name,o,f=src,tol=1,ori=1){try{const r=await decodeTiff(await build({...o,ori}),8192),p=pix(r.canvas),rw=r.w;let m=0,bad="";const eW=ori>4?H:W,eH=ori>4?W:H;if(r.w!==eW||r.h!==eH)return ok(name,false,"dims "+r.w+"x"+r.h);
 for(let y=0;y<eH;y++)for(let x=0;x<eW;x++){const s=f(...orient[ori](x,y));for(let k=0;k<3;k++){const d=Math.abs(p[(y*rw+x)*4+k]-(s[k]&255));if(d>m){m=d;bad=x+","+y;}}}ok(name,m<=tol,"écart max "+m.toFixed(0)+(m>tol?" en "+bad:""));}catch(e){ok(name,false,e.message+" l."+e.lineNumber);}}
await chk("brut",{});await chk("bandes de 7",{rps:7});await chk("gros-boutiste 16 bits",{be:true,bps:16});await chk("tuiles 32",{tile:32});await chk("tuiles plans séparés zip gros-b.",{tile:16,planar:true,comp:8,enc:zip,be:true});
await chk("plans séparés bandes",{planar:true,rps:9});await chk("prédicteur 8",{pred:2,comp:8,enc:zip,rps:20});await chk("prédicteur 16 gros-b.",{pred:2,comp:8,enc:zip,bps:16,be:true,tile:32});await chk("prédicteur 16 petit-b. plans",{pred:2,comp:8,enc:zip,bps:16,planar:true});await chk("zip avec reste",{comp:32946,enc:zipPad,rps:11});
for(let i=2;i<=8;i++)await chk("orientation "+i,{rps:13},src,1,i);
const gr=(x,y)=>Array(3).fill((x*3+y)%256);await chk("gris inversé",{ph:0,spp:1,src:(x,y)=>[255-(x*3+y)%256]},gr);
const ck=(x,y)=>[x*3,y*5,(x+y)*2,x%7*30];await chk("CMJN exact",{ph:5,spp:4,src:ck},(x,y)=>{const [c,m,j,k]=ck(x,y);return [c,m,j].map(v=>Math.round((255-v)*(255-k)/255));});
const pk=b=>{const o=[];for(let i=0;i<b.length;){let n=1;while(n<128&&b[i+n]===b[i])n++;if(n>2){o.push(257-n,b[i]);i+=n;}else{const c=Math.min(5,b.length-i);o.push(c-1,...b.slice(i,i+c));i+=c;}}return new Uint8Array(o);};await chk("PackBits",{comp:32773,enc:pk,rps:8});
/* JPEG : tables séparées, tuiles, puis « RVB direct » */
{const sm=(x,y)=>[x*2+40,y*3+30,120],mk=async(bx,by)=>{const c=document.createElement("canvas");c.width=c.height=48;const x=c.getContext("2d"),d=x.createImageData(48,48);for(let j=0;j<48;j++)for(let i=0;i<48;i++){const s=sm(Math.min(W-1,bx+i),Math.min(H-1,by+j));d.data.set([...s,255],(j*48+i)*4);}x.putImageData(d,0,0);return new Uint8Array(await(await new Promise(r=>c.toBlob(r,"image/jpeg",1))).arrayBuffer());};
 const split=j=>{const tb=[255,216],rs=[255,216];let i=2;while(j[i+1]!==0xda){const l=(j[i+2]<<8|j[i+3])+2,s=j.slice(i,i+l),m=j[i+1];if(m===0xdb||m===0xc4)tb.push(...s);else if(m!==0xe0)rs.push(...s);i+=l;}rs.push(...j.slice(i));tb.push(255,217);return [new Uint8Array(tb),new Uint8Array(rs)];};
 const js=[];for(const by of [0,48])for(const bx of [0,48])js.push(split(await mk(bx,by)));const o={tile:48,comp:7,data:js.map(j=>j[1]),extra:[[347,7,js[0][0]]]};
 await chk("JPEG YCbCr, tables à part",{...o,ph:6},sm,6);await chk("JPEG déclaré RVB",{...o,ph:2},(x,y)=>{const [r,g,b]=sm(x,y);return [.299*r+.587*g+.114*b,128-.1687*r-.3313*g+.5*b,128+.5*r-.4187*g-.0813*b].map(Math.round);},6);}
/* absents, abîmés, absurdes */
{const r=await decodeTiff(await build({tile:32,zero:0}),8192),p=pix(r.canvas);ok("tuile absente transparente",p[3]===0&&p[(W*H-1)*4+3]===255);}
const rej=async(n,b)=>{const t=performance.now();try{await decodeTiff(b,8192);ok(n,false,"accepté");}catch(e){ok(n,e instanceof TiffError&&performance.now()-t<3000,e instanceof TiffError?e.message:"autre : "+e);}};
const full=await build({comp:8,enc:zip,be:true});await rej("tronqué",full.slice(0,full.size-40));await rej("8 octets",full.slice(0,8));await rej("dimensions absurdes",await build({extra:[],w:W,h:H,src,rps:H,data:[new Uint8Array(9)],comp:5}));
{const u=new Uint8Array(await (await build({})).arrayBuffer());const d=new DataView(u.buffer),o=d.getUint32(4,true);const hg=u.slice();new DataView(hg.buffer).setUint32(o+2+8,4000000000,true);await rej("largeur 4 milliards",new Blob([hg]));const lp=u.slice(),n=d.getUint16(o,true);new DataView(lp.buffer).setUint32(o+2+n*12,o,true);ok("boucle de pages",(await decodeTiff(new Blob([lp]),8192)).pages===1);const bg=u.slice();bg[2]=43;await rej("BigTIFF",new Blob([bg]));}
{let bad=0,seed=3;const u=new Uint8Array(await by.find(f=>f.name==="rvb-Lzw.tif").arrayBuffer());for(let i=0;i<60;i++){const v=u.slice();for(let k=0;k<4;k++){seed=(seed*1103515245+12345)%2147483648;v[8+seed%(v.length-8)]=seed>>8&255;}try{await decodeTiff(new Blob([v]),8192);}catch(e){if(!(e instanceof TiffError)){bad++;out.push("  autre erreur : "+e);}}}ok("60 fichiers altérés au hasard",!bad);}
/* parcours réel : import, réduction, projet, erreurs affichées */
await ready;await addFiles([new File([await build({ori:6})],"plan.TIF"),by.find(f=>f.name==="nb-Ccitt4.tif")]);ok("import",state.layers.length===2&&state.layers[0].w===H&&state.layers[1].w===6003,$("toast").hidden?"message effacé":$("toast").textContent);
const q=async()=>{const r=await renderImage("all",1500);return pix(r.canvas).join();},a=await q();loadProject(await unpackProject(packProject()));ok("projet avec TIFF",a===await q());
await addFiles([new File([full.slice(0,60)],"casse.tif")]);ok("message d'erreur",/casse\.tif.*abîmé/.test($("toast").textContent),$("toast").textContent);ok("GL",gl.getError()===0);
}catch(e){out.push("EXCEPTION "+e.message+" l."+e.lineNumber);}return out.join("\n");})()
