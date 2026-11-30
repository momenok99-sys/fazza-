'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const root=path.resolve(__dirname,'..'),token=process.env.FIGMA_TOKEN;
if(!token){console.error('Set FIGMA_TOKEN locally first; use a Figma personal access token with file content read access.');process.exit(1)}
const file='zIP99pUAVKAhNkRjRTEhiu';
// Image layers, not full card frames. Exports preserve the original crop, alpha and artwork.
const nodes={'88:1995':'tow.png','88:2008':'tire.png','88:2021':'battery.png','88:2034':'fuel.png','88:2047':'lock.png','88:2060':'assessment.png'};
if(process.argv.includes('--logos'))Object.assign(nodes,{'88:1415':'mark-sayara.png','88:1417':'mark-taqeem.png','88:1513':'mark-taqdeer.png','88:1515':'mark-tga.png','88:1517':'mark-saso.png','88:1519':'mark-ia.png','88:1523':'mark-vision.png'});
(async()=>{
 const q=new URLSearchParams({ids:Object.keys(nodes).join(','),format:'png',scale:'3'});
 const r=await fetch(`https://api.figma.com/v1/images/${file}?${q}`,{headers:{'X-Figma-Token':token}});
 if(!r.ok)throw Error(`Figma API HTTP ${r.status}: ${await r.text()}`);
 const j=await r.json();
 for(const [id,name] of Object.entries(nodes)){
  const url=j.images?.[id];if(!url)throw Error(`No Figma export for ${id}`);
  const a=await fetch(url);if(!a.ok)throw Error(`Download failed for ${id}: ${a.status}`);
  const bytes=Buffer.from(await a.arrayBuffer());if(bytes.length<100||bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('Invalid PNG: '+name);
  await fs.writeFile(path.join(root,'assets',name),bytes);console.log('Updated '+name+' from Figma layer '+id);
 }
})().catch(e=>{console.error(e.message);process.exit(1)});
