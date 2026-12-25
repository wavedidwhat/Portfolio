import {createRequire,stripTypeScriptTypes} from 'module';import fs from 'fs';import http from 'http';
const F=process.env.PLAYWRIGHT;const {chromium}=createRequire(F+'/package.json')(F);
const js=stripTypeScriptTypes(fs.readFileSync('tools/cutouts/engine.ts','utf8').replace('gl.uniform4f(loc.kit, 1, 0, 1.4, 1)','gl.uniform4f(loc.kit, 1, 0, 3, 0)'));
const srv=http.createServer((q,r)=>{const e=q.url==='/e.js';r.setHeader('content-type',e?'text/javascript':'text/html');r.end(e?js:'<body style="margin:0;background:transparent"><canvas style="display:block;width:1000px;height:1500px"></canvas>')}).listen(3097);
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']});
await Promise.all(['open','one','two','three','four','five','fist','pinch','shaka'].map(async g=>{const p=await(await b.newContext({viewport:{width:1000,height:1500},reducedMotion:'reduce'})).newPage();p.on('console',m=>/error|hand/i.test(m.text())&&!/404/.test(m.text())&&console.log(m.text()));await p.goto('http://localhost:3097/x');await p.evaluate(async g=>{const {createHand}=await import('/e.js');createHand(document.querySelector('canvas'),{gesture:g,x:0,horizon:.2,zoom:1.12,greets:false})},g);await p.waitForTimeout(900);await p.screenshot({path:`pose-${g}.png`,omitBackground:true})}));
await b.close();srv.close();
