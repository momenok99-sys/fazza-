'use strict';
const fs=require('node:fs'),path=require('node:path');
const source=process.argv[2];if(!source){console.error('Usage: npm run fonts -- "path to folder with your original fonts"');process.exit(1)}
const target=path.resolve(__dirname,'../assets/fonts');fs.mkdirSync(target,{recursive:true});
const pairs=[['29lt-bukra-regular.ttf','bukra-regular.ttf'],['29LT Bukra Md.ttf','bukra-medium.ttf'],['29LT Bukra SmBd.ttf','bukra-semibold.ttf']];
for(const [src,dst] of pairs){const p=path.resolve(source,src);if(!fs.existsSync(p)){console.error('Missing: '+p);process.exit(1)}fs.copyFileSync(p,path.join(target,dst));console.log('Installed '+dst)}
