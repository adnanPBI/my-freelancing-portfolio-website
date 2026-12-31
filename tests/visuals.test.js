import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const records=JSON.parse(readFileSync(new URL('../projects.json',import.meta.url),'utf8'));
test('all project dossiers reference distinct, valid UI assets with honest source labels',()=>{
  assert.equal(records.length,147); assert.equal(new Set(records.map(x=>x.id)).size,147);
  let seen=new Set(); const prefix='/assets/case-studies/';
  for(const p of records){assert.ok(p.visuals?.length,p.id);for(const v of p.visuals){
    assert.ok(v.src.startsWith(prefix));assert.match(v.src.slice(prefix.length),/^[a-z0-9-]+[.](png|jpg|svg)$/);
    assert.ok(v.caption?.trim());assert.ok(['concept','demo','diagram'].includes(v.kind));
    assert.ok(!seen.has(v.src));seen.add(v.src);assert.ok(existsSync(new URL('..'+v.src,import.meta.url)),v.src);
  }} assert.equal(seen.size,242);
});
test('both themes render the project gallery, cover and frame count',()=>{
  for(const path of ['../app.js','../themes/studio/app.js']){
    const s=readFileSync(new URL(path,import.meta.url),'utf8');
    for(const fragment of ['renderPortfolioGallery','caseVisuals(p)[0]','visual-count','png|svg'])assert.ok(s.includes(fragment),path+' '+fragment);
  }
});

test('six priority and fifteen additional cases are explicitly evidence-bounded, with original concept visuals',()=>{
  const addedIds=["barkindex-cctv","rust-licensekit","occludetrack-video","remotelink-android","formafind-mcp","salon-react-native","apk-signing-assessment","fieldlink-split-level-concept","live-servo-bridge","vividstream-flutter-video","raceday-swiftui-points","image-inventory-rest-api","arabic-restaurant-ordering","reservationtrack-telegram-booking","aurora-pier-led-lamp-cad","catalog-manager-json-import","precision-retouch-studio","property-screening-pilot","truckflow-delivery-tipping","frameforge-studio","schedulepilot-excel-agent"];
  assert.deepEqual(records.slice(0,6).map(p=>p.id),addedIds.slice(0,6));
  assert.deepEqual(records.slice(-15).map(p=>p.id),addedIds.slice(6));
  assert.ok(records.slice(0,6).every(p=>p.category==='Value Added Projects'));
  for(const id of addedIds){const p=records.find(x=>x.id===id);assert.ok(p.role&&p.evidence&&p.limitations,id);assert.equal(p.visuals.length,1,id);assert.equal(p.visuals[0].kind,'concept',id);assert.match(p.visuals[0].caption,/not a verified screenshot/i,id);const image=readFileSync(new URL('..'+p.visuals[0].src,import.meta.url),'utf8');assert.match(image,/ILLUSTRATIVE UI • DEMO DATA/,id);assert.match(image,/Synthetic data • not a verified app screenshot/,id);}
});

test('frame count grammar and exhausted filter buttons work in both themes',()=>{
 for(const [js,css,selector] of [['../app.js','../styles.css','#show-more[hidden]'],['../themes/studio/app.js','../themes/studio/styles.css','#load-more[hidden]']]){
  const j=readFileSync(new URL(js,import.meta.url),'utf8');const c=readFileSync(new URL(css,import.meta.url),'utf8');assert.ok(j.includes("UI frame${caseVisuals(p).length===1?'':'s'}"),js);assert.ok(c.includes(selector+'{display:none!important}'),css);
 }
});
