import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const records=JSON.parse(readFileSync(new URL('../projects.json',import.meta.url),'utf8'));
test('all project dossiers reference distinct, valid UI assets with honest source labels',()=>{
  assert.equal(records.length,59); assert.equal(new Set(records.map(x=>x.id)).size,59);
  let seen=new Set(); const prefix='/assets/case-studies/';
  for(const p of records){assert.ok(p.visuals?.length,p.id);for(const v of p.visuals){
    assert.ok(v.src.startsWith(prefix));assert.match(v.src.slice(prefix.length),/^[a-z0-9-]+[.](png|jpg|svg)$/);
    assert.ok(v.caption?.trim());assert.ok(['concept','demo','diagram'].includes(v.kind));
    assert.ok(!seen.has(v.src));seen.add(v.src);assert.ok(existsSync(new URL('..'+v.src,import.meta.url)),v.src);
  }} assert.equal(seen.size,87);
});
test('both themes render the project gallery, cover and frame count',()=>{
  for(const path of ['../app.js','../themes/studio/app.js']){
    const s=readFileSync(new URL(path,import.meta.url),'utf8');
    for(const fragment of ['renderPortfolioGallery','caseVisuals(p)[0]','visual-count','png|svg'])assert.ok(s.includes(fragment),path+' '+fragment);
  }
});
