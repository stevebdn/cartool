(async()=>{const out=[],ok=(n,c,x="")=>out.push((c?"OK   ":"ECHEC ")+n+" "+x);try{
await ready;ok("français par défaut",lang==="fr"&&document.documentElement.lang==="fr","navigateur "+navigator.language);
const all=document.scripts[0].textContent,a=all.indexOf("/*EN*/"),b=all.indexOf("/*FIN EN*/"),src=all.slice(0,a)+all.slice(b),keys=Object.keys(EN);
/* 1. Dictionnaire complet, sans reste, mêmes variables */
const lits=[...src.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)].map(m=>m[1]),set=new Set(lits),st=new Set(STATIC.map(s=>s.fr));
const unused=keys.filter(k=>!set.has(k)&&!st.has(k));ok("aucune traduction inutilisée",!unused.length,unused.join(" | "));
const free=/^(Lecture du TIFF|Ctrl\+[A-Z]|English|Français|⟲ 90°|⟳ 90°|◂ ▸|© .*)$/,noTr=[...st].filter(f=>!Object.hasOwn(EN,f)&&!free.test(f));ok("textes fixes traduits ("+st.size+")",!noTr.length,noTr.join(" | "));
const fr=[...set].filter(s=>(/[éèàùçêîôâ«…°]/.test(s)||/^[A-Z][a-z']+ [a-zé]/.test(s))&&!Object.hasOwn(EN,s)&&!free.test(s));ok("textes du code traduits",!fr.length,fr.join(" | "));
const vars=s=>(s.match(/\{\w+\}/g)||[]).sort().join(),bad=keys.filter(k=>vars(k)!==vars(EN[k]));ok("mêmes variables dans les deux langues",!bad.length,bad.join(" | "));
/* 2. Bascule sans toucher au projet */
const png=(w,h,c)=>new Promise(r=>{const k=document.createElement("canvas");k.width=w;k.height=h;const x=k.getContext("2d");x.fillStyle=c;x.fillRect(0,0,w,h);k.toBlob(r);});
for(const [n,c] of [["Base map","#fff"],["Old map","#dcb"]])await addFiles([new File([await png(300,200,c)],n+".png",{type:"image/png"})]);
const avant=JSON.stringify(state)+JSON.stringify(view)+hist.i;$("bLang").click();ok("bascule en anglais",lang==="en"&&document.documentElement.lang==="en"&&$("bAdd").textContent==="Add maps"&&$("bUndo").textContent==="Undo"&&$("bLang").textContent==="Français");
ok("projet inchangé",JSON.stringify(state)+JSON.stringify(view)+hist.i===avant);
/* 3. Parcours en anglais à la recherche de français oublié */
const mots=/[éèàùçêîôâû«»]|\b(le|la|les|des|un|une|du|sur|pour|calques?|vue|dessin|repère|plans|aucun|cliquez|tirez)\b/i,vus=new Set();
const releve=ou=>{const t=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!n.parentElement.closest("script,#bLang,#helpBody div[lang=fr]"))t.push(n.data);for(const e of document.querySelectorAll("[title],[aria-label],[placeholder]"))if(e.id!=="bLang")for(const k of ["title","aria-label","placeholder"])t.push(e.getAttribute(k)||"");for(const s of t){const p=s.trim().replace(/calques-plans\.html|\.calques/g,"").replace("(État-major)","");if(mots.test(p))vus.add(ou+" : "+p.slice(0,70));}};
for(const t of ["nav","move","corners","pick","gcp"]){setTool(t);releve(t);}
const l=cur();l.gcps=[[10,10],[200,20],[180,150],[20,140],[100,80]].map(([x,y])=>({ix:x,iy:y,wx:x*2+(x===100?9:0),wy:y*2}));state.origin=[0,-6e6];for(const n of [0,1,2,5]){const g=l.gcps;l.gcps=g.slice(0,n);refresh();releve("repères "+n);l.gcps=g;}
refresh();const ec=[...document.querySelectorAll("#props td")].map(d=>d.textContent).find(s=>/ m$/.test(s));ok("décimales anglaises",/\d\.\d m/.test(ec),ec);gcp.step="base";hint();releve("base");resetGcp();state.origin=null;l.gcps=[];
l.paper.on=l.tint.on=true;$("bCurtain").click();setTool("move");releve("rideau");$("bCurtain").click();
l.locked=true;refresh();releve("verrou");l.locked=false;setTool("line");releve("ligne");addPoint(100,100);addPoint(200,150);endDraft();ok("calque de dessin nommé en anglais",cur().name==="Drawing 1",cur().name);
setTool("edit");selItem=0;refresh();releve("retouche");for(const t of ["poly","text"]){setTool(t);releve(t);}
for(const k of keys){toast(k,false,Object.fromEntries((k.match(/\w+(?=\})/g)||[]).map(v=>[v,"X"])));const m=$("toast").textContent;if(m!==EN[k].replace(/\{\w+\}/g,"X"))vus.add("message : "+m);}
for(const f of [()=>fitPoints([],"auto",1,1),()=>{throw tiffNo("Le format BigTIFF");},()=>cleanState(null)])try{f();}catch(e){if(mots.test(e.message))vus.add("erreur : "+e.message);}
ok("aucun français oublié en anglais",!vus.size,[...vus].join(" | "));
/* 4. Aide */
const [hf,he]=["fr","en"].map(x=>document.querySelector("#dHelp div[lang="+x+"]")),nb=(e,s)=>e.querySelectorAll(s).length;
for(const s of ["h3","tr","li","td b"])ok("aide, même nombre de "+s,nb(hf,s)===nb(he,s),nb(hf,s)+" / "+nb(he,s));
const outils=[...document.querySelectorAll("[data-tool]")].map(b=>STATIC.find(s=>s.fr===b.title||(EN[s.fr]===b.title)).fr&&b.textContent.trim()),manqueEn=outils.filter(o=>!he.textContent.includes(o));setLang("fr");const manqueFr=[...document.querySelectorAll("[data-tool]")].map(b=>b.textContent.trim()).filter(o=>!hf.textContent.includes(o));ok("aide : tous les outils cités",!manqueEn.length&&!manqueFr.length,manqueEn+manqueFr);
ok("décimales françaises",dec(1.5)==="1,5"&&pct(5)==="5 %");setLang("en");refresh();
}catch(e){out.push("EXCEPTION "+e.message+" l."+e.lineNumber);}return out.join("\n");})()
